import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  useProfileSettings,
  profileStats,
  menuItems,
  defaultUserProfile,
  dietaryPreferences,
  appVersion,
  ProfileHeader,
  ProfileCard,
  StatsGrid,
  DietaryPreferences,
  SettingsMenu,
  LogoutButton,
  AppVersion,
} from '../../features/profile';

export default function ProfileScreen() {
  const {
    notificationsEnabled,
    setNotificationsEnabled,
    handleMenuPress,
    handleLogout,
    handleEditImage,
  } = useProfileSettings();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <ProfileHeader />

        <ProfileCard 
          userProfile={defaultUserProfile}
          onEditImage={handleEditImage}
        />

        <StatsGrid stats={profileStats} />

        <DietaryPreferences preferences={dietaryPreferences} />

        <SettingsMenu 
          menuItems={menuItems}
          notificationsEnabled={notificationsEnabled}
          onNotificationsChange={setNotificationsEnabled}
          onMenuPress={handleMenuPress}
        />

        <LogoutButton onLogout={handleLogout} />

        <AppVersion version={appVersion} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
});