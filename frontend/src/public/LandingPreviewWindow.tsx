import heroPreviewImg from '@/assets/skilltrack-hero-preview.webp'

export function LandingPreviewWindow() {
  return (
    <div
      id="showcase"
      className="relative z-20 mx-auto w-full max-w-5xl rounded-2xl border border-white/15 bg-slate-900/55 p-2 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.65)] backdrop-blur-md sm:rounded-[26px] sm:p-2.5"
    >
      <div className="overflow-hidden rounded-xl border border-border/80 bg-card shadow-sm sm:rounded-[18px]">
        <img
          src={heroPreviewImg}
          alt="Skill-Track Student Dashboard showing Skills Score, Target Roles, Study Consistency, Upcoming deadlines, and Enrolled Courses"
          className="block h-auto w-full object-cover"
          decoding="async"
        />
      </div>
    </div>
  )
}
