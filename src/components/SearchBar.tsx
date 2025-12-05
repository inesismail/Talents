"use client";

import { useState, useEffect, useCallback } from "react";
import {
  getAllSkills,
  getAllLanguages,
  getAllPassions,
} from "@/hooks/useProfiles";
import { SearchFilters } from "@/types";
import styles from "./SearchBar.module.css";

interface SearchBarProps {
  onSearch: (filters: SearchFilters) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedPassions, setSelectedPassions] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [talentVerifiedOnly, setTalentVerifiedOnly] = useState(false);

  const [skills, setSkills] = useState<string[]>([]);
  const [passions, setPassions] = useState<string[]>([]);
  const [languages, setLanguages] = useState<string[]>([]);

  useEffect(() => {
    const fetchFilterOptions = async () => {
      const [skillsData, passionsData, languagesData] = await Promise.all([
        getAllSkills(),
        getAllPassions(),
        getAllLanguages(),
      ]);
      console.log("📋 Filter options loaded:", {
        skills: skillsData.length,
        passions: passionsData.length,
        languages: languagesData.length,
      });
      setSkills(skillsData);
      setPassions(passionsData);
      setLanguages(languagesData);
    };

    fetchFilterOptions();
  }, []);

  // Trigger initial search on mount
  useEffect(() => {
    // Initial search with empty filters to load all profiles
    const timer = setTimeout(() => {
      onSearch({
        searchTerm: undefined,
        skills: undefined,
        passions: undefined,
        languages: undefined,
        talentVerifiedOnly: false,
      });
    }, 100);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = useCallback(() => {
    onSearch({
      searchTerm: searchTerm.trim() || undefined,
      skills: selectedSkills.length > 0 ? selectedSkills : undefined,
      passions: selectedPassions.length > 0 ? selectedPassions : undefined,
      languages: selectedLanguages.length > 0 ? selectedLanguages : undefined,
      talentVerifiedOnly,
    });
  }, [searchTerm, selectedSkills, selectedPassions, selectedLanguages, talentVerifiedOnly, onSearch]);

  // Auto-search when filters change (but not searchTerm to avoid too many requests)
  useEffect(() => {
    // Only auto-search for filters, not for text search (user must click button or press Enter)
    const timer = setTimeout(() => {
      const filters: SearchFilters = {
        searchTerm: searchTerm.trim() || undefined,
        skills: selectedSkills.length > 0 ? selectedSkills : undefined,
        passions: selectedPassions.length > 0 ? selectedPassions : undefined,
        languages: selectedLanguages.length > 0 ? selectedLanguages : undefined,
        talentVerifiedOnly: talentVerifiedOnly || undefined,
      };
      console.log("🔍 Triggering search with filters:", filters);
      onSearch(filters);
    }, 200); // Small delay to avoid too many requests

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSkills, selectedPassions, selectedLanguages, talentVerifiedOnly]);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const togglePassion = (passion: string) => {
    setSelectedPassions((prev) =>
      prev.includes(passion)
        ? prev.filter((p) => p !== passion)
        : [...prev, passion]
    );
  };

  const toggleLanguage = (language: string) => {
    setSelectedLanguages((prev) =>
      prev.includes(language)
        ? prev.filter((l) => l !== language)
        : [...prev, language]
    );
  };

  return (
    <div className={styles.search_container}>
      <div className={styles.search_input_group}>
        <input
          type="text"
          placeholder="Rechercher un talent..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
          className={styles.search_input}
        />
        <button onClick={handleSearch} className={styles.search_btn}>
          🔍 Rechercher
        </button>
      </div>

      <div className={styles.filters_section}>
        <details className={styles.filter_group}>
          <summary className={styles.filter_title}>
            Compétences ({selectedSkills.length})
          </summary>
          <div className={styles.filter_options}>
            {skills.map((skill) => (
              <label key={skill} className={styles.checkbox_label}>
                <input
                  type="checkbox"
                  checked={selectedSkills.includes(skill)}
                  onChange={() => toggleSkill(skill)}
                />
                {skill}
              </label>
            ))}
          </div>
        </details>

        <details className={styles.filter_group}>
          <summary className={styles.filter_title}>
            Passions ({selectedPassions.length})
          </summary>
          <div className={styles.filter_options}>
            {passions.map((passion) => (
              <label key={passion} className={styles.checkbox_label}>
                <input
                  type="checkbox"
                  checked={selectedPassions.includes(passion)}
                  onChange={() => togglePassion(passion)}
                />
                {passion}
              </label>
            ))}
          </div>
        </details>

        <details className={styles.filter_group}>
          <summary className={styles.filter_title}>
            Langues ({selectedLanguages.length})
          </summary>
          <div className={styles.filter_options}>
            {languages.map((language) => (
              <label key={language} className={styles.checkbox_label}>
                <input
                  type="checkbox"
                  checked={selectedLanguages.includes(language)}
                  onChange={() => toggleLanguage(language)}
                />
                {language}
              </label>
            ))}
          </div>
        </details>

        <label className={styles.checkbox_label}>
          <input
            type="checkbox"
            checked={talentVerifiedOnly}
            onChange={(e) => setTalentVerifiedOnly(e.target.checked)}
          />
          Talents Verified uniquement
        </label>
      </div>
    </div>
  );
}
