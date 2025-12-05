"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/utils/supabaseClient";
import { Profile } from "@/types";
import styles from "./admin.module.css";

export default function AdminPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    checkAdminAccess();
  }, []);

  const checkAdminAccess = async () => {
    try {
      const { data: userData } = await supabase.auth.getUser();
      // Check if user is admin (email contains "admin" or "@cesi")
      const email = userData.user?.email?.toLowerCase() || "";
      const isAdmin = email.includes("admin") || email.includes("@cesi");
      
      if (isAdmin) {
        setIsAdmin(true);
        await fetchProfiles();
      } else {
        setError("Accès refusé. Vous devez être administrateur.");
        setLoading(false);
      }
    } catch (err) {
      setError("Erreur lors de la vérification d'accès");
      setLoading(false);
    }
  };

  const fetchProfiles = async () => {
    try {
      setLoading(true);
      const { data, error: fetchError } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });

      if (fetchError) throw fetchError;
      setProfiles(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de chargement");
    } finally {
      setLoading(false);
    }
  };

  const toggleVerified = async (profileId: string, currentStatus: boolean) => {
    try {
      const newStatus = !currentStatus;
      console.log(`🔄 Toggling verified status for profile ${profileId} to ${newStatus}`);
      
      const { data, error: updateError } = await supabase
        .from("profiles")
        .update({ talent_verified: newStatus })
        .eq("id", profileId)
        .select()
        .single();

      if (updateError) {
        console.error("❌ Error updating profile:", updateError);
        throw updateError;
      }

      console.log("✅ Profile updated successfully:", data);

      // Update local state
      setProfiles(
        profiles.map((p) =>
          p.id === profileId
            ? { ...p, talent_verified: newStatus }
            : p
        )
      );
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Erreur lors de la mise à jour";
      console.error("❌ Error in toggleVerified:", err);
      alert(`Erreur: ${errorMsg}`);
    }
  };

  if (!isAdmin) {
    return (
      <div className={styles.error_container}>
        <h1>Accès Refusé</h1>
        <p>Seuls les administrateurs peuvent accéder à cette page.</p>
      </div>
    );
  }

  if (loading) {
    return <div className={styles.loading}>Chargement...</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Dashboard Admin</h1>
        <p>Gestion et validation des talents</p>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      <div className={styles.stats}>
        <div className={styles.stat_card}>
          <div className={styles.stat_number}>{profiles.length}</div>
          <div className={styles.stat_label}>Total Profils</div>
        </div>
        <div className={styles.stat_card}>
          <div className={styles.stat_number}>
            {profiles.filter((p) => p.talent_verified).length}
          </div>
          <div className={styles.stat_label}>Talents Verified</div>
        </div>
        <div className={styles.stat_card}>
          <div className={styles.stat_number}>
            {profiles.filter((p) => !p.talent_verified).length}
          </div>
          <div className={styles.stat_label}>En Attente</div>
        </div>
      </div>

      <div className={styles.table_container}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Nom</th>
              <th>Email</th>
              <th>Compétences</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {profiles.map((profile) => (
              <tr key={profile.id} className={profile.talent_verified ? styles.verified : ""}>
                <td className={styles.name_cell}>
                  <div className={styles.profile_info}>
                    {profile.avatar_url && (
                      <img
                        src={profile.avatar_url}
                        alt={profile.fullname}
                        className={styles.avatar}
                      />
                    )}
                    <span>{profile.fullname}</span>
                  </div>
                </td>
                <td className={styles.email_cell}>{profile.user_id || "N/A"}</td>
                <td className={styles.skills_cell}>
                  {profile.skills?.length || 0} compétences
                </td>
                <td className={styles.status_cell}>
                  <span
                    className={`${styles.badge} ${
                      profile.talent_verified ? styles.verified_badge : styles.pending_badge
                    }`}
                  >
                    {profile.talent_verified ? "✓ Vérifié" : "⏳ En attente"}
                  </span>
                </td>
                <td className={styles.action_cell}>
                  <button
                    onClick={() =>
                      toggleVerified(profile.id, profile.talent_verified)
                    }
                    className={`${styles.toggle_btn} ${
                      profile.talent_verified ? styles.remove_verified : styles.add_verified
                    }`}
                  >
                    {profile.talent_verified ? "Retirer" : "Vérifier"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
