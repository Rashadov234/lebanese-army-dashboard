import { useCallback, useState } from 'react';
import { ProfileContext } from './ProfileContext.js';
import ProfileDialog from './ProfileDialog.jsx';

/** Holds the open profile, so any component inside can open one. */
export default function ProfileProvider({ children }) {
  // { officer, origin } while a profile is open; origin is a point on screen.
  const [profile, setProfile] = useState(null);

  const openProfile = useCallback((officer, originElement) => {
    const box = originElement.getBoundingClientRect();
    setProfile({
      officer,
      origin: { x: box.left + box.width / 2, y: box.top + box.height / 2 },
    });
  }, []);

  return (
    <ProfileContext value={openProfile}>
      {children}
      {profile && (
        <ProfileDialog
          officer={profile.officer}
          origin={profile.origin}
          onOfficerChange={(officer) => setProfile({ ...profile, officer })}
          onClose={() => setProfile(null)}
        />
      )}
    </ProfileContext>
  );
}
