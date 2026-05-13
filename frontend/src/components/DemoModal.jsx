// src/components/DemoModal.jsx - WITH CORRECT THEME COLORS
import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { toast } from 'sonner';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from './ThemeContext';

const DemoModal = ({ isOpen, onClose, modelName = null }) => {
  const { user } = useAuth();
  const { theme } = useTheme();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: user?.email || '',
    company: '',
    phone: '',
    message: '',
  });

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    console.log('🚀 Submitting demo request to DATABASE...', formData);

    try {
      const { data, error } = await supabase
        .from('demo_requests')
        .insert([
          {
            user_id: user?.id || null,
            name: formData.name,
            email: formData.email,
            company: formData.company || null,
            phone: formData.phone || null,
            message: formData.message || null,
            model_interested: modelName || null,
            status: 'pending',
          },
        ])
        .select();

      if (error) {
        console.error('❌ Database error:', error);
        throw error;
      }

      console.log('✅ SAVED TO DATABASE!', data);
      toast.success('Demo request submitted successfully!');
      
      onClose();
      setFormData({
        name: '',
        email: user?.email || '',
        company: '',
        phone: '',
        message: '',
      });
      
    } catch (error) {
      console.error('💥 Error saving to database:', error);
      toast.error(`Failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      {/* Modal Container */}
      <div 
        className="bg-light-background dark:bg-dark-blue rounded-2xl shadow-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto border border-light-blue-gray dark:border-darker-blue"
        style={{
          boxShadow: theme === "dark"
            ? "0 0 30px rgba(0,0,0,0.5)"
            : "0 0 30px rgba(17, 45, 78, 0.2)",
        }}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-dark-blue dark:text-light-background">
            Request a Demo
          </h2>
          <button
            onClick={onClose}
            type="button"
            className="w-8 h-8 flex items-center justify-center rounded-full bg-light-blue-gray dark:bg-darker-blue text-dark-blue dark:text-light-blue-gray hover:bg-medium-blue hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Model Info Badge */}
        {modelName && (
          <div className="mb-6 p-3 bg-medium-blue/10 dark:bg-medium-blue/20 rounded-lg border border-medium-blue/20">
            <p className="text-sm text-medium-blue dark:text-light-blue-gray">
              Requesting demo for: <strong className="text-dark-blue dark:text-light-background">{modelName}</strong>
            </p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name Field */}
          <div>
            <label className="block text-sm font-semibold text-dark-blue dark:text-light-background mb-2">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-light-blue-gray dark:border-darker-blue 
                         bg-white dark:bg-darker-blue 
                         text-dark-blue dark:text-light-background 
                         placeholder-gray-400 dark:placeholder-gray-500
                         focus:outline-none focus:ring-2 focus:ring-medium-blue focus:border-transparent
                         transition-all"
              placeholder="John Doe"
            />
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-sm font-semibold text-dark-blue dark:text-light-background mb-2">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-light-blue-gray dark:border-darker-blue 
                         bg-white dark:bg-darker-blue 
                         text-dark-blue dark:text-light-background 
                         placeholder-gray-400 dark:placeholder-gray-500
                         focus:outline-none focus:ring-2 focus:ring-medium-blue focus:border-transparent
                         transition-all"
              placeholder="john@company.com"
            />
          </div>

          {/* Company Field */}
          <div>
            <label className="block text-sm font-semibold text-dark-blue dark:text-light-background mb-2">
              Company
            </label>
            <input
              type="text"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-light-blue-gray dark:border-darker-blue 
                         bg-white dark:bg-darker-blue 
                         text-dark-blue dark:text-light-background 
                         placeholder-gray-400 dark:placeholder-gray-500
                         focus:outline-none focus:ring-2 focus:ring-medium-blue focus:border-transparent
                         transition-all"
              placeholder="Acme Inc."
            />
          </div>

          {/* Phone Field */}
          <div>
            <label className="block text-sm font-semibold text-dark-blue dark:text-light-background mb-2">
              Phone
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-light-blue-gray dark:border-darker-blue 
                         bg-white dark:bg-darker-blue 
                         text-dark-blue dark:text-light-background 
                         placeholder-gray-400 dark:placeholder-gray-500
                         focus:outline-none focus:ring-2 focus:ring-medium-blue focus:border-transparent
                         transition-all"
              placeholder="+1 (555) 123-4567"
            />
          </div>

          {/* Message Field */}
          <div>
            <label className="block text-sm font-semibold text-dark-blue dark:text-light-background mb-2">
              What would you like to see in the demo?
            </label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows="4"
              className="w-full px-4 py-3 rounded-lg border border-light-blue-gray dark:border-darker-blue 
                         bg-white dark:bg-darker-blue 
                         text-dark-blue dark:text-light-background 
                         placeholder-gray-400 dark:placeholder-gray-500
                         focus:outline-none focus:ring-2 focus:ring-medium-blue focus:border-transparent
                         transition-all resize-none"
              placeholder="Tell us about your use case..."
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-3 bg-medium-blue text-white font-semibold rounded-lg 
                         hover:bg-dark-blue dark:hover:bg-light-blue-gray dark:hover:text-dark-blue
                         disabled:opacity-50 disabled:cursor-not-allowed
                         transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]
                         shadow-lg hover:shadow-xl"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Sending...
                </span>
              ) : (
                'Request Demo'
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-6 py-3 font-semibold rounded-lg
                         bg-light-blue-gray dark:bg-darker-blue
                         text-dark-blue dark:text-light-blue-gray
                         border border-light-blue-gray dark:border-medium-blue
                         hover:bg-medium-blue hover:text-white dark:hover:bg-medium-blue dark:hover:text-white
                         disabled:opacity-50 disabled:cursor-not-allowed
                         transition-all duration-300"
            >
              Cancel
            </button>
          </div>
        </form>

        {/* Footer Note */}
        <p className="mt-6 text-xs text-center text-gray-500 dark:text-gray-400">
          We'll respond within 24 hours. Your data is secure.
        </p>
      </div>
    </div>
  );
};

export default DemoModal;