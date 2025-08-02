-- Users table policies
CREATE POLICY "Users can view non-frozen profiles" ON users
FOR SELECT USING (
  NOT is_frozen OR 
  auth.uid() = id OR
  auth.uid() IN (
    SELECT id FROM users WHERE email IN ('chiastanley3@gmail.com', 'chiastanleymbeng3@gmail.com')
  )
);

CREATE POLICY "Users can update their own profile" ON users
FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile" ON users
FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Admins can do everything on users" ON users
FOR ALL USING (
  auth.uid() IN (
    SELECT id FROM users WHERE email IN ('chiastanley3@gmail.com', 'chiastanleymbeng3@gmail.com')
  )
);

-- Profile images policies
CREATE POLICY "Anyone can view profile images" ON profile_images
FOR SELECT USING (true);

CREATE POLICY "Users can manage their own images" ON profile_images
FOR ALL USING (auth.uid() = user_id);

-- Likes policies
CREATE POLICY "Users can view likes involving them" ON likes
FOR SELECT USING (auth.uid() = liker_id OR auth.uid() = liked_id);

CREATE POLICY "Users can create likes" ON likes
FOR INSERT WITH CHECK (
  auth.uid() = liker_id AND
  liker_id != liked_id AND
  NOT EXISTS (
    SELECT 1 FROM blocks 
    WHERE (blocker_id = liker_id AND blocked_id = liked_id) OR
          (blocker_id = liked_id AND blocked_id = liker_id)
  )
);

CREATE POLICY "Users can delete their own likes" ON likes
FOR DELETE USING (auth.uid() = liker_id);

-- Message requests policies
CREATE POLICY "Users can view their message requests" ON message_requests
FOR SELECT USING (auth.uid() = sender_id OR auth.uid() = receiver_id);

CREATE POLICY "Users can create message requests" ON message_requests
FOR INSERT WITH CHECK (
  auth.uid() = sender_id AND
  sender_id != receiver_id AND
  NOT EXISTS (
    SELECT 1 FROM blocks 
    WHERE (blocker_id = sender_id AND blocked_id = receiver_id) OR
          (blocker_id = receiver_id AND blocked_id = sender_id)
  )
);

CREATE POLICY "Users can update message requests they received" ON message_requests
FOR UPDATE USING (auth.uid() = receiver_id);

-- Messages policies
CREATE POLICY "Users can view their messages" ON messages
FOR SELECT USING (auth.uid() = sender_id OR auth.uid() = receiver_id);

CREATE POLICY "Users can send messages" ON messages
FOR INSERT WITH CHECK (
  auth.uid() = sender_id AND
  sender_id != receiver_id AND
  EXISTS (
    SELECT 1 FROM message_requests 
    WHERE sender_id = messages.sender_id 
    AND receiver_id = messages.receiver_id 
    AND status = 'accepted'
  ) AND
  NOT EXISTS (
    SELECT 1 FROM blocks 
    WHERE (blocker_id = sender_id AND blocked_id = receiver_id) OR
          (blocker_id = receiver_id AND blocked_id = sender_id)
  )
);

CREATE POLICY "Users can update read status of their received messages" ON messages
FOR UPDATE USING (auth.uid() = receiver_id);

-- Blocks policies
CREATE POLICY "Users can view their blocks" ON blocks
FOR SELECT USING (auth.uid() = blocker_id);

CREATE POLICY "Users can create blocks" ON blocks
FOR INSERT WITH CHECK (auth.uid() = blocker_id AND blocker_id != blocked_id);

CREATE POLICY "Users can delete their blocks" ON blocks
FOR DELETE USING (auth.uid() = blocker_id);

-- Reports policies
CREATE POLICY "Users can view their reports" ON reports
FOR SELECT USING (auth.uid() = reporter_id);

CREATE POLICY "Users can create reports" ON reports
FOR INSERT WITH CHECK (auth.uid() = reporter_id AND reporter_id != reported_id);

CREATE POLICY "Admins can view all reports" ON reports
FOR SELECT USING (
  auth.uid() IN (
    SELECT id FROM users WHERE email IN ('chiastanley3@gmail.com', 'chiastanleymbeng3@gmail.com')
  )
);

CREATE POLICY "Admins can update reports" ON reports
FOR UPDATE USING (
  auth.uid() IN (
    SELECT id FROM users WHERE email IN ('chiastanley3@gmail.com', 'chiastanleymbeng3@gmail.com')
  )
);
