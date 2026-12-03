import { useEffect, useState } from "react";
import { OracleCard } from "@/data/oracleCards";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Sparkles, RefreshCw, Bookmark, ArrowRight, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { FormattedContent } from "./FormattedContent";
import { VimeoEmbed } from "./VimeoEmbed";
import AddToPlaylistButton from "./AddToPlaylistButton";
import { AddToRitualAction } from "@/components/rituals/AddToRitualButton";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
import ReflectionFooter from "@/components/temple/living/ReflectionFooter";
import { useAuth } from "@/hooks/useAuth";
import {
  GUIDED_AUDIO_TODO_CLASS,
  GUIDED_AUDIO_TODO_LABEL,
  GUIDED_AUDIO_TODO_LABEL_CLASS,
  isGuidedAudioPlaceholder,
} from "@/lib/guidedAudioTodo";
import SaveReadingDialog from "./SaveReadingDialog";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "react-router-dom";
import { fetchCardResourceLinks, fetchLinkableResources, linkKey, type LinkableResource } from "@/lib/cardResourceLinks";
import { cardImageSrc } from "@/lib/cardImage";
import { getCardGuidedAudio, guidedAudioDescription } from '@/lib/cardGuidedAudio';


interface CardDetailProps {
  card: OracleCard;
  onDrawAnother: () => void;
  hasPremiumAccess?: boolean;
  isStarterDeck?: boolean;
  deckId: string;
  hideActions?: boolean;
}

