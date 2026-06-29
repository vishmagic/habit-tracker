// Habits management page
import React, { useState } from 'react';
import { Layout } from '@/ui/layouts/Layout';
import { useHabits } from '@/hooks/useHabits';
import { Button } from '@/ui/components/common/Button';
import HabitListPage from '@/ui/pages/HabitListPage';

const HabitsPage = () => {
  const { getActiveHabits, getArchivedHabits } = useHabits();
  const [showArchived, setShowArchived] = useState(false);
  
  // Get active and archived habits
  const activeHabits = getActiveHabits();
  const archivedHabits = getArchivedHabits();
  
  return (
    <Layout title="Manage Habits">
      {/* Toggle buttons */}
      <div className="mb-6 flex space-x-2">
        <Button 
          variant={showArchived ? "outline" : "primary"}
          onClick={() => setShowArchived(false)}
        >
          Active Habits
        </Button>
        <Button 
          variant={showArchived ? "primary" : "outline"}
          onClick={() => setShowArchived(true)}
        >
          Archived Habits
        </Button>
      </div>
      
      {/* Display appropriate habit list based on selection */}
      {showArchived ? (
        <HabitListPage habits={archivedHabits} isArchived={true} />
      ) : (
        <HabitListPage habits={activeHabits} isArchived={false} />
      )}
    </Layout>
  );
};

export default HabitsPage;