-- Profiles RLS Policies
CREATE POLICY "profiles_select_own" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "profiles_insert_own" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "profiles_delete_own" ON public.profiles FOR DELETE USING (auth.uid() = id);
CREATE POLICY "profiles_select_public" ON public.profiles FOR SELECT USING (TRUE);

-- Opportunities RLS Policies (public read, admin write)
CREATE POLICY "opportunities_select_all" ON public.opportunities FOR SELECT USING (TRUE);
CREATE POLICY "opportunities_insert_admin" ON public.opportunities FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "opportunities_update_admin" ON public.opportunities FOR UPDATE USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "opportunities_delete_admin" ON public.opportunities FOR DELETE USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Events RLS Policies (public read, admin write)
CREATE POLICY "events_select_all" ON public.events FOR SELECT USING (TRUE);
CREATE POLICY "events_insert_admin" ON public.events FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "events_update_admin" ON public.events FOR UPDATE USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "events_delete_admin" ON public.events FOR DELETE USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);

-- News RLS Policies (public read published, admin write)
CREATE POLICY "news_select_published" ON public.news FOR SELECT USING (published = TRUE OR auth.uid() IS NOT NULL);
CREATE POLICY "news_insert_admin" ON public.news FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "news_update_admin" ON public.news FOR UPDATE USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "news_delete_admin" ON public.news FOR DELETE USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Memberships RLS Policies
CREATE POLICY "memberships_select_own" ON public.memberships FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "memberships_insert_own" ON public.memberships FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "memberships_update_own" ON public.memberships FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "memberships_delete_own" ON public.memberships FOR DELETE USING (auth.uid() = user_id);

-- Applications RLS Policies
CREATE POLICY "applications_select_own" ON public.applications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "applications_insert_own" ON public.applications FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "applications_update_own" ON public.applications FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "applications_delete_own" ON public.applications FOR DELETE USING (auth.uid() = user_id);

-- Event Registrations RLS Policies
CREATE POLICY "event_registrations_select_own" ON public.event_registrations FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "event_registrations_insert_own" ON public.event_registrations FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "event_registrations_delete_own" ON public.event_registrations FOR DELETE USING (auth.uid() = user_id);
