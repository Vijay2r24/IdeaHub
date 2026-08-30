import { createContext, useContext, useCallback, useMemo, useState } from 'react';
import { getItem, setItem, STORAGE_KEYS } from '../utils/storage';

const DEFAULT_USER = {
  id: 'current',
  name: 'You',
  username: 'you',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=you',
};

const IdeasContext = createContext();

export function IdeasProvider({ children }) {
  const user = DEFAULT_USER;
  const [ideas, setIdeas] = useState(() => getItem(STORAGE_KEYS.IDEAS, []));
  const [upvotes, setUpvotes] = useState(() => getItem(STORAGE_KEYS.UPVOTES, []));
  const [bookmarks, setBookmarks] = useState(() => getItem(STORAGE_KEYS.BOOKMARKS, []));
  const [comments, setComments] = useState(() => getItem(STORAGE_KEYS.COMMENTS, {}));
  const [activity, setActivity] = useState(() => getItem(STORAGE_KEYS.ACTIVITY, []));
  const [toasts, setToasts] = useState([]);

  const persist = useCallback((key, data) => setItem(key, data), []);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 6000);
  }, []);

  const addIdea = useCallback((ideaData) => {
    const newIdea = {
      ...ideaData,
      id: String(Date.now()),
      creator: {
        name: ideaData.submitterName || user.name,
        username: (ideaData.submitterName || user.name).toLowerCase().replace(/\s+/g, ''),
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(ideaData.submitterName || user.name)}`,
      },
      upvotes: 0,
      comments: 0,
      views: 0,
      createdAt: new Date().toISOString().split('T')[0],
      isUserSubmitted: true,
    };
    setIdeas((prev) => {
      const updated = [newIdea, ...prev];
      persist(STORAGE_KEYS.IDEAS, updated);
      return updated;
    });
    showToast(
      "Thank you for sharing your idea! Our team will review it, and selected ideas may be eligible for a Z-Cat Money Reward / Prize."
    );
    return newIdea;
  }, [user, persist, showToast]);

  const updateIdea = useCallback((id, updates) => {
    setIdeas((prev) => {
      const updated = prev.map((i) => (i.id === id ? { ...i, ...updates } : i));
      persist(STORAGE_KEYS.IDEAS, updated);
      return updated;
    });
    showToast('Idea updated successfully');
  }, [persist, showToast]);

  const deleteIdea = useCallback((id) => {
    setIdeas((prev) => {
      const updated = prev.filter((i) => i.id !== id);
      persist(STORAGE_KEYS.IDEAS, updated);
      return updated;
    });
    showToast('Idea deleted', 'info');
  }, [persist, showToast]);

  const toggleUpvote = useCallback((id) => {
    setUpvotes((prev) => {
      const has = prev.includes(id);
      const updated = has ? prev.filter((v) => v !== id) : [...prev, id];
      persist(STORAGE_KEYS.UPVOTES, updated);
      setIdeas((ideas) => {
        const newIdeas = ideas.map((i) =>
          i.id === id ? { ...i, upvotes: i.upvotes + (has ? -1 : 1) } : i
        );
        persist(STORAGE_KEYS.IDEAS, newIdeas);
        return newIdeas;
      });
      return updated;
    });
  }, [persist]);

  const toggleBookmark = useCallback((id) => {
    setBookmarks((prev) => {
      const has = prev.includes(id);
      const updated = has ? prev.filter((b) => b !== id) : [...prev, id];
      persist(STORAGE_KEYS.BOOKMARKS, updated);
      showToast(has ? 'Removed from saved' : 'Idea saved!', has ? 'info' : 'success');
      return updated;
    });
  }, [persist, showToast]);

  const addComment = useCallback((ideaId, text) => {
    if (!user || !text.trim()) return;
    const newComment = {
      id: `c${Date.now()}`,
      user,
      text: text.trim(),
      createdAt: new Date().toISOString(),
      likes: 0,
    };
    setComments((prev) => {
      const ideaComments = prev[ideaId] || [];
      const updated = { ...prev, [ideaId]: [newComment, ...ideaComments] };
      persist(STORAGE_KEYS.COMMENTS, updated);
      return updated;
    });
    setIdeas((prev) => {
      const updated = prev.map((i) =>
        i.id === ideaId ? { ...i, comments: i.comments + 1 } : i
      );
      persist(STORAGE_KEYS.IDEAS, updated);
      return updated;
    });
    showToast('Comment added');
  }, [user, persist, showToast]);

  const incrementViews = useCallback((id) => {
    setIdeas((prev) => {
      const updated = prev.map((i) => (i.id === id ? { ...i, views: i.views + 1 } : i));
      persist(STORAGE_KEYS.IDEAS, updated);
      return updated;
    });
  }, [persist]);

  const getIdeaById = useCallback((id) => ideas.find((i) => i.id === id), [ideas]);

  const filterIdeas = useCallback(({ search = '', category = 'All', sort = 'Newest' } = {}) => {
    let filtered = [...ideas];

    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q) ||
          i.category.toLowerCase().includes(q) ||
          i.tags.some((t) => t.toLowerCase().includes(q)) ||
          i.creator.name.toLowerCase().includes(q)
      );
    }

    if (category && category !== 'All') {
      filtered = filtered.filter(
        (i) => i.category.toLowerCase() === category.toLowerCase()
      );
    }

    switch (sort) {
      case 'Trending':
        filtered.sort((a, b) => (b.trending ? 1 : 0) - (a.trending ? 1 : 0) || b.upvotes - a.upvotes);
        break;
      case 'Most Upvoted':
        filtered.sort((a, b) => b.upvotes - a.upvotes);
        break;
      case 'Most Viewed':
        filtered.sort((a, b) => b.views - a.views);
        break;
      case 'Most Discussed':
        filtered.sort((a, b) => b.comments - a.comments);
        break;
      case 'Newest':
      default:
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return filtered;
  }, [ideas]);

  const getTrendingIdeas = useCallback(() => {
    return [...ideas]
      .filter((i) => i.trending)
      .sort((a, b) => b.upvotes - a.upvotes)
      .slice(0, 10);
  }, [ideas]);

  const getCategoryCount = useCallback((categoryName) => {
    return ideas.filter((i) => i.category.toLowerCase() === categoryName.toLowerCase()).length;
  }, [ideas]);

  const getUserIdeas = useCallback((username) => {
    return ideas.filter((i) => i.creator.username === username);
  }, [ideas]);

  const getSubmittedIdeas = useCallback(() => {
    return [...ideas]
      .filter((i) => i.isUserSubmitted)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [ideas]);

  const value = useMemo(() => ({
    ideas,
    upvotes,
    bookmarks,
    comments,
    activity,
    toasts,
    addIdea,
    updateIdea,
    deleteIdea,
    toggleUpvote,
    toggleBookmark,
    addComment,
    incrementViews,
    getIdeaById,
    filterIdeas,
    getTrendingIdeas,
    getCategoryCount,
    getUserIdeas,
    getSubmittedIdeas,
    showToast,
    isUpvoted: (id) => upvotes.includes(id),
    isBookmarked: (id) => bookmarks.includes(id),
    getSavedIdeas: () => ideas.filter((i) => bookmarks.includes(i.id)),
    getUserStats: (username) => {
      const userIdeas = ideas.filter((i) => i.creator.username === username);
      return {
        ideasCount: userIdeas.length,
        totalUpvotes: userIdeas.reduce((sum, i) => sum + i.upvotes, 0),
      };
    },
  }), [
    ideas, upvotes, bookmarks, comments, activity, toasts,
    addIdea, updateIdea, deleteIdea, toggleUpvote, toggleBookmark,
    addComment, incrementViews, getIdeaById, filterIdeas,
    getTrendingIdeas, getCategoryCount, getUserIdeas, getSubmittedIdeas, showToast,
  ]);

  return <IdeasContext.Provider value={value}>{children}</IdeasContext.Provider>;
}

export function useIdeas() {
  const ctx = useContext(IdeasContext);
  if (!ctx) throw new Error('useIdeas must be used within IdeasProvider');
  return ctx;
}
