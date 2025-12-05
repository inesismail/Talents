"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useUser } from "@/hooks/useUser";
import { useConnections } from "@/hooks/useConnections";
import styles from "./collaborations.module.css";

export default function CollaborationsPage() {
  const router = useRouter();
  const { user, loading: userLoading } = useUser();
  const {
    receivedRequests,
    sentRequests,
    acceptedConnections,
    acceptConnection,
    rejectConnection,
    fetchConnections,
    loading,
    loadingConnections,
    error,
  } = useConnections();

  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [processingId, setProcessingId] = useState<string | null>(null);

  useEffect(() => {
    if (!userLoading && !user) {
      router.push("/auth/login");
    }
  }, [user, userLoading, router]);

  const handleAccept = async (connectionId: string, senderName?: string) => {
    try {
      setProcessingId(connectionId);
      setSuccessMessage(null);
      await acceptConnection(connectionId);
      setSuccessMessage(
        `✅ Collaboration acceptée avec ${senderName || "l'utilisateur"} !`
      );
      // Auto-hide success message after 5 seconds
      setTimeout(() => {
        setSuccessMessage(null);
      }, 5000);
    } catch (err) {
      console.error("Error accepting connection:", err);
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (connectionId: string) => {
    try {
      setProcessingId(connectionId);
      setSuccessMessage(null);
      await rejectConnection(connectionId);
      setSuccessMessage("❌ Collaboration refusée");
      setTimeout(() => {
        setSuccessMessage(null);
      }, 3000);
    } catch (err) {
      console.error("Error rejecting connection:", err);
    } finally {
      setProcessingId(null);
    }
  };

  if (userLoading || loadingConnections) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>
          <p>Chargement des collaborations...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>💼 Mes Collaborations</h1>
        <p>Gérez vos demandes de collaboration</p>
      </div>

      {error && (
        <div className={styles.error}>
          <p>{error}</p>
          <button onClick={fetchConnections} className={styles.retry_btn}>
            Réessayer
          </button>
        </div>
      )}

      {successMessage && (
        <div className={styles.success}>
          <p>{successMessage}</p>
          <button
            onClick={() => setSuccessMessage(null)}
            className={styles.close_btn}
          >
            ✕
          </button>
        </div>
      )}

      <div className={styles.sections}>
        {/* Received Requests */}
        <section className={styles.section}>
          <h2>Demandes Reçues</h2>
          {receivedRequests.length === 0 ? (
            <p className={styles.empty}>Aucune demande reçue</p>
          ) : (
            <div className={styles.requests_list}>
              {receivedRequests.map((request) => (
                <div key={request.id} className={styles.request_card}>
                  <div className={styles.request_header}>
                    <div className={styles.profile_info}>
                      {request.sender?.avatar_url && (
                        <img
                          src={request.sender.avatar_url}
                          alt={request.sender.fullname}
                          className={styles.avatar}
                        />
                      )}
                      <div>
                        <h3>{request.sender?.fullname || "Utilisateur"}</h3>
                        <p className={styles.date}>
                          {request.created_at
                            ? new Date(request.created_at).toLocaleDateString("fr-FR")
                            : ""}
                        </p>
                      </div>
                    </div>
                    <span className={styles.badge_pending}>En attente</span>
                  </div>
                  {request.message && (
                    <p className={styles.message}>{request.message}</p>
                  )}
                  <div className={styles.actions}>
                    <button
                      onClick={() =>
                        handleAccept(
                          request.id,
                          request.sender?.fullname
                        )
                      }
                      className={styles.accept_btn}
                      disabled={loading || processingId === request.id}
                    >
                      {processingId === request.id ? (
                        <>⏳ Traitement...</>
                      ) : (
                        <>✓ Accepter</>
                      )}
                    </button>
                    <button
                      onClick={() => handleReject(request.id)}
                      className={styles.reject_btn}
                      disabled={loading || processingId === request.id}
                    >
                      {processingId === request.id ? (
                        <>⏳ Traitement...</>
                      ) : (
                        <>✕ Refuser</>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Sent Requests */}
        <section className={styles.section}>
          <h2>Demandes Envoyées</h2>
          {sentRequests.length === 0 ? (
            <p className={styles.empty}>Aucune demande envoyée</p>
          ) : (
            <div className={styles.requests_list}>
              {sentRequests.map((request) => (
                <div key={request.id} className={styles.request_card}>
                  <div className={styles.request_header}>
                    <div className={styles.profile_info}>
                      {request.receiver?.avatar_url && (
                        <img
                          src={request.receiver.avatar_url}
                          alt={request.receiver.fullname}
                          className={styles.avatar}
                        />
                      )}
                      <div>
                        <h3>{request.receiver?.fullname || "Utilisateur"}</h3>
                        <p className={styles.date}>
                          {request.created_at
                            ? new Date(request.created_at).toLocaleDateString("fr-FR")
                            : ""}
                        </p>
                      </div>
                    </div>
                    <span className={styles.badge_pending}>En attente</span>
                  </div>
                  {request.message && (
                    <p className={styles.message}>{request.message}</p>
                  )}
                  <Link
                    href={`/profile/${request.receiver_id}`}
                    className={styles.view_profile_btn}
                  >
                    Voir le profil
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Accepted Connections */}
        <section className={styles.section}>
          <h2>Collaborations Acceptées</h2>
          {acceptedConnections.length === 0 ? (
            <p className={styles.empty}>Aucune collaboration acceptée</p>
          ) : (
            <div className={styles.connections_list}>
              {acceptedConnections.map((connection) => {
                const otherProfile = connection.sender || connection.receiver;
                return (
                  <div key={connection.id} className={styles.connection_card}>
                    <div className={styles.profile_info}>
                      {otherProfile?.avatar_url && (
                        <img
                          src={otherProfile.avatar_url}
                          alt={otherProfile.fullname}
                          className={styles.avatar}
                        />
                      )}
                      <div>
                        <h3>{otherProfile?.fullname || "Utilisateur"}</h3>
                        <p className={styles.date}>
                          Acceptée le{" "}
                          {connection.created_at
                            ? new Date(connection.created_at).toLocaleDateString("fr-FR")
                            : ""}
                        </p>
                      </div>
                    </div>
                    <span className={styles.badge_accepted}>✓ Acceptée</span>
                    <Link
                      href={`/profile/${otherProfile?.id}`}
                      className={styles.view_profile_btn}
                    >
                      Voir le profil
                    </Link>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      <div className={styles.footer}>
        <Link href="/dashboard" className={styles.back_link}>
          ← Retour au tableau de bord
        </Link>
      </div>
    </div>
  );
}

