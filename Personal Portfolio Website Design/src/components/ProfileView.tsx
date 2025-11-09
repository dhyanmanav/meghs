import { motion } from 'motion/react';
import { Mail, Phone, Github, Linkedin, Globe, MapPin, GraduationCap, Code, Award } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Education, Skill } from '../types/portfolio';

interface ProfileViewProps {
  profile: {
    name: string;
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    portfolio: string;
    location: string;
    objective: string;
  };
  education: Education[];
  skills: Skill[];
  coursework: string[];
}

export function ProfileView({ profile, education, skills, coursework }: ProfileViewProps) {
  const contactLinks = [
    { icon: Mail, label: 'Email', value: profile.email, link: `mailto:${profile.email}` },
    { icon: Phone, label: 'Phone', value: profile.phone, link: `tel:${profile.phone}` },
    { icon: Github, label: 'GitHub', value: 'github.com/meghanahj', link: profile.github },
    { icon: Linkedin, label: 'LinkedIn', value: 'LinkedIn Profile', link: profile.linkedin },
    { icon: Globe, label: 'Portfolio', value: 'meghanahj.github.io', link: profile.portfolio },
  ];

  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill.name);
    return acc;
  }, {} as Record<string, string[]>);

  return (
    <div className="min-h-screen pb-24 pt-4" style={{ background: 'linear-gradient(to bottom, #fef1f5, #fce4ec)' }}>
      <div className="max-w-2xl mx-auto px-4 space-y-6">
        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/80 backdrop-blur-sm rounded-lg p-5 shadow-md border border-pink-200"
        >
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Mail size={20} className="text-blue-500" />
            Contact Information
          </h2>
          <div className="space-y-3">
            {contactLinks.map((contact, index) => {
              const Icon = contact.icon;
              return (
                <motion.div
                  key={contact.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-sm h-auto py-3"
                    onClick={() => window.open(contact.link, '_blank')}
                  >
                    <Icon size={16} className="mr-3 text-gray-600" />
                    <div className="text-left">
                      <div className="text-xs text-gray-500">{contact.label}</div>
                      <div className="text-blue-600">{contact.value}</div>
                    </div>
                  </Button>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Career Objective */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/80 backdrop-blur-sm rounded-lg p-5 shadow-md border border-pink-200"
        >
          <h2 className="font-semibold mb-3 flex items-center gap-2">
            <Award size={20} className="text-purple-500" />
            Career Objective
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed">{profile.objective}</p>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/80 backdrop-blur-sm rounded-lg p-5 shadow-md border border-pink-200"
        >
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <GraduationCap size={20} className="text-green-500" />
            Education
          </h2>
          <div className="space-y-4">
            {education.map((edu, index) => (
              <div key={index}>
                <h3 className="font-semibold text-sm">{edu.institution}</h3>
                <p className="text-sm text-gray-600">{edu.degree}</p>
                <div className="flex items-center gap-3 mt-1">
                  <Badge variant="secondary" className="text-xs">{edu.grade}</Badge>
                  <span className="text-xs text-gray-500">{edu.duration}</span>
                </div>
                <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
                  <MapPin size={12} />
                  {edu.location}
                </div>
                {index < education.length - 1 && <Separator className="mt-4" />}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/80 backdrop-blur-sm rounded-lg p-5 shadow-md border border-pink-200"
        >
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Code size={20} className="text-orange-500" />
            Technical Skills
          </h2>
          <div className="space-y-4">
            {Object.entries(groupedSkills).map(([category, skillList]) => (
              <div key={category}>
                <h3 className="text-sm font-semibold text-gray-600 mb-2">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillList.map((skill) => (
                    <Badge key={skill} variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Coursework */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/80 backdrop-blur-sm rounded-lg p-5 shadow-md border border-pink-200"
        >
          <h2 className="font-semibold mb-4">Relevant Coursework</h2>
          <div className="grid grid-cols-2 gap-2">
            {coursework.map((course, index) => (
              <motion.div
                key={course}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.03 }}
                className="text-sm bg-gray-50 px-3 py-2 rounded-md border border-gray-200"
              >
                {course}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
