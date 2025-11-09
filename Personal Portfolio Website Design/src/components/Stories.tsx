import { motion } from 'motion/react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Project } from '../types/portfolio';

interface StoriesProps {
  projects: Project[];
  onStoryClick: (project: Project) => void;
}

export function Stories({ projects, onStoryClick }: StoriesProps) {
  const featuredProjects = projects.filter(p => p.category === 'featured');

  return (
    <div className="bg-white/90 backdrop-blur-sm border-b border-pink-100 py-5 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-2">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center gap-2 cursor-pointer flex-shrink-0"
              onClick={() => onStoryClick(project)}
            >
              <div className="relative w-20 h-20">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[3px]">
                  <div className="w-full h-full rounded-full bg-white p-[3px]">
                    <Avatar className="w-full h-full">
                      <AvatarImage src={project.image} className="object-cover" />
                      <AvatarFallback className="text-lg">{project.title[0]}</AvatarFallback>
                    </Avatar>
                  </div>
                </div>
              </div>
              <span className="text-xs font-medium max-w-[80px] truncate text-gray-700">
                {project.title.split(' ')[0]}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
