"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "@/hooks/useUser";
import { signOut } from "@/utils/supabaseClient";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const { user, loading } = useUser();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut();
      router.push("/");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          🎯 Carte des Talents
        </Link>

        <ul className={styles.nav_links}>
          <li>
            <Link href="/">Accueil</Link>
          </li>
          <li>
            <Link href="/discover">Découvrir les talents</Link>
          </li>

          {!loading && user ? (
            <>
              <li>
                <Link href="/dashboard">Mon Tableau de Bord</Link>
              </li>
              <li>
                <Link href="/dashboard/collaborations">💼 Collaborations</Link>
              </li>
              <li>
                <button onClick={handleLogout} className={styles.logout_btn}>
                  Déconnexion
                </button>
              </li>
            </>
          ) : !loading ? (
            <>
              <li>
                <Link href="/auth/login">Connexion</Link>
              </li>
              <li>
                <Link href="/auth/signup" className={styles.signup_btn}>
                  Inscription
                </Link>
              </li>
            </>
          ) : null}
        </ul>
      </div>
    </nav>
  );
}
