import { UserSession, Locale } from '../types';

/** In-memory session store */
const sessions = new Map<number, UserSession>();

/**
 * Get or create a user session
 */
export function getSession(userId: number): UserSession {
  if (!sessions.has(userId)) {
    sessions.set(userId, createDefaultSession());
  }
  return sessions.get(userId)!;
}

/**
 * Update a user session
 */
export function updateSession(userId: number, updates: Partial<UserSession>): UserSession {
  const session = getSession(userId);
  const updated = { ...session, ...updates };
  sessions.set(userId, updated);
  return updated;
}

/**
 * Reset application wizard state
 */
export function resetWizard(userId: number): void {
  const session = getSession(userId);
  session.step = 'idle';
  session.application = {};
  sessions.set(userId, session);
}

/**
 * Set user locale
 */
export function setLocale(userId: number, locale: Locale): void {
  const session = getSession(userId);
  session.locale = locale;
  sessions.set(userId, session);
}

/**
 * Track a bot message ID for cleanup
 */
export function trackMessage(userId: number, messageId: number): void {
  const session = getSession(userId);
  session.lastBotMessageIds.push(messageId);
  // Keep only last 20 message IDs
  if (session.lastBotMessageIds.length > 20) {
    session.lastBotMessageIds = session.lastBotMessageIds.slice(-20);
  }
  sessions.set(userId, session);
}

/**
 * Create a default session
 */
function createDefaultSession(): UserSession {
  return {
    locale: 'ru',
    step: 'idle',
    application: {},
    lastBotMessageIds: [],
  };
}
