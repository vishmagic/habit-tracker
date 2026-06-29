// Habit visualization page
import React, { useState } from 'react';
import { Layout } from '@/ui/layouts/Layout';
import { useHabits } from '@/hooks/useHabits';
import { Button } from '@/ui/components/common/Button';
import VisualizationPageComponent from '@/ui/pages/VisualizationPage';
import Link from 'next/link';
import { ROUTES } from '@/infrastructure/router/navigation';
import { Habit } from '@/domain/habits/models/Habit';

const VisualizationPage = () => {
  const { 
    habits, 
    getHabitCompletions,
    getHabitStreak
  } = useHabits();
  
  // State for selected habit
  const [selectedHabitId, setSelectedHabitId] = useState<string | null>(
    habits.length > 0 ? habits[0].id : null
  );
  
  // Get selected habit
  const selectedHabit = selectedHabitId 
    ? habits.find((h: Habit) => h.id === selectedHabitId) 
    : null;
  
  // Get completions for selected habit
  const habitCompletions = selectedHabitId 
    ? getHabitCompletions(selectedHabitId)
    : [];
  
  // Get streak for selected habit
  const habitStreak = selectedHabitId 
    ? getHabitStreak(selectedHabitId)
    : null;
  
  // Handle habit selection
  const handleSelectHabit = (habitId: string) => {
    setSelectedHabitId(habitId);
  };
  
  return (
    <Layout title="Habit Visualizations">
      {habits.length > 0 ? (
        <VisualizationPageComponent
          selectedHabit={selectedHabit}
          habitCompletions={habitCompletions}
          habitStreak={habitStreak}
          onSelectHabit={handleSelectHabit}
          habits={habits}
        />
      ) : (
        <div className="text-center py-12">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No habits yet</h3>
          <p className="mt-1 text-sm text-gray-500">
            Create a habit to start tracking your progress.
          </p>
          <div className="mt-6">
            <Link href={ROUTES.HABITS}>
              <Button>
                Create a habit
              </Button>
            </Link>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default VisualizationPage;