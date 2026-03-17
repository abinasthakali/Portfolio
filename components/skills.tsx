export default function Skills() {
  const skillCategories = [
    {
      title: 'Adobe Creative Suite',
      level: 'Advanced',
      skills: ['Illustrator', 'Photoshop', 'Premiere Pro', 'After Effects'],
      color: 'from-primary',
    },
    {
      title: 'Animation & Motion',
      level: 'Intermediate',
      skills: ['2D Animation', 'Motion Graphics', 'Video Editing', 'Post-Production'],
      color: 'from-secondary',
    },
    {
      title: 'Marketing & Content',
      level: 'Intermediate',
      skills: ['Digital Campaigns', 'Social Media', 'Brand Design', 'Content Strategy'],
      color: 'from-accent',
    },
    {
      title: 'Business Tools',
      level: 'Proficient',
      skills: ['Microsoft Word', 'Excel', 'PowerPoint'],
      color: 'from-primary',
    },
  ]

  const languages = [
    { name: 'Nepali', level: 'Native' },
    { name: 'English', level: 'Fluent' },
    { name: 'Hindi', level: 'Fluent (Conversational)' },
    { name: 'Dutch', level: 'Beginner (A1)' },
  ]

  return (
    <section id="skills" className="py-20 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12">Skills & Languages</h2>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, i) => (
            <div key={i} className="group">
              <div className={`bg-gradient-to-br ${category.color}/10 to-transparent border border-border rounded-lg p-8 hover:border-${category.color} transition`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <h3 className="text-xl font-semibold text-foreground">{category.title}</h3>
                  <span className="text-sm px-3 py-1 bg-primary/20 text-primary rounded-full w-fit">{category.level}</span>
                </div>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, j) => (
                    <span
                      key={j}
                      className="px-4 py-2 bg-background border border-border rounded-full text-sm text-foreground hover:border-accent hover:text-accent transition"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Languages */}
        <div className="bg-card border border-border rounded-lg p-8">
          <h3 className="text-2xl font-semibold mb-8">Languages</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {languages.map((lang, i) => (
              <div key={i} className="space-y-2">
                <div className="font-semibold text-foreground">{lang.name}</div>
                <div className="text-sm text-muted-foreground">{lang.level}</div>
                <div className="w-full h-2 bg-background rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${
                      lang.level === 'Native'
                        ? 'from-primary to-accent'
                        : lang.level === 'Fluent' || lang.level === 'Fluent (Conversational)'
                          ? 'from-accent to-secondary'
                          : 'from-secondary to-primary'
                    }`}
                    style={{
                      width:
                        lang.level === 'Native'
                          ? '100%'
                          : lang.level === 'Fluent'
                            ? '95%'
                            : lang.level === 'Fluent (Conversational)'
                              ? '75%'
                              : '30%',
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
