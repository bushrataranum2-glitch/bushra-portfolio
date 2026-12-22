import { useEffect, useState } from 'react'
import { isServiceUnavailable, listPublished, mediaUrl } from '../lib/portfolioApi'
import { projects as fallbackProjects, certificates as fallbackCertificates, internshipsList as fallbackInternships } from '../data/portfolioData'

const fallback = { projects: fallbackProjects, certificates: fallbackCertificates.featured, internships: fallbackInternships }

export const usePortfolioData = (type) => {
  const [state, setState] = useState({ data: fallback[type] || [], loading: true, error: '' })

  useEffect(() => {
    let active = true
    listPublished(type).then((rows) => {
      if (!active) return
      const data = rows.map((row) => type === 'projects'
        ? { ...row, techTags: row.tech_tags || [], links: { github: row.github_url, demo: row.demo_url, frontendDemo: row.frontend_demo_url, backendApi: row.backend_api_url }, image: mediaUrl('project-images', row.image_path) }
        : type === 'certificates'
          ? { ...row, name: row.title, issuer: row.issuer || '', image: mediaUrl('certificate-files', row.image_path) }
          : { ...row, tech: row.technologies || [], skills: row.skills || [] })
      setState({ data, loading: false, error: '' })
    }).catch((error) => {
      if (!active) return
      setState(isServiceUnavailable(error) ? { data: fallback[type] || [], loading: false, error: '' } : { data: [], loading: false, error: error.message || 'Unable to load content.' })
    })
    return () => { active = false }
  }, [type])

  return state
}
