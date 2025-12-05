import { useState, useEffect } from "react";
import { supabase } from "@/utils/supabaseClient";
import { useUser } from "./useUser";
import { Connection, Profile } from "@/types";

export interface ConnectionWithProfiles extends Connection {
  sender?: Profile;
  receiver?: Profile;
}

export function useConnections() {
  const { user, userProfile } = useUser();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receivedRequests, setReceivedRequests] = useState<ConnectionWithProfiles[]>([]);
  const [sentRequests, setSentRequests] = useState<ConnectionWithProfiles[]>([]);
  const [acceptedConnections, setAcceptedConnections] = useState<ConnectionWithProfiles[]>([]);
  const [loadingConnections, setLoadingConnections] = useState(true);

  const sendCollaborationRequest = async (
    receiverProfileId: string,
    reason: string,
    message?: string
  ) => {
    if (!user) {
      throw new Error("Vous devez être connecté pour envoyer une demande");
    }

    try {
      setLoading(true);
      setError(null);

      // First, get the sender's profile ID
      const { data: senderProfile, error: senderError } = await supabase
        .from("profiles")
        .select("id")
        .eq("user_id", user.id)
        .single();

      if (senderError || !senderProfile) {
        throw new Error("Profil expéditeur non trouvé");
      }

      // Check if connection already exists
      const { data: existingConnections, error: checkError } = await supabase
        .from("connections")
        .select("*")
        .eq("sender_id", senderProfile.id)
        .eq("receiver_id", receiverProfileId);

      if (checkError) {
        throw checkError;
      }

      if (existingConnections && existingConnections.length > 0) {
        throw new Error("Une demande de collaboration a déjà été envoyée");
      }

      // Create the connection request
      const { data, error: insertError } = await supabase
        .from("connections")
        .insert({
          sender_id: senderProfile.id,
          receiver_id: receiverProfileId,
          status: "pending",
          message: message || "",
        })
        .select()
        .single();

      if (insertError) {
        throw insertError;
      }

      return data;
    } catch (err) {
      const errorMsg =
        err instanceof Error ? err.message : "Erreur lors de l'envoi de la demande";
      setError(errorMsg);
      throw new Error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const fetchConnections = async () => {
    if (!userProfile) {
      console.log("No userProfile, skipping fetchConnections");
      return;
    }

    try {
      setLoadingConnections(true);
      setError(null);

      console.log("Fetching connections for profile:", userProfile.id);

      // Fetch received requests (simplified query first)
      const { data: received, error: receivedError } = await supabase
        .from("connections")
        .select("*")
        .eq("receiver_id", userProfile.id)
        .order("created_at", { ascending: false });

      console.log("Received connections:", received, "Error:", receivedError);

      if (receivedError) {
        console.error("Error fetching received connections:", receivedError);
        throw receivedError;
      }

      // Fetch sent requests
      const { data: sent, error: sentError } = await supabase
        .from("connections")
        .select("*")
        .eq("sender_id", userProfile.id)
        .order("created_at", { ascending: false });

      console.log("Sent connections:", sent, "Error:", sentError);

      if (sentError) {
        console.error("Error fetching sent connections:", sentError);
        throw sentError;
      }

      // Fetch profiles for received requests
      const receivedWithProfiles: ConnectionWithProfiles[] = [];
      if (received && received.length > 0) {
        const senderIds = [...new Set(received.map(c => c.sender_id))];
        const { data: senderProfiles, error: profilesError } = await supabase
          .from("profiles")
          .select("*")
          .in("id", senderIds);

        if (profilesError) {
          console.error("Error fetching sender profiles:", profilesError);
        } else {
          const profilesMap = new Map((senderProfiles || []).map(p => [p.id, p]));
          received.forEach(conn => {
            receivedWithProfiles.push({
              ...conn,
              sender: profilesMap.get(conn.sender_id),
            });
          });
        }
      }

      // Fetch profiles for sent requests
      const sentWithProfiles: ConnectionWithProfiles[] = [];
      if (sent && sent.length > 0) {
        const receiverIds = [...new Set(sent.map(c => c.receiver_id))];
        const { data: receiverProfiles, error: profilesError } = await supabase
          .from("profiles")
          .select("*")
          .in("id", receiverIds);

        if (profilesError) {
          console.error("Error fetching receiver profiles:", profilesError);
        } else {
          const profilesMap = new Map((receiverProfiles || []).map(p => [p.id, p]));
          sent.forEach(conn => {
            sentWithProfiles.push({
              ...conn,
              receiver: profilesMap.get(conn.receiver_id),
            });
          });
        }
      }

      // Separate pending and accepted
      const receivedPending = receivedWithProfiles.filter(c => c.status === "pending");
      const sentPending = sentWithProfiles.filter(c => c.status === "pending");
      const accepted = [
        ...receivedWithProfiles.filter(c => c.status === "accepted"),
        ...sentWithProfiles.filter(c => c.status === "accepted"),
      ];

      console.log("Final data - Received:", receivedPending.length, "Sent:", sentPending.length, "Accepted:", accepted.length);

      setReceivedRequests(receivedPending);
      setSentRequests(sentPending);
      setAcceptedConnections(accepted);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Erreur lors du chargement";
      setError(errorMsg);
      console.error("Error fetching connections:", err);
    } finally {
      setLoadingConnections(false);
    }
  };

  const acceptConnection = async (connectionId: string) => {
    try {
      setLoading(true);
      setError(null);

      const { error: updateError } = await supabase
        .from("connections")
        .update({ status: "accepted" })
        .eq("id", connectionId);

      if (updateError) throw updateError;

      await fetchConnections();
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Erreur lors de l'acceptation";
      setError(errorMsg);
      throw new Error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const rejectConnection = async (connectionId: string) => {
    try {
      setLoading(true);
      setError(null);

      const { error: updateError } = await supabase
        .from("connections")
        .update({ status: "rejected" })
        .eq("id", connectionId);

      if (updateError) throw updateError;

      await fetchConnections();
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Erreur lors du rejet";
      setError(errorMsg);
      throw new Error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userProfile?.id) {
      fetchConnections();
    } else {
      // Reset states if no profile
      setReceivedRequests([]);
      setSentRequests([]);
      setAcceptedConnections([]);
      setLoadingConnections(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userProfile?.id]);

  return {
    sendCollaborationRequest,
    receivedRequests,
    sentRequests,
    acceptedConnections,
    acceptConnection,
    rejectConnection,
    fetchConnections,
    loading,
    loadingConnections,
    error,
  };
}

