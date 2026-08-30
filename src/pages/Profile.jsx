import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Globe, Users, Heart } from 'lucide-react';
import UserAvatar from '../components/UserAvatar';
import IdeaGrid from '../components/IdeaGrid';
import { useIdeas } from '../hooks/useIdeas';
import { MOCK_USERS } from '../data/ideas';

const TABS = ['Ideas', 'Saved', 'Activity'];

export default function Profile() {
  const { username } = useParams();
  const [activeTab, setActiveTab] = useState('Ideas');
  const { getUserIdeas, getUserStats, getSavedIdeas, activity } = useIdeas();

  const profileUser = MOCK_USERS.find((u) => u.username === username) || {
    name: username,
    username,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
    bio: 'Idea enthusiast on Idea Hub.',
    location: 'Unknown',
    website: '',
    followers: 0,
    following: 0,
  };

  const userIdeas = getUserIdeas(username);
  const stats = getUserStats(username);

  return (
    <div className="pt-24 pb-24 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 p-6 md:p-8 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700">
            <UserAvatar src={profileUser.avatar} name={profileUser.name} size="xl" />
            <div className="flex-1">
              <h1 className="text-2xl md:text-3xl font-bold text-navy-900 dark:text-white font-display mb-1">
                {profileUser.name}
              </h1>
              <p className="text-slate-500 dark:text-slate-400 mb-3">@{profileUser.username}</p>
              <p className="text-slate-600 dark:text-slate-300 mb-4">{profileUser.bio}</p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                {profileUser.location && (
                  <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {profileUser.location}</span>
                )}
                {profileUser.website && (
                  <a href={profileUser.website} className="flex items-center gap-1 hover:text-accent-purple" target="_blank" rel="noopener noreferrer">
                    <Globe className="w-4 h-4" /> Website
                  </a>
                )}
              </div>
            </div>
            <div className="flex gap-6 text-center">
              <div>
                <p className="text-xl font-bold text-navy-900 dark:text-white">{stats.ideasCount}</p>
                <p className="text-xs text-slate-500">Ideas</p>
              </div>
              <div>
                <p className="text-xl font-bold text-navy-900 dark:text-white">{stats.totalUpvotes}</p>
                <p className="text-xs text-slate-500">Upvotes</p>
              </div>
              <div>
                <p className="text-xl font-bold text-navy-900 dark:text-white">{profileUser.followers}</p>
                <p className="text-xs text-slate-500">Followers</p>
              </div>
              <div>
                <p className="text-xl font-bold text-navy-900 dark:text-white">{profileUser.following}</p>
                <p className="text-xs text-slate-500">Following</p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="flex gap-1 mb-8 border-b border-slate-200 dark:border-navy-700">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-3 text-sm font-medium transition-colors border-b-2 -mb-px ${
                activeTab === tab
                  ? 'border-accent-purple text-accent-purple'
                  : 'border-transparent text-slate-500 hover:text-navy-900 dark:hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'Ideas' && <IdeaGrid ideas={userIdeas} />}
        {activeTab === 'Saved' && <IdeaGrid ideas={getSavedIdeas()} />}
        {activeTab === 'Activity' && (
          <div className="space-y-4">
            {activity.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700"
              >
                <div className="w-10 h-10 rounded-full bg-accent-purple/10 flex items-center justify-center">
                  {item.type === 'upvote' && <Heart className="w-5 h-5 text-accent-purple" />}
                  {item.type === 'comment' && <Users className="w-5 h-5 text-accent-purple" />}
                  {item.type === 'trending' && <Heart className="w-5 h-5 text-accent-purple" />}
                </div>
                <div>
                  <p className="text-sm text-navy-900 dark:text-white">{item.message}</p>
                  <p className="text-xs text-slate-400">{item.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
