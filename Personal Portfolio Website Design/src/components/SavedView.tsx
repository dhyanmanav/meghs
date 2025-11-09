import { motion } from 'motion/react';
import { ExternalLink, Award } from 'lucide-react';
import { Certificate } from '../types/portfolio';
import { Badge } from './ui/badge';

interface SavedViewProps {
  certificates: Certificate[];
}

export function SavedView({ certificates }: SavedViewProps) {
  return (
    <div className="min-h-screen pb-24 pt-4" style={{ background: 'linear-gradient(to bottom, #fef1f5, #ffffff)' }}>
      <div className="max-w-2xl mx-auto px-4">
        <div className="flex items-center gap-2 mb-6">
          <Award className="text-pink-500" size={24} />
          <h2 className="text-xl font-semibold">Certifications & Achievements</h2>
        </div>

        <div className="space-y-4">
          {certificates.map((cert, index) => (
            <motion.a
              key={cert.id}
              href={cert.link || '#'}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white border border-pink-200 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all block cursor-pointer hover:border-pink-400"
            >
              <div className="flex gap-4 p-4">
                <div className="w-24 h-24 flex-shrink-0 bg-gradient-to-br from-pink-100 to-purple-100 rounded-lg overflow-hidden ring-2 ring-pink-200 ring-offset-2">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1 space-y-2">
                  <h3 className="font-semibold text-gray-800">{cert.title}</h3>
                  <p className="text-sm text-gray-600">{cert.issuer}</p>
                  <Badge variant="outline" className="text-xs bg-pink-50 border-pink-300 text-pink-700">
                    {cert.date}
                  </Badge>
                  
                  <div className="text-blue-500 text-sm flex items-center gap-1 hover:underline mt-2">
                    <ExternalLink size={14} />
                    <span>View Certificate</span>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 p-6 bg-white/80 backdrop-blur-sm rounded-lg border border-pink-300 shadow-md"
        >
          <h3 className="font-semibold mb-3 flex items-center gap-2 text-pink-700">
            <Award size={20} className="text-pink-600" />
            Leadership Experience
          </h3>
          <div className="space-y-2">
            <p className="text-sm"><span className="font-semibold">Role:</span> IT Virtuoso Club Co-ordinator</p>
            <p className="text-sm"><span className="font-semibold">Organization:</span> Global Academy Of Technology</p>
            <p className="text-sm"><span className="font-semibold">Duration:</span> Sept 2024 - Present</p>
            <p className="text-sm text-gray-700 mt-3">
              Serve as the Cultural Coordinator, organizing and overseeing cultural activities and events
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
