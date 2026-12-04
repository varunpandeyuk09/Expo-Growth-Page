export interface Service {
  id: string
  title: string
  description: string
  icon: string
  slug: string
}

export interface Project {
  id: string
  title: string
  category: string
  industry: string
  tech: string
  description: string
  image: string
}

export interface Article {
  id: string
  title: string
  slug: string
  category: string
  date: string
  excerpt: string
  image: string
  readTime: string
  content: string
  author: { name: string; title: string; avatar: string }
  tags: string[]
}

export interface Testimonial {
  id: string
  quote: string
  author: string
  title: string
  initials: string
  rating: number
}

export interface FAQItem {
  id: string
  question: string
  answer: string
}

export interface Industry {
  id: string
  name: string
  icon: string
}

export interface ProcessStep {
  id: string
  number: string
  title: string
  description: string
}

export interface TeamMember {
  id: string
  name: string
  title: string
  bio: string
  avatar: string
  initials: string
}

export interface CompanyValue {
  id: string
  title: string
  description: string
  icon: string
}

export interface Achievement {
  id: string
  number: string
  numericEnd: number
  suffix: string
  label: string
}

export interface TimelineItem {
  year: string
  title: string
  description: string
  highlight?: boolean
}

export interface WorkingModel {
  id: string
  title: string
  description: string
  icon: string
  features: string[]
  cta: string
  badge?: string
}

export interface NavLink {
  label: string
  href: string
  dropdown?: { label: string; href: string }[]
}
