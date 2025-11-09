import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Header } from './components/Header';
import { ProfileHeader } from './components/ProfileHeader';
import { Stories } from './components/Stories';
import { ProjectGrid } from './components/ProjectGrid';
import { ProjectDetail } from './components/ProjectDetail';
import { BottomNav } from './components/BottomNav';
import { ReelsView } from './components/ReelsView';
import { SavedView } from './components/SavedView';
import { ProfileView } from './components/ProfileView';
import { Footer } from './components/Footer';
import { Project } from './types/portfolio';
import { 
  profile, 
  stats, 
  projects, 
  certificates, 
  education, 
  skills, 
  coursework 
} from './data/portfolioData';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isLiked, setIsLiked] = useState(false);

  const handleEmailClick = () => {
    window.location.href = `mailto:${profile.email}`;
  };

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseDetail = () => {
    setSelectedProject(null);
  };

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #fef1f5 0%, #e3f2fd 50%, #fce4ec 100%)' }}>
      <Header username={profile.handle} isLiked={isLiked} onLikeToggle={() => setIsLiked(!isLiked)} />

      <AnimatePresence mode="wait">
        {activeTab === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.2 }}
          >
            <ProfileHeader
              name={profile.name}
              bio={profile.bio}
              location={profile.location}
              email={profile.email}
              stats={stats}
              onEmailClick={handleEmailClick}
            />
            <Stories projects={projects} onStoryClick={handleProjectClick} />
            <div className="pb-20">
              <ProjectGrid projects={projects} onProjectClick={handleProjectClick} />
            </div>
          </motion.div>
        )}

        {activeTab === 'reels' && (
          <motion.div
            key="reels"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.2 }}
          >
            <ReelsView projects={projects} />
          </motion.div>
        )}

        {activeTab === 'saved' && (
          <motion.div
            key="saved"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.2 }}
          >
            <SavedView certificates={certificates} />
          </motion.div>
        )}

        {activeTab === 'profile' && (
          <motion.div
            key="profile"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.2 }}
          >
            <ProfileView
              profile={profile}
              education={education}
              skills={skills}
              coursework={coursework}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

      {selectedProject && (
        <ProjectDetail
          project={selectedProject}
          profileName={profile.name}
          onClose={handleCloseDetail}
        />
      )}

      <Footer />
    </div>
  );
}
