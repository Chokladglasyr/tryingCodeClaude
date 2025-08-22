export interface SkillCategory {
  title: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vue.js']
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Python', 'Express.js', 'PostgreSQL', 'MongoDB']
  },
  {
    title: 'Tools & Other',
    skills: ['Git', 'Docker', 'AWS', 'Vercel', 'Figma']
  }
]