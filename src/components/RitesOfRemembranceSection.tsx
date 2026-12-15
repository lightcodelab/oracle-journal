import { motion } from "framer-motion";
import { useRitesCourses } from "@/hooks/useRitesCourses";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";
import { ConnectionRequiredNotice, OfflineNotice } from "@/components/ConnectionRequiredNotice";
import ResourceCard from "@/components/devotion/ResourceCard";
import type { ContentResource } from "@/hooks/useContentByLocation";


const RitesOfRemembranceSection = () => {
  const { courses, loading, error, isAdmin } = useRitesCourses();
  const online = useOnlineStatus();

  if (!loading && courses.length === 0 && !isAdmin) {
    return (
      <div className="text-center py-12">
        {online ? (
          <p className="text-muted-foreground font-sans">
            This section is still being prepared.
          </p>
        ) : (
          <OfflineNotice />
        )}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full"
    >
      {courses.length > 0 && (
        <ConnectionRequiredNotice className="mb-6 max-w-2xl mx-auto" />
      )}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-pulse text-primary font-serif">
            Loading rites...
          </div>
        </div>
      ) : error ? (
        <div className="text-center py-12 text-muted-foreground">
          {online ? (
            <p>Unable to load rites. Please try again later.</p>
          ) : (
            <OfflineNotice />
          )}
        </div>
      ) : courses.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          {online ? (
            <>
              <p className="text-muted-foreground font-sans">
                This section is still being prepared.
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Check back later for new content.
              </p>
            </>
          ) : (
            <OfflineNotice />
          )}
        </motion.div>
      ) : courses.length === 1 ? (
        <div className="flex justify-center w-full">
          <div className="w-full max-w-xl">
            <ResourceCard
              resource={{
                ...courses[0],
                source: (courses[0].source === 'legacy' ? 'content' : courses[0].source) as ContentResource['source'],
              }}
              index={0}
              showDraftBadge={isAdmin}
              basePath="/remembrance"
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {courses.map((course, index) => (
            <ResourceCard 
              key={course.id} 
              resource={{
                ...course,
                source: (course.source === 'legacy' ? 'content' : course.source) as ContentResource['source'],
              }} 
              index={index} 
              showDraftBadge={isAdmin}
              basePath="/remembrance"
            />
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default RitesOfRemembranceSection;
