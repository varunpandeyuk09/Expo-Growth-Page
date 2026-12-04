import { Calendar, Briefcase, Users, TrendingUp, Repeat, Layers, Globe, DollarSign } from 'lucide-react'

// Single source of truth for all achievement stats.
// Home page shows entries with showOnHome: true; About page shows every entry.
export const achievements = [
  { id: '1', numericEnd: 6, suffix: '+', label: 'Years of Experience', icon: Calendar, showOnHome: true },
  { id: '2', numericEnd: 1000, suffix: '+', label: 'A/B Tests Conducted', icon: Briefcase, showOnHome: true },
  { id: '3', numericEnd: 20, suffix: '+', label: 'Happy Clients', icon: Users, showOnHome: true },
  { id: '4', numericEnd: 85, suffix: '%', label: 'Average Conversion Lift', icon: TrendingUp, showOnHome: true },
  { id: '5', numericEnd: 99, suffix: '%', label: 'Client Retention', icon: Repeat, showOnHome: false },
  { id: '6', numericEnd: 5000, suffix: '+', label: 'Variations Built', icon: Layers, showOnHome: false },
  { id: '7', numericEnd: 10, suffix: '+', label: 'Industries Served', icon: Globe, showOnHome: false },
  { id: '8', numericEnd: 50, suffix: 'M+', label: 'Revenue Unlocked ($)', icon: DollarSign, showOnHome: false },
]
