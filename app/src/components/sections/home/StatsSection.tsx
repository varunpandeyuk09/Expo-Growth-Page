import CountUp from 'react-countup'
import { Calendar, Briefcase, Users, TrendingUp } from 'lucide-react'


const stats = [
  { end: 6, suffix: '+', label: 'Years of Experience', icon: Calendar },
  { end: 1000, suffix: '+', label: 'A/B Tests Conducted', icon: Briefcase },
  { end: 20, suffix: '+', label: 'Happy Clients', icon: Users },
  { end: 85, suffix: '%', label: 'Average Conversion Lift', icon: TrendingUp },
]



export default function StatsSection() {
  return (
    <section id="stats-section" className="bg-surface section-padding stats-section">
      <div className="container-main stats-container">
        <div className="text-center max-w-2xl mx-auto stats-header">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy stats-title">Powering Innovation For Industry Leaders</h2>
          <p className="mt-4 text-text-secondary stats-desc">Trusted by businesses worldwide to deliver cutting-edge digital solutions</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mt-12 md:mt-16 stats-grid">
          {stats.map(({ end, suffix, label, icon: Icon }) => (
            <div key={label} className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center relative flex flex-col justify-center stats-card">
              <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-brand absolute top-3 right-3 sm:top-6 sm:right-6 opacity-50 sm:opacity-100 stats-icon" />
              <CountUp end={end} suffix={suffix} duration={2} enableScrollSpy scrollSpyOnce className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-brand mt-2 sm:mt-0 stats-number" />
              <p className="mt-1 sm:mt-2 font-ui font-medium text-xs sm:text-sm text-text-secondary leading-tight stats-card-label">{label}</p>
            </div>
          ))}
        </div>


      </div>
    </section>
  )
}
