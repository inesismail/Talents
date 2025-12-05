"use client";

import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footer_content}>
          <div className={styles.footer_section}>
            <h3>Carte des Talents CESI</h3>
            <p>
              Connectez les étudiants et partagez vos talents avec la
              communauté CESI.
            </p>
          </div>

          <div className={styles.footer_section}>
            <h4>Liens utiles</h4>
            <ul>
              <li>
                <a href="/">Accueil</a>
              </li>
              <li>
                <a href="/discover">Découvrir</a>
              </li>
              <li>
                <a href="/contact">Contact</a>
              </li>
            </ul>
          </div>

          <div className={styles.footer_section}>
            <h4>Ressources</h4>
            <ul>
              <li>
                <a href="#">FAQ</a>
              </li>
              <li>
                <a href="#">Conditions d&apos;utilisation</a>
              </li>
              <li>
                <a href="#">Politique de confidentialité</a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.footer_bottom}>
          <p>
            &copy; {currentYear} Carte des Talents CESI. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
