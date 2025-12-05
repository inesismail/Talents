-- Create profiles table
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  fullname TEXT DEFAULT '',
  bio TEXT DEFAULT '',
  avatar_url TEXT,
  skills JSONB DEFAULT '[]'::jsonb,
  passions JSONB DEFAULT '[]'::jsonb,
  languages JSONB DEFAULT '[]'::jsonb,
  projects JSONB DEFAULT '[]'::jsonb,
  talent_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Create connections table for talent collaboration requests
CREATE TABLE connections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  receiver_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  status TEXT DEFAULT 'pending',
  message TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE connections ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Users can view all profiles (public profiles)
CREATE POLICY "profiles_are_public"
ON profiles FOR SELECT
USING (true);

-- RLS Policy: Users can only update their own profile
CREATE POLICY "users_can_update_own_profile"
ON profiles FOR UPDATE
USING (auth.uid() = user_id);

-- RLS Policy: Users can insert a profile for themselves
CREATE POLICY "users_can_insert_own_profile"
ON profiles FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- RLS Policy: System can insert profiles (for trigger with SECURITY DEFINER)
CREATE POLICY "system_can_insert_profiles"
ON profiles FOR INSERT
WITH CHECK (true);

-- RLS Policy: Anyone can view connections
CREATE POLICY "connections_are_public"
ON connections FOR SELECT
USING (true);

-- RLS Policy: Users can create connection requests
CREATE POLICY "users_can_create_connections"
ON connections FOR INSERT
WITH CHECK (true);

-- Create index on user_id for faster lookups
CREATE INDEX idx_profiles_user_id ON profiles(user_id);
CREATE INDEX idx_profiles_talent_verified ON profiles(talent_verified);
CREATE INDEX idx_connections_sender_id ON connections(sender_id);
CREATE INDEX idx_connections_receiver_id ON connections(receiver_id);
CREATE INDEX idx_connections_status ON connections(status);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to profiles
CREATE TRIGGER update_profiles_updated_at
BEFORE UPDATE ON profiles
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- Apply trigger to connections
CREATE TRIGGER update_connections_updated_at
BEFORE UPDATE ON connections
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- Create a trigger to auto-create profile when user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (user_id, fullname, bio, avatar_url, skills, passions, languages, projects)
  VALUES (new.id, '', '', NULL, '[]'::jsonb, '[]'::jsonb, '[]'::jsonb, '[]'::jsonb)
  ON CONFLICT (user_id) DO NOTHING;
  RETURN new;
EXCEPTION WHEN OTHERS THEN
  -- Silently ignore errors (e.g., if profile already exists)
  RAISE WARNING 'Error in handle_new_user: %', SQLERRM;
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Trigger the function every time a user is created
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
