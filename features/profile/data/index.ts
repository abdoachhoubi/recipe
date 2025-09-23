import { Heart, BookOpen, ShoppingCart, Settings, Bell, Shield, CircleHelp as HelpCircle } from 'lucide-react-native';
import { ProfileStat, MenuItem, UserProfile, DietaryPreference } from '../types';

export const profileStats: ProfileStat[] = [
  { label: 'Recipes Saved', value: '24', icon: Heart, color: '#EF4444' },
  { label: 'Recipes Cooked', value: '18', icon: BookOpen, color: '#10B981' },
  { label: 'Shopping Lists', value: '3', icon: ShoppingCart, color: '#F59E0B' },
];

export const menuItems: MenuItem[] = [
  { 
    id: 'preferences', 
    title: 'Dietary Preferences', 
    subtitle: 'Manage your dietary restrictions', 
    icon: Settings,
    hasSwitch: false
  },
  { 
    id: 'notifications', 
    title: 'Notifications', 
    subtitle: 'Recipe reminders and updates', 
    icon: Bell,
    hasSwitch: true
  },
  { 
    id: 'privacy', 
    title: 'Privacy Settings', 
    subtitle: 'Control your data sharing', 
    icon: Shield,
    hasSwitch: false
  },
  { 
    id: 'help', 
    title: 'Help & Support', 
    subtitle: 'Get help and contact us', 
    icon: HelpCircle,
    hasSwitch: false
  },
];

export const defaultUserProfile: UserProfile = {
  name: 'John Anderson',
  email: 'john.anderson@email.com',
  joinDate: 'Member since January 2024',
  profileImage: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
};

export const dietaryPreferences: DietaryPreference[] = [
  { id: 'vegetarian', name: 'Vegetarian', emoji: '🥬' },
  { id: 'gluten-free', name: 'Gluten-Free', emoji: '🌾' },
  { id: 'no-nuts', name: 'No Nuts', emoji: '🥜' },
];

export const appVersion = 'Recipe App v1.0.0';