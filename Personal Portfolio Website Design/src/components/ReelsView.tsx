import { motion } from 'motion/react';
import { Play, ExternalLink } from 'lucide-react';
import { Project } from '../types/portfolio';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface ReelsViewProps {
  projects: Project[];
}

export function ReelsView({ projects }: ReelsViewProps) {
  return (
    <div className="bg-black min-h-screen pb-24">
      <div className="max-w-2xl mx-auto">
        <div className="space-y-1">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative h-[600px] bg-gradient-to-br from-gray-900 to-pink-900 rounded-lg overflow-hidden border-4 border-white/20"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/90" />
              
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 + 0.2 }}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              >
                <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center">
                  <Play size={32} className="text-white ml-1" fill="white" />
                </div>
              </motion.div>

              <div className="absolute bottom-0 left-0 right-0 p-4 space-y-3">
                <div>
                  <h3 className="text-white text-lg font-semibold mb-1">{project.title}</h3>
                  <p className="text-white/80 text-sm">{project.description}</p>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {project.tools.slice(0, 3).map((tool) => (
                    <Badge key={tool} className="bg-white/20 text-white border-white/40">
                      {tool}
                    </Badge>
                  ))}
                </div>

                {project.link && (
                  <Button
                    size="sm"
                    className="w-full bg-white text-black hover:bg-gray-200"
                    onClick={() => window.open(project.link, '_blank')}
                  >
                    <ExternalLink size={14} className="mr-2" />
                    View Demo
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
