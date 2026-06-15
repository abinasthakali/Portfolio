import { Briefcase, Calendar } from 'lucide-react'

export default function Experience() {
  const experiences = [
    {
      title: 'Senior Tour Operator',
      company: 'Travel Expert Asia Nepal',
      period: 'Mar 2025 – Present',
      location: 'Kathmandu, Nepal',
      descriptions: [
        'Manage end-to-end itineraries and bookings for international clients, coordinating with airlines, hotels, and local operators',
        'Handle client inquiries and resolve service issues to ensure a consistent travel experience',
        'Support day-to-day operations within a growing tourism startup team, contributing to process and service improvements',
        'Liaise with local guides and partner agencies to confirm tour schedules and address last-minute changes',
      ],
      color: 'primary',
    },
    {
      title: 'Correspondence and Marketing Officer',
      company: 'Snow Leopard Trek',
      period: 'Nov 2020 – Dec 2024',
      location: 'Kathmandu, Nepal',
      descriptions: [
        'Managed day-to-day correspondence with international clients via email, handling inquiries, booking confirmations, and follow-ups',
        'Maintained communication with international clients and partner operators throughout the COVID-19 recovery period',
        'Planned and executed marketing content across digital and social media channels to promote trekking and adventure tourism packages',
        'Produced branded visual assets using Adobe Illustrator and Photoshop to support marketing campaigns',
        'Coordinated with tour operators and guides to confirm itineraries and resolve scheduling and service issues',
      ],
      color: 'secondary',
    },
    {
      title: 'Industrial Trainee',
      company: 'Putrajaya Marriott Hotel',
      period: 'Dec 2018 – Jun 2019',
      location: 'Selangor, Malaysia',
      descriptions: [
        'Completed a 6-month international hospitality internship, rotating across Front Office, Food & Beverage, and Housekeeping departments',
        'Gained hands-on experience in guest service standards, check-in/check-out procedures, and daily hotel operations at a 5-star international property',
        'Developed strong customer service, communication, and teamwork skills in a multicultural hotel environment',
      ],
      color: 'accent',
    },
  ]

  return (
    <section id="experience" className="py-20 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12">Experience</h2>

        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <div key={i} className="group">
              <div className="flex gap-4">
                {/* Timeline */}
                <div className="flex flex-col items-center">
                  <div
                    className={`w-4 h-4 rounded-full border-2 mb-4 ${
                      exp.color === 'primary'
                        ? 'bg-primary border-primary'
                        : exp.color === 'secondary'
                          ? 'bg-secondary border-secondary'
                          : 'bg-accent border-accent'
                    }`}
                  ></div>
                  {i < experiences.length - 1 && <div className="w-0.5 h-32 bg-border"></div>}
                </div>

                {/* Content */}
                <div className="pb-8 flex-1">
                  <div className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-foreground">{exp.title}</h3>
                        <p className="text-lg text-primary font-medium">{exp.company}</p>
                      </div>
                      <Briefcase className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-1" />
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {exp.period} • {exp.location}
                      </span>
                    </div>

                    <ul className="space-y-3">
                      {exp.descriptions.map((desc, j) => (
                        <li key={j} className="flex gap-3 text-foreground/80">
                          <span className="text-accent mt-1.5">▸</span>
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
