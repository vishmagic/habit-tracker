// Dashboard page with habit summary and quick actions
import React from 'react';
import { Layout } from '@/ui/layouts/Layout';
import { useHabits } from '@/hooks/useHabits';
import { HabitList } from '@/ui/components/habits/HabitList';
import { CompletionTrend } from '@/ui/components/visualizations/CompletionTrend';
import { Button } from '@/ui/components/common/Button';
import Link from 'next/link';
import { ROUTES } from '@/infrastructure/router/navigation';

const DashboardPage = () => {
  const {
    getHabitsForToday,
    getActiveHabits,
    getTodayCompletions,
    completions
  } = useHabits();

  // Get habits for today
  const todayHabits = getHabitsForToday();
  
  // Get counts for summary
  const totalActive = getActiveHabits().length;
  const completedToday = getTodayCompletions().length;
  const pendingToday = todayHabits.filter(
    habit => !completions.some(c => c.habitId === habit.id && new Date(c.completedAt).toDateString() === new Date().toDateString())
  ).length;

  return (
    <Layout title="Dashboard">
      {/* Summary section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500">Active Habits</h3>
          <div className="mt-2 flex items-baseline">
            <div className="text-3xl font-semibold text-gray-900">{totalActive}</div>
            <div className="ml-2 text-sm text-gray-500">total</div>
          </div>
          <div className="mt-4">
            <Link href={ROUTES.HABITS}>
              <Button variant="outline" className="w-full">
                Manage Habits
              </Button>
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500">Completed Today</h3>
          <div className="mt-2 flex items-baseline">
            <div className="text-3xl font-semibold text-primary-600">{completedToday}</div>
            <div className="ml-2 text-sm text-gray-500">habits</div>
          </div>
          <div className="mt-1">
            <div className="text-sm text-gray-500">Great progress today!</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500">Pending Today</h3>
          <div className="mt-2 flex items-baseline">
            <div className="text-3xl font-semibold text-gray-900">{pendingToday}</div>
            <div className="ml-2 text-sm text-gray-500">remaining</div>
          </div>
          <div className="mt-4">
            {pendingToday > 0 ? (
              <div className="text-sm text-gray-500">Keep going, you're doing great!</div>
            ) : (
              <div className="text-sm text-primary-500">All done for today! 🎉</div>
            )}
          </div>
        </div>
      </div>

      {/* Completion trend */}
      <div className="mb-8">
        <CompletionTrend completions={completions} />
      </div>

      {/* Today's habits section */}
      <div className="mb-8">
        <HabitList 
          habits={todayHabits} 
          title="Today's Habits" 
          emptyMessage="No habits scheduled for today. Take a break or create a new habit!"
          canCreate={false}
        />
      </div>
      
      {/* Quick actions */}
      <div className="flex justify-center mt-8">
        <Link href={ROUTES.HABITS}>
          <Button leftIcon={
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
            </svg>
          }>
            Create New Habit
          </Button>
        </Link>
        <Link href={ROUTES.VISUALIZATION} className="ml-4">
          <Button variant="outline" leftIcon={
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              <path d="M15.5 2A1.5 1.5 0 0014 3.5v13a1.5 1.5 0 001.5 1.5h1a1.5 1.5 0 001.5-1.5v-13A1.5 1.5 0 0016.5 2h-1zM9.5 6A1.5 1.5 0 008 7.5v9A1.5 1.5 0 009.5 18h1a1.5 1.5 0 001.5-1.5v-9A1.5 1.5 0 0010.5 6h-1zM3.5 10A1.5 1.5 0 002 11.5v5A1.5 1.5 0 003.5 18h1A1.5 1.5 0 006 16.5v-5A1.5 1.5 0 004.5 10h-1z" />
            </svg>
          }>
            View Stats
          </Button>
        </Link>
      </div>
    </Layout>
  );
};

export default DashboardPage;