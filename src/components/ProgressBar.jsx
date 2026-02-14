import { motion } from 'framer-motion';

export default function ProgressBar({ progress }) {
    return (
        <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden shadow-inner mt-2">
            <motion.div
                className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            />
        </div>
    );
}
