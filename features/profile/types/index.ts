import { LucideIcon } from 'lucide-react-native';

export interface ProfileStat {
  label: string;
  value: string;
  icon: LucideIcon;
  color: string;
}

export interface MenuItem {
  id: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  hasSwitch: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  joinDate: string;
  profileImage: string;
}

export interface DietaryPreference {
  id: string;
  name: string;
  emoji: string;
}