import { GraduationCap, BookOpen } from 'lucide-react'
import { education } from '../data/portfolio'
import AnimatedSection from './AnimatedSection'

export default function Education() {
  return (
    <section id="education" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <div className="flex items-center gap-3 mb-12">
            <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400">
              <GraduationCap size={22} />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Education
            </h2>
          </div>
        </AnimatedSection>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 via-primary-300 to-transparent hidden sm:block" />

          <div className="space-y-8">
            {education.map((edu, i) => (
              <AnimatedSection key={i} delay={i * 150}>
                <div className="relative flex gap-6 sm:gap-8">
                  {/* Timeline dot */}
                  <div className="hidden sm:flex flex-shrink-0 w-8 items-start justify-center pt-6">
                    <div className="w-4 h-4 rounded-full bg-primary-500 ring-4 ring-primary-100 dark:ring-primary-900/50 z-10" />
                  </div>

                  <div className="flex-1 bg-white dark:bg-gray-800/50 rounded-2xl p-6 sm:p-8 border border-gray-200 dark:border-gray-700/50 shadow-sm hover:shadow-md hover:border-primary-200 dark:hover:border-primary-700/50 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                        {edu.degree}
                      </h3>
                      <span className="inline-flex px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs font-medium whitespace-nowrap">
                        {edu.period}
                      </span>
                    </div>

                    <p className="text-gray-600 dark:text-gray-400 mb-2">
                      {edu.institution}
                    </p>

                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {edu.details}
                    </p>

                    {edu.coursework && (
                      <div className="mt-3 flex items-start gap-2">
                        <BookOpen size={14} className="text-primary-500 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-gray-500 dark:text-gray-500">
                          <span className="font-medium text-gray-600 dark:text-gray-400">Coursework:</span>{' '}
                          {edu.coursework}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
