import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useToast } from '@/hooks/use-toast';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import LinkExtension from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import { SelectableImageExtension } from '@/lib/selectableImageExtension';
import RichTextEditorToolbar from './RichTextEditorToolbar';
import { VimeoEmbed } from '@/components/VimeoEmbed';
import {
  Plus, Trash2, ChevronDown, ChevronRight, Loader2, FileText, Save, X,
  Link as LinkIcon, FileAudio, BookOpen, FolderPlus, ArrowUp, ArrowDown, Pencil,
} from 'lucide-react';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import AudioFileList from './AudioFileList';
import LessonFormBuilder from './LessonFormBuilder';
import { LessonFormQuestion, legacyToFormQuestions } from '@/lib/lessonFormTypes';
import { createStorageFileName, displayStorageFileName, titleFileNameFallback } from '@/lib/storageFileNames';

interface Lesson {
  id: string;
  course_id: string;
  lesson_number: number;
  title: string;
  description: string | null;
  content: string;
  audio_url: string | null;
  audio_timestamp: string | null;
  survey_question: string | null;
  survey_options: string[] | null;
  form_questions: LessonFormQuestion[] | null;
  body_richtext: any;
  main_media_embed_url: string | null;
  main_media_kind: string | null;
  main_media_file_url: string | null;
  module_title: string | null;
  module_order: number | null;
  downloadable_files: Array<{ file_url: string; file_name: string }> | null;
}

interface Module {
  title: string;
  order: number;
}

interface CourseLessonEditorProps {
  courseId: string;
}

interface AudioFile {
  id?: string;
  source_card_id?: string | null;
  file_url: string;
  file_name: string;
  display_order: number;
}

