# Habit Tracker

A modern web application for tracking and visualizing daily habits with a focus on streak maintenance and visual feedback.

## Features

- **Habit Management**: Create, edit, and archive habits
- **Flexible Tracking**: Support for daily, weekly, monthly, and custom frequencies
- **Visual Feedback**: Visualize your habits with calendars and streak tracking
- **Statistics**: Get insights into your habit completion rates and streaks
- **Modern UI**: Clean, responsive interface with Tailwind CSS

## Technology Stack

- **Framework**: Next.js with TypeScript
- **State Management**: React Context with custom hooks
- **Styling**: Tailwind CSS
- **Storage**: Local Storage (for now, can be extended to use a backend)
- **Date Handling**: date-fns
- **Visualization**: Custom visualizations with optional D3.js integration
- **Testing**: Jest and React Testing Library

## Project Structure

The project follows a domain-driven architecture to promote separation of concerns:

```
src/
  ├── contexts/              # Global state management
  ├── domain/                # Business logic
  │   ├── habits/            # Habit domain
  │   │   ├── models/        # Data models
  │   │   └── services/      # Business logic
  │   ├── statistics/        # Statistics domain
  │   └── streaks/           # Streak tracking domain
  ├── hooks/                 # Custom React hooks
  ├── infrastructure/        # Technical concerns
  │   ├── api/               # API layer (for future backend)
  │   ├── router/            # Navigation
  │   └── storage/           # Storage layer
  ├── pages/                 # Next.js pages
  ├── styles/                # Global styles
  └── ui/                    # UI components
      ├── components/        # Reusable components
      ├── layouts/           # Page layouts
      └── pages/             # Page-specific components
```

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/yourusername/habit-tracker.git
   cd habit-tracker
   ```

2. Install dependencies
   ```bash
   npm install
   # or
   yarn install
   ```

3. Start the development server
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Creating a Habit

1. Navigate to the "Habits" page
2. Click on "New Habit"
3. Fill in the habit details:
   - Name (required)
   - Description (optional)
   - Frequency (daily, weekly, monthly, or custom)
4. Click "Create"

### Tracking a Habit

1. From the Dashboard or Habits page, find the habit you want to track
2. Click the checkbox to mark it as completed for today
3. The habit's streak will automatically update

### Viewing Visualizations

1. Navigate to the "Visualization" page
2. Select a habit from the dropdown
3. View the streak chart, calendar view, and completion trends

## Testing

Run the test suite:

```bash
npm test
# or
yarn test
```

Run tests in watch mode:

```bash
npm run test:watch
# or
yarn test:watch
```

## Future Enhancements

- Backend integration with user accounts
- Mobile application using React Native
- Advanced statistics and insights
- Social features and habit sharing
- Gamification elements
- Notifications and reminders

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Inspired by various habit tracking applications
- Built with modern web technologies
- Designed with clean architecture principles
