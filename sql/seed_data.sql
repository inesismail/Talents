-- =========================================
-- SEED DATA - Données de Test pour Carte des Talents CESI
-- =========================================
-- Ce script insère des données de test réalistes pour la plateforme
-- NOTE: Les user_id seront NULL (ou peuvent être définis par l'admin)

-- =========================================
-- PROFIL 1: Alexandre - Full Stack Developer
-- =========================================
INSERT INTO public.profiles (
  fullname,
  bio,
  avatar_url,
  skills,
  passions,
  languages,
  projects,
  talent_verified,
  created_at
) VALUES (
  'Alexandre Martin',
  'Développeur Full Stack passionné par l''innovation. J''aime créer des solutions web modernes et scalables.',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Alexandre',
  '[
    {"name": "React", "level": 5},
    {"name": "Node.js", "level": 4},
    {"name": "TypeScript", "level": 5},
    {"name": "PostgreSQL", "level": 4},
    {"name": "Docker", "level": 3}
  ]'::jsonb,
  '[
    "Web Development",
    "Open Source",
    "Startups",
    "Cloud Computing"
  ]'::jsonb,
  '[
    {"name": "Français", "level": "C2"},
    {"name": "English", "level": "B2"},
    {"name": "Spanish", "level": "A2"}
  ]'::jsonb,
  '[
    {
      "title": "E-commerce Platform",
      "description": "Platform de vente en ligne avec Next.js et Stripe",
      "link": "https://github.com/example"
    },
    {
      "title": "Real-time Chat App",
      "description": "Application de chat en temps réel avec WebSocket",
      "link": "https://github.com/example"
    }
  ]'::jsonb,
  true,
  NOW()
);

-- =========================================
-- PROFIL 2: Marie - UX/UI Designer
-- =========================================
INSERT INTO public.profiles (
  fullname,
  bio,
  avatar_url,
  skills,
  passions,
  languages,
  projects,
  talent_verified,
  created_at
) VALUES (
  'Marie Dubois',
  'Designer UX/UI créative avec 3 ans d''expérience. Spécialisée dans le design de systèmes et l''accessibilité.',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Marie',
  '[
    {"name": "Figma", "level": 5},
    {"name": "UI Design", "level": 5},
    {"name": "User Research", "level": 4},
    {"name": "Prototyping", "level": 4},
    {"name": "Adobe XD", "level": 3}
  ]'::jsonb,
  '[
    "Design Thinking",
    "Accessibility",
    "Brand Design",
    "Motion Design"
  ]'::jsonb,
  '[
    {"name": "Français", "level": "C2"},
    {"name": "English", "level": "B1"},
    {"name": "German", "level": "A1"}
  ]'::jsonb,
  '[
    {
      "title": "SaaS Dashboard Design",
      "description": "Design complet d''un dashboard pour plateforme SaaS",
      "link": "https://dribbble.com/example"
    }
  ]'::jsonb,
  true,
  NOW()
);

-- =========================================
-- PROFIL 3: Thomas - DevOps Engineer
-- =========================================
INSERT INTO public.profiles (
  fullname,
  bio,
  avatar_url,
  skills,
  passions,
  languages,
  projects,
  talent_verified,
  created_at
) VALUES (
  'Thomas Leclerc',
  'Ingénieur DevOps spécialisé dans l''infrastructure cloud et l''automatisation CI/CD.',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Thomas',
  '[
    {"name": "Kubernetes", "level": 5},
    {"name": "Docker", "level": 5},
    {"name": "AWS", "level": 4},
    {"name": "Terraform", "level": 4},
    {"name": "GitHub Actions", "level": 3}
  ]'::jsonb,
  '[
    "Cloud Infrastructure",
    "DevOps",
    "Security",
    "Monitoring"
  ]'::jsonb,
  '[
    {"name": "Français", "level": "C2"},
    {"name": "English", "level": "B2"}
  ]'::jsonb,
  '[
    {
      "title": "Kubernetes Migration",
      "description": "Migration d''application monolithique vers Kubernetes",
      "link": "https://github.com/example"
    }
  ]'::jsonb,
  true,
  NOW()
);

-- =========================================
-- PROFIL 4: Sophie - Data Scientist
-- =========================================
INSERT INTO public.profiles (
  fullname,
  bio,
  avatar_url,
  skills,
  passions,
  languages,
  projects,
  talent_verified,
  created_at
) VALUES (
  'Sophie Laurent',
  'Data Scientist passionnée par machine learning et l''IA. Expérience avec des datasets de grande taille.',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Sophie',
  '[
    {"name": "Python", "level": 5},
    {"name": "Machine Learning", "level": 4},
    {"name": "TensorFlow", "level": 4},
    {"name": "SQL", "level": 5},
    {"name": "Pandas", "level": 5}
  ]'::jsonb,
  '[
    "Artificial Intelligence",
    "Data Analysis",
    "Statistics",
    "Research"
  ]'::jsonb,
  '[
    {"name": "Français", "level": "C2"},
    {"name": "English", "level": "B2"},
    {"name": "Mandarin", "level": "A2"}
  ]'::jsonb,
  '[
    {
      "title": "Sentiment Analysis Tool",
      "description": "Outil d''analyse de sentiments utilisant NLP",
      "link": "https://github.com/example"
    }
  ]'::jsonb,
  false,
  NOW()
);

