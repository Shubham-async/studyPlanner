import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, X, AlertCircle } from 'lucide-react';
import { useEffect } from 'react';

export default function Toast({ message, type = 'success', onClose }) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000);

        return () => clearTimeout(timer);
    }, [onClose]);

    const variants = {
        initial: { opacity: 0, y: 50, scale: 0.9 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 20, scale: 0.9 }
    };

    const bgColors = {
        success: 'bg-emerald-500',
        error: 'bg-red-500',
        info: 'bg-indigo-500'
    };

    return (
        <AnimatePresence>
            {message && (
                <motion.div
                    layout
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    variants={variants}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl text-white ${bgColors[type]} min-w-[300px]`}
                >
                    {type === 'success' && <CheckCircle2 size={24} className="stroke-2" />}
                    {type === 'error' && <AlertCircle size={24} className="stroke-2" />}

                    <p className="font-medium text-base flex-1">{message}</p>

                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-white/20 rounded-full transition-colors"
                    >
                        <X size={18} />
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
