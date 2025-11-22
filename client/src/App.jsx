import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Play, Pause, RotateCcw, Brain, Sparkles } from 'lucide-react';
import './App.css'; // Import the standard CSS file

const API_URL = 'http://localhost:5000';

function App() {
  // --- STATE ---
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [reflection, setReflection] = useState('');
  
  // Timer State
  const [timeLeft, setTimeLeft] = useState(25 * 60); 
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('focus'); // 'focus' or 'break'

  // --- EFFECTS ---
  useEffect(() => {
    fetchTasks();
  }, []);

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      alert("Timer Finished!"); 
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  // --- API CALLS ---
  const fetchTasks = async () => {
    try {
      const res = await axios.get(`${API_URL}/tasks`);
      setTasks(res.data);
    } catch (error) {
      console.error("Error fetching tasks", error);
    }
  };

  const addTask = async () => {
    if (!newTask.trim()) return;
    await axios.post(`${API_URL}/tasks`, { title: newTask });
    setNewTask('');
    fetchTasks();
  };

  const saveReflection = async () => {
    if (!reflection.trim()) return;
    await axios.post(`${API_URL}/reflections`, { content: reflection });
    alert("Reflection saved locally!"); 
    setReflection('');
  };

  // --- HANDLERS ---
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
  };

  const handleAIBreakdown = (taskId) => {
    alert("AI Module not connected yet. This will break down your task into steps.");
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>
          <Brain size={32} /> ADHD Focus Mate
        </h1>
        <p>Local, Private, AI-Enhanced.</p>
      </header>

      <main className="main-grid">
        
        {/* LEFT COLUMN: Timer & Tasks */}
        <div className="left-column">
          
          {/* TIMER CARD */}
          <div className="card timer-card">
            <div className="mode-toggles">
              <button 
                onClick={() => { setMode('focus'); setTimeLeft(25*60); setIsActive(false); }}
                className={`mode-btn ${mode === 'focus' ? 'active-focus' : ''}`}
              >
                Focus
              </button>
              <button 
                onClick={() => { setMode('break'); setTimeLeft(5*60); setIsActive(false); }}
                className={`mode-btn ${mode === 'break' ? 'active-break' : ''}`}
              >
                Break
              </button>
            </div>
            
            <div className="timer-display">
              {formatTime(timeLeft)}
            </div>

            <div className="controls">
              <button onClick={toggleTimer} className="control-btn btn-primary">
                {isActive ? <Pause /> : <Play />}
              </button>
              <button onClick={resetTimer} className="control-btn btn-secondary">
                <RotateCcw />
              </button>
            </div>
          </div>

          {/* TASK LIST */}
          <div className="card">
            <h2>Current Tasks</h2>
            <div className="input-group">
              <input 
                type="text" 
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="What are we doing?"
              />
              <button onClick={addTask} className="btn-add">Add</button>
            </div>

            <ul className="task-list">
              {tasks.map(task => (
                <li key={task.id} className="task-item">
                  <span>{task.title}</span>
                  <button 
                    onClick={() => handleAIBreakdown(task.id)}
                    className="ai-badge-btn"
                  >
                    <Sparkles size={14} /> Breakdown
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* RIGHT COLUMN: Reflection & AI Chat */}
        <div className="card">
          <h2>Reflection Log</h2>
          <p style={{color: '#6b7280', fontSize: '0.9rem', marginBottom: '1rem'}}>
            Brain dump here. Our AI will summarize this later.
          </p>
          <textarea 
            className="reflection-area"
            placeholder="I got distracted by..."
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
          ></textarea>
          <div>
            <button onClick={saveReflection} className="btn-save">
              <Sparkles size={16} /> Save & Summarize
            </button>
          </div>
        </div>

      </main>
    </div>
  );
}

export default App;