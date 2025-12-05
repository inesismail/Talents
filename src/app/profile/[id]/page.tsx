"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getProfileById } from "@/hooks/useProfiles";
import { useConnections } from "@/hooks/useConnections";
import { useUser } from "@/hooks/useUser";
import { Profile } from "@/types";
import VerifiedBadge from "@/components/VerifiedBadge";
import CollaborationModal, { CollaborationRequest } from "@/components/CollaborationModal";
import styles from "./profile.module.css";

export default function ProfilePage() {
  const params = useParams();
  const router = useRouter();
  const id = typeof params?.id === "string" ? params.id : "";
  const { user, userProfile } = useUser();
  const { sendCollaborationRequest, loading: connectionLoading } = useConnections();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCollaborationModal, setShowCollaborationModal] = useState(false);
  const [collaborationError, setCollaborationError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const data = await getProfileById(id);
        if (!data) {
          setError("Profil non trouvé");
          return;
        }
        setProfile(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Une erreur est survenue"
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProfile();
    }
  }, [id]);

  if (loading) {
    return <div className={styles.loading}>Chargement du profil...</div>;
  }

  if (error || !profile) {
    return (
      <div className={styles.error_container}>
        <h1>Erreur</h1>
        <p>{error || "Profil non trouvé"}</p>
        <Link href="/discover" className={styles.back_link}>
          Retour à la découverte
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Link href="/discover" className={styles.back_link}>
        ← Retour à la découverte
      </Link>

      <div className={styles.profile_header}>
        <div className={styles.header_content}>
          {profile.avatar_url && (
            <img
              src={profile.avatar_url}
              alt={profile.fullname}
              className={styles.avatar}
            />
          )}

          <div className={styles.header_info}>
            <div className={styles.name_section}>
              <h1>{profile.fullname}</h1>
              <VerifiedBadge verified={profile.talent_verified} size="large" />
            </div>

            {profile.bio && (
              <p className={styles.bio}>{profile.bio}</p>
            )}
          </div>
        </div>
      </div>

      <div className={styles.content_grid}>
        <section className={styles.section}>
          <h2>Compétences Techniques</h2>
          {profile.skills && profile.skills.length > 0 ? (
            <div className={styles.skills_list}>
              {profile.skills.map((skill, idx) => (
                <div key={idx} className={styles.skill_item}>
                  <span className={styles.skill_name}>{skill.name}</span>
                  <div className={styles.skill_bar}>
                    <div
                      className={styles.skill_fill}
                      style={{ width: `${(skill.level / 5) * 100}%` }}
                    ></div>
                  </div>
                  <span className={styles.skill_level}>{skill.level}/5</span>
                </div>
              ))}
            </div>
          ) : (
            <p className={styles.empty_message}>Aucune compétence listée</p>
          )}
        </section>

        <section className={styles.section}>
          <h2>Passions & Centres d&apos;Intérêt</h2>
          {profile.passions && profile.passions.length > 0 ? (
            <div className={styles.passions_list}>
              {profile.passions.map((passion, idx) => (
                <span key={idx} className={styles.passion_tag}>
                  {passion}
                </span>
              ))}
            </div>
          ) : (
            <p className={styles.empty_message}>Aucune passion listée</p>
          )}
        </section>

        <section className={styles.section}>
          <h2>Langues</h2>
          {profile.languages && profile.languages.length > 0 ? (
            <div className={styles.languages_list}>
              {profile.languages.map((lang, idx) => (
                <div key={idx} className={styles.language_item}>
                  <span className={styles.lang_name}>{lang.name}</span>
                  <span className={styles.lang_level}>{lang.level}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className={styles.empty_message}>Aucune langue listée</p>
          )}
        </section>

        {profile.projects && profile.projects.length > 0 && (
          <section className={styles.section}>
            <h2>Projets Réalisés</h2>
            <div className={styles.projects_list}>
              {profile.projects.map((project, idx) => (
                <div key={idx} className={styles.project_card}>
                  {project.image_url && (
                    <img
                      src={project.image_url}
                      alt={project.title}
                      className={styles.project_image}
                    />
                  )}
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.project_link}
                    >
                      Voir le projet →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <div className={styles.cta_section}>
        <h2>Intéressé par une collaboration ?</h2>
        {userProfile?.id === profile?.id ? (
          <p className={styles.cta_info}>C'est votre profil</p>
        ) : user ? (
          <>
            <p className={styles.cta_description}>
              Proposez une collaboration pour un projet, un besoin d'aide ou un partenariat.
            </p>
            <button 
              className={styles.contact_btn}
              onClick={() => setShowCollaborationModal(true)}
            >
              💼 Envoyer une demande de collaboration
            </button>
          </>
        ) : (
          <Link href="/auth/login" className={styles.contact_btn}>
            Se connecter pour collaborer
          </Link>
        )}
      </div>

      <CollaborationModal
        isOpen={showCollaborationModal}
        onClose={() => setShowCollaborationModal(false)}
        onSubmit={async (data: CollaborationRequest) => {
          try {
            setCollaborationError(null);
            await sendCollaborationRequest(
              profile?.id || "",
              data.reason,
              data.message
            );
          } catch (err) {
            setCollaborationError(
              err instanceof Error ? err.message : "Erreur lors de l'envoi"
            );
            throw err;
          }
        }}
        targetProfileName={profile?.fullname || ""}
        loading={connectionLoading}
      />
    </div>
  );
}
