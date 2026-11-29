import { User, MessageSquare } from 'lucide-react'
import { bio, languages } from '../data/portfolio'
import AnimatedSection from './AnimatedSection'

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50/50 dark:bg-gray-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <div className="flex items-center gap-3 mb-12">
            <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400">
              <User size={22} />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              About Me
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-3 gap-8">
          <AnimatedSection delay={100} className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800/50 rounded-2xl p-6 sm:p-8 border border-gray-200 dark:border-gray-700/50 shadow-sm">
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base sm:text-lg">
                {bio}
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="bg-white dark:bg-gray-800/50 rounded-2xl p-6 sm:p-8 border border-gray-200 dark:border-gray-700/50 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <MessageSquare size={18} className="text-primary-500" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Spoken Languages
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1.5 rounded-lg bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium border border-primary-100 dark:border-primary-800/50"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
