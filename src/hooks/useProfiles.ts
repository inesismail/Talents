import { useEffect, useState } from "react";
import { supabase } from "@/utils/supabaseClient";
import { Profile, SearchFilters } from "@/types";

export function useProfiles(
  filters?: SearchFilters,
  excludeUserId?: string
) {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        setLoading(true);

        let query = supabase
          .from("profiles")
          .select("*")
          .order("created_at", { ascending: false });

        // Exclude current user if needed
        if (excludeUserId) {
          query = query.neq("user_id", excludeUserId);
        }

        // Apply talent verified filter
        if (filters?.talentVerifiedOnly) {
          query = query.eq("talent_verified", true);
        }

        const { data, error: fetchError } = await query;

        if (fetchError) throw fetchError;

        // Client-side filtering for complex queries on JSONB fields
        let filteredData = data || [];

        console.log("🔍 Filtering profiles with filters:", filters);
        console.log("📊 Total profiles before filtering:", filteredData.length);

        // Filter by skills - profile must have ALL selected skills
        if (filters?.skills && filters.skills.length > 0) {
          const selectedSkillsLower = filters.skills.map(s => s.toLowerCase());
          filteredData = filteredData.filter((profile) => {
            if (!profile.skills || !Array.isArray(profile.skills)) return false;
            
            const profileSkills = profile.skills.map((s: any) => {
              if (typeof s === 'string') return s.toLowerCase();
              if (s && typeof s === 'object' && s.name) return s.name.toLowerCase();
              return '';
            }).filter(Boolean);
            
            // Profile must have at least one of the selected skills
            return selectedSkillsLower.some(selectedSkill => 
              profileSkills.includes(selectedSkill)
            );
          });
          console.log("✅ After skills filter:", filteredData.length);
        }

        // Filter by passions - profile must have ALL selected passions
        if (filters?.passions && filters.passions.length > 0) {
          const selectedPassionsLower = filters.passions.map(p => p.toLowerCase());
          filteredData = filteredData.filter((profile) => {
            if (!profile.passions || !Array.isArray(profile.passions)) return false;
            
            const profilePassions = profile.passions
              .map((p: any) => (typeof p === 'string' ? p : String(p)).toLowerCase())
              .filter(Boolean);
            
            // Profile must have at least one of the selected passions
            return selectedPassionsLower.some(selectedPassion => 
              profilePassions.includes(selectedPassion)
            );
          });
          console.log("✅ After passions filter:", filteredData.length);
        }

        // Filter by languages - profile must have ALL selected languages
        if (filters?.languages && filters.languages.length > 0) {
          const selectedLanguagesLower = filters.languages.map(l => l.toLowerCase());
          filteredData = filteredData.filter((profile) => {
            if (!profile.languages || !Array.isArray(profile.languages)) return false;
            
            const profileLanguages = profile.languages.map((l: any) => {
              if (typeof l === 'string') return l.toLowerCase();
              if (l && typeof l === 'object' && l.name) return l.name.toLowerCase();
              return '';
            }).filter(Boolean);
            
            // Profile must have at least one of the selected languages
            return selectedLanguagesLower.some(selectedLang => 
              profileLanguages.includes(selectedLang)
            );
          });
          console.log("✅ After languages filter:", filteredData.length);
        }

        // Filter by search term
        if (filters?.searchTerm && filters.searchTerm.trim()) {
          const term = filters.searchTerm.toLowerCase().trim();
          filteredData = filteredData.filter((profile) => {
            const fullnameMatch = profile.fullname?.toLowerCase().includes(term) || false;
            const bioMatch = profile.bio?.toLowerCase().includes(term) || false;
            return fullnameMatch || bioMatch;
          });
          console.log("✅ After search term filter:", filteredData.length);
        }

        console.log("📊 Final filtered profiles:", filteredData.length);

        setProfiles(filteredData);
        setError(null);
      } catch (err) {
        console.error("Error fetching profiles:", err);
        setError(err instanceof Error ? err.message : "An error occurred");
        setProfiles([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProfiles();
  }, [filters, excludeUserId]);

  return { profiles, loading, error };
}

// Get a single profile by ID
export async function getProfileById(id: string): Promise<Profile | null> {
  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      console.error("Error fetching profile:", error);
      return null;
    }

    return data;
  } catch (err) {
    console.error("Error fetching profile:", err);
    return null;
  }
}

// Create or update a profile
export async function upsertProfile(profile: Partial<Profile>) {
  try {
    // Try to get current user from session first (faster)
    const { data: { session } } = await supabase.auth.getSession();
    let user = session?.user;

    // If no session, try to get user directly
    if (!user) {
      const {
        data: { user: fetchedUser },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !fetchedUser) {
        throw new Error("❌ Session d'authentification manquante! Veuillez vous reconnecter.");
      }
      user = fetchedUser;
    }

    // Ensure user_id is set
    const profileData = {
      ...profile,
      user_id: user.id,
    };

    console.log("📝 Upserting profile:", profileData);

    const { data, error } = await supabase
      .from("profiles")
      .upsert(profileData, { onConflict: "user_id" })
      .select()
      .single();

    if (error) {
      console.error("❌ Supabase error:", error);
      throw new Error(`Erreur Supabase: ${error.message} (Code: ${error.code})`);
    }

    console.log("✅ Profile saved:", data);
    return data;
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : "Erreur inconnue";
    console.error("❌ Error upserting profile:", errorMsg);
    throw err;
  }
}

// Get all unique skills from all profiles
export async function getAllSkills(): Promise<string[]> {
  try {
    const { data, error } = await supabase.from("profiles").select("skills");

    if (error) throw error;

    const allSkills = new Set<string>();
    data?.forEach((profile) => {
      profile.skills?.forEach((skill: { name: string }) => {
        allSkills.add(skill.name);
      });
    });

    return Array.from(allSkills).sort();
  } catch (err) {
    console.error("Error fetching skills:", err);
    return [];
  }
}

// Get all unique passions from all profiles
export async function getAllPassions(): Promise<string[]> {
  try {
    const { data, error } = await supabase.from("profiles").select("passions");

    if (error) throw error;

    const allPassions = new Set<string>();
    data?.forEach((profile) => {
      profile.passions?.forEach((passion: string) => {
        allPassions.add(passion);
      });
    });

    return Array.from(allPassions).sort();
  } catch (err) {
    console.error("Error fetching passions:", err);
    return [];
  }
}

// Get all unique languages from all profiles
export async function getAllLanguages(): Promise<string[]> {
  try {
    const { data, error } = await supabase.from("profiles").select("languages");

    if (error) throw error;

    const allLanguages = new Set<string>();
    data?.forEach((profile) => {
      profile.languages?.forEach((lang: { name: string }) => {
        allLanguages.add(lang.name);
      });
    });

    return Array.from(allLanguages).sort();
  } catch (err) {
    console.error("Error fetching languages:", err);
    return [];
  }
}
