import styled from 'styled-components';

export const PageContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
`;

export const PageHeader = styled.header`
  text-align: center;
  margin-bottom: 3rem;
`;

export const PageTitle = styled.h1`
  font-family: var(--font-heading);
  color: var(--accent-gold);
  font-size: 2.5rem;
  position: relative;
  display: inline-block;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    width: 100%;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--accent-gold), transparent);
  }
`;

export const ProfileInterface = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ProfileCard = styled.div`
  background-color: var(--primary-medium);
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  border: 1px solid var(--accent-brass);
  display: flex;
  align-items: center;
  gap: 2rem;
  
  @media (max-width: 576px) {
    flex-direction: column;
    text-align: center;
  }
`;

export const ProfileAvatar = styled.div`
  .avatar-image {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    border: 3px solid var(--accent-brass);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
    background-image: url('/src/assets/profile-avatar.jpg');
    background-size: cover;
    background-position: center;
    background-color: var(--primary-dark);
  }
`;

export const ProfileInfo = styled.div`
  flex: 1;
  
  .profile-level {
    color: var(--accent-gold);
    font-size: 1.1rem;
    margin-bottom: 1rem;
    font-family: var(--font-subheading);
  }
`;

export const ProfileName = styled.h3`
  font-family: var(--font-heading);
  color: var(--accent-gold);
  font-size: 1.8rem;
  margin-bottom: 0.5rem;
`;

export const ProfileStats = styled.div`
  display: flex;
  gap: 1.5rem;
  
  @media (max-width: 576px) {
    justify-content: center;
  }
`;

export const StatItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  
  .stat-value {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--text-light);
  }
  
  .stat-label {
    font-size: 0.8rem;
    color: var(--text-light);
    opacity: 0.7;
  }
`;

export const AchievementsSection = styled.div`
  background-color: var(--primary-medium);
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  border: 1px solid var(--accent-brass);
  
  h3 {
    font-family: var(--font-heading);
    color: var(--accent-gold);
    margin-bottom: 1.5rem;
    font-size: 1.5rem;
    text-align: center;
  }
  
  .achievements-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1rem;
  }
`;

export const AchievementCard = styled.div`
  background-color: var(--primary-dark);
  padding: 1.5rem;
  border-radius: 5px;
  border: 1px solid var(--accent-brass);
  position: relative;
  overflow: hidden;
  
  &.unlocked {
    .achievement-icon {
      color: var(--accent-gold);
    }
  }
  
  &.locked {
    opacity: 0.7;
    
    .achievement-icon {
      color: var(--text-light);
    }
  }
  
  .achievement-icon {
    font-size: 2rem;
    margin-bottom: 1rem;
    text-align: center;
  }
  
  .achievement-info {
    h4 {
      font-family: var(--font-subheading);
      color: var(--accent-gold);
      margin-bottom: 0.5rem;
      font-size: 1.1rem;
      text-align: center;
    }
    
    p {
      font-size: 0.9rem;
      text-align: center;
    }
  }
  
  .locked-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    
    span {
      background-color: var(--primary-dark);
      color: var(--text-light);
      padding: 0.3rem 1rem;
      border-radius: 20px;
      font-size: 0.8rem;
      border: 1px solid var(--accent-brass);
    }
  }
`;

export const ProgressSection = styled.div`
  background-color: var(--primary-medium);
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  border: 1px solid var(--accent-brass);
  
  h3 {
    font-family: var(--font-heading);
    color: var(--accent-gold);
    margin-bottom: 1.5rem;
    font-size: 1.5rem;
    text-align: center;
  }
`;

export const ProgressItem = styled.div`
  margin-bottom: 1.5rem;
  
  .progress-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.5rem;
  }
  
  .progress-title {
    font-weight: 500;
  }
  
  .progress-percentage {
    color: var(--accent-gold);
  }
`;

export const ProgressBar = styled.div`
  height: 10px;
  background-color: var(--primary-dark);
  border-radius: 5px;
  overflow: hidden;
  
  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--accent-brass), var(--accent-gold));
    border-radius: 5px;
    transition: width 0.5s ease;
  }
`;

export const SettingsSection = styled.div`
  background-color: var(--primary-medium);
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  border: 1px solid var(--accent-brass);
  
  h3 {
    font-family: var(--font-heading);
    color: var(--accent-gold);
    margin-bottom: 1.5rem;
    font-size: 1.5rem;
    text-align: center;
  }
`;

export const SettingItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
  border-bottom: 1px solid var(--primary-light);
  
  &:last-child {
    border-bottom: none;
  }
`;

export const SettingLabel = styled.div`
  font-weight: 500;
`;

export const SettingControl = styled.div`
  width: 50px;
  height: 24px;
  background-color: var(--primary-dark);
  border-radius: 12px;
  position: relative;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &.active {
    background-color: var(--accent-gold);
  }
  
  .toggle-switch {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background-color: var(--text-light);
    transition: all 0.3s ease;
  }
  
  &.active .toggle-switch {
    left: calc(100% - 22px);
  }
`;
