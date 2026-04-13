import { motion } from 'motion/react';

const announcements = [
  "Term 2 admissions now open",
  "End-of-term exams: 14–18 April",
  "Sports Day: 28 April · All parents welcome",
  "New library extension opening in May",
  "Parent-teacher conferences: 5–6 May",
];

export function AnnouncementTicker() {
  const duplicatedAnnouncements = [...announcements, ...announcements, ...announcements, ...announcements];

  return (
    <div className="bg-[#1A5CB8] py-3 overflow-hidden relative">
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{
          x: [0, -25 * 16], // Move by one-quarter of the content (since we quadrupled it)
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {duplicatedAnnouncements.map((announcement, index) => (
          <div key={index} className="flex items-center gap-8">
            <span className="text-white text-[14px]" style={{ fontWeight: 400 }}>
              {announcement}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8A84B]"></span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}