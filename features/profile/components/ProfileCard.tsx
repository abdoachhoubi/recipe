import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { User } from 'lucide-react-native';
import { UserProfile } from '../types';

interface ProfileCardProps {
  userProfile: UserProfile;
  onEditImage: () => void;
}

export default function ProfileCard({ userProfile, onEditImage }: ProfileCardProps) {
  return (
    <View style={styles.profileCard}>
      <View style={styles.profileImageContainer}>
        <Image 
          source={{ uri: userProfile.profileImage }}
          style={styles.profileImage}
        />
        <TouchableOpacity style={styles.editImageButton} onPress={onEditImage}>
          <User size={16} color="#FFFFFF" strokeWidth={2} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.profileInfo}>
        <Text style={styles.profileName}>{userProfile.name}</Text>
        <Text style={styles.profileEmail}>{userProfile.email}</Text>
        <Text style={styles.profileJoined}>{userProfile.joinDate}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    backgroundColor: '#F8FAFC',
    marginHorizontal: 24,
    borderRadius: 20,
    padding: 24,
    marginBottom: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  profileImageContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  editImageButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 8,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  profileInfo: {
    alignItems: 'center',
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 4,
  },
  profileJoined: {
    fontSize: 12,
    color: '#94A3B8',
  },
});