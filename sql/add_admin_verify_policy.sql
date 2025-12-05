-- Add RLS Policy for admins to update talent_verified field
-- This allows users with "admin" in their email to verify talents

-- Drop existing policy if it exists
DROP POLICY IF EXISTS "admins_can_verify_talents" ON profiles;

-- Create policy for admins to update talent_verified
-- Note: This checks if email contains "admin" - in production, use a proper role system
CREATE POLICY "admins_can_verify_talents"
ON profiles FOR UPDATE
USING (
  EXISTS (
    SELECT 1 FROM auth.users
    WHERE auth.users.id = auth.uid()
    AND (auth.users.email LIKE '%admin%' OR auth.users.email LIKE '%@cesi%')
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM auth.users
    WHERE auth.users.id = auth.uid()
    AND (auth.users.email LIKE '%admin%' OR auth.users.email LIKE '%@cesi%')
  )
);

-- Alternative: Allow service role (for direct admin access)
-- This is more secure but requires using service role key
-- CREATE POLICY "service_role_can_update_all"
-- ON profiles FOR UPDATE
-- USING (true)
-- WITH CHECK (true);

