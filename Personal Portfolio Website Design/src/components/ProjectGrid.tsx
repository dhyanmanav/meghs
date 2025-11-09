import { motion } from 'motion/react';
import { Project } from '../types/portfolio';

interface ProjectGridProps {
  projects: Project[];
  onProjectClick: (project: Project) => void;
}

export function ProjectGrid({ projects, onProjectClick }: ProjectGridProps) {
  return (
    <div className="pb-4">
      <div className="max-w-2xl mx-auto px-1">
        <div className="grid grid-cols-3 gap-2">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 0.98, rotate: 1 }}
              whileTap={{ scale: 0.95 }}
              className="aspect-square bg-gradient-to-br from-pink-100 to-purple-100 cursor-pointer relative overflow-hidden rounded-lg border-2 border-white shadow-sm hover:shadow-xl transition-all"
              onClick={() => onProjectClick(project)}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
                loading="lazy"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 hover:opacity-100 transition-all duration-300 flex items-end justify-center p-3">
                <div className="text-white text-center">
                  <p className="text-xs font-semibold drop-shadow-lg">{project.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
