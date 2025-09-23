import { useState } from 'react';

export const useRecipeState = (initialServings: number = 4) => {
  const [servings, setServings] = useState(initialServings);
  const [showNutrition, setShowNutrition] = useState(false);
  const [checkedIngredients, setCheckedIngredients] = useState<number[]>([]);
  const [currentStep, setCurrentStep] = useState(1);

  const adjustAmount = (amount: string, originalServings: number, newServings: number) => {
    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount)) return amount;
    
    const adjustedAmount = (numericAmount * newServings) / originalServings;
    return adjustedAmount % 1 === 0 ? adjustedAmount.toString() : adjustedAmount.toFixed(1);
  };

  const toggleIngredient = (index: number) => {
    setCheckedIngredients(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const addToShoppingList = () => {
    // In a real app, this would add ingredients to shopping list
    console.log('Added to shopping list');
  };

  const incrementServings = () => setServings(prev => prev + 1);
  const decrementServings = () => setServings(prev => Math.max(1, prev - 1));

  const toggleNutrition = () => setShowNutrition(prev => !prev);

  const completeStep = (step: number) => setCurrentStep(step + 1);

  return {
    servings,
    showNutrition,
    checkedIngredients,
    currentStep,
    adjustAmount,
    toggleIngredient,
    addToShoppingList,
    incrementServings,
    decrementServings,
    toggleNutrition,
    completeStep,
  };
};