import React, { useState, useEffect, useCallback } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

// Themes that get cycled by the toggle button
const manualThemes = ['morning', 'afternoon', 'evening'];

const themes = {
    morning: {
      name: 'Morning',
      bgStart: '#d0f7ff',
      bgMiddle: '#a0efff',
      bgEnd: '#70e7ff',
      textPrimary: '#0f172a',
      textSecondary: '#475569',
      accentPrimary: '#0e4c74',
      accentSecondary: '#135e8f',
      accentTertiary: '#1970aa',
      cardBg: 'rgba(224, 248, 255, 0.9)',
      cardBorder: 'rgba(14, 76, 116, 0.2)',
      streakBg: 'rgba(14, 76, 116, 0.08)',
      streakBorder: 'rgba(14, 76, 116, 0.2)',
      streakText: '#0e4c74',
      motivationBg: 'rgba(14, 76, 116, 0.05)',
      motivationBorder: 'rgba(14, 76, 116, 0.15)',
      motivationText: '#0e4c74',
      badgeBg: 'rgba(14, 76, 116, 0.1)',
      badgeBorder: 'rgba(14, 76, 116, 0.3)',
      sliderFill: 'linear-gradient(90deg, #0e4c74, #135e8f, #1970aa)',
      sliderGlow: 'rgba(14, 76, 116, 0.4)',
      titleGradient: 'linear-gradient(135deg, #0e4c74 0%, #135e8f 50%, #1970aa 100%)'
    },
    afternoon: {
      name: 'Afternoon',
      bgStart: '#fff0e0',
      bgMiddle: '#ffe0c0',
      bgEnd: '#ffd090',
      textPrimary: '#2b1e16',
      textSecondary: '#6b5b50',
      accentPrimary: '#d97a3b',
      accentSecondary: '#e38c4a',
      accentTertiary: '#eaa959',
      cardBg: 'rgba(255, 249, 240, 0.95)',
      cardBorder: 'rgba(222, 161, 114, 0.3)',
      streakBg: 'rgba(217, 122, 59, 0.08)',
      streakBorder: 'rgba(217, 122, 59, 0.2)',
      streakText: '#d97a3b',
      motivationBg: 'rgba(217, 122, 59, 0.05)',
      motivationBorder: 'rgba(217, 122, 59, 0.15)',
      motivationText: '#d97a3b',
      badgeBg: 'rgba(217, 122, 59, 0.1)',
      badgeBorder: 'rgba(217, 122, 59, 0.3)',
      sliderFill: 'linear-gradient(90deg, #d97a3b, #e38c4a, #eaa959)',
      sliderGlow: 'rgba(217, 122, 59, 0.4)',
      titleGradient: 'linear-gradient(135deg, #d97a3b 0%, #e38c4a 50%, #eaa959 100%)'
    },
    evening: {
      name: 'Evening',
      bgStart: '#0f0f0f',
      bgMiddle: '#1a1a1a',
      bgEnd: '#262626',
      textPrimary: '#fafafa',
      textSecondary: '#a3a3a3',
      accentPrimary: '#a3a3a3',
      accentSecondary: '#d4d4d8',
      accentTertiary: '#e5e7eb',
      cardBg: 'rgba(255, 255, 255, 0.05)',
      cardBorder: 'rgba(255, 255, 255, 0.08)',
      streakBg: 'rgba(163, 163, 163, 0.08)',
      streakBorder: 'rgba(163, 163, 163, 0.2)',
      streakText: '#a3a3a3',
      motivationBg: 'rgba(163, 163, 163, 0.05)',
      motivationBorder: 'rgba(163, 163, 163, 0.15)',
      motivationText: '#a3a3a3',
      badgeBg: 'rgba(163, 163, 163, 0.1)',
      badgeBorder: 'rgba(163, 163, 163, 0.3)',
      sliderFill: 'linear-gradient(90deg, #a3a3a3, #d4d4d8, #e5e7eb)',
      sliderGlow: 'rgba(163, 163, 163, 0.4)',
      titleGradient: 'linear-gradient(135deg, #a3a3a3 0%, #d4d4d8 50%, #e5e7eb 100%)'
    }
  };

