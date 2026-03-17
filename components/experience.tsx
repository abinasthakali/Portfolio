import { Briefcase, Calendar } from 'lucide-react'

export default function Experience() {
  const experiences = [
    {
      title: 'Ticketing Officer',
      company: 'Weboo Travels & Tours',
      period: 'Dec 2023 – Nov 2025',
      location: 'Kathmandu, Nepal',
      descriptions: [
        'Trained new staff on reservation workflows, ticketing procedures, and airline coordination.',
        'Addressed and resolved ticketing discrepancies with airline teams to minimise disruption to passengers.',
        'Provided consistent, detail-oriented service to a large customer base across domestic and international ticketing.',
      ],
      color: 'primary',
    },
    {
      title: 'Animator Intern',
      company: 'My Second Teacher (MST)',
      period: 'July 2022 – October 2022',
      location: 'Kathmandu, Nepal',
      descriptions: [
        'Created animation and motion graphics assets for educational platforms using Adobe After Effects and Premiere Pro',
        'Worked within a creative team to translate learning objectives into clear, engaging visual content',
        'Managed post-production pipeline including editing, colour correction and final delivery',
      ],
      color: 'secondary',
    },
    {
      title: 'Marketing Officer',
      company: 'Snow Leopard Trek',
      period: '2017 – 2018',
      location: 'Kathmandu, Nepal',
      descriptions: [
        'Planned and executed digital and print campaigns promoting trekking and adventure tourism packages internationally',
        'Produced branded visual assets and managed social media channels using Adobe Illustrator and Photoshop',
        'Coordinated directly with international clients and tour operators to plan and confirm travel itineraries',
      ],
      color: 'accent',
    },
    {
      title: 'Ticketing Officer',
      company: 'Weboo Travels & Tours',
      period: '2015 – 2016',
      location: 'Kathmandu, Nepal',
      descriptions: [
        'Oversaw end-to-end airline reservations and ticketing for domestic and international passengers',
        'Resolved booking complications in coordination with airline representatives, maintaining operational continuity',
        'Delivered professional, high-volume customer service with accuracy and attention to detail',
      ],
      color: 'primary',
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
