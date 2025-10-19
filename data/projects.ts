import Image from 'next/image';
export interface Project {
  id: number;
  category: 'Fullstack' | 'Frontend' | 'Backend' | 'UI/UX';
  title: string;
  description: string;
  image: string; // URL path to the image
  slug: string; // Link to live demo or GitHub
}

export const projectsData: Project[] = [
  {
    id: 1,
    category: 'Fullstack',
    title: 'E-commerce API Gateway',
    description: 'Built a scalable REST API using Node.js and MongoDB, handling product catalog and user authentication.',
    image: '',
    slug: 'ecommerce-api-gateway',
  },
  {
    id: 2,
    category: 'Frontend',
    title: 'Interactive Dashboard',
    description: 'A responsive React dashboard using Recharts for visualizing real-time metrics and data analytics.',
    image: '/images/dashboard.jpg',
    slug: 'https://demo.dashboard.com',
  },
  {
    id: 3,
    category: 'Fullstack',
    title: 'Personal Blog CMS',
    description: 'Full-stack application with Next.js and PostgreSQL for content creation, editing, and deployment.',
    image: '/images/blog.jpg',
    slug: 'https://myblog.vercel.app',
  },
  {
    id: 4,
    category: 'UI/UX',
    title: 'Figma Design System',
    description: 'Designed a comprehensive component library in Figma for consistent branding across multiple platforms.',
    image: '/images/design-system.png',
    slug: 'https://www.figma.com/file/my-design-system',
  },
  // Add more projects here
];