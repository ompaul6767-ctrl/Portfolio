import { Wrench } from 'lucide-react'
import { skills } from '../data/portfolio'
import AnimatedSection from './AnimatedSection'

const categoryColors = {
  'Languages': 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800/50',
  'Web & Databases': 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/50',
  'AI & Data': 'bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800/50',
  'Core Concepts': 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/50',
  'Tools': 'bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800/50',
}

const headerColors = {
  'Languages': 'text-blue-600 dark:text-blue-400',
  'Web & Databases': 'text-emerald-600 dark:text-emerald-400',
  'AI & Data': 'text-purple-600 dark:text-purple-400',
  'Core Concepts': 'text-amber-600 dark:text-amber-400',
  'Tools': 'text-rose-600 dark:text-rose-400',
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gray-50/50 dark:bg-gray-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <div className="flex items-center gap-3 mb-12">
            <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400">
              <Wrench size={22} />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Skills
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group, i) => (
            <AnimatedSection key={group.category} delay={i * 100}>
              <div className="bg-white dark:bg-gray-800/50 rounded-2xl p-6 border border-gray-200 dark:border-gray-700/50 shadow-sm hover:shadow-md transition-all duration-300 h-full">
                <h3 className={`text-sm font-semibold uppercase tracking-wider mb-4 ${headerColors[group.category] || 'text-primary-600 dark:text-primary-400'}`}>
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium border ${categoryColors[group.category] || 'bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600'}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
