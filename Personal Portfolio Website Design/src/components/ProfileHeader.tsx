import { motion } from 'motion/react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Mail, MapPin } from 'lucide-react';
import profileImage from 'figma:asset/1675c452dae3250e5566129354cdbdee592c1e5e.png';

interface ProfileHeaderProps {
  name: string;
  bio: string;
  location: string;
  email: string;
  stats: {
    projects: number;
    clients: number;
    awards: number;
  };
  onEmailClick: () => void;
}

export function ProfileHeader({ name, bio, location, email, stats, onEmailClick }: ProfileHeaderProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-4 py-4 bg-white/90 backdrop-blur-sm border-b border-pink-100"
    >
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-8 mb-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Avatar className="w-28 h-28 ring-4 ring-pink-400 ring-offset-4 ring-offset-white">
              <AvatarImage src={profileImage} className="object-cover object-center" />
              <AvatarFallback>MH</AvatarFallback>
            </Avatar>
          </motion.div>
          
          <div className="flex-1 flex justify-around">
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="text-center cursor-pointer"
            >
              <div className="font-semibold">{stats.projects}</div>
              <div className="text-gray-500 text-sm">Projects</div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="text-center cursor-pointer"
            >
              <div className="font-semibold">{stats.clients}</div>
              <div className="text-gray-500 text-sm">Clients</div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="text-center cursor-pointer"
            >
              <div className="font-semibold">{stats.awards}</div>
              <div className="text-gray-500 text-sm">Awards</div>
            </motion.div>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <p className="font-semibold">{name}</p>
          <p className="text-sm">{bio}</p>
          <div className="flex items-center gap-1 text-sm text-gray-600">
            <MapPin size={14} />
            <span>{location}</span>
          </div>
        </div>

        <div className="flex gap-2">
          <Button 
            onClick={onEmailClick}
            className="flex-1 bg-blue-500 hover:bg-blue-600"
          >
            <Mail size={16} className="mr-2" />
            Contact
          </Button>
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={() => window.open(email, '_blank')}
          >
            Message
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
