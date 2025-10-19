// app/projects/[slug]/page.tsx

import Link from 'next/link';
import { projectsData, Project } from '../../../data/projects'; // Adjust path to data file

// Define the shape of the route parameters
interface ProjectDetailPageProps {
  params: {
    slug: string;
  };
}

// NOTE: All pages in the App Router are Server Components by default.
const ProjectDetailPage = ({ params }: ProjectDetailPageProps) => {
  const { slug } = params;

  // 1. Find the project data based on the URL slug
  const project = projectsData.find((p: Project) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#F5EEDF] text-black p-24 text-center">
        <h1 className="text-4xl font-extrabold">404 - Project Not Found</h1>
        <p className="mt-4">The case study you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/" className="mt-6 inline-block text-blue-600 underline">Go back to the homepage</Link>
      </div>
    );
  }

  // 2. Render the Project Details
  return (
    <div className="min-h-screen bg-[#F5EEDF] text-black p-8 md:p-24">
      
      {/* Back button */}
      <Link href="/" className="text-xl font-semibold mb-8 inline-block border-b-2 border-black">
        &larr; Back to Portfolio
      </Link>
      
      <div className="max-w-4xl mx-auto border-4 border-black p-8 bg-white shadow-xl">
        <h1 className="text-5xl font-extrabold mb-3">{project.title}</h1>
        <span className="text-lg font-semibold text-gray-600">{project.category} Case Study</span>
        
        <div className="mt-8 relative h-96 w-full bg-gray-200 border border-gray-400 mb-8">
            {/* Here you would put the full-size image, screenshots, diagrams, etc. */}
            [Project Images/Diagrams Here]
        </div>

        <h2 className="text-3xl font-bold mb-4 border-b pb-2">Project Overview</h2>
        <p className="text-lg leading-relaxed">{project.description}</p>
        
        {/* You would add more detailed sections here: Challenge, Solution, Tech Stack */}
        
      </div>
    </div>
  );
};

export default ProjectDetailPage;