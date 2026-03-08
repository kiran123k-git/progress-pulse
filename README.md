# Progress Pulse

> **Advanced Version (v2)** of the [Smart Task Manager](https://github.com/kiran123k-git/basic-task-manager) (v1)

A modern, feature-rich task management application built with React. Track your daily habits and goals with motivational messages, achievement badges, and beautiful theme switching.

## What's New in v2?

Progress Pulse is a significant upgrade from the basic task manager with:

| Feature | v1 (Basic) | v2 (Advanced) |
|---------|-----------|---------------|
| **Themes** | Single theme | 🌅 3 dynamic themes + auto-switching |
| **Achievements** | None | 🏆 6 achievement badges |
| **Streak Tracking** | None | 🔥 Streaks with flame animations |
| **Motivational Messages** | None | 💬 99+ contextual messages |
| **Animations** | Basic | ✨ Particle effects & celebrations |
| **Visual Polish** | Simple | Enhanced gradients & responsive design |
| **Goal Duration** | Fixed | Customizable goal days per task |

[View v1 (Basic)](https://github.com/kiran123k-git/basic-task-manager) → [View v2 (Advanced)](https://github.com/kiran123k-git/progress-pulse) *(current)*

## Features

✨ **Core Features:**
- ✅ Create and manage daily tasks with customizable goal durations
- 📊 Track progress with visual progress bars and streak counters
- 🎯 Filter tasks by status (All Goals, Completed, In Progress)
- 📝 Edit task names and delete tasks
- 💾 Automatic data persistence using localStorage

🎨 **Visual Features:**
- 🌅 Three stunning themes (Morning, Afternoon, Evening)
- ⏰ Auto theme switching based on time of day
- 🎉 Achievement badges and celebration animations
- 🔥 Streak tracking with flame animations
- 💬 Motivational messages based on progress
- ✨ Particle effects on task completion
- 📱 Fully responsive design

## Tech Stack

- **Frontend:** React 19.2.4
- **Styling:** CSS3 with CSS Variables and Gradients
- **State Management:** React Hooks (useState, useEffect, useCallback)
- **Build Tool:** React Scripts (Create React App)
- **Storage:** Browser LocalStorage API

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

1. **Clone or navigate to the project:**
```bash
cd task-manager
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm start
```

The app will open automatically at `http://localhost:3001` (or `http://localhost:3000`)

## Usage

### Adding Tasks
1. Enter a task name in the "Enter task name" field
2. Set the goal duration in days in the "Goal (days)" field
3. Click "Add Task"

### Tracking Progress
1. Click on a task card to mark today as complete
2. Watch the progress bar fill up and see your streak grow
3. Earn achievement badges as you reach milestones

### Managing Tasks
- **Edit:** Click the ✏️ Edit button to rename a task
- **Delete:** Click the 🗑️ Delete button to remove a task
- **Filter:** Use the filter buttons to view All Goals, Completed, or In Progress tasks

### Theme Switching
- Click the 🌅/☀️/🌙 button to cycle through Morning, Afternoon, and Evening themes
- Click the ⏰ Auto button to enable automatic theme switching based on time

## Project Structure

```
task-manager/
├── public/
│   ├── index.html           # Main HTML file
│   ├── manifest.json        # PWA manifest
│   └── robots.txt           # SEO robots file
├── src/
│   ├── App.js              # Main app component with theme logic
│   ├── index.js            # React entry point
│   ├── index.css           # Main stylesheet with themes and animations
│   └── components/
│       ├── TaskForm.js     # Form component for adding tasks
│       └── TaskList.js     # Task list component with UI elements
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

## Key Components

### App.js
- Main application component
- Manages overall state (tasks, filter, theme)
- Handles theme application and switching
- Implements localStorage persistence
- Provides task CRUD operations

### TaskForm.js
- Input form for creating new tasks
- Validates task name and goal days
- Resets form after submission

### TaskList.js
- Displays all tasks with progress tracking
- Shows motivational messages and achievement badges
- Handles particle effects and celebrations
- Implements streak calculation
- Manages task interactions (edit, delete, complete)

## Accessing from Other Devices

1. Ensure both devices are on the same WiFi network
2. Run the dev server: `npm start`
3. Note the "On Your Network" URL shown in terminal (e.g., `http://192.168.37.103:3001`)
4. On another device, visit: `http://<your-ip-address>:3001`

**To find your IP address:**
```bash
ipconfig getifaddr en0    # macOS
ipconfig               # Windows
```

## Available Scripts

### Development
```bash
npm start
```
Runs the app in development mode at `http://localhost:3001`

### Build for Production
```bash
npm run build
```
Creates an optimized production build in the `build/` folder

### Testing
```bash
npm test
```
Runs the test suite in interactive watch mode

## Theme System

### Morning Theme
- Fresh, light blue color scheme
- Perfect for morning productivity
- Time: 6 AM - 12 PM (auto mode)

### Afternoon Theme
- Warm, sunset-inspired colors
- Energizing for afternoon work
- Time: 12 PM - 6 PM (auto mode)

### Evening Theme
- Dark, eye-friendly palette
- Relaxing for evening reviews
- Time: 6 PM - 6 AM (auto mode)

## Motivational Messages

Your app displays different motivational messages based on your streak:
- 0 days: "🌱 Every journey begins with a single step"
- 1-2 days: "⭐ First day down! Momentum is building"
- 3-6 days: "🔥 You're on fire! Keep the streak alive"
- 7-13 days: "💪 One week strong! You're unstoppable"
- 14-20 days: "🏆 Two weeks conquered! Legend status"
- 21-29 days: "👑 Three weeks mastered! You're a habit king"
- 30+ days: "🌟 30 days of excellence! True dedication"

## Achievement Badges

Unlock badges as you progress:
- 🌱 First Step (1 day)
- ⚔️ Week Warrior (7 days)
- 👑 Month Master (30 days)
- 💥 Goal Crusher (reached goal)
- 🔥 Streak King (50 days)
- ⭐ Legend (100 days)

## Data Persistence

All your tasks are automatically saved to the browser's localStorage. This means:
- ✅ Your data persists even after closing the browser
- ✅ Each browser/device stores its own data separately
- ⚠️ Clearing browser cache will delete your data
- ℹ️ Data is stored locally on the device, not on a server

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips

- **Lightweight:** App loads quickly with minimal dependencies
- **Offline Ready:** Works offline (data stored locally)
- **Responsive:** Optimized for desktop, tablet, and mobile
- **Smooth Animations:** GPU-accelerated transitions and effects

## Troubleshooting

### Port Already in Use
If port 3001 (or 3000) is busy:
```bash
PORT=3002 npm start
```

### App Not Loading
1. Clear browser cache (Ctrl+Shift+Delete)
2. Kill any existing npm processes: `pkill -f npm`
3. Restart: `npm start`

### Data Not Saving
- Check browser localStorage is enabled
- Ensure localStorage quota hasn't exceeded
- Try clearing old data from localStorage

## Future Enhancements

- 📅 Calendar view for habit tracking
- 🔔 Browser notifications for reminders
- 📊 Statistics and analytics dashboard
- ☁️ Cloud sync across devices
- 👥 Shared goals and social features
- 🎵 Background music and sound effects

## Contributing

Feel free to fork, modify, and improve this project!

## License

This project is open source and available under the MIT License.

## Author

Created with ❤️ for habit tracking enthusiasts

---

**Enjoy building your daily habits! 🚀**
```

2. Navigate into the project folder

```
cd task-manager
```

3. Install dependencies

```
npm install
```

4. Start the development server

```
npm start
```

5. Open the application in your browser

```
http://localhost:3000
```

---

## Conclusion
This project demonstrates how React components, hooks, and browser storage can be used to build a simple and interactive task management application. It showcases state management, component-based architecture, and persistent data storage using localStorage.