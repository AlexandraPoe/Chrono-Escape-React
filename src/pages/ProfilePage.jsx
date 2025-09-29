import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  PageContainer,
  PageHeader,
  PageTitle,
  ProfileInterface,
  ProfileCard,
  ProfileAvatar,
  ProfileInfo,
  ProfileName,
  ProfileStats,
  StatItem,
  AchievementsSection,
  AchievementCard,
  ProgressSection,
  ProgressItem,
  ProgressBar,
  SettingsSection,
  SettingItem,
  SettingLabel,
  SettingControl
} from '../styles/pages/ProfilePage.styles';
import { FaTrophy, FaBook, FaComments, FaGlasses, FaChartNetwork } from 'react-icons/fa';

const ProfilePage = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [soundEffects, setSoundEffects] = useState(false);
  
  const achievements = [
    { id: 1, icon: <FaTrophy />, title: 'History Explorer', description: 'Completed 10 primary source explorations', unlocked: true },
    { id: 2, icon: <FaBook />, title: 'Master Debater', description: 'Won 5 historical debates', unlocked: true },
    { id: 3, icon: <FaGlasses />, title: 'Perspective Shifter', description: 'Used all historical lenses on 3 artifacts', unlocked: false },
    { id: 4, icon: <FaChartNetwork />, title: 'Pattern Finder', description: 'Identified 10 historical patterns', unlocked: false }
  ];
  
  const progressItems = [
    { id: 1, title: 'Primary Source Explorations', progress: 65 },
    { id: 2, title: 'Debate Simulations', progress: 40 },
    { id: 3, title: 'Historical Lens Analysis', progress: 25 },
    { id: 4, title: 'Pattern Identification', progress: 50 }
  ];
  
  const handleToggleNotifications = () => {
    setNotifications(!notifications);
  };
  
  const handleToggleDarkMode = () => {
    setDarkMode(!darkMode);
  };
  
  const handleToggleSoundEffects = () => {
    setSoundEffects(!soundEffects);
  };

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>User Profile</PageTitle>
      </PageHeader>
      
      <ProfileInterface>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <ProfileCard>
            <ProfileAvatar>
              <div className="avatar-image" />
            </ProfileAvatar>
            
            <ProfileInfo>
              <ProfileName>Time Traveler</ProfileName>
              <p className="profile-level">Level 12 Historian</p>
              
              <ProfileStats>
                <StatItem>
                  <span className="stat-value">24</span>
                  <span className="stat-label">Explorations</span>
                </StatItem>
                <StatItem>
                  <span className="stat-value">8</span>
                  <span className="stat-label">Debates</span>
                </StatItem>
                <StatItem>
                  <span className="stat-value">15</span>
                  <span className="stat-label">Artifacts</span>
                </StatItem>
              </ProfileStats>
            </ProfileInfo>
          </ProfileCard>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <AchievementsSection>
            <h3>Achievements</h3>
            <div className="achievements-grid">
              {achievements.map((achievement) => (
                <AchievementCard 
                  key={achievement.id}
                  className={achievement.unlocked ? 'unlocked' : 'locked'}
                >
                  <div className="achievement-icon">
                    {achievement.icon}
                  </div>
                  <div className="achievement-info">
                    <h4>{achievement.title}</h4>
                    <p>{achievement.description}</p>
                  </div>
                  {!achievement.unlocked && (
                    <div className="locked-overlay">
                      <span>Locked</span>
                    </div>
                  )}
                </AchievementCard>
              ))}
            </div>
          </AchievementsSection>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <ProgressSection>
            <h3>Learning Progress</h3>
            
            {progressItems.map((item) => (
              <ProgressItem key={item.id}>
                <div className="progress-header">
                  <span className="progress-title">{item.title}</span>
                  <span className="progress-percentage">{item.progress}%</span>
                </div>
                <ProgressBar>
                  <div 
                    className="progress-fill"
                    style={{ width: `${item.progress}%` }}
                  />
                </ProgressBar>
              </ProgressItem>
            ))}
          </ProgressSection>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <SettingsSection>
            <h3>Settings</h3>
            
            <SettingItem>
              <SettingLabel>Notifications</SettingLabel>
              <SettingControl 
                className={notifications ? 'active' : ''}
                onClick={handleToggleNotifications}
              >
                <div className="toggle-switch" />
              </SettingControl>
            </SettingItem>
            
            <SettingItem>
              <SettingLabel>Dark Mode</SettingLabel>
              <SettingControl 
                className={darkMode ? 'active' : ''}
                onClick={handleToggleDarkMode}
              >
                <div className="toggle-switch" />
              </SettingControl>
            </SettingItem>
            
            <SettingItem>
              <SettingLabel>Sound Effects</SettingLabel>
              <SettingControl 
                className={soundEffects ? 'active' : ''}
                onClick={handleToggleSoundEffects}
              >
                <div className="toggle-switch" />
              </SettingControl>
            </SettingItem>
          </SettingsSection>
        </motion.div>
      </ProfileInterface>
    </PageContainer>
  );
};

export default ProfilePage;
