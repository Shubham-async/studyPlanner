import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Toast from './components/Toast';
import ProgressBar from './components/ProgressBar';
import { BookOpen, CheckCircle2 } from 'lucide-react';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('studyPlannerTasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    localStorage.setItem('studyPlannerTasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks([task, ...tasks]);
  };

  const handleTaskAdded = () => {
    setShowToast(true);
    // Reset toast after 3 seconds is handled by Toast component's internal timer calling onClose
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const pendingCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;
  const progress = totalTasks === 0 ? 0 : Math.round((completedCount / totalTasks) * 100);

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 font-sans text-slate-900">
      <div className="max-w-5xl mx-auto">
        <header className="mb-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-2"
          >
            <BookOpen size={40} className="text-indigo-600" />
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Study Planner</h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600"
          >
            Organize your subjects, track deadlines, and crush your goals.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-md mx-auto mt-6"
          >
            <div className="flex justify-between text-sm font-medium mb-1 px-1">
              <span className="text-indigo-700">Progress</span>
              <span className="text-emerald-600">{progress}% Completed</span>
            </div>
            <ProgressBar progress={progress} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center gap-6 mt-6 text-sm font-medium"
          >
            <div className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full flex items-center gap-2">
              <span className="font-bold text-lg">{pendingCount}</span> Pending Tasks
            </div>
            <div className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full flex items-center gap-2">
              <CheckCircle2 size={18} />
              <span className="font-bold text-lg">{completedCount}</span> Completed
            </div>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <TaskForm addTask={addTask} onTaskAdded={handleTaskAdded} />
          </div>

          <div className="lg:col-span-2">
            <TaskList
              tasks={tasks}
              toggleComplete={toggleComplete}
              deleteTask={deleteTask}
            />
          </div>
        </div>
      </div>

      {showToast && <Toast message="Task added successfully!" onClose={() => setShowToast(false)} />}
    </div>
  );
}

export default App;
