/**
 * Navigation routes for the application
 */

// Main navigation routes
export const ROUTES = {
  HOME: '/',
  HABITS: '/habits',
  VISUALIZATION: '/visualization',
};

// Route labels for display in the UI
export const ROUTE_LABELS = {
  [ROUTES.HOME]: 'Dashboard',
  [ROUTES.HABITS]: 'Habits',
  [ROUTES.VISUALIZATION]: 'Visualization',
};

// Navigation items for the main menu
export const NAV_ITEMS = [
  { label: ROUTE_LABELS[ROUTES.HOME], href: ROUTES.HOME },
  { label: ROUTE_LABELS[ROUTES.HABITS], href: ROUTES.HABITS },
  { label: ROUTE_LABELS[ROUTES.VISUALIZATION], href: ROUTES.VISUALIZATION },
];

/**
 * Helper function to get the title for a specific route
 */
export const getRouteTitle = (path: string): string => {
  return ROUTE_LABELS[path] || 'Habit Tracker';
};