import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import CountUp from 'react-countup'
import { FaGithub, FaCodeBranch, FaUsers, FaUserPlus, FaStar } from 'react-icons/fa'
import './GitHub.css'

const GITHUB_USERNAME = 'sarthak1234232413'

export default function GitHub() {
  const [profile, setProfile] = useState(null)
  const [repos, setRepos] = useState([])
  const [languages, setLanguages] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    async function fetchGithub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`),
        ])
        if (!userRes.ok || !reposRes.ok) throw new Error('GitHub API request failed')
        const userData = await userRes.json()
        const reposData = await reposRes.json()

        const langCount = {}
        reposData.forEach((r) => {
          if (r.language) langCount[r.language] = (langCount[r.language] || 0) + 1
        })
        const topLangs = Object.entries(langCount)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([name, count]) => ({ name, count }))

        setProfile(userData)
        setRepos(reposData)
        setLanguages(topLangs)
        setStatus('ready')
      } catch (err) {
        setStatus('error')
      }
    }
    fetchGithub()
  }, [])

  return (
    <section id="github" className="section github">
      <div className="section-inner">
        <span className="eyebrow">GitHub</span>
        <h2 className="section-title">
          My open-source <span className="gradient-text">footprint.</span>
        </h2>
        <p className="section-subtitle">
          Live stats pulled directly from my GitHub profile — repositories, activity, and the
          languages I work with most.
        </p>

        {status === 'error' && (
          <div className="glass-card github-fallback">
            <FaGithub size={28} />
            <p>
              Couldn't load live GitHub data right now. Visit the profile directly:{' '}
              <a href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noreferrer">
                github.com/{GITHUB_USERNAME}
              </a>
            </p>
          </div>
        )}

        {status !== 'error' && (
          <>
            <div className="github-stats">
              {[
                { icon: FaCodeBranch, label: 'Repositories', value: profile?.public_repos },
                { icon: FaUsers, label: 'Followers', value: profile?.followers },
                { icon: FaUserPlus, label: 'Following', value: profile?.following },
                { icon: FaStar, label: 'Recent Repos', value: repos.length },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  className="glass-card github-stat"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <s.icon className="github-stat-icon" />
                  <div className="github-stat-value">
                    {status === 'ready' ? <CountUp end={s.value || 0} duration={1.6} /> : '—'}
                  </div>
                  <div className="github-stat-label">{s.label}</div>
                </motion.div>
              ))}
            </div>

            {languages.length > 0 && (
              <div className="github-languages">
                {languages.map((l) => (
                  <span key={l.name} className="tag">{l.name}</span>
                ))}
              </div>
            )}

            <div className="github-repos">
              {(status === 'loading' ? Array.from({ length: 4 }) : repos.slice(0, 6)).map((r, i) => (
                <motion.a
                  key={r?.id || i}
                  href={r?.html_url || `https://github.com/${GITHUB_USERNAME}`}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-card github-repo-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  data-cursor-hover
                >
                  <h4>{r?.name || 'Loading repository…'}</h4>
                  <p>{r?.description || 'No description provided.'}</p>
                  <div className="github-repo-meta">
                    {r?.language && <span className="tag">{r.language}</span>}
                    <span className="github-repo-stars"><FaStar /> {r?.stargazers_count ?? 0}</span>
                  </div>
                </motion.a>
              ))}
            </div>
          </>
        )}

        <a
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline github-cta"
          data-cursor-hover
        >
          <FaGithub /> View Full Profile
        </a>
      </div>
    </section>
  )
}