export const CardDetail = ({ card, onDrawAnother, hasPremiumAccess = false, isStarterDeck = false, deckId, hideActions = false }: CardDetailProps) => {
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [companionLessonPath, setCompanionLessonPath] = useState<string | null>(null);
  const [deeperOpen, setDeeperOpen] = useState(false);
  useEffect(() => { setDeeperOpen(false); }, [card.id]);
  const [linkedResources, setLinkedResources] = useState<LinkableResource[]>([]);

  // Linked resources chosen for this card in the Card Deck uploader
  useEffect(() => {
    let active = true;
    (async () => {
      const links = await fetchCardResourceLinks(card.id);
      if (!active || links.length === 0) {
        if (active) setLinkedResources([]);
        return;
      }
      const all = await fetchLinkableResources();
      const map = new Map(all.map((r) => [linkKey(r.kind, r.id), r]));
      const resolved = links
        .map((l) => map.get(linkKey(l.resource_kind, l.resource_id)))
        .filter(Boolean) as LinkableResource[];
      if (active) setLinkedResources(resolved);
    })();
    return () => { active = false; };
  }, [card.id]);


  // Helper to get content from either JSON structure or legacy fields
  const getContent = (key: string): string | undefined => {
    return card.content_sections?.[key] || card[key as keyof OracleCard] as string | undefined;
  };

  const customSections = (Array.isArray(card.content_sections?.custom_sections)
    ? (card.content_sections!.custom_sections as any[])
    : []
  )
    .filter((s) => s && typeof s === 'object' && String(s.content || '').trim())
    .map((s, i) => ({
      id: String(s.id ?? i),
      title: String(s.title ?? ''),
      content: String(s.content ?? ''),
    }));

  const isAreekeerA = card.deck_name === 'AreekeerA';
  const isArtOfSelfHealing = card.deck_name === 'The Art of Self-Healing';
  const isSacredRewrite = card.deck_name === 'The Sacred Rewrite';
  const isMagicNotLogic = card.deck_name === 'Magic not Logic';

  const miniReading = getContent('mini_reading');
  const miniQuestion = getContent('mini_reflection_question');
  const showMiniReading = isSacredRewrite && !!miniReading;
  const { isAdmin } = useAuth();
  const guidedAudio = getContent('guided_audio_content');
  const guidedAudioIsTodo = isGuidedAudioPlaceholder(guidedAudio);
  const clearingAudio = getCardGuidedAudio(card.content_sections);

  // Find the matching Companion Course lesson for this card (Sacred Rewrite only).
  useEffect(() => {
    if (!showMiniReading || !card.card_number) {
      setCompanionLessonPath(null);
      return;
    }
    let active = true;
    (async () => {
      const { data: courses } = await supabase
        .from('courses')
        .select('id, title')
        .ilike('title', '%Sacred Rewrite%');
      const courseIds = (courses || []).map((c: any) => c.id);
      if (!courseIds.length) return;
      const { data: lessons } = await supabase
        .from('lessons')
        .select('id, course_id, lesson_number')
        .in('course_id', courseIds)
        .eq('lesson_number', card.card_number)
        .limit(1);
      const lesson = lessons?.[0] as any;
      if (active && lesson) {
        setCompanionLessonPath(`/devotion/course/${lesson.course_id}/lesson/${lesson.id}`);
      }
    })();
    return () => { active = false; };
  }, [showMiniReading, card.card_number]);
  
  // For Starter Collection, now show FULL content (changed from basic-only)
  const showBasicOnly = false;

  // Get deck badge color based on deck name
  const getDeckBadgeClass = () => {
    if (isSacredRewrite) return "bg-purple-600/80 text-white";
    if (isMagicNotLogic) return "bg-indigo-600/80 text-white";
    if (isAreekeerA) return "bg-emerald-600/80 text-white";
    if (isArtOfSelfHealing) return "bg-amber-600/80 text-white";
    return "bg-primary/80 text-primary-foreground";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-3xl mx-auto space-y-8"
    >
      {/* Deck Origin Badge - only show in Starter Collection */}
      {isStarterDeck && card.deck_name && (
        <div className="flex justify-center">
          <Badge className={`${getDeckBadgeClass()} text-sm px-4 py-1`}>
            From: {card.deck_name}
          </Badge>
        </div>
      )}

      {/* Card Display */}
      <div className="flex justify-center">
        {card.image_file_name ? (
          <img 
            src={cardImageSrc(card.image_file_name)} 
            alt={card.card_title}
            className="w-72 aspect-[7/10] object-cover rounded-2xl border border-border shadow-lg"
          />
        ) : (
          <div className="w-72 aspect-[7/10] bg-gradient-to-br from-purple-600 to-pink-500 rounded-2xl border border-border shadow-lg p-6 flex flex-col items-center justify-center text-center">
            <h2 className="font-serif text-3xl font-bold text-primary-foreground mb-4">
              {card.card_title}
            </h2>
          </div>
        )}
      </div>

      {/* AreekeerA-specific content */}
      {isAreekeerA && (
        <>
          {/* Card Heading (card_title) and Subtitle */}
          <div className="text-center space-y-2 pt-12">
            <h2 className="font-serif text-2xl font-semibold text-foreground">{card.card_title}</h2>
            {getContent('card_subtitle') && (
              <p className="font-serif text-xl italic text-foreground/70">{getContent('card_subtitle')}</p>
            )}
          </div>

          {/* Card Content - always shown */}
          {getContent('card_content') && (
            <div className="border-t border-border pt-8">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-primary" />
                <h3 className="font-serif text-xl text-foreground">Card Guidance</h3>
              </div>
              <FormattedContent content={getContent('card_content')!} className="text-foreground/90 font-sans leading-relaxed" />
            </div>
          )}

          {/* Exercise - only show if not in Starter Collection */}
          {!showBasicOnly && getContent('exercise') && (
            <div className="border-t border-border pt-8">
              <h3 className="font-serif text-xl text-foreground mb-4">
                {getContent('exercise_heading') || "Exercise"}
              </h3>
              <FormattedContent content={getContent('exercise')!} className="text-foreground/90 font-sans leading-relaxed" />
            </div>
          )}
        </>
      )}

      {/* Art of Self-Healing-specific content */}
      {isArtOfSelfHealing && (
        <>
          {/* Card Number */}
          <div className="text-center space-y-2 pt-12">
            <h2 className="font-serif text-2xl font-semibold text-foreground">Card: {card.card_number}</h2>
          </div>

          {/* Teaching - always shown */}
          {getContent('teaching') && (
            <div className="border-t border-border pt-8">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-primary" />
                <h3 className="font-serif text-xl text-foreground">Teaching</h3>
              </div>
              <FormattedContent content={getContent('teaching')!} className="text-foreground/90 font-sans leading-relaxed" />
            </div>
          )}

          {/* Activity - only show if not in Starter Collection */}
          {!showBasicOnly && getContent('activity') && (
            <div className="border-t border-border pt-8">
              <h3 className="font-serif text-xl text-foreground mb-4">
                {getContent('activity_heading') || "Activity"}
              </h3>
              <FormattedContent content={getContent('activity')!} className="text-foreground/90 font-sans leading-relaxed" />
            </div>
          )}
        </>
      )}

      {/* Sacred Rewrite content - in correct order */}
      {isSacredRewrite && (
        <>
          {/* 1. The Card */}
          {getContent('card_details') && (
            <div className="border-t border-border pt-12">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-primary" />
                <h3 className="font-serif text-xl text-foreground">The Card</h3>
              </div>
              <FormattedContent content={getContent('card_details')!} className="text-foreground/90 font-sans leading-relaxed" />
            </div>
          )}

          {/* Mini reading (replaces the full teaching, which lives in the Companion Course) */}
          {showMiniReading && (
            <>
              <div className={`border-t border-border ${!getContent('card_details') ? 'pt-12' : 'pt-8'}`}>
                <h3 className="font-serif text-xl text-foreground mb-4">Mini Reading</h3>
                <FormattedContent content={miniReading!} className="text-foreground/90 font-sans leading-relaxed" />
              </div>

              {miniQuestion && (
                <div className="border-t border-border pt-8">
                  <h3 className="font-serif text-xl text-foreground mb-3">Sit With This</h3>
                  <p className="text-foreground/90 font-sans italic leading-relaxed">{miniQuestion}</p>
                </div>
              )}

              <div className="flex flex-col items-center gap-3">
                <Button
                  variant="default"
                  className="font-sans"
                  aria-expanded={deeperOpen}
                  onClick={() => setDeeperOpen((o) => !o)}
                >
                  {deeperOpen ? "Fold the Energy Clearing, Deeper Inquiries & Rituals" : "Unfold for the Energy Clearing, Deeper Inquiries & Rituals"}
                  <ChevronDown className={`w-4 h-4 ml-2 transition-transform ${deeperOpen ? "rotate-180" : ""}`} />
                </Button>
                {!deeperOpen && (
                  <p className="text-sm text-muted-foreground font-sans italic">Do this when you have time to sit with this card</p>
                )}
                <Link
                  to={companionLessonPath || '/remembrance/companion-courses'}
                  className="text-sm text-muted-foreground hover:text-primary font-sans inline-flex items-center underline underline-offset-4"
                >
                  Or access all of the cards and walk the full Companion Course
                  <ArrowRight className="w-3 h-3 ml-1" />
                </Link>
              </div>
            </>
          )}

          {/* 2. Opening Invocation */}
          {(!showMiniReading || deeperOpen) && !showBasicOnly && getContent('opening_invocation_content') && (
            <div className="border-t border-border pt-8">
              <h3 className="font-serif text-xl text-foreground mb-4">
                {getContent('opening_invocation_heading') || "Opening Invocation"}
              </h3>
              <FormattedContent content={getContent('opening_invocation_content')!} className="text-foreground/90 font-sans leading-relaxed" />
            </div>
          )}

          {/* 3. Spiral of Inquiry */}
          {(!showMiniReading || deeperOpen) && getContent('spiral_of_inquiry_content') && (
            <div className="border-t border-border pt-8">
              <h3 className="font-serif text-xl text-foreground mb-4">
                {getContent('spiral_of_inquiry_heading') || "Spiral of Inquiry"}
              </h3>
              <FormattedContent content={getContent('spiral_of_inquiry_content')!} className="text-foreground/90 font-sans leading-relaxed" />
            </div>
          )}

          {/* Additional deeper content */}
          {(!showMiniReading || deeperOpen) && !showBasicOnly && (
            <>
              {/* 4. Acknowledgement */}
              {getContent('acknowledgement_content') && (
                <div className="border-t border-border pt-8">
                  <h3 className="font-serif text-xl text-foreground mb-4">
                    {getContent('acknowledgement_heading') || "Acknowledgement of Distortion as Protection"}
                  </h3>
                  <FormattedContent content={getContent('acknowledgement_content')!} className="text-foreground/90 font-sans leading-relaxed" />
                </div>
              )}

              {/* 5. Spiral of Seeing */}
              {getContent('spiral_of_seeing_content') && (
                <div className="border-t border-border pt-8">
                  <h3 className="font-serif text-xl text-foreground mb-4">
                    {getContent('spiral_of_seeing_heading') || "Spiral of Seeing"}
                  </h3>
                  <FormattedContent content={getContent('spiral_of_seeing_content')!} className="text-foreground/90 font-sans leading-relaxed" />
                </div>
              )}

              {/* 6. Living Inquiry */}
              {getContent('living_inquiry_content') && (
                <div className="border-t border-border pt-8">
                  <h3 className="font-serif text-xl text-foreground mb-4">
                    {getContent('living_inquiry_heading') || "Living Inquiry"}
                  </h3>
                  <FormattedContent content={getContent('living_inquiry_content')!} className="text-foreground/90 font-sans leading-relaxed" />
                </div>
              )}

              {/* 7. Guided Audio - hidden from members until a recording replaces the placeholder */}
              {(clearingAudio.url || (guidedAudio && !(guidedAudioIsTodo && !isAdmin))) && (
                <div className={!clearingAudio.url && guidedAudioIsTodo ? GUIDED_AUDIO_TODO_CLASS : "border-t border-border pt-8"}>
                  <h3 className="font-serif text-xl text-foreground mb-4">
                    {getContent('guided_audio_heading') || "Guided Audio Journey"}
                  </h3>
                  {clearingAudio.url ? (
                    <div className="space-y-4">
                      {guidedAudioDescription(guidedAudio) && <FormattedContent content={guidedAudioDescription(guidedAudio)} className="text-foreground/90 font-sans leading-relaxed" />}
                      <audio key={clearingAudio.url} aria-label={`${card.card_title} clearing`} controls controlsList="nodownload noplaybackrate" preload="metadata" src={clearingAudio.url} className="w-full" />
                      {UUID_RE.test(card.id) && <AddToPlaylistButton title={`${card.card_title} — ${clearingAudio.name}`} item={{ mediaKind: 'audio', cardId: card.id }} />}
                    </div>
                  ) : <FormattedContent content={guidedAudio || ''} className="text-foreground/90 font-sans leading-relaxed" />}
                  {!clearingAudio.url && guidedAudioIsTodo && (
                    <p className={GUIDED_AUDIO_TODO_LABEL_CLASS}>{GUIDED_AUDIO_TODO_LABEL}</p>
                  )}
                </div>
              )}

              {/* 8. Premium Content - Embodiment Ritual */}
              {hasPremiumAccess && getContent('embodiment_ritual_content') && (
                <div className="border-t border-primary/40 pt-8">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-5 h-5 text-primary animate-pulse" />
                    <h3 className="font-serif text-xl text-foreground">
                      {getContent('embodiment_ritual_heading') || "Embodiment Ritual"}
                    </h3>
                  </div>
                  <FormattedContent content={getContent('embodiment_ritual_content')!} className="text-foreground/90 font-sans leading-relaxed" />
                </div>
              )}

              {/* 9. Benediction */}
              {getContent('benediction_content') && (
                <div className="border-t border-border pt-8">
                  <h3 className="font-serif text-xl text-foreground mb-4">
                    {getContent('benediction_heading') || "Closing Benediction"}
                  </h3>
                  <FormattedContent content={getContent('benediction_content')!} className="text-foreground/90 font-sans leading-relaxed" />
                </div>
              )}
            </>
          )}
        </>
      )}

      {/* Magic not Logic - Card Details */}
      {isMagicNotLogic && getContent('card_details') && (
        <div className="border-t border-border pt-12">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <h3 className="font-serif text-xl text-foreground">The Card</h3>
          </div>
          <FormattedContent content={getContent('card_details')!} className="text-foreground/90 font-sans leading-relaxed" />
        </div>
      )}

      {isMagicNotLogic && !showBasicOnly && (
        <>
          {/* Journalling Activity */}
          {getContent('journalling_activity') && (
            <div className="border-t border-border pt-8">
              <h3 className="font-serif text-xl text-foreground mb-4">
                {getContent('journalling_activity_heading') || "Journalling Activity"}
              </h3>
              <FormattedContent content={getContent('journalling_activity')!} className="text-foreground/90 font-sans leading-relaxed" />
            </div>
          )}

          {/* Vimeo Video Section */}
          {getContent('vimeo_video') && (
            <div className="border-t border-border pt-8">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="font-serif text-xl text-foreground">
                  Clearing Video
                </h3>
                {UUID_RE.test(card.id) && (
                  <div className="flex flex-wrap gap-2">
                    <AddToPlaylistButton
                      title={`${card.card_title} - Clearing Video`}
                      item={{ mediaKind: 'video', cardId: card.id }}
                    />
                    <AddToRitualAction
                      item={{ kind: 'resource', source: 'card_video', resourceId: card.id, name: `${card.card_title} - Clearing Video` }}
                    />
                  </div>
                )}
              </div>
              <VimeoEmbed 
                videoId={getContent('vimeo_video')!} 
                title={`${card.card_title} - Clearing Video`}
              />
            </div>
          )}
        </>
      )}

      {/* Custom sections added in the Card Deck Editor */}
      {customSections.map((section) => (
        <div key={section.id} className="border-t border-border pt-8">
          {section.title && (
            <h3 className="font-serif text-xl text-foreground mb-4">{section.title}</h3>
          )}
          <FormattedContent content={section.content} className="text-foreground/90 font-sans leading-relaxed" />
        </div>
      ))}

      {/* Linked resources for deepening the experience */}
      {linkedResources.length > 0 && (
        <div className="border-t border-border pt-8">
          <h3 className="font-serif text-xl text-foreground mb-4">
            Linked Resources for deepening the experience
          </h3>
          <ul className="space-y-2">
            {linkedResources.map((r) => (
              <li key={`${r.kind}:${r.id}`}>
                <Link
                  to={r.path}
                  className="flex items-center gap-2 text-foreground/90 hover:text-primary font-sans transition-colors"
                >
                  <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                  <span>{r.title}</span>
                  <span className="text-xs text-muted-foreground">· {r.typeLabel}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Action Buttons */}
      {!hideActions && (
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 border-t border-border mt-8">
          <Button
            onClick={() => setSaveDialogOpen(true)}
            variant="outline"
            className="font-sans"
          >
            <Bookmark className="w-4 h-4 mr-2" />
            Save This Reading
          </Button>
          <Button
            onClick={onDrawAnother}
            variant="ghost"
            className="text-foreground/70 hover:text-foreground font-sans"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            {isStarterDeck ? 'Back to Reading' : 'Draw Another Card'}
          </Button>
        </div>
      )}

      {/* Reflection footer: staging Case Notes, otherwise generic Journal Notes */}

      <ReflectionFooter
        resourceFamily="card"
        resourceId={card.id}
        contextType="card"
        contextId={card.id}
        contextTitle={`${card.deck_name || 'Card'}: ${card.card_title}`}
        placeholder="Reflect on what this card means to you..."
        className="mt-8"
      />

      {/* Save Reading Dialog */}
      <SaveReadingDialog
        open={saveDialogOpen}
        onOpenChange={setSaveDialogOpen}
        card={card}
        deckId={deckId}
      />
    </motion.div>
  );
};
