-- Add RLS Policy for updating connections
-- Users can update connections where they are the receiver (to accept/reject)
CREATE POLICY "users_can_update_received_connections"
ON connections FOR UPDATE
USING (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE profiles.id = connections.receiver_id
    AND profiles.user_id = auth.uid()
  )
);

