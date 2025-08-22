'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { TrashIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/solid';

interface Submission {
  id: string;
  name: string;
  email: string;
  productService?: string;
  message?: string;
  createdAt: string;
}

const API_BASE = 'http://localhost:5000';

export default function AdminMessages() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/admin');
      return;
    }

    const fetchData = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };
        const res = await fetch(`${API_BASE}/api/admin/contact-submissions`, { headers });
        if (res.ok) {
          setSubmissions(await res.json());
        } else {
          throw new Error();
        }
      } catch {
        setError('Failed to fetch data. Logging out...');
        localStorage.removeItem('token');
        router.push('/admin');
      }
    };
    fetchData();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/admin');
  };

  const deleteSubmission = async (id: string) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_BASE}/api/admin/contact-submissions/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setSubmissions(submissions.filter((s) => s.id !== id));
      } else {
        setError('Failed to delete message');
      }
    } catch {
      setError('Failed to delete message');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100 p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-between items-center mb-10"
        >
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-amber-400">
            📩 Messages Dashboard
          </h1>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-5 rounded-lg shadow-md transition"
          >
            <ArrowRightOnRectangleIcon className="h-5 w-5" />
            Logout
          </motion.button>
        </motion.div>

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-6 p-4 rounded-lg bg-red-900/50 border border-red-700 text-red-300 font-medium"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Messages Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-amber-300 mb-6">Contact Submissions</h2>
          <div className="bg-gray-800/70 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-gray-700 divide-y divide-gray-700">
            {submissions.length === 0 && (
              <p className="text-gray-400 text-center">No messages yet.</p>
            )}
            {submissions.map((submission, index) => (
              <motion.div
                key={submission.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="py-5 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4"
              >
                {/* Message Info */}
                <div className="space-y-1">
                  <p><span className="font-semibold text-amber-300">Name:</span> {submission.name}</p>
                  <p><span className="font-semibold text-amber-300">Email:</span> {submission.email}</p>
                  <p><span className="font-semibold text-amber-300">Product/Service:</span> {submission.productService || 'N/A'}</p>
                  <p><span className="font-semibold text-amber-300">Message:</span> {submission.message || 'N/A'}</p>
                  <p className="text-sm text-gray-400">
                    <span className="font-semibold text-amber-300">Submitted:</span>{' '}
                    {new Date(submission.createdAt).toLocaleString()}
                  </p>
                </div>

                {/* Delete Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => deleteSubmission(submission.id)}
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg shadow transition self-start"
                >
                  <TrashIcon className="h-5 w-5" />
                  Delete
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}
