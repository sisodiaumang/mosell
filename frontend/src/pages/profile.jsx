import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaKey, FaChartLine, FaCog, FaSignOutAlt, FaCopy, FaTrash, FaPlus } from 'react-icons/fa';
import Navbar from '../components/navbar';
import Footer from '../components/footer';
import { nanoid } from 'nanoid';

const Profile = () => {
  const { user, profile, signOut, updateProfile } = useAuth();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(false);
  const [subscriptions, setSubscriptions] = useState([]);
  const [apiKeys, setApiKeys] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [showNewKeyModal, setShowNewKeyModal] = useState(false);
  const [newApiKey, setNewApiKey] = useState(null);

  const [profileForm, setProfileForm] = useState({
    full_name: '',
    company_name: '',
    website: '',
  });

  useEffect(() => {
    if (profile) {
      setProfileForm({
        full_name: profile.full_name || '',
        company_name: profile.company_name || '',
        website: profile.website || '',
      });
    }
  }, [profile]);

  useEffect(() => {
    if (user) {
      fetchSubscriptions();
      fetchApiKeys();
    }
  }, [user]);

  const fetchSubscriptions = async () => {
    try {
      const { data, error } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setSubscriptions(data || []);
    } catch (error) {
      console.error('Error fetching subscriptions:', error);
    }
  };

  const fetchApiKeys = async () => {
    try {
      const { data, error } = await supabase
        .from('api_keys')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setApiKeys(data || []);
    } catch (error) {
      console.error('Error fetching API keys:', error);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    await updateProfile(profileForm);
    setLoading(false);
  };

  const generateApiKey = async (subscriptionId) => {
    try {
      const { data, error } = await supabase
        .rpc('generate_api_key', {
          p_user_id: user.id,
          p_subscription_id: subscriptionId,
          p_key_name: `API Key ${apiKeys.length + 1}`,
        });

      if (error) throw error;

      if (data && data.length > 0) {
        setNewApiKey(data[0].api_key);
        setShowNewKeyModal(true);
        await fetchApiKeys();
        toast.success('API Key generated successfully!');
      }
    } catch (error) {
      console.error('Error generating API key:', error);
      toast.error('Failed to generate API key');
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  const revokeApiKey = async (keyId) => {
    if (!confirm('Are you sure you want to revoke this API key? This action cannot be undone.')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('api_keys')
        .update({ is_active: false, revoked_at: new Date().toISOString() })
        .eq('id', keyId);

      if (error) throw error;

      toast.success('API key revoked');
      await fetchApiKeys();
    } catch (error) {
      console.error('Error revoking API key:', error);
      toast.error('Failed to revoke API key');
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  if (!user) {
    return null;
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-light-background dark:bg-dark-blue py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="bg-white dark:bg-darker-blue rounded-lg shadow-lg p-8 mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-medium-blue text-white flex items-center justify-center text-3xl font-bold">
                  {profile?.full_name?.charAt(0) || user.email.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-dark-blue dark:text-light-background">
                    {profile?.full_name || 'User'}
                  </h1>
                  <p className="text-gray-600 dark:text-light-blue-gray">{user.email}</p>
                </div>
              </div>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                <FaSignOutAlt /> Sign Out
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white dark:bg-darker-blue rounded-lg shadow-lg mb-8">
            <div className="border-b border-gray-200 dark:border-gray-700">
              <nav className="flex space-x-8 px-8">
                {[
                  { id: 'overview', label: 'Overview', icon: FaChartLine },
                  { id: 'api-keys', label: 'API Keys', icon: FaKey },
                  { id: 'settings', label: 'Settings', icon: FaCog },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 py-4 px-2 border-b-2 font-medium text-sm transition ${
                      activeTab === tab.id
                        ? 'border-medium-blue text-medium-blue'
                        : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                    }`}
                  >
                    <tab.icon /> {tab.label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="p-8">
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-dark-blue dark:text-light-background mb-6">
                    Your Subscriptions
                  </h2>
                  
                  {subscriptions.length === 0 ? (
                    <div className="text-center py-12">
                      <p className="text-gray-600 dark:text-light-blue-gray mb-4">
                        You don't have any active subscriptions yet.
                      </p>
                      <button
                        onClick={() => navigate('/services')}
                        className="px-6 py-3 bg-medium-blue text-white rounded-lg hover:bg-opacity-90 transition"
                      >
                        Browse AI Models
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {subscriptions.map((sub) => (
                        <div
                          key={sub.id}
                          className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-lg transition"
                        >
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="text-xl font-semibold text-dark-blue dark:text-light-background capitalize">
                                {sub.model_id.replace(/-/g, ' ')}
                              </h3>
                              <p className="text-sm text-gray-600 dark:text-light-blue-gray">
                                {sub.tier} Plan
                              </p>
                            </div>
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-medium ${
                                sub.status === 'active'
                                  ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                  : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                              }`}
                            >
                              {sub.status}
                            </span>
                          </div>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600 dark:text-light-blue-gray">
                                Usage:
                              </span>
                              <span className="font-medium text-dark-blue dark:text-light-background">
                                {sub.current_usage.toLocaleString()} / {sub.monthly_limit.toLocaleString()}
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                              <div
                                className="bg-medium-blue h-2 rounded-full transition-all"
                                style={{
                                  width: `${Math.min((sub.current_usage / sub.monthly_limit) * 100, 100)}%`,
                                }}
                              />
                            </div>
                          </div>
                          <div className="mt-4 flex gap-2">
                            <button
                              onClick={() => generateApiKey(sub.id)}
                              className="flex-1 px-4 py-2 bg-medium-blue text-white rounded-lg hover:bg-opacity-90 transition text-sm"
                            >
                              <FaPlus className="inline mr-2" />
                              Generate API Key
                            </button>
                            <button
                              onClick={() => navigate(`/pricing/${sub.model_id}`)}
                              className="px-4 py-2 border border-medium-blue text-medium-blue rounded-lg hover:bg-medium-blue hover:text-white transition text-sm"
                            >
                              Upgrade
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* API Keys Tab */}
              {activeTab === 'api-keys' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-dark-blue dark:text-light-background">
                      API Keys
                    </h2>
                  </div>

                  {apiKeys.length === 0 ? (
                    <div className="text-center py-12">
                      <FaKey className="text-6xl text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                      <p className="text-gray-600 dark:text-light-blue-gray">
                        No API keys yet. Generate one from your subscription.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {apiKeys.map((key) => (
                        <div
                          key={key.id}
                          className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 flex items-center justify-between"
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-dark-blue dark:text-light-background">
                                {key.name}
                              </h3>
                              {key.is_active ? (
                                <span className="px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 text-xs rounded">
                                  Active
                                </span>
                              ) : (
                                <span className="px-2 py-1 bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 text-xs rounded">
                                  Revoked
                                </span>
                              )}
                            </div>
                            <code className="text-sm font-mono bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded">
                              {key.key_prefix}
                            </code>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                              Created: {new Date(key.created_at).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => copyToClipboard(key.key_prefix)}
                              className="p-2 text-medium-blue hover:bg-medium-blue hover:text-white rounded transition"
                              title="Copy"
                            >
                              <FaCopy />
                            </button>
                            {key.is_active && (
                              <button
                                onClick={() => revokeApiKey(key.id)}
                                className="p-2 text-red-500 hover:bg-red-500 hover:text-white rounded transition"
                                title="Revoke"
                              >
                                <FaTrash />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === 'settings' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-dark-blue dark:text-light-background mb-6">
                    Profile Settings
                  </h2>
                  
                  <form onSubmit={handleProfileUpdate} className="space-y-4 max-w-2xl">
                    <div>
                      <label className="block text-sm font-medium text-dark-blue dark:text-light-background mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={profileForm.full_name}
                        onChange={(e) => setProfileForm({ ...profileForm, full_name: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-dark-blue text-dark-blue dark:text-light-background focus:ring-2 focus:ring-medium-blue"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-dark-blue dark:text-light-background mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={profileForm.company_name}
                        onChange={(e) => setProfileForm({ ...profileForm, company_name: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-dark-blue text-dark-blue dark:text-light-background focus:ring-2 focus:ring-medium-blue"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-dark-blue dark:text-light-background mb-2">
                        Website
                      </label>
                      <input
                        type="url"
                        value={profileForm.website}
                        onChange={(e) => setProfileForm({ ...profileForm, website: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-dark-blue text-dark-blue dark:text-light-background focus:ring-2 focus:ring-medium-blue"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="px-6 py-3 bg-medium-blue text-white rounded-lg hover:bg-opacity-90 transition disabled:opacity-50"
                    >
                      {loading ? 'Saving...' : 'Save Changes'}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* New API Key Modal */}
      {showNewKeyModal && newApiKey && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-darker-blue rounded-lg p-8 max-w-lg w-full">
            <h3 className="text-2xl font-bold text-dark-blue dark:text-light-background mb-4">
              Your New API Key
            </h3>
            <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4 mb-4">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                ⚠️ Make sure to copy your API key now. You won't be able to see it again!
              </p>
            </div>
            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 mb-4">
              <code className="text-sm font-mono break-all text-dark-blue dark:text-light-background">
                {newApiKey}
              </code>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => copyToClipboard(newApiKey)}
                className="flex-1 px-4 py-2 bg-medium-blue text-white rounded-lg hover:bg-opacity-90 transition"
              >
                <FaCopy className="inline mr-2" />
                Copy to Clipboard
              </button>
              <button
                onClick={() => {
                  setShowNewKeyModal(false);
                  setNewApiKey(null);
                }}
                className="px-4 py-2 border border-gray-300 dark:border-gray-700 text-dark-blue dark:text-light-background rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default Profile;