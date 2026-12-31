import { createContext, useContext } from 'react';

export const ProfileContext = createContext(null);

/**
 * Returns openProfile(officer, originElement). The profile opens out of
 * originElement: the card, bar or badge that was clicked.
 */
export function useOpenProfile() {
  return useContext(ProfileContext);
}
