// Common types used across the application

export interface Project {
  id: number
  title: string
  description: string
  image: string
  tech: string[]
  liveUrl: string
  githubUrl: string
  stars: number
  members: number
  status: 'Active' | 'Beta' | 'Coming Soon'
}

export interface Skill {
  name: string
  icon: string
  progress: number
}

export interface ContactForm {
  name: string
  email: string
  subject: string
  message: string
}

export interface ContactInfo {
  icon: any
  label: string
  value: string
  href: string
}

export interface Stats {
  icon: any
  value: string
  label: string
}

export interface SocialLink {
  name: string
  url: string
}

export interface NavItem {
  name: string
  href: string
}

export interface Company {
  name: string
  icon: string
}