const LessonEditorPanel = ({
  lesson,
  modules,
  onSave,
  onDelete,
}: {
  lesson: Lesson;
  modules: Module[];
  onSave: (id: string, data: Partial<Lesson>, audioFiles: AudioFile[]) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) => {
  const { toast } = useToast();
  const [expanded, setExpanded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadingAudio, setUploadingAudio] = useState(false);
  const [title, setTitle] = useState(lesson.title);
  const [lessonNumber, setLessonNumber] = useState<number>(lesson.lesson_number);
  const [moduleTitle, setModuleTitle] = useState(lesson.module_title || '');
  const [description, setDescription] = useState(lesson.description || '');
  const [audioFiles, setAudioFiles] = useState<AudioFile[]>([]);
  const [audioTimestamp, setAudioTimestamp] = useState(lesson.audio_timestamp || '');
  const [surveyQuestion, setSurveyQuestion] = useState(lesson.survey_question || '');
  const [surveyOptions, setSurveyOptions] = useState<string[]>(
    Array.isArray(lesson.survey_options) ? lesson.survey_options : []
  );
  const [formQuestions, setFormQuestions] = useState<LessonFormQuestion[]>(
    Array.isArray(lesson.form_questions) && lesson.form_questions.length > 0
      ? (lesson.form_questions as LessonFormQuestion[])
      : (legacyToFormQuestions(lesson.survey_question, Array.isArray(lesson.survey_options) ? lesson.survey_options : null) || [])
  );
  const [mediaKind, setMediaKind] = useState(lesson.main_media_kind || 'none');
  const [mediaEmbedUrl, setMediaEmbedUrl] = useState(lesson.main_media_embed_url || '');
  const [mediaFileUrl, setMediaFileUrl] = useState(lesson.main_media_file_url || '');
  const [downloadableFiles, setDownloadableFiles] = useState<Array<{ file_url: string; file_name: string }>>(
    (() => {
      const saved = Array.isArray(lesson.downloadable_files)
        ? lesson.downloadable_files
            .filter((file) => file?.file_url)
            .map((file) => ({
              file_url: file.file_url,
              file_name: displayStorageFileName(
                file.file_name || file.file_url,
                titleFileNameFallback(lesson.title, file.file_url)
              ),
            }))
        : [];
      if (saved.length === 0 && lesson.main_media_kind === 'file' && lesson.main_media_file_url) {
        return [{
          file_url: lesson.main_media_file_url,
          file_name: displayStorageFileName(
            lesson.main_media_file_url,
            titleFileNameFallback(lesson.title, lesson.main_media_file_url)
          ),
        }];
      }
      return saved;
    })()
  );

  // Load audio files when expanded
  useEffect(() => {
    if (expanded && lesson.id) {
      supabase
        .from('lesson_audio_files')
        .select('*')
        .eq('lesson_id', lesson.id)
        .order('display_order')
        .then(({ data }) => {
          if (data && data.length > 0) {
            setAudioFiles(data.map(a => ({ id: a.id, source_card_id: a.source_card_id, file_url: a.file_url, file_name: a.file_name, display_order: a.display_order })));
          } else if (lesson.audio_url) {
            // Legacy fallback
            setAudioFiles([{ file_url: lesson.audio_url, file_name: lesson.audio_url.split('/').pop() || 'Audio', display_order: 0 }]);
          }
        });
    }
  }, [expanded, lesson.id]);

  const getAudioPublicUrl = (path: string) => {
    if (path.startsWith('http') || path.startsWith('/')) return path;
    if (path.startsWith('/')) return path;
    return supabase.storage.from('content-main-media').getPublicUrl(path).data.publicUrl;
  };

  // Build initial editor content. Prefer stored rich-text JSON; otherwise
  // convert the plain-text `content` mirror into paragraph HTML so newline
  // structure isn't collapsed into a single paragraph on first save.
  const buildInitialContent = () => {
    if (lesson.body_richtext) return lesson.body_richtext;
    const raw = lesson.content || '';
    if (!raw.trim()) return '';
    const escape = (s: string) =>
      s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    // Split on blank lines into paragraphs; single newlines become <br />.
    return raw
      .split(/\n{2,}/)
      .map((block) => `<p>${escape(block).replace(/\n/g, '<br />')}</p>`)
      .join('');
  };

  const editor = useEditor({
    extensions: [
      StarterKit,
      LinkExtension.configure({ openOnClick: false }),
      Placeholder.configure({ placeholder: 'Write your lesson content here...' }),
      SelectableImageExtension.configure({
        HTMLAttributes: { class: 'max-w-full h-auto rounded-md' },
      }),
      Underline,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
    ],
    editorProps: {
      attributes: {
        class: 'prose prose-sm dark:prose-invert max-w-none min-h-[200px] focus:outline-none p-4',
      },
    },
    content: buildInitialContent(),
  }, [lesson.id]);

  // If the lesson prop's rich-text changes externally (e.g. after a save
  // triggers a parent refetch) sync it into the editor so what's on screen
  // matches what's actually persisted.
  useEffect(() => {
    if (!editor) return;
    const next = lesson.body_richtext;
    if (!next) return;
    const current = editor.getJSON();
    if (JSON.stringify(current) === JSON.stringify(next)) return;
    editor.commands.setContent(next, { emitUpdate: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editor, lesson.body_richtext]);

  const handleSave = async () => {
    setSaving(true);
    await onSave(lesson.id, {
      title,
      lesson_number: lessonNumber,
      description: description || null,
      content: editor?.getText() || '',
      body_richtext: editor?.getJSON() || null,
      audio_url: audioFiles.length > 0 ? audioFiles[0].file_url : null,
      audio_timestamp: audioTimestamp || null,
      survey_question: surveyQuestion || null,
      survey_options: surveyOptions.length > 0 ? surveyOptions : null,
      form_questions: formQuestions.length > 0 ? formQuestions : null,
      main_media_kind: mediaKind,
      main_media_embed_url: mediaKind === 'video_embed' ? mediaEmbedUrl : null,
      main_media_file_url: mediaKind === 'file' ? mediaFileUrl : null,
      module_title: moduleTitle || null,
      downloadable_files: downloadableFiles.map((file) => ({
        ...file,
        file_name: displayStorageFileName(
          file.file_name || file.file_url,
          titleFileNameFallback(title, file.file_url)
        ),
      })),
    }, audioFiles);
    setSaving(false);
  };

  const handleAudioUpload = async (file: File) => {
    setUploadingAudio(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const { error } = await supabase.storage.from('content-main-media').upload(fileName, file);
      if (error) throw error;
      const displayName = file.name.replace(/\.[^.]+$/, '');
      setAudioFiles(prev => [...prev, { file_url: fileName, file_name: displayName, display_order: prev.length }]);
      toast({ title: 'Uploaded', description: 'Audio file uploaded.' });
    } catch {
      toast({ title: 'Error', description: 'Audio upload failed.', variant: 'destructive' });
    } finally {
      setUploadingAudio(false);
    }
  };

  const handleFileUpload = async (files: FileList | File[]) => {
    setUploading(true);
    try {
      const { compressImage, isCompressibleImage } = await import('@/lib/imageCompression');
      const uploaded: Array<{ file_url: string; file_name: string }> = [];
      for (const file of Array.from(files)) {
        const processedFile = isCompressibleImage(file) ? await compressImage(file) : file;
        const fileName = createStorageFileName(processedFile.name || file.name);
        const { error } = await supabase.storage.from('content-main-media').upload(fileName, processedFile);
        if (error) throw error;
        uploaded.push({ file_url: fileName, file_name: file.name });
      }
      setDownloadableFiles(prev => [...prev, ...uploaded]);
      if (uploaded.length > 0 && !mediaFileUrl) setMediaFileUrl(uploaded[0].file_url);
      toast({ title: 'Uploaded', description: `${uploaded.length} file(s) uploaded.` });
    } catch (error: any) {
      toast({ title: 'Error', description: 'Upload failed.', variant: 'destructive' });
    } finally {
      setUploading(false);
    }
  };

  const extractVideoId = (url: string) => {
    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch) return { platform: 'vimeo', id: vimeoMatch[1] };
    return null;
  };

  return (
    <Card>
      <Collapsible open={expanded} onOpenChange={setExpanded}>
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors py-3">
            <div className="flex items-center gap-3">
              {expanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              <FileText className="w-4 h-4 text-primary" />
              <CardTitle className="text-base font-medium flex-1">
                Lesson {lessonNumber}: {title || 'Untitled'}
              </CardTitle>
              <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete Lesson?</AlertDialogTitle>
                      <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={() => onDelete(lesson.id)}>Delete</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          </CardHeader>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <CardContent className="space-y-6 pt-0">
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Lesson Title *</Label>
                <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Lesson title" />
              </div>
              <div className="space-y-2">
                <Label>Lesson Number</Label>
                <Input
                  type="number"
                  min={1}
                  value={lessonNumber}
                  onChange={(e) => setLessonNumber(parseInt(e.target.value, 10) || 1)}
                />
              </div>
              <div className="space-y-2">
                <Label>Module (Optional)</Label>
                <Select value={moduleTitle || '__none__'} onValueChange={(v) => setModuleTitle(v === '__none__' ? '' : v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="No module" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="__none__">No module</SelectItem>
                    {modules.map((m) => (
                      <SelectItem key={m.title} value={m.title}>{m.title}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Short Description</Label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief lesson description"
                rows={2}
              />
            </div>

            {/* Rich Text Content */}
            <div className="space-y-2">
              <Label>Lesson Content</Label>
              <div className="border rounded-md overflow-hidden">
                {editor && <RichTextEditorToolbar editor={editor} />}
                <EditorContent editor={editor} />
              </div>
            </div>

            {/* Audio Files (Multiple) */}
            <div className="space-y-2">
              <Label>Audio Files</Label>
              
              <AudioFileList
                audioFiles={audioFiles}
                onChange={setAudioFiles}
                getPublicUrl={getAudioPublicUrl}
              />

              <div className="flex items-center gap-2">
                <Input
                  type="file"
                  accept="audio/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleAudioUpload(file);
                  }}
                  disabled={uploadingAudio}
                  className="flex-1"
                />
                {uploadingAudio && <Loader2 className="w-4 h-4 animate-spin" />}
              </div>
              <p className="text-xs text-muted-foreground">
                Upload multiple audio files. Each displays as a separate player.
              </p>
            </div>

            {/* Media */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Main Media Type</Label>
                <Select value={mediaKind} onValueChange={setMediaKind}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No media</SelectItem>
                    <SelectItem value="file">Upload file</SelectItem>
                    <SelectItem value="video_embed">Video embed (YouTube/Vimeo)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {mediaKind === 'file' && (
                <div className="space-y-2">
                  <Label>Upload Media / Downloadable Files</Label>
                  {downloadableFiles.length > 0 && (
                    <div className="space-y-2">
                      {downloadableFiles.map((f, i) => (
                        <div key={i} className="flex items-center gap-2 p-3 bg-muted rounded-md">
                          <FileText className="w-5 h-5 text-primary" />
                          <Input
                            className="flex-1 h-8 text-sm"
                            value={f.file_name}
                            onChange={(e) =>
                              setDownloadableFiles(prev =>
                                prev.map((entry, idx) => idx === i ? { ...entry, file_name: e.target.value } : entry)
                              )
                            }
                          />
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              setDownloadableFiles(prev => prev.filter((_, idx) => idx !== i))
                            }
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Input
                      type="file"
                      multiple
                      accept=".jpg,.jpeg,.png,.webp,.pdf,.mp3,.mp4"
                      onChange={(e) => {
                        const files = e.target.files ? Array.from(e.target.files) : [];
                        e.target.value = '';
                        if (files.length > 0) {
                          handleFileUpload(files);
                        }
                      }}
                      disabled={uploading}
                      className="flex-1"
                    />
                    {uploading && <Loader2 className="w-4 h-4 animate-spin" />}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Upload PDFs, images (JPG, PNG, WebP), MP3 audio or MP4 video. They'll appear in the Downloadables section on the lesson page.
                  </p>
                </div>
              )}

              {mediaKind === 'video_embed' && (
                <div className="space-y-2">
                  <Label>Video URL</Label>
                  <div className="flex items-center gap-2">
                    <LinkIcon className="w-4 h-4 text-muted-foreground" />
                    <Input
                      value={mediaEmbedUrl}
                      onChange={(e) => setMediaEmbedUrl(e.target.value)}
                      placeholder="https://vimeo.com/123456789"
                    />
                  </div>
                  {mediaEmbedUrl && extractVideoId(mediaEmbedUrl)?.platform === 'vimeo' && (
                    <div className="mt-2">
                      <VimeoEmbed videoId={extractVideoId(mediaEmbedUrl)!.id} />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Lesson Form (Google Forms–style) */}
            <div className="space-y-4 p-4 border border-dashed rounded-lg">
              <div>
                <Label className="text-base">Lesson Prompts (Optional)</Label>
                <p className="text-xs text-muted-foreground mt-1">
                  Add one or more questions. Supports short answer, paragraph, multiple choice,
                  checkboxes, dropdown, linear scale, date, time, number, and email.
                </p>
              </div>
              <LessonFormBuilder questions={formQuestions} onChange={setFormQuestions} />
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
              <Button onClick={handleSave} disabled={saving}>
                {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                Save Lesson
              </Button>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
};

const CourseLessonEditor = ({ courseId }: CourseLessonEditorProps) => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [newLessonTitle, setNewLessonTitle] = useState('');
  const [newModuleTitle, setNewModuleTitle] = useState('');
  const [showModuleInput, setShowModuleInput] = useState(false);
  const [renamingModule, setRenamingModule] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');

  // Derive modules from lesson data
  const modules: Module[] = Array.from(
    new Set(lessons.filter(l => l.module_title).map(l => l.module_title!))
  ).map((title, i) => ({
    title,
    order: lessons.find(l => l.module_title === title)?.module_order ?? i,
  })).sort((a, b) => a.order - b.order);

  useEffect(() => {
    fetchLessons();
  }, [courseId]);

  const fetchLessons = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('lessons')
      .select('*')
      .eq('course_id', courseId)
      .order('module_order', { ascending: true })
      .order('lesson_number', { ascending: true });

    if (data) setLessons(data as unknown as Lesson[]);
    setLoading(false);
  };

  const addModule = () => {
    if (!newModuleTitle.trim()) return;
    // Module is just a label — it's created when a lesson is assigned to it.
    // We add a placeholder so it shows in the selector immediately.
    const exists = modules.some(m => m.title === newModuleTitle.trim());
    if (exists) {
      toast({ title: 'Exists', description: 'A module with that name already exists.' });
      return;
    }
    // We'll store the module by creating a new lesson in it, or just track it locally
    // For now, just show it in the UI and it persists once a lesson uses it
    toast({ title: 'Module created', description: `"${newModuleTitle.trim()}" is now available. Assign lessons to it.` });
    // Add a temp module entry by updating modules derived state
    // We need to force it into the list — easiest: create a hidden "marker"
    // Actually let's just keep it simple and add it to the modules list via state
    setTempModules(prev => [...prev, { title: newModuleTitle.trim(), order: modules.length + prev.length }]);
    setNewModuleTitle('');
    setShowModuleInput(false);
  };

  const [tempModules, setTempModules] = useState<Module[]>([]);
  const allModules = [
    ...modules,
    ...tempModules.filter(tm => !modules.some(m => m.title === tm.title)),
  ];

  const addLesson = async () => {
    if (!newLessonTitle.trim()) return;

    const maxNumber = lessons.length > 0 ? Math.max(...lessons.map(l => l.lesson_number)) : 0;

    const { data, error } = await supabase
      .from('lessons')
      .insert({
        course_id: courseId,
        title: newLessonTitle.trim(),
        lesson_number: maxNumber + 1,
        content: '',
      })
      .select()
      .single();

    if (error) {
      toast({ title: 'Error', description: 'Failed to add lesson.', variant: 'destructive' });
      return;
    }

    setLessons([...lessons, data as unknown as Lesson]);
    setNewLessonTitle('');
    toast({ title: 'Added', description: 'Lesson added. Expand it to add content.' });
  };

  const saveLesson = async (id: string, data: Partial<Lesson>, lessonAudioFiles?: AudioFile[]) => {
    const { error } = await supabase.from('lessons').update(data as any).eq('id', id);
    if (error) {
      toast({ title: 'Error', description: error.message || 'Failed to save lesson.', variant: 'destructive' });
      return;
    }

    // Save audio files
    if (lessonAudioFiles) {
      const { error: deleteError } = await supabase.from('lesson_audio_files').delete().eq('lesson_id', id).is('source_card_id', null);
      if (deleteError) {
        toast({ title: 'Audio save failed', description: deleteError.message, variant: 'destructive' });
        return;
      }
      const independentAudios = lessonAudioFiles.map((af, idx) => ({ ...af, display_order: idx })).filter(af => !af.source_card_id);
      if (independentAudios.length > 0) {
        const { error: insertError } = await supabase.from('lesson_audio_files').insert(
          independentAudios.map((af) => ({
            lesson_id: id,
            file_url: af.file_url,
            file_name: af.file_name,
            display_order: af.display_order,
          }))
        );
        if (insertError) {
          toast({ title: 'Audio save failed', description: insertError.message, variant: 'destructive' });
          return;
        }
      }
      // Card-linked recordings retain their IDs and source; only their lesson ordering changes here.
      for (const [index, af] of lessonAudioFiles.entries()) {
        if (!af.source_card_id || !af.id) continue;
        const { error: orderError } = await supabase.from('lesson_audio_files').update({ display_order: index }).eq('id', af.id).eq('lesson_id', id);
        if (orderError) {
          toast({ title: 'Audio save failed', description: orderError.message, variant: 'destructive' });
          return;
        }
      }
    }

    setLessons(lessons.map(l => l.id === id ? { ...l, ...data } : l));
    toast({ title: 'Saved', description: 'Lesson saved successfully.' });
  };

  const deleteLesson = async (id: string) => {
    const { error } = await supabase.from('lessons').delete().eq('id', id);
    if (error) {
      toast({ title: 'Error', description: 'Failed to delete lesson.', variant: 'destructive' });
      return;
    }
    setLessons(lessons.filter(l => l.id !== id));
    toast({ title: 'Deleted', description: 'Lesson deleted.' });
  };

  const moveModule = async (moduleTitle: string, direction: 'up' | 'down') => {
    const ordered = [...modules];
    const idx = ordered.findIndex(m => m.title === moduleTitle);
    if (idx === -1) return;
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= ordered.length) return;

    // Normalize: assign sequential orders, then swap
    const newOrders = ordered.map((m, i) => ({ title: m.title, order: i }));
    const a = newOrders[idx].order;
    newOrders[idx].order = newOrders[swapIdx].order;
    newOrders[swapIdx].order = a;

    // Update all affected lessons in DB
    const updates = newOrders.map(({ title, order }) =>
      supabase.from('lessons').update({ module_order: order } as any)
        .eq('course_id', courseId).eq('module_title', title)
    );
    const results = await Promise.all(updates);
    if (results.some(r => r.error)) {
      toast({ title: 'Error', description: 'Failed to reorder modules.', variant: 'destructive' });
      return;
    }

    setLessons(lessons.map(l => {
      const match = newOrders.find(o => o.title === l.module_title);
      return match ? { ...l, module_order: match.order } : l;
    }));
    toast({ title: 'Reordered', description: 'Module order updated.' });
  };

  const renameModule = async (oldTitle: string, rawNewTitle: string) => {
    const newTitle = rawNewTitle.trim();
    setRenamingModule(null);
    if (!newTitle || newTitle === oldTitle) return;

    if (allModules.some(m => m.title === newTitle)) {
      toast({ title: 'Exists', description: 'A module with that name already exists.', variant: 'destructive' });
      return;
    }

    const hasLessons = lessons.some(l => l.module_title === oldTitle);
    if (hasLessons) {
      const { error } = await supabase
        .from('lessons')
        .update({ module_title: newTitle } as any)
        .eq('course_id', courseId)
        .eq('module_title', oldTitle);

      if (error) {
        toast({ title: 'Error', description: 'Failed to rename module.', variant: 'destructive' });
        return;
      }
      setLessons(lessons.map(l => l.module_title === oldTitle ? { ...l, module_title: newTitle } : l));
    }

    setTempModules(prev => prev.map(tm => tm.title === oldTitle ? { ...tm, title: newTitle } : tm));
    toast({ title: 'Renamed', description: `Module is now "${newTitle}".` });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
    );
  }

  // Group lessons: unassigned first, then by module. Sort each group by lesson_number.
  const byNumber = (a: Lesson, b: Lesson) => a.lesson_number - b.lesson_number;
  const unassignedLessons = lessons.filter(l => !l.module_title).sort(byNumber);
  const groupedByModule = allModules.map(m => ({
    module: m,
    lessons: lessons.filter(l => l.module_title === m.title).sort(byNumber),
  }));

  return (
    <div className="space-y-6">
      {/* Actions bar */}
      <div className="flex flex-wrap gap-2">
        <div className="flex gap-2 flex-1 min-w-[200px]">
          <Input
            placeholder="New lesson title"
            value={newLessonTitle}
            onChange={(e) => setNewLessonTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addLesson()}
          />
          <Button onClick={addLesson} disabled={!newLessonTitle.trim()}>
            <Plus className="w-4 h-4 mr-2" />
            Add Lesson
          </Button>
        </div>
        {showModuleInput ? (
          <div className="flex gap-2">
            <Input
              placeholder="Module name"
              value={newModuleTitle}
              onChange={(e) => setNewModuleTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') addModule();
                if (e.key === 'Escape') { setShowModuleInput(false); setNewModuleTitle(''); }
              }}
              autoFocus
              className="w-48"
            />
            <Button onClick={addModule} disabled={!newModuleTitle.trim()} size="sm">Add</Button>
            <Button variant="ghost" size="sm" onClick={() => { setShowModuleInput(false); setNewModuleTitle(''); }}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        ) : (
          <Button variant="outline" onClick={() => setShowModuleInput(true)}>
            <FolderPlus className="w-4 h-4 mr-2" />
            Add Module
          </Button>
        )}
      </div>

      {/* Unassigned lessons */}
      {unassignedLessons.length > 0 && (
        <div className="space-y-3">
          {groupedByModule.length > 0 && (
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Unassigned Lessons
            </h3>
          )}
          {unassignedLessons.map((lesson) => (
            <LessonEditorPanel
              key={lesson.id}
              lesson={lesson}
              modules={allModules}
              onSave={saveLesson}
              onDelete={deleteLesson}
            />
          ))}
        </div>
      )}

      {/* Module groups */}
      {groupedByModule.map(({ module, lessons: moduleLessons }, mIdx) => (
        <div key={module.title} className="space-y-3">
          <div className="flex items-center gap-2 pb-1 border-b border-border">
            <BookOpen className="w-4 h-4 text-primary" />
            {renamingModule === module.title ? (
              <Input
                value={renameValue}
                onChange={(e) => setRenameValue(e.target.value)}
                onBlur={() => renameModule(module.title, renameValue)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') renameModule(module.title, renameValue);
                  if (e.key === 'Escape') setRenamingModule(null);
                }}
                autoFocus
                className="h-7 w-56 text-sm"
              />
            ) : (
              <>
                <h3 className="text-sm font-semibold text-foreground">{module.title}</h3>
                <span className="text-xs text-muted-foreground">({moduleLessons.length} lessons)</span>
              </>
            )}
            <div className="ml-auto flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0"
                onClick={() => { setRenamingModule(module.title); setRenameValue(module.title); }}
                title="Rename module"
              >
                <Pencil className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0"
                onClick={() => moveModule(module.title, 'up')}
                disabled={mIdx === 0}
                title="Move module up"
              >
                <ArrowUp className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0"
                onClick={() => moveModule(module.title, 'down')}
                disabled={mIdx === groupedByModule.length - 1}
                title="Move module down"
              >
                <ArrowDown className="w-4 h-4" />
              </Button>
            </div>
          </div>
          {moduleLessons.length === 0 ? (
            <p className="text-sm text-muted-foreground pl-6 py-2">
              No lessons assigned to this module yet.
            </p>
          ) : (
            moduleLessons.map((lesson) => (
              <LessonEditorPanel
                key={lesson.id}
                lesson={lesson}
                modules={allModules}
                onSave={saveLesson}
                onDelete={deleteLesson}
              />
            ))
          )}
        </div>
      ))}

      {lessons.length === 0 && (
        <p className="text-center text-muted-foreground py-8">
          No lessons yet. Add your first lesson above.
        </p>
      )}
    </div>
  );
};

export default CourseLessonEditor;
