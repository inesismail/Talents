"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Profile, Skill, Language, Project } from "@/types";
import { upsertProfile } from "@/hooks/useProfiles";
import styles from "./ProfileForm.module.css";

interface ProfileFormProps {
  initialProfile?: Profile;
  onSuccess?: (profile: Profile) => void;
}

export default function ProfileForm({
  initialProfile,
  onSuccess,
}: ProfileFormProps) {
  const { register, handleSubmit, watch, setValue } = useForm<Profile>({
    defaultValues: initialProfile || {
      fullname: "",
      bio: "",
      avatar_url: "",
      skills: [],
      passions: [],
      languages: [],
      projects: [],
      talent_verified: false,
    },
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [skillInput, setSkillInput] = useState("");
  const [skillLevel, setSkillLevel] = useState(3);
  const [passionInput, setPassionInput] = useState("");
  const [languageInput, setLanguageInput] = useState("");
  const [languageLevel, setLanguageLevel] = useState<
    "A1" | "A2" | "B1" | "B2" | "C1" | "C2"
  >("B1");

  const skills = watch("skills");
  const passions = watch("passions");
  const languages = watch("languages");
  const projects = watch("projects");

  const addSkill = () => {
    if (skillInput.trim()) {
      const newSkill: Skill = {
        name: skillInput,
        level: skillLevel,
      };
      setValue("skills", [...(skills || []), newSkill]);
      setSkillInput("");
      setSkillLevel(3);
    }
  };

  const removeSkill = (index: number) => {
    setValue(
      "skills",
      skills?.filter((_, i) => i !== index) || []
    );
  };

  const addPassion = () => {
    if (passionInput.trim()) {
      setValue("passions", [...(passions || []), passionInput]);
      setPassionInput("");
    }
  };

  const removePassion = (index: number) => {
    setValue(
      "passions",
      passions?.filter((_, i) => i !== index) || []
    );
  };

  const addLanguage = () => {
    if (languageInput.trim()) {
      const newLanguage: Language = {
        name: languageInput,
        level: languageLevel,
      };
      setValue("languages", [...(languages || []), newLanguage]);
      setLanguageInput("");
    }
  };

  const removeLanguage = (index: number) => {
    setValue(
      "languages",
      languages?.filter((_, i) => i !== index) || []
    );
  };

  const onSubmit = async (data: Profile) => {
    try {
      setLoading(true);
      setError(null);
      const result = await upsertProfile(data);
      setSuccess(true);
      onSuccess?.(result);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.section}>
        <h2>Informations Personnelles</h2>

        <div className={styles.form_group}>
          <label htmlFor="fullname">Nom Complet *</label>
          <input
            id="fullname"
            type="text"
            placeholder="Votre nom complet"
            {...register("fullname", { required: true })}
            className={styles.input}
          />
        </div>

        <div className={styles.form_group}>
          <label htmlFor="bio">Biographie</label>
          <textarea
            id="bio"
            placeholder="Parlez de vous, vos objectifs..."
            {...register("bio")}
            className={styles.textarea}
            rows={4}
          />
        </div>

        <div className={styles.form_group}>
          <label htmlFor="avatar_url">URL de l&apos;Avatar</label>
          <input
            id="avatar_url"
            type="url"
            placeholder="https://exemple.com/avatar.jpg"
            {...register("avatar_url")}
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.section}>
        <h2>Compétences Techniques</h2>

        <div className={styles.add_item_group}>
          <input
            type="text"
            placeholder="Ex: React, Python..."
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            className={styles.input}
          />

          <select
            value={skillLevel}
            onChange={(e) => setSkillLevel(Number(e.target.value))}
            className={styles.select}
          >
            <option value={1}>Débutant (1)</option>
            <option value={2}>Élémentaire (2)</option>
            <option value={3}>Intermédiaire (3)</option>
            <option value={4}>Avancé (4)</option>
            <option value={5}>Expert (5)</option>
          </select>

          <button
            type="button"
            onClick={addSkill}
            className={styles.add_btn}
          >
            +
          </button>
        </div>

        <div className={styles.items_list}>
          {skills?.map((skill, idx) => (
            <div key={idx} className={styles.item_tag}>
              <span>
                {skill.name} <span className={styles.level}>Lvl {skill.level}</span>
              </span>
              <button
                type="button"
                onClick={() => removeSkill(idx)}
                className={styles.remove_btn}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <h2>Passions & Centres d&apos;Intérêt</h2>

        <div className={styles.add_item_group}>
          <input
            type="text"
            placeholder="Ex: IA, Design, Web..."
            value={passionInput}
            onChange={(e) => setPassionInput(e.target.value)}
            className={styles.input}
          />
          <button
            type="button"
            onClick={addPassion}
            className={styles.add_btn}
          >
            +
          </button>
        </div>

        <div className={styles.items_list}>
          {passions?.map((passion, idx) => (
            <div key={idx} className={styles.passion_tag}>
              <span>{passion}</span>
              <button
                type="button"
                onClick={() => removePassion(idx)}
                className={styles.remove_btn}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <h2>Langues</h2>

        <div className={styles.add_item_group}>
          <input
            type="text"
            placeholder="Ex: Anglais, Espagnol..."
            value={languageInput}
            onChange={(e) => setLanguageInput(e.target.value)}
            className={styles.input}
          />

          <select
            value={languageLevel}
            onChange={(e) =>
              setLanguageLevel(
                e.target.value as "A1" | "A2" | "B1" | "B2" | "C1" | "C2"
              )
            }
            className={styles.select}
          >
            <option value="A1">A1</option>
            <option value="A2">A2</option>
            <option value="B1">B1</option>
            <option value="B2">B2</option>
            <option value="C1">C1</option>
            <option value="C2">C2</option>
          </select>

          <button
            type="button"
            onClick={addLanguage}
            className={styles.add_btn}
          >
            +
          </button>
        </div>

        <div className={styles.items_list}>
          {languages?.map((lang, idx) => (
            <div key={idx} className={styles.language_tag}>
              <span>
                {lang.name} - {lang.level}
              </span>
              <button
                type="button"
                onClick={() => removeLanguage(idx)}
                className={styles.remove_btn}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      {error && <div className={styles.error}>{error}</div>}
      {success && (
        <div className={styles.success}>Profil mis à jour avec succès ! ✓</div>
      )}

      <button type="submit" className={styles.submit_btn} disabled={loading}>
        {loading ? "Enregistrement..." : "Enregistrer le Profil"}
      </button>
    </form>
  );
}