-- =========================================
-- PROFIL 5: Lucas - Mobile Developer
-- =========================================
INSERT INTO public.profiles (
  fullname,
  bio,
  avatar_url,
  skills,
  passions,
  languages,
  projects,
  talent_verified,
  created_at
) VALUES (
  'Lucas Moreau',
  'Développeur mobile spécialisé en iOS et Android. Expert React Native et Swift.',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Lucas',
  '[
    {"name": "React Native", "level": 5},
    {"name": "Swift", "level": 4},
    {"name": "Kotlin", "level": 3},
    {"name": "Firebase", "level": 4},
    {"name": "UI/UX Mobile", "level": 4}
  ]'::jsonb,
  '[
    "Mobile Apps",
    "Game Development",
    "Performance Optimization",
    "User Experience"
  ]'::jsonb,
  '[
    {"name": "Français", "level": "C2"},
    {"name": "English", "level": "B2"}
  ]'::jsonb,
  '[
    {
      "title": "Fitness Tracker App",
      "description": "Application mobile de suivi de fitness cross-platform",
      "link": "https://github.com/example"
    }
  ]'::jsonb,
  true,
  NOW()
);

-- =========================================
-- PROFIL 6: Amara - Product Manager
-- =========================================
INSERT INTO public.profiles (
  fullname,
  bio,
  avatar_url,
  skills,
  passions,
  languages,
  projects,
  talent_verified,
  created_at
) VALUES (
  'Amara Kone',
  'Product Manager avec expérience en SaaS et startups. Passionnée par la stratégie et la croissance.',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Amara',
  '[
    {"name": "Product Strategy", "level": 5},
    {"name": "Analytics", "level": 4},
    {"name": "User Research", "level": 4},
    {"name": "Roadmapping", "level": 5},
    {"name": "Data Analysis", "level": 3}
  ]'::jsonb,
  '[
    "Product Growth",
    "Startups",
    "Leadership",
    "Innovation"
  ]'::jsonb,
  '[
    {"name": "Français", "level": "B2"},
    {"name": "English", "level": "C1"},
    {"name": "Wolof", "level": "C2"}
  ]'::jsonb,
  '[
    {
      "title": "SaaS Platform Launch",
      "description": "Lancement d''une plateforme SaaS de gestion de projets",
      "link": "https://github.com/example"
    }
  ]'::jsonb,
  false,
  NOW()
);

-- =========================================
-- PROFIL 7: Julien - QA Engineer
-- =========================================
INSERT INTO public.profiles (
  fullname,
  bio,
  avatar_url,
  skills,
  passions,
  languages,
  projects,
  talent_verified,
  created_at
) VALUES (
  'Julien Bernard',
  'QA Engineer passionné par la qualité logicielle et l''automatisation des tests.',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Julien',
  '[
    {"name": "Selenium", "level": 4},
    {"name": "Testing", "level": 5},
    {"name": "Python", "level": 4},
    {"name": "CI/CD", "level": 3},
    {"name": "Bug Tracking", "level": 4}
  ]'::jsonb,
  '[
    "Quality Assurance",
    "Automation",
    "Testing Strategy",
    "Documentation"
  ]'::jsonb,
  '[
    {"name": "Français", "level": "C2"},
    {"name": "English", "level": "B1"}
  ]'::jsonb,
  '[
    {
      "title": "Automated Test Suite",
      "description": "Suite complète de tests automatisés pour application web",
      "link": "https://github.com/example"
    }
  ]'::jsonb,
  true,
  NOW()
);

-- =========================================
-- PROFIL 8: Nadia - Backend Developer
-- =========================================
INSERT INTO public.profiles (
  fullname,
  bio,
  avatar_url,
  skills,
  passions,
  languages,
  projects,
  talent_verified,
  created_at
) VALUES (
  'Nadia Hassan',
  'Développeuse Backend spécialisée en architecture système et microservices.',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Nadia',
  '[
    {"name": "Java", "level": 5},
    {"name": "Spring Boot", "level": 5},
    {"name": "Microservices", "level": 4},
    {"name": "MongoDB", "level": 4},
    {"name": "RabbitMQ", "level": 3}
  ]'::jsonb,
  '[
    "Backend Architecture",
    "Distributed Systems",
    "Performance",
    "Scalability"
  ]'::jsonb,
  '[
    {"name": "Français", "level": "B1"},
    {"name": "English", "level": "C1"},
    {"name": "Arabic", "level": "C2"}
  ]'::jsonb,
  '[
    {
      "title": "Microservices Platform",
      "description": "Architecture microservices pour plateforme e-commerce",
      "link": "https://github.com/example"
    }
  ]'::jsonb,
  true,
  NOW()
);

