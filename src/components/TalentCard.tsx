"use client";

import Link from "next/link";
import { Profile } from "@/types";
import styles from "./TalentCard.module.css";

interface TalentCardProps {
  profile: Profile;
}

export default function TalentCard({ profile }: TalentCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        {profile.avatar_url && (
          <img
            src={profile.avatar_url}
            alt={profile.fullname}
            className={styles.avatar}
          />
        )}
        <div className={styles.header_content}>
          <h3 className={styles.name}>{profile.fullname}</h3>
          {profile.talent_verified && (
            <span className={styles.verified_badge}>✓ Talent Verified</span>
          )}
        </div>
      </div>

      {profile.bio && <p className={styles.bio}>{profile.bio}</p>}

      {profile.skills && profile.skills.length > 0 && (
        <div className={styles.section}>
          <h4>Compétences</h4>
          <div className={styles.tags}>
            {profile.skills.map((skill, idx) => (
              <span key={idx} className={styles.tag}>
                {skill.name}
                <span className={styles.level}>Lvl {skill.level}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {profile.passions && profile.passions.length > 0 && (
        <div className={styles.section}>
          <h4>Passions</h4>
          <div className={styles.tags}>
            {profile.passions.map((passion, idx) => (
              <span key={idx} className={styles.passion_tag}>
                {passion}
              </span>
            ))}
          </div>
        </div>
      )}

      {profile.languages && profile.languages.length > 0 && (
        <div className={styles.section}>
          <h4>Langues</h4>
          <div className={styles.languages}>
            {profile.languages.map((lang, idx) => (
              <div key={idx} className={styles.language_item}>
                {lang.name} - {lang.level}
              </div>
            ))}
          </div>
        </div>
      )}

      {profile.projects && profile.projects.length > 0 && (
        <div className={styles.section}>
          <h4>Projets ({profile.projects.length})</h4>
        </div>
      )}

      <Link href={`/profile/${profile.id}`} className={styles.view_profile_btn}>
        Voir le profil complet
      </Link>
    </div>
  );
}
