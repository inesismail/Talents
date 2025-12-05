"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useUser } from "@/hooks/useUser";
import ProfileForm from "@/components/ProfileForm";
import { Profile } from "@/types";
import styles from "./dashboard.module.css";

export default function Dashboard() {
  const router = useRouter();
  const { user, userProfile, loading, error } = useUser();
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className={styles.loading}>
        <p>Chargement de votre profil...</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const handleProfileSuccess = (profile: Profile) => {
    setEditMode(false);
    // The useUser hook will automatically update the profile
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Mon Tableau de Bord</h1>
        <p>Bienvenue, {userProfile?.fullname || "utilisateur"} !</p>
      </div>

      <div className={styles.dashboard_grid}>
        <aside className={styles.sidebar}>
          <nav className={styles.nav_menu}>
            <h3>Menu</h3>
            <ul>
              <li>
                <a href="#profile" onClick={() => setEditMode(false)}>
                  Mon Profil
                </a>
              </li>
              <li>
                <Link href="/discover">Découvrir les talents</Link>
              </li>
              <li>
                <Link href="/dashboard/collaborations">Mes Connexions</Link>
              </li>
            </ul>
          </nav>

          <div className={styles.profile_card}>
            {userProfile && (
              <>
                {userProfile.avatar_url && (
                  <img
                    src={userProfile.avatar_url}
                    alt={userProfile.fullname}
                    className={styles.avatar}
                  />
                )}
                <h3>{userProfile.fullname}</h3>
                {userProfile.talent_verified && (
                  <span className={styles.verified_badge}>✓ Verified</span>
                )}
                <p className={styles.email}>{user.email}</p>
              </>
            )}
          </div>
        </aside>

        <main className={styles.main_content}>
          {!editMode && userProfile ? (
            <div className={styles.profile_view}>
              <div className={styles.profile_header}>
                <h2>Mon Profil</h2>
                <button
                  onClick={() => setEditMode(true)}
                  className={styles.edit_btn}
                >
                  Modifier le Profil
                </button>
              </div>

              {userProfile.bio && (
                <div className={styles.section}>
                  <h3>Biographie</h3>
                  <p>{userProfile.bio}</p>
                </div>
              )}

              {userProfile.skills && userProfile.skills.length > 0 && (
                <div className={styles.section}>
                  <h3>Compétences</h3>
                  <div className={styles.tags}>
                    {userProfile.skills.map((skill, idx) => (
                      <span key={idx} className={styles.tag}>
                        {skill.name}
                        <span className={styles.level}>Lvl {skill.level}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {userProfile.passions && userProfile.passions.length > 0 && (
                <div className={styles.section}>
                  <h3>Passions</h3>
                  <div className={styles.tags}>
                    {userProfile.passions.map((passion, idx) => (
                      <span key={idx} className={styles.passion_tag}>
                        {passion}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {userProfile.languages && userProfile.languages.length > 0 && (
                <div className={styles.section}>
                  <h3>Langues</h3>
                  <div className={styles.languages}>
                    {userProfile.languages.map((lang, idx) => (
                      <div key={idx} className={styles.language_item}>
                        {lang.name} - {lang.level}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(!userProfile.bio ||
                (userProfile.skills?.length === 0 &&
                  userProfile.passions?.length === 0)) && (
                <div className={styles.empty_state}>
                  <p>Complétez votre profil pour attirer plus de talents !</p>
                  <button
                    onClick={() => setEditMode(true)}
                    className={styles.cta_btn}
                  >
                    Commencer à compléter mon profil
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div>
              <h2>Modifier mon Profil</h2>
              <ProfileForm
                initialProfile={userProfile || undefined}
                onSuccess={handleProfileSuccess}
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
