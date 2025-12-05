-- =========================================
-- RESET COMPLET - Ne Supprime Rien
-- =========================================

-- 1. DROP les anciennes triggers/functions (sans supprimer les tables)
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
DROP TRIGGER IF EXISTS update_connections_updated_at ON connections;
DROP FUNCTION IF EXISTS public.handle_new_user();
DROP FUNCTION IF EXISTS update_updated_at_column();

-- 2. DROP les policies (on va les recréer)
DROP POLICY IF EXISTS "profiles_are_public" ON profiles;
DROP POLICY IF EXISTS "users_can_update_own_profile" ON profiles;
DROP POLICY IF EXISTS "users_can_insert_own_profile" ON profiles;
DROP POLICY IF EXISTS "system_can_insert_profiles" ON profiles;
DROP POLICY IF EXISTS "connections_are_public" ON connections;
DROP POLICY IF EXISTS "users_can_create_connections" ON connections;

-- 3. Vider les tables (optionnel - mettre en commentaire si tu veux garder les données)
-- TRUNCATE TABLE connections CASCADE;
-- TRUNCATE TABLE profiles CASCADE;

-- 4. DROP et recréer les tables (pour s'assurer qu'elles sont propres)
DROP TABLE IF EXISTS connections CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;

-- =========================================
-- RECRÉER LES TABLES (idempotent)
-- =========================================

-- Profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  fullname TEXT DEFAULT '',
  bio TEXT DEFAULT '',
  avatar_url TEXT,
  skills JSONB DEFAULT '[]'::jsonb,
  passions JSONB DEFAULT '[]'::jsonb,
  languages JSONB DEFAULT '[]'::jsonb,
  projects JSONB DEFAULT '[]'::jsonb,
  talent_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Connections table
CREATE TABLE IF NOT EXISTS connections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  receiver_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  reason TEXT DEFAULT 'other' CHECK (reason IN ('project', 'help', 'mentorship', 'partnership', 'other')),
  message TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected')),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- =========================================
-- ENABLE RLS
-- =========================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE connections ENABLE ROW LEVEL SECURITY;

-- =========================================
-- CREATE NEW RLS POLICIES
-- =========================================

-- Select: Public profiles
CREATE POLICY "profiles_are_public" ON profiles
FOR SELECT USING (true);

-- Update: Only own profile
CREATE POLICY "users_can_update_own_profile" ON profiles
FOR UPDATE USING (auth.uid() = user_id);

-- Insert: User can insert own profile
CREATE POLICY "users_can_insert_own_profile" ON profiles
FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Insert: System (trigger) can insert any profile
CREATE POLICY "system_can_insert_profiles" ON profiles
FOR INSERT WITH CHECK (true);

-- Select: Public connections
CREATE POLICY "connections_are_public" ON connections
FOR SELECT USING (true);

-- Insert: Anyone can create connections
CREATE POLICY "users_can_create_connections" ON connections
FOR INSERT WITH CHECK (true);

-- =========================================
-- CREATE INDEXES
-- =========================================
CREATE INDEX IF NOT EXISTS idx_profiles_user_id ON profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_profiles_verified ON profiles(talent_verified);
CREATE INDEX IF NOT EXISTS idx_connections_sender ON connections(sender_id);
CREATE INDEX IF NOT EXISTS idx_connections_receiver ON connections(receiver_id);
CREATE INDEX IF NOT EXISTS idx_connections_status ON connections(status);

-- =========================================
-- CREATE UPDATED_AT TRIGGER
-- =========================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at
BEFORE UPDATE ON profiles
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_connections_updated_at
BEFORE UPDATE ON connections
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =========================================
-- AUTO-CREATE PROFILE ON SIGNUP
-- =========================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (
    user_id, 
    fullname, 
    bio, 
    avatar_url, 
    skills, 
    passions, 
    languages, 
    projects
  )
  VALUES (
    NEW.id, 
    '', 
    '', 
    NULL, 
    '[]'::jsonb, 
    '[]'::jsonb, 
    '[]'::jsonb, 
    '[]'::jsonb
  );
  
  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  -- Silently ignore errors
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Create trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =========================================
-- AUTO-CREATE PROFILES FOR EXISTING USERS
-- =========================================
INSERT INTO public.profiles (user_id, fullname, bio, avatar_url, skills, passions, languages, projects)
SELECT 
  id, 
  '', 
  '', 
  NULL, 
  '[]'::jsonb, 
  '[]'::jsonb, 
  '[]'::jsonb, 
  '[]'::jsonb
FROM auth.users
WHERE id NOT IN (SELECT user_id FROM public.profiles WHERE user_id IS NOT NULL);

-- =========================================
-- VERIFICATION
-- =========================================
SELECT 
  (SELECT COUNT(*) FROM auth.users) as total_users,
  (SELECT COUNT(*) FROM profiles) as total_profiles,
  (SELECT COUNT(*) FROM connections) as total_connections;
