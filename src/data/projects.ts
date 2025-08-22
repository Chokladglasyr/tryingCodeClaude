export interface Project {
  id: string
  title: string
  description: string
  image: string
  technologies: string[]
  liveUrl?: string
  githubUrl?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'A full-featured e-commerce platform with user authentication, payment processing, and admin dashboard.',
    image: '/images/ecommerce.jpg', // Add your images to public/images/
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    liveUrl: 'https://your-demo.com',
    githubUrl: 'https://github.com/yourusername/project',
    featured: true
  },
  {
    id: '2',
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates and team collaboration features.',
    image: '/images/taskapp.jpg',
    technologies: ['Next.js', 'TypeScript', 'Socket.io', 'MongoDB'],
    liveUrl: 'https://your-demo.com',
    githubUrl: 'https://github.com/yourusername/project',
    featured: true
  }
]