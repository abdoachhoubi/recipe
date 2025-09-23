import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Recipe } from '../types';

interface InstructionsListProps {
  recipe: Recipe;
  currentStep: number;
  onCompleteStep: (step: number) => void;
}

export default function InstructionsList({ recipe, currentStep, onCompleteStep }: InstructionsListProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Instructions</Text>
      <View style={styles.instructionsList}>
        {recipe.instructions.map((instruction) => (
          <View 
            key={instruction.step} 
            style={[
              styles.instructionItem,
              currentStep === instruction.step && styles.instructionItemActive
            ]}
          >
            <View style={styles.instructionHeader}>
              <View style={[
                styles.stepNumber,
                currentStep === instruction.step && styles.stepNumberActive
              ]}>
                <Text style={[
                  styles.stepText,
                  currentStep === instruction.step && styles.stepTextActive
                ]}>
                  {instruction.step}
                </Text>
              </View>
              <View style={styles.instructionContent}>
                <Text style={styles.instructionTitle}>{instruction.title}</Text>
                <Text style={styles.instructionText}>{instruction.text}</Text>
                <Text style={styles.instructionDuration}>⏱ {instruction.duration}</Text>
              </View>
            </View>
            <Image 
              source={{ uri: instruction.image }} 
              style={styles.instructionImage} 
            />
            <TouchableOpacity 
              style={styles.stepCompleteButton}
              onPress={() => onCompleteStep(instruction.step)}
            >
              <Text style={styles.stepCompleteText}>
                {currentStep === instruction.step ? 'Mark as Complete' : 'Completed ✓'}
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 20,
  },
  instructionsList: {
    gap: 24,
  },
  instructionItem: {
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    padding: 20,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  instructionItemActive: {
    backgroundColor: '#F0F9FF',
    borderColor: '#0EA5E9',
  },
  instructionHeader: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  stepNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  stepNumberActive: {
    backgroundColor: '#0EA5E9',
    borderColor: '#0EA5E9',
  },
  stepText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#64748B',
  },
  stepTextActive: {
    color: '#FFFFFF',
  },
  instructionContent: {
    flex: 1,
  },
  instructionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
    lineHeight: 24,
  },
  instructionText: {
    fontSize: 15,
    color: '#64748B',
    lineHeight: 22,
    marginBottom: 8,
  },
  instructionDuration: {
    fontSize: 13,
    color: '#94A3B8',
    fontWeight: '500',
  },
  instructionImage: {
    width: '100%',
    height: 160,
    borderRadius: 12,
    marginBottom: 16,
  },
  stepCompleteButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  stepCompleteText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '600',
  },
});