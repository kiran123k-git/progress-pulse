import React, { useState, useEffect } from "react";

function TaskList({ tasks, deleteTask, toggleComplete, editTask }) {
  const [celebrating, setCelebrating] = useState(null);
  const [particles, setParticles] = useState([]);
  const [achievements, setAchievements] = useState({});

  const motivationalMessages = {
    0: "🌱 Every journey begins with a single step",
    1: "⭐ First day down! Momentum is building",
    3: "🔥 You're on fire! Keep the streak alive",
    7: "💪 One week strong! You're unstoppable",
    14: "🏆 Two weeks conquered! Legend status",
    21: "👑 Three weeks mastered! You're a habit king",
    30: "🌟 30 days of excellence! True dedication",
    50: "💎 50 days of pure commitment! Diamond level",
    100: "🚀 Century club! You're a habit master"
  };

  const getMotivationalMessage = (streak, isCompleted) => {
    if (isCompleted) {
      return "🎉 Mission Accomplished! You've conquered this goal!";
    }
    
    const thresholds = Object.keys(motivationalMessages).map(Number).sort((a, b) => b - a);
    for (const threshold of thresholds) {
      if (streak >= threshold) return motivationalMessages[threshold];
    }
    return motivationalMessages[0];
  };

  const createParticles = (x, y) => {
    const root = document.documentElement;
    const accent1 = getComputedStyle(root).getPropertyValue('--accent-primary').trim();
    const accent2 = getComputedStyle(root).getPropertyValue('--accent-secondary').trim();
    const accent3 = getComputedStyle(root).getPropertyValue('--accent-tertiary').trim();
    
    const newParticles = [];
    for (let i = 0; i < 20; i++) {
      newParticles.push({
        id: Date.now() + i,
        x: x + (Math.random() - 0.5) * 100,
        y: y + (Math.random() - 0.5) * 100,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8,
        life: 1,
        color: [accent1, accent2, accent3, '#10b981', accent1][Math.floor(Math.random() * 5)]
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setParticles(prev => prev
        .map(p => ({ ...p, x: p.x + p.vx, y: p.y + p.vy, vy: p.vy + 0.1, life: p.life - 0.02 }))
        .filter(p => p.life > 0)
      );
    }, 16);
    return () => clearInterval(interval);
  }, []);

  const checkAchievements = (task, newStreak) => {
    const taskId = task.id;
    const currentAchievements = achievements[taskId] || [];
    const newAchievements = [];

    const achievementList = [
      { id: 'first_day', threshold: 1, name: 'First Step', icon: '🌱', desc: 'Completed your first day' },
      { id: 'week_warrior', threshold: 7, name: 'Week Warrior', icon: '⚔️', desc: '7 day streak achieved' },
      { id: 'month_master', threshold: 30, name: 'Month Master', icon: '👑', desc: '30 day streak conquered' },
      { id: 'goal_crusher', threshold: task.goalDays, name: 'Goal Crusher', icon: '💥', desc: 'Goal completed!' },
      { id: 'streak_king', threshold: 50, name: 'Streak King', icon: '🔥', desc: '50 day streak!' },
      { id: 'legend', threshold: 100, name: 'Legend', icon: '⭐', desc: '100 day legend!' }
    ];

    achievementList.forEach(achievement => {
      if (!currentAchievements.includes(achievement.id)) {
        if (achievement.id === 'goal_crusher' && task.completedDates.length >= task.goalDays) {
          newAchievements.push(achievement);
        } else if (achievement.id !== 'goal_crusher' && newStreak >= achievement.threshold) {
          newAchievements.push(achievement);
        }
      }
    });

    if (newAchievements.length > 0) {
      setAchievements(prev => ({
        ...prev,
        [taskId]: [...currentAchievements, ...newAchievements.map(a => a.id)]
      }));
      return newAchievements;
    }
    return [];
  };

  const handleEdit = (index, currentTitle) => {
    const newTitle = prompt("Edit task name:", currentTitle);
    if (newTitle !== null && newTitle.trim() !== "") {
      editTask(index, newTitle);
    }
  };

  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const getProgressPercentage = (completed, goal) => {
    return Math.round((completed / goal) * 100);
  };

  const calculateStreak = (completedDates) => {
    if (completedDates.length === 0) return 0;

    let streak = 0;
    const sortedDates = [...completedDates].sort();
    const today = new Date(getTodayDate());

    for (let i = sortedDates.length - 1; i >= 0; i--) {
      const date = new Date(sortedDates[i]);
      const expectedDate = new Date(today);
      expectedDate.setDate(expectedDate.getDate() - (sortedDates.length - 1 - i));

      if (date.toISOString().split('T')[0] === expectedDate.toISOString().split('T')[0]) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  };

  const handleSliderClick = (taskIndex, event) => {
    const task = tasks[taskIndex];
    const todayDate = getTodayDate();
    const updatedTasks = [...tasks];

    if (task.completedDates.includes(todayDate)) {
      updatedTasks[taskIndex].completedDates = task.completedDates.filter(
        date => date !== todayDate
      );
    } else {
      updatedTasks[taskIndex].completedDates.push(todayDate);

      // Create particle effect
      if (event) {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        createParticles(x, y);
      }

      // Check for achievements
      const newStreak = calculateStreak([...task.completedDates, todayDate]);
      const newAchievements = checkAchievements(task, newStreak);

      if (newAchievements.length > 0) {
        setCelebrating({ taskIndex, achievements: newAchievements });
        setTimeout(() => setCelebrating(null), 3000);
      }
    }

    toggleComplete(taskIndex, updatedTasks);
  };

  if (tasks.length === 0) {
    return <p className="empty-state">🎯 No goals yet. Create one to start your journey!</p>;
  }

  return (
    <div className="task-list-container">
      {/* Particle Effects */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="particle"
          style={{
            left: particle.x,
            top: particle.y,
            backgroundColor: particle.color,
            opacity: particle.life,
            transform: `scale(${particle.life})`
          }}
        />
      ))}

      {/* Achievement Celebration */}
      {celebrating && (
        <div className="achievement-celebration">
          <div className="achievement-modal">
            <h2>🎉 Achievement Unlocked!</h2>
            {celebrating.achievements.map((achievement, idx) => (
              <div key={idx} className="achievement-item">
                <span className="achievement-icon">{achievement.icon}</span>
                <div className="achievement-details">
                  <h3>{achievement.name}</h3>
                  <p>{achievement.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <ul>
        {tasks.map((task, index) => {
          const isCompleted = task.completedDates.length >= task.goalDays;
          const progressPercentage = getProgressPercentage(task.completedDates.length, task.goalDays);
          const streak = calculateStreak(task.completedDates);
          const isTodayComplete = task.completedDates.includes(getTodayDate());
          const taskAchievements = achievements[task.id] || [];

          return (
            <li key={index} className="task-card">
              <div className="task-header">
                <h3>🎯 {task.title}</h3>
                <div className="task-buttons">
                  <button onClick={() => handleEdit(index, task.title)} className="edit-btn">
                    ✏️ Edit
                  </button>
                  <button onClick={() => deleteTask(index)} className="delete-btn">
                    🗑️ Delete
                  </button>
                </div>
              </div>

              {/* Motivational Message */}
              <div className="motivation-container">
                <p className="motivation-text">{getMotivationalMessage(streak, isCompleted)}</p>
              </div>

              {/* Streak Display */}
              {streak > 0 && (
                <div className="streak-container">
                  <div className="streak-flames">
                    {Array.from({ length: Math.min(streak, 10) }).map((_, i) => (
                      <span key={i} className="flame" style={{ animationDelay: `${i * 0.1}s` }}>🔥</span>
                    ))}
                  </div>
                  <span className="streak-text">{streak} day streak!</span>
                </div>
              )}

              {/* Achievement Badges */}
              {taskAchievements.length > 0 && (
                <div className="achievement-badges">
                  {taskAchievements.map(achievementId => {
                    const achievement = [
                      { id: 'first_day', icon: '🌱' },
                      { id: 'week_warrior', icon: '⚔️' },
                      { id: 'month_master', icon: '👑' },
                      { id: 'goal_crusher', icon: '💥' },
                      { id: 'streak_king', icon: '🔥' },
                      { id: 'legend', icon: '⭐' }
                    ].find(a => a.id === achievementId);
                    return achievement ? (
                      <span key={achievementId} className="badge" title={achievementId.replace('_', ' ')}>
                        {achievement.icon}
                      </span>
                    ) : null;
                  })}
                </div>
              )}

              <div className="progress-info">
                <p className="progress-text">
                  {isCompleted ? (
                    <>🎯 <strong>Goal Completed!</strong> ({progressPercentage}%)</>
                  ) : (
                    <>Progress: <strong>{task.completedDates.length} / {task.goalDays} days</strong> ({progressPercentage}%)</>
                  )}
                </p>
              </div>

              <div className="slider-container">
                <div
                  className="slider-wrapper"
                  onClick={(e) => {
                    if (isCompleted && !isTodayComplete) return; // Prevent clicking when goal completed and not today
                    handleSliderClick(index, e);
                  }}
                  style={{ 
                    cursor: (isCompleted && !isTodayComplete) ? "not-allowed" : "pointer",
                    opacity: (isCompleted && !isTodayComplete) ? 0.7 : 1
                  }}
                >
                  <div
                    className="slider-fill"
                    style={{
                      width: `${progressPercentage}%`,
                      opacity: (isCompleted && !isTodayComplete) ? 0.7 : 1
                    }}
                  >
                    {progressPercentage > 15 && (
                      <span className="progress-counter">
                        {task.completedDates.length}/{task.goalDays}
                      </span>
                    )}
                  </div>
                  <div className="slider-label">
                    {progressPercentage <= 15 && `${task.completedDates.length}/${task.goalDays}`}
                  </div>
                  {!isCompleted && (
                    <div className="slider-empty-text">
                      {isTodayComplete ? "✓ Done today" : "Click to mark today"}
                    </div>
                  )}
                  {isCompleted && !isTodayComplete && (
                    <div className="slider-empty-text">
                      🎯 Goal achieved! Come back tomorrow for maintenance.
                    </div>
                  )}
                </div>
                <div className="slider-milestones">
                  <span className="milestone">0%</span>
                  <span className="milestone">25%</span>
                  <span className="milestone">50%</span>
                  <span className="milestone">75%</span>
                  <span className="milestone">100%</span>
                </div>
              </div>

              {isCompleted && (
                <div className="goal-achieved">
                  🎉 Goal Achieved! 🌟
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default TaskList;