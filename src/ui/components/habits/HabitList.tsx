import React, { useState } from 'react';
import { Habit } from '@/domain/habits/models/Habit';
import { HabitCard } from './HabitCard';
import { HabitForm } from './HabitForm';
import { Button } from '@/ui/components/common/Button';
import { useHabits } from '@/hooks/useHabits';

interface HabitListProps {
  habits: Habit[];
  title?: string;
  emptyMessage?: string;
  canCreate?: boolean;
}

export const HabitList: React.FC<HabitListProps> = ({
  habits,
  title = 'Your Habits',
  emptyMessage = 'You have no habits yet. Create one to get started!',
  canCreate = true,
}) => {
  const { 
    isHabitCompletedToday, 
    completeHabit, 
    createHabit, 
    updateHabit, 
    deleteHabit,
    getHabitStreak 
  } = useHabits();
  
  // State for showing/hiding the habit form
  const [showForm, setShowForm] = useState(false);
  // State for the habit being edited
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  // State for confirming deletion
  const [habitToDelete, setHabitToDelete] = useState<string | null>(null);
  
  // Handle habit completion
  const handleComplete = (habitId: string) => {
    completeHabit(habitId);
  };
  
  // Handle habit edit
  const handleEdit = (habitId: string) => {
    const habit = habits.find(h => h.id === habitId);
    if (habit) {
      setEditingHabit(habit);
      setShowForm(true);
    }
  };
  
  // Handle habit delete request
  const handleDeleteRequest = (habitId: string) => {
    setHabitToDelete(habitId);
  };
  
  // Handle habit deletion confirmation
  const handleDeleteConfirm = () => {
    if (habitToDelete) {
      deleteHabit(habitToDelete);
      setHabitToDelete(null);
    }
  };
  
  // Handle form submission
  const handleFormSubmit = (habitData: Omit<Habit, 'id' | 'createdAt' | 'archived'>) => {
    if (editingHabit) {
      updateHabit(editingHabit.id, habitData);
      setEditingHabit(null);
    } else {
      createHabit(habitData);
    }
    setShowForm(false);
  };
  
  // Handle form cancellation
  const handleFormCancel = () => {
    setShowForm(false);
    setEditingHabit(null);
  };
  
  // Handle viewing habit details
  const handleViewDetails = (habitId: string) => {
    // Navigate to habit details or show a modal with details
    // For now, just log to console
    console.log(`View details for habit: ${habitId}`);
  };
  
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        {canCreate && !showForm && (
          <Button
            onClick={() => setShowForm(true)}
            leftIcon={
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
              </svg>
            }
          >
            New Habit
          </Button>
        )}
      </div>
      
      {/* Form for creating/editing habits */}
      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {editingHabit ? 'Edit Habit' : 'Create New Habit'}
          </h3>
          <HabitForm
            initialData={editingHabit || {}}
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
          />
        </div>
      )}
      
      {/* Delete confirmation dialog */}
      {habitToDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-md w-full">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Delete Habit</h3>
            <p className="text-gray-500 mb-4">
              Are you sure you want to delete this habit? This action cannot be undone.
            </p>
            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setHabitToDelete(null)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={handleDeleteConfirm}>
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
      
      {/* Habits list */}
      {habits.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {habits.map(habit => (
            <HabitCard
              key={habit.id}
              habit={habit}
              streak={getHabitStreak(habit.id)}
              isCompletedToday={isHabitCompletedToday(habit.id)}
              onComplete={handleComplete}
              onEdit={handleEdit}
              onDelete={handleDeleteRequest}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>
      ) : (
        <div className="bg-gray-50 rounded-lg p-8 text-center">
          <p className="text-gray-500">{emptyMessage}</p>
          {canCreate && !showForm && (
            <Button
              variant="primary"
              className="mt-4"
              onClick={() => setShowForm(true)}
            >
              Create Your First Habit
            </Button>
          )}
        </div>
      )}
    </div>
  );
};