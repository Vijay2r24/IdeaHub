const STORAGE_KEYS = {
  IDEAS: 'ideahub_ideas',
  UPVOTES: 'ideahub_upvotes',
  BOOKMARKS: 'ideahub_bookmarks',
  COMMENTS: 'ideahub_comments',
  USER: 'ideahub_user',
  THEME: 'ideahub_theme',
  ACTIVITY: 'ideahub_activity',
  USERS: 'ideahub_users',
};

export function getItem(key, fallback = null) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

export function setItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Storage error:', e);
  }
}

export function removeItem(key) {
  localStorage.removeItem(key);
}

export { STORAGE_KEYS };
