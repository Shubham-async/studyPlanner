import { useState } from 'react';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TaskForm({ addTask, onTaskAdded }) {
    const [subject, setSubject] = useState('');
    const [description, setDescription] = useState('');
    const [deadline, setDeadline] = useState('');
    const [priority, setPriority] = useState('Medium');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!subject) return;
        addTask({
            id: Date.now(),
            subject,
            description,
            deadline,
            priority,
            completed: false
        });
        setSubject('');
        setDescription('');
        setDeadline('');
        setPriority('Medium');

        if (onTaskAdded) onTaskAdded();
    };

    return (
        <motion.form
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-xl shadow-lg mb-8 border border-slate-100"
        >
            <h2 className="text-xl font-semibold text-slate-800 mb-4">Add New Task</h2>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-8">
                    <input
                        type="text"
                        placeholder="Subject (e.g., Mathematics - Calculus)"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50 transition-all"
                        required
                    />
                </div>

                <div className="md:col-span-4">
                    <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                        className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50 cursor-pointer"
                    >
                        <option value="High">High Priority</option>
                        <option value="Medium">Medium Priority</option>
                        <option value="Low">Low Priority</option>
                    </select>
                </div>

                <div className="md:col-span-8">
                    <textarea
                        placeholder="Description or Topic details..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50 resize-none h-24"
                    ></textarea>
                </div>

                <div className="md:col-span-4 flex flex-col gap-4">
                    <input
                        type="datetime-local"
                        value={deadline}
                        onChange={(e) => setDeadline(e.target.value)}
                        className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50"
                    />
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.95 }}
                        type="submit"
                        className="w-full h-full bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                    >
                        <Plus size={20} /> Add Task
                    </motion.button>
                </div>
            </div>
        </motion.form>
    );
}
