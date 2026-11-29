const LEAVES = [
  { id: 1, left: '4%', size: 18, duration: 14, delay: 0, swayDuration: 4.2, color: 'text-emerald-500/45 dark:text-emerald-400/35', rotate: 15 },
  { id: 2, left: '11%', size: 14, duration: 18, delay: -5, swayDuration: 5.1, color: 'text-amber-500/45 dark:text-amber-400/35', rotate: 45 },
  { id: 3, left: '18%', size: 20, duration: 16, delay: -9, swayDuration: 4.8, color: 'text-primary-500/40 dark:text-primary-400/30', rotate: -25 },
  { id: 4, left: '26%', size: 15, duration: 20, delay: -3, swayDuration: 5.5, color: 'text-rose-400/45 dark:text-rose-400/30', rotate: 60 },
  { id: 5, left: '34%', size: 17, duration: 15, delay: -11, swayDuration: 4.0, color: 'text-emerald-500/40 dark:text-emerald-400/30', rotate: -40 },
  { id: 6, left: '43%', size: 13, duration: 19, delay: -7, swayDuration: 5.3, color: 'text-amber-500/40 dark:text-amber-400/30', rotate: 20 },
  { id: 7, left: '52%', size: 19, duration: 17, delay: -2, swayDuration: 4.6, color: 'text-orange-400/45 dark:text-orange-400/30', rotate: -15 },
  { id: 8, left: '61%', size: 15, duration: 21, delay: -13, swayDuration: 5.8, color: 'text-primary-500/35 dark:text-primary-400/25', rotate: 35 },
  { id: 9, left: '69%', size: 18, duration: 15.5, delay: -6, swayDuration: 4.4, color: 'text-emerald-500/45 dark:text-emerald-400/35', rotate: -50 },
  { id: 10, left: '77%', size: 14, duration: 18.5, delay: -10, swayDuration: 5.0, color: 'text-amber-500/45 dark:text-amber-400/35', rotate: 75 },
  { id: 11, left: '85%', size: 20, duration: 16.5, delay: -4, swayDuration: 4.7, color: 'text-rose-400/40 dark:text-rose-400/30', rotate: -30 },
  { id: 12, left: '93%', size: 16, duration: 19.5, delay: -12, swayDuration: 5.4, color: 'text-orange-400/40 dark:text-orange-400/30', rotate: 10 },
  { id: 13, left: '22%', size: 14, duration: 22, delay: -15, swayDuration: 6.0, color: 'text-amber-500/35 dark:text-amber-400/25', rotate: -65 },
  { id: 14, left: '57%', size: 16, duration: 17.5, delay: -8, swayDuration: 4.9, color: 'text-emerald-500/40 dark:text-emerald-400/30', rotate: 50 },
  { id: 15, left: '89%', size: 15, duration: 20.5, delay: -14, swayDuration: 5.6, color: 'text-primary-500/35 dark:text-primary-400/25', rotate: -20 },
]

export default function FallingLeaves() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden motion-reduce:hidden"
      aria-hidden="true"
    >
      {LEAVES.map((leaf) => (
        <div
          key={leaf.id}
          className="absolute -top-8 animate-leaf-fall"
          style={{
            left: leaf.left,
            animationDuration: `${leaf.duration}s`,
            animationDelay: `${leaf.delay}s`,
          }}
        >
          <div
            className="animate-leaf-sway"
            style={{
              animationDuration: `${leaf.swayDuration}s`,
              animationDelay: `${leaf.delay / 2}s`,
            }}
          >
            <svg
              width={leaf.size}
              height={leaf.size}
              viewBox="0 0 24 24"
              fill="currentColor"
              className={leaf.color}
              style={{ transform: `rotate(${leaf.rotate}deg)` }}
            >
              <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z" />
            </svg>
          </div>
        </div>
      ))}
    </div>
  )
}
