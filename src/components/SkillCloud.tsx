"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/utils/supabaseClient";
import styles from "./SkillCloud.module.css";

interface SkillCloudProps {
  onSkillClick?: (skill: string) => void;
}

interface SkillWithCount {
  name: string;
  count: number;
}

export default function SkillCloud({ onSkillClick }: SkillCloudProps) {
  const [skills, setSkills] = useState<SkillWithCount[]>([]);
  const [loading, setLoading] = useState(true);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  useEffect(() => {
    const fetchSkillsWithCount = async () => {
      try {
        // Fetch all profiles with skills
        const { data: profiles, error } = await supabase
          .from("profiles")
          .select("skills");

        if (error) throw error;

        // Count occurrences of each skill
        const skillCountMap = new Map<string, number>();

        profiles?.forEach((profile) => {
          if (profile.skills && Array.isArray(profile.skills)) {
            profile.skills.forEach((skill: any) => {
              const skillName =
                typeof skill === "string"
                  ? skill
                  : skill?.name || String(skill);
              if (skillName) {
                const normalizedName = skillName.trim();
                skillCountMap.set(
                  normalizedName,
                  (skillCountMap.get(normalizedName) || 0) + 1
                );
              }
            });
          }
        });

        // Convert to array and sort by count (most popular first)
        const skillsArray: SkillWithCount[] = Array.from(
          skillCountMap.entries()
        )
          .map(([name, count]) => ({ name, count }))
          .sort((a, b) => b.count - a.count);

        setSkills(skillsArray);
        console.log("📊 Skills loaded:", skillsArray.length, "unique skills");
      } catch (error) {
        console.error("Error fetching skills:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSkillsWithCount();
  }, []);

  if (loading) {
    return <div className={styles.loading}>Chargement du nuage...</div>;
  }

  if (skills.length === 0) {
    return <div className={styles.empty}>Aucune compétence trouvée</div>;
  }

  // Calculate size based on popularity
  const getSizeClass = (count: number, maxCount: number) => {
    const ratio = count / maxCount;
    if (ratio >= 0.7) return "xlarge";
    if (ratio >= 0.4) return "large";
    if (ratio >= 0.2) return "medium";
    return "small";
  };

  // Calculate color intensity based on popularity
  const getColorIntensity = (count: number, maxCount: number) => {
    const ratio = count / maxCount;
    return Math.min(ratio * 100 + 40, 100); // Between 40% and 100% opacity
  };

  const maxCount = Math.max(...skills.map((s) => s.count));

  // Shuffle for better visual distribution while keeping popular ones visible
  const shuffledSkills = [...skills].sort(() => Math.random() - 0.5);

  return (
    <div className={styles.skill_cloud}>
      {shuffledSkills.map((skill, index) => {
        const sizeClass = getSizeClass(skill.count, maxCount);
        const isHovered = hoveredSkill === skill.name;
        const colorIntensity = getColorIntensity(skill.count, maxCount);

        return (
          <button
            key={`${skill.name}-${index}`}
            className={`${styles.skill_item} ${styles[sizeClass]} ${
              isHovered ? styles.hovered : ""
            }`}
            onClick={() => onSkillClick?.(skill.name)}
            onMouseEnter={() => setHoveredSkill(skill.name)}
            onMouseLeave={() => setHoveredSkill(null)}
            title={`${skill.name} - ${skill.count} talent${skill.count > 1 ? "s" : ""}`}
            style={{
              opacity: isHovered ? 1 : colorIntensity / 100,
              transform: isHovered ? "scale(1.15)" : "scale(1)",
            }}
          >
            {skill.name}
            {isHovered && (
              <span className={styles.count_badge}>{skill.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