function App() {

  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [currentTheme, setCurrentTheme] = useState('auto');

  // Load tasks from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("tasks");
      if (saved) {
        setTasks(JSON.parse(saved));
      }
    } catch (error) {
      console.error("Error loading tasks:", error);
    }
  }, []);

  const applyTheme = useCallback((themeKey) => {
    const theme = themes[themeKey];
    const root = document.documentElement;

    Object.entries(theme).forEach(([property, value]) => {
      if (property === 'name') return;
      let cssVar = property.replace(/([A-Z])/g, '-$1').toLowerCase();
      // handle special gradient variables
      if (cssVar === 'bg-start') cssVar = 'bg-gradient-start';
      if (cssVar === 'bg-middle') cssVar = 'bg-gradient-middle';
      if (cssVar === 'bg-end') cssVar = 'bg-gradient-end';
      root.style.setProperty(`--${cssVar}`, value);
    });
  }, []);

  const handleThemeChange = useCallback((themeKey) => {
    setCurrentTheme(themeKey);
    if (themeKey === 'auto') {
      // Auto mode - use time-based theme
      const hour = new Date().getHours();
      if (hour >= 6 && hour < 12) applyTheme('morning');
      else if (hour >= 12 && hour < 18) applyTheme('afternoon');
      else applyTheme('evening');
    } else {
      applyTheme(themeKey);
    }
  }, [applyTheme]);

  const handleToggleTheme = useCallback(() => {
    // if we're in auto mode, start at morning
    if (currentTheme === 'auto') {
      handleThemeChange('morning');
      return;
    }
    const idx = manualThemes.indexOf(currentTheme);
    const next = manualThemes[(idx + 1) % manualThemes.length];
    handleThemeChange(next);
  }, [currentTheme, handleThemeChange]);

  // Time-based theme system (only when in auto mode)
  useEffect(() => {
    if (currentTheme === 'auto') {
      const updateTheme = () => {
        const hour = new Date().getHours();
        if (hour >= 6 && hour < 12) applyTheme('morning');
        else if (hour >= 12 && hour < 18) applyTheme('afternoon');
        else applyTheme('evening');
      };

      updateTheme();
      const interval = setInterval(updateTheme, 3600000);
      return () => clearInterval(interval);
    }
  }, [currentTheme, applyTheme]);

  // Initialize theme on mount
  useEffect(() => {
    handleThemeChange('auto');
  }, [handleThemeChange]);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0]; // YYYY-MM-DD format
  };

  const addTask = (title, goalDays) => {
    const newTask = {
      id: Date.now(),
      title: title,
      goalDays: goalDays,
      completedDates: []
    };

    setTasks([...tasks, newTask]);
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((task, i) => i !== index);
    setTasks(newTasks);
  };

  const editTask = (index, newTitle) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].title = newTitle;
    setTasks(updatedTasks);
  };

  const toggleComplete = (index, updatedTasks = null) => {
    if (updatedTasks) {
      setTasks(updatedTasks);
    } else {
      const updated = [...tasks];
      const todayDate = getTodayDate();
      const completedDates = updated[index].completedDates;

      if (completedDates.includes(todayDate)) {
        // Remove today's date if it exists
        updated[index].completedDates = completedDates.filter(date => date !== todayDate);
      } else {
        // Add today's date if it doesn't exist
        updated[index].completedDates.push(todayDate);
      }

      setTasks(updated);
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") {
      return task.completedDates.length >= task.goalDays;
    }
    if (filter === "pending") {
      return task.completedDates.length < task.goalDays;
    }
    return true;
  });

  const totalTasks = tasks.length;
  const completedGoals = tasks.filter(task => task.completedDates.length >= task.goalDays).length;
  const pendingGoals = totalTasks - completedGoals;

  return (
    <div className="app-container">
      <h1>Progress Pulse</h1>
      <div className="stats-container">
        <p>Total Goals: <strong>{totalTasks}</strong></p>
        <p>Completed: <strong style={{ color: "green" }}>{completedGoals}</strong></p>
        <p>In Progress: <strong style={{ color: "orange" }}>{pendingGoals}</strong></p>
      </div>

      {/* simplified controls: toggle cycles through manual palettes, auto button stays */}
      <div className="theme-controls">
        <button
          className={`theme-btn ${currentTheme !== 'auto' ? 'active' : ''}`}
          onClick={handleToggleTheme}
          title="Cycle morning → afternoon → evening"
        >
          {currentTheme === 'morning'
            ? '🌅'
            : currentTheme === 'afternoon'
            ? '☀️'
            : currentTheme === 'evening'
            ? '🌙'
            : '⟳'}
        </button>
        <button
          className={`theme-btn ${currentTheme === 'auto' ? 'active' : ''}`}
          onClick={() => handleThemeChange('auto')}
        >
          ⏰
        </button>
      </div>

      <TaskForm addTask={addTask} />

      <div className="filter-buttons-container">
        <button onClick={() => setFilter("all")}>
          All Goals
        </button>
        <button onClick={() => setFilter("completed")}>
          Completed
        </button>
        <button onClick={() => setFilter("pending")}>
          In Progress
        </button>
      </div>

      <TaskList
        tasks={filteredTasks}
        deleteTask={deleteTask}
        toggleComplete={toggleComplete}
        editTask={editTask}
      />

    </div>
  );
}

export default App;