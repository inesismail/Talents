"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useProfiles } from "@/hooks/useProfiles";
import { SearchFilters } from "@/types";
import SearchBar from "@/components/SearchBar";
import TalentCard from "@/components/TalentCard";
import SkillCloud from "@/components/SkillCloud";
import styles from "./discover.module.css";

function DiscoverContent() {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<SearchFilters>({});
  const [showSkillCloud, setShowSkillCloud] = useState(false);
  const { profiles, loading, error } = useProfiles(filters);

  useEffect(() => {
    // Check for initial skill filter from URL
    const skillParam = searchParams?.get?.("skill");
    if (skillParam) {
      setFilters({ skills: [skillParam] });
    }
  }, [searchParams]);

  const handleSearch = (newFilters: SearchFilters) => {
    console.log("📝 Setting new filters:", newFilters);
    setFilters(newFilters);
  };

  const handleSkillClick = (skill: string) => {
    const newFilters = {
      ...filters,
      skills: filters.skills ? [...filters.skills, skill] : [skill],
    };
    setFilters(newFilters);
    setShowSkillCloud(false);
    // Scroll to results
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Découvrez les Talents</h1>
        <p>Explorez la communauté CESI et trouvez les talents que vous cherchez</p>
      </div>

      <SearchBar onSearch={handleSearch} />

      <div className={styles.skill_cloud_toggle}>
        <button
          onClick={() => setShowSkillCloud(!showSkillCloud)}
          className={styles.toggle_btn}
        >
          {showSkillCloud ? "✕ Masquer" : "☁️ Afficher le nuage de compétences"}
        </button>
      </div>

      {showSkillCloud && (
        <div className={styles.skill_cloud_container}>
          <SkillCloud onSkillClick={handleSkillClick} />
        </div>
      )}

      <div className={styles.results_info}>
        {!loading && profiles.length > 0 && (
          <p>{profiles.length} talent(s) trouvé(s)</p>
        )}
      </div>

      {loading && (
        <div className={styles.loading}>
          <p>Chargement des talents...</p>
        </div>
      )}

      {error && (
        <div className={styles.error}>
          <p>Erreur : {error}</p>
        </div>
      )}

      {!loading && profiles.length === 0 && (
        <div className={styles.empty}>
          <p>Aucun talent ne correspond à vos critères de recherche.</p>
        </div>
      )}

      {!loading && profiles.length > 0 && (
        <div className={styles.talents_grid}>
          {profiles.map((profile) => (
            <TalentCard key={profile.id} profile={profile} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Discover() {
  return (
    <Suspense fallback={
      <div className={styles.container}>
        <div className={styles.loading}>
          <p>Chargement...</p>
        </div>
      </div>
    }>
      <DiscoverContent />
    </Suspense>
  );
}
