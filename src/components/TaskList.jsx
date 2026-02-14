import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TaskItem from './TaskItem';

export default function TaskList({ tasks, toggleComplete, deleteTask }) {
    const [filter, setFilter] = useState('all');

    const filteredTasks = tasks.filter(task => {
        if (filter === 'pending') return !task.completed;
        if (filter === 'completed') return task.completed;
        return true;
    });

    const sortedTasks = [...filteredTasks].sort((a, b) => {
        // Sort logic: Pending first, then by deadline (if exists), then by priority
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        if (a.deadline && b.deadline) return new Date(a.deadline) - new Date(b.deadline);
        if (!a.deadline && b.deadline) return 1;
        if (a.deadline && !b.deadline) return -1;
        return 0;
    });

    if (tasks.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center py-12 bg-white rounded-xl border border-slate-100 shadow-sm"
            >
                <div className="bg-indigo-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">📚</span>
                </div>
                <h3 className="text-lg font-medium text-slate-700">No tasks yet</h3>
                <p className="text-slate-500">Add a task above to get started!</p>
            </motion.div>
        );
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-4 px-1">
                <h2 className="text-xl font-bold text-slate-800">Your Tasks ({tasks.filter(t => !t.completed).length} pending)</h2>
                <div className="flex gap-2 bg-slate-100 p-1 rounded-lg">
                    {['all', 'pending', 'completed'].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${filter === f ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            {f.charAt(0).toUpperCase() + f.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-3">
                <AnimatePresence mode="popLayout">
                    {sortedTasks.length > 0 ? (
                        sortedTasks.map(task => (
                            <TaskItem
                                key={task.id}
                                task={task}
                                toggleComplete={toggleComplete}
                                deleteTask={deleteTask}
                            />
                        ))
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-center py-8 text-slate-400 italic"
                        >
                            No tasks found in this category.
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
