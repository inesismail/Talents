"use client";

import { useState, useEffect } from "react";
import styles from "./CollaborationModal.module.css";

export interface CollaborationRequest {
  reason: string;
  message: string;
}

interface CollaborationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CollaborationRequest) => Promise<void>;
  targetProfileName: string;
  loading?: boolean;
}

export default function CollaborationModal({
  isOpen,
  onClose,
  onSubmit,
  targetProfileName,
  loading = false,
}: CollaborationModalProps) {
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      // Reset form when modal closes
      setReason("");
      setMessage("");
      setError(null);
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!reason.trim()) {
      setError("Veuillez sélectionner une raison");
      return;
    }

    try {
      setSubmitting(true);
      await onSubmit({ reason, message: message.trim() });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2>Demande de Collaboration</h2>
          <button className={styles.close_btn} onClick={onClose} type="button">
            ✕
          </button>
        </div>

        <div className={styles.content}>
          <p className={styles.intro}>
            Envoyez une demande de collaboration à <strong>{targetProfileName}</strong>
          </p>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.form_group}>
              <label htmlFor="reason">Raison de la collaboration *</label>
              <select
                id="reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className={styles.select}
                required
                disabled={submitting || loading}
              >
                <option value="">Sélectionnez une raison</option>
                <option value="project">Projet collaboratif</option>
                <option value="mentorship">Mentorat / Aide</option>
                <option value="partnership">Partenariat</option>
                <option value="learning">Apprentissage</option>
                <option value="other">Autre</option>
              </select>
            </div>

            <div className={styles.form_group}>
              <label htmlFor="message">Message (optionnel)</label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={styles.textarea}
                placeholder="Décrivez votre demande de collaboration..."
                rows={5}
                disabled={submitting || loading}
              />
            </div>

            {error && <div className={styles.error}>{error}</div>}

            <div className={styles.actions}>
              <button
                type="button"
                onClick={onClose}
                className={styles.cancel_btn}
                disabled={submitting || loading}
              >
                Annuler
              </button>
              <button
                type="submit"
                className={styles.submit_btn}
                disabled={submitting || loading || !reason.trim()}
              >
                {submitting || loading ? "Envoi..." : "Envoyer la demande"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

