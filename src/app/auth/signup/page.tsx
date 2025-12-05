"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/utils/supabaseClient";
import styles from "./signup.module.css";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!email || !password) {
      setError("Veuillez remplir tous les champs");
      return;
    }

    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }

    if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères");
      return;
    }

    try {
      setLoading(true);

      // Sign up with Supabase Auth (without email confirmation for dev)
      const { data: authData, error: authError } = await supabase.auth.signUp(
        {
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        }
      );

      if (authError) {
        console.error("Auth error:", authError);
        throw authError;
      }

      if (authData.user) {
        // Ensure session is available
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        
        if (sessionError) {
          console.error("Session error:", sessionError);
          throw new Error("Erreur lors de la récupération de la session");
        }

        // Create profile manually as backup (trigger may fail or be delayed)
        try {
          const { error: profileError } = await supabase
            .from("profiles")
            .upsert({
              user_id: authData.user.id,
              fullname: "",
              bio: "",
              skills: [],
              passions: [],
              languages: [],
              projects: [],
            }, {
              onConflict: "user_id"
            });

          if (profileError) {
            console.warn("Profile creation warning (may already exist):", profileError);
            // Don't throw - profile might already exist from trigger
          }
        } catch (profileErr) {
          console.warn("Profile creation attempt failed (may already exist):", profileErr);
          // Continue anyway - profile might already exist from trigger
        }
        
        // Show success message
        setError(null);
        
        // Redirect to dashboard
        router.push("/dashboard");
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Une erreur est survenue";
      console.error("Sign up error:", errorMessage);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.form_wrapper}>
        <div className={styles.form_content}>
          <h1>Créer un Compte</h1>
          <p>Rejoignez la communauté CESI Talents</p>

          <form onSubmit={handleSignUp} className={styles.form}>
            <div className={styles.form_group}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="votre@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.input}
                disabled={loading}
              />
            </div>

            <div className={styles.form_group}>
              <label htmlFor="password">Mot de passe</label>
              <input
                id="password"
                type="password"
                placeholder="Minimum 6 caractères"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={styles.input}
                disabled={loading}
              />
            </div>

            <div className={styles.form_group}>
              <label htmlFor="confirmPassword">Confirmer le mot de passe</label>
              <input
                id="confirmPassword"
                type="password"
                placeholder="Confirmer votre mot de passe"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={styles.input}
                disabled={loading}
              />
            </div>

            {error && <div className={styles.error}>{error}</div>}

            <button
              type="submit"
              className={styles.submit_btn}
              disabled={loading}
            >
              {loading ? "Création en cours..." : "Créer mon compte"}
            </button>
          </form>

          <div className={styles.footer}>
            <p>
              Vous avez déjà un compte ?{" "}
              <Link href="/auth/login">Se connecter</Link>
            </p>
          </div>
        </div>

        <div className={styles.illustration}>
          <div className={styles.blob}></div>
        </div>
      </div>
    </div>
  );
}
