import { motion } from 'framer-motion'
import { skillGroups } from '../../data/skills'
import './Skills.css'

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="section-inner">
        <span className="eyebrow">Skills</span>
        <h2 className="section-title">
          Tools I use to <span className="gradient-text">bring ideas to life.</span>
        </h2>
        <p className="section-subtitle">
          A growing toolkit spanning frontend fundamentals, programming languages, developer
          tooling, and technologies I'm actively learning next.
        </p>

        <div className="skills-groups">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.title}
              className="skills-group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: gi * 0.1 }}
            >
              <h3 className="skills-group-title">{group.title}</h3>
              <div className="skills-list">
                {group.skills.map((skill, si) => (
                  <motion.div
                    key={skill.name}
                    className="glass-card skill-card"
                    whileHover={{ y: -6, scale: 1.02 }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.4, delay: si * 0.05 }}
                  >
                    <skill.icon className="skill-icon" />
                    <span className="skill-name">{skill.name}</span>
                    <div className="skill-bar-track">
                      <motion.div
                        className="skill-bar-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 1, delay: si * 0.05 }}
                      />
                    </div>
                    <span className="skill-level">{skill.level}%</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
