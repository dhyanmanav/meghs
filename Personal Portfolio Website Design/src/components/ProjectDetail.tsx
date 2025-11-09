import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Calendar } from 'lucide-react';
import { Project } from '../types/portfolio';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import profileImage from 'figma:asset/1675c452dae3250e5566129354cdbdee592c1e5e.png';

interface ProjectDetailProps {
  project: Project | null;
  profileName: string;
  onClose: () => void;
}

export function ProjectDetail({ project, profileName, onClose }: ProjectDetailProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.8, y: 50 }}
          transition={{ type: 'spring', damping: 25 }}
          className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-auto shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 bg-white z-10 border-b border-pink-200 p-4 flex items-center justify-between rounded-t-xl">
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10 ring-2 ring-pink-400">
                <AvatarImage src={profileImage} className="object-cover object-center" />
                <AvatarFallback>MH</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-sm">{profileName}</p>
                <p className="text-xs text-gray-500">{project.date}</p>
              </div>
            </div>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="p-1 hover:bg-gray-100 rounded-full"
            >
              <X size={24} />
            </motion.button>
          </div>

          {/* Image */}
          <div className="w-full aspect-square bg-gray-100">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="p-4 space-y-4">
            <div>
              <h2 className="font-semibold text-lg mb-2">{project.title}</h2>
              <p className="text-sm text-gray-700">{project.detailedDescription}</p>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm font-semibold text-gray-600">Skills Used:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool, index) => (
                  <motion.div
                    key={tool}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                      {tool}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm font-semibold text-gray-600">Role:</span>
              </div>
              <Badge variant="outline" className="border-pink-500 text-pink-700">
                {project.role}
              </Badge>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar size={16} />
              <span>{project.date}</span>
            </div>

            {project.link && (
              <Button
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                onClick={() => window.open(project.link, '_blank')}
              >
                <ExternalLink size={16} className="mr-2" />
                View Project
              </Button>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