-- =========================================
-- PROFIL 9: David - Security Engineer
-- =========================================
INSERT INTO public.profiles (
  fullname,
  bio,
  avatar_url,
  skills,
  passions,
  languages,
  projects,
  talent_verified,
  created_at
) VALUES (
  'David Marchand',
  'Ingénieur Sécurité spécialisé en cybersécurité et pentest. Certifié OSCP.',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
  '[
    {"name": "Penetration Testing", "level": 5},
    {"name": "Security Audit", "level": 4},
    {"name": "Cryptography", "level": 4},
    {"name": "Network Security", "level": 4},
    {"name": "Malware Analysis", "level": 3}
  ]'::jsonb,
  '[
    "Cybersecurity",
    "Penetration Testing",
    "Threat Analysis",
    "Security Research"
  ]'::jsonb,
  '[
    {"name": "Français", "level": "C2"},
    {"name": "English", "level": "B2"}
  ]'::jsonb,
  '[
    {
      "title": "Security Assessment Report",
      "description": "Rapport complet d''audit de sécurité d''une application web",
      "link": "https://github.com/example"
    }
  ]'::jsonb,
  false,
  NOW()
);

-- =========================================
-- PROFIL 10: Léa - Frontend Developer
-- =========================================
INSERT INTO public.profiles (
  fullname,
  bio,
  avatar_url,
  skills,
  passions,
  languages,
  projects,
  talent_verified,
  created_at
) VALUES (
  'Léa Rousseau',
  'Développeuse Frontend créative. Experte en Vue.js et design responsive.',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Lea',
  '[
    {"name": "Vue.js", "level": 5},
    {"name": "JavaScript", "level": 5},
    {"name": "CSS", "level": 4},
    {"name": "Responsive Design", "level": 5},
    {"name": "Webpack", "level": 3}
  ]'::jsonb,
  '[
    "Frontend Development",
    "UI/UX",
    "Design Systems",
    "Performance"
  ]'::jsonb,
  '[
    {"name": "Français", "level": "C2"},
    {"name": "English", "level": "B2"},
    {"name": "Italian", "level": "A2"}
  ]'::jsonb,
  '[
    {
      "title": "Design System",
      "description": "Système de design complet avec composants réutilisables",
      "link": "https://github.com/example"
    }
  ]'::jsonb,
  true,
  NOW()
);

-- =========================================
-- CONNECTIONS - Quelques demandes de mise en relation
-- =========================================

-- Alexandre veut collaborer avec Marie
INSERT INTO public.connections (sender_id, receiver_id, reason, message, status, created_at)
SELECT 
  p1.id, 
  p2.id,
  'project',
  'Bonjour Marie, j''aimerais collaborer avec toi sur un projet web que je suis en train de développer. Tes compétences en design seraient parfaites !',
  'pending',
  NOW()
FROM profiles p1
JOIN profiles p2 ON p1.fullname = 'Alexandre Martin' AND p2.fullname = 'Marie Dubois';

-- Sophie veut collaborer avec Thomas
INSERT INTO public.connections (sender_id, receiver_id, reason, message, status, created_at)
SELECT 
  p1.id, 
  p2.id,
  'partnership',
  'Salut Thomas, j''ai un projet d''infrastructure cloud en vue. Tes compétences DevOps seraient idéales !',
  'accepted',
  NOW()
FROM profiles p1
JOIN profiles p2 ON p1.fullname = 'Sophie Laurent' AND p2.fullname = 'Thomas Leclerc';

-- Lucas veut collaborer avec Léa
INSERT INTO public.connections (sender_id, receiver_id, reason, message, status, created_at)
SELECT 
  p1.id, 
  p2.id,
  'help',
  'Coucou Léa, j''aurais besoin de tes conseils en UI/UX pour mon application mobile. Peux-tu m''aider ?',
  'pending',
  NOW()
FROM profiles p1
JOIN profiles p2 ON p1.fullname = 'Lucas Moreau' AND p2.fullname = 'Léa Rousseau';

-- =========================================
-- VERIFICATION DES DONNÉES INSÉRÉES
-- =========================================
SELECT 'Total Profiles' as entity, COUNT(*) as count FROM profiles
UNION ALL
SELECT 'Total Connections', COUNT(*) FROM connections
UNION ALL
SELECT 'Verified Talents', COUNT(*) FROM profiles WHERE talent_verified = true
UNION ALL
SELECT 'Pending Connections', COUNT(*) FROM connections WHERE status = 'pending';
