import { Trash2, CheckCircle, Circle, Calendar, Flag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TaskItem({ task, toggleComplete, deleteTask }) {
    const priorityColors = {
        High: 'text-red-600 bg-red-50 border-red-200',
        Medium: 'text-amber-600 bg-amber-50 border-amber-200',
        Low: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    };

    const isOverdue = task.deadline && new Date(task.deadline) < new Date() && !task.completed;

    const variants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
        exit: { opacity: 0, x: -50, transition: { duration: 0.2 } }
    };

    return (
        <motion.div
            layout
            variants={variants}
            initial="hidden"
            animate="visible"
            exit="exit"
            whileHover={{ scale: 1.02, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className={`p-5 rounded-xl border transition-colors duration-200 ${task.completed ? 'bg-slate-50 border-slate-200' : 'bg-white border-slate-100'
                }`}
        >
            <div className="flex items-start gap-4">
                <motion.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() => toggleComplete(task.id)}
                    className={`mt-1 transition-colors ${task.completed ? 'text-indigo-500' : 'text-slate-300 hover:text-indigo-500'}`}
                >
                    {task.completed ? (
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        >
                            <CheckCircle size={24} className="fill-current" />
                        </motion.div>
                    ) : (
                        <Circle size={24} />
                    )}
                </motion.button>

                <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                        <motion.h3
                            layout
                            className={`font-semibold text-lg truncate transition-all duration-300 ${task.completed ? 'text-slate-400 line-through decoration-slate-300' : 'text-slate-800'}`}
                        >
                            {task.subject}
                        </motion.h3>
                        <span className={`text-xs px-2 py-1 rounded-full border font-medium flex items-center gap-1 ${priorityColors[task.priority]}`}>
                            <Flag size={10} className="fill-current" /> {task.priority}
                        </span>
                        {isOverdue && (
                            <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700 font-bold border border-red-200">
                                Overdue
                            </span>
                        )}
                    </div>

                    {task.description && (
                        <p className={`text-slate-600 mb-3 text-sm whitespace-pre-wrap transition-opacity duration-300 ${task.completed ? 'opacity-50 line-through decoration-slate-200' : ''}`}>
                            {task.description}
                        </p>
                    )}

                    <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
                        {task.deadline && (
                            <div className={`flex items-center gap-1 ${isOverdue ? 'text-red-500' : ''}`}>
                                <Calendar size={12} />
                                {new Date(task.deadline).toLocaleString()}
                            </div>
                        )}
                    </div>
                </div>

                <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => deleteTask(task.id)}
                    className="text-slate-300 hover:text-red-500 transition-colors p-2 rounded-lg hover:bg-red-50"
                    title="Delete task"
                >
                    <Trash2 size={18} />
                </motion.button>
            </div>
        </motion.div>
    );
}
