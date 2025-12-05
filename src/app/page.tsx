"use client";

import Link from "next/link";
import { useUser } from "@/hooks/useUser";
import SkillCloud from "@/components/SkillCloud";
import styles from "./page.module.css";

export default function Home() {
  const { user, loading } = useUser();

  const handleSkillClick = (skill: string) => {
    // Navigate to discover page with skill filter
    window.location.href = `/discover?skill=${encodeURIComponent(skill)}`;
  };

  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.hero_content}>
          <h1>Bienvenue sur la Carte des Talents CESI</h1>
          <p>
            Connectez-vous avec les talents de la communauté, partagez vos
            compétences et trouvez vos futurs collaborateurs.
          </p>

          {!loading && !user ? (
            <div className={styles.cta_buttons}>
              <Link href="/auth/signup" className={styles.primary_btn}>
                Créer mon Profil
              </Link>
              <Link href="/discover" className={styles.secondary_btn}>
                Explorer les Talents
              </Link>
            </div>
          ) : (
            <div className={styles.cta_buttons}>
              <Link href="/dashboard" className={styles.primary_btn}>
                Mon Tableau de Bord
              </Link>
              <Link href="/discover" className={styles.secondary_btn}>
                Découvrir les Talents
              </Link>
            </div>
          )}
        </div>

        <div className={styles.hero_image}>
          <div className={styles.floating_shape}></div>
        </div>
      </section>

      <section className={styles.features}>
        <h2>Comment ça marche ?</h2>

        <div className={styles.features_grid}>
          <div className={styles.feature_card}>
            <div className={styles.feature_icon}>👤</div>
            <h3>Créez votre Profil</h3>
            <p>Présentez vos compétences, vos passions et vos projets</p>
          </div>

          <div className={styles.feature_card}>
            <div className={styles.feature_icon}>🔍</div>
            <h3>Découvrez les Talents</h3>
            <p>Explorez les profils de la communauté CESI</p>
          </div>

          <div className={styles.feature_card}>
            <div className={styles.feature_icon}>🤝</div>
            <h3>Connectez-vous</h3>
            <p>Proposez une collaboration et trouvez vos complices</p>
          </div>

          <div className={styles.feature_card}>
            <div className={styles.feature_icon}>⭐</div>
            <h3>Soyez Verified</h3>
            <p>Gagnez le badge Talent Verified</p>
          </div>
        </div>
      </section>

      <section className={styles.skill_cloud_section}>
        <h2>Nuage de Compétences</h2>
        <p>Cliquez sur une compétence pour voir qui la maîtrise</p>
        <SkillCloud onSkillClick={handleSkillClick} />
      </section>

      <section className={styles.cta_section}>
        <h2>Prêt à rejoindre la communauté ?</h2>
        <p>
          Créez votre profil maintenant et commencez à explorer les talents de
          la communauté CESI
        </p>
        {!loading && !user && (
          <Link href="/auth/signup" className={styles.large_btn}>
            Commencer Maintenant
          </Link>
        )}
      </section>
    </main>
  );
}
