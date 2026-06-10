// @ts-nocheck
// ============================================================
//  SalonOS · lib/supabase.ts  (Phase 2)
//  Supabase client + all query helpers used across the app
// ============================================================

import { createClient } from '@supabase/supabase-js';
import { Database, Appointment, Service, SalonStaff, Product,
         Salon, CreateAppointmentInput, CreateSalonInput,
         UpdateSalonInput, TimeSlot } from './types';

// ─── CLIENT ──────────────────────────────────────────────────
// In Next.js: put these in .env.local
// NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
// NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...

const supabaseUrl  = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey  = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient<Database>(supabaseUrl, supabaseKey, {
  auth: {
    autoRefreshToken: true,
    persistSession:   true,
    detectSessionInUrl: true,
  },
});

// Server-side client (for API routes / Server Actions)
// Uses SERVICE_ROLE key — bypasses RLS. Never expose to client!
export const supabaseAdmin = () => createClient<Database>(
  supabaseUrl,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { autoRefreshToken: false, persistSession: false } }
);

// ─── AUTH ─────────────────────────────────────────────────────

export const auth = {
  /** Sign up with email + password */
  signUp: async (email: string, password: string, fullName: string, role: 'owner' | 'client') => {
    const { data, error } = await supabase.auth.signUp({
      email, password,
      options: { data: { full_name: fullName, role } },
    });
    if (error) throw error;

    // Set role on profile
    if (data.user) {
      await supabase.from('profiles')
        .update({ role, full_name: fullName })
        .eq('id', data.user.id);
    }

    return data;
  },

  /** Sign in with email + password */
  signIn: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  },

  /** OAuth: Google or Facebook */
  signInWithOAuth: async (provider: 'google' | 'facebook') => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) throw error;
    return data;
  },

  /** Sign out */
  signOut: () => supabase.auth.signOut(),

  /** Get current session */
  getSession: () => supabase.auth.getSession(),

  /** Get current user */
  getUser: () => supabase.auth.getUser(),

  /** Listen for auth state changes */
  onAuthStateChange: (callback: Parameters<typeof supabase.auth.onAuthStateChange>[0]) =>
    supabase.auth.onAuthStateChange(callback),
};

// ─── SALONS ───────────────────────────────────────────────────

export const salons = {
  /** Create a new salon (called right after owner registers) */
  create: async (ownerId: string, input: CreateSalonInput): Promise<Salon> => {
    const { data, error } = await supabase
      .from('salons')
      .insert({ owner_id: ownerId, ...input })
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  /** Get salon by owner ID */
  getByOwner: async (ownerId: string): Promise<Salon | null> => {
    const { data, error } = await supabase
      .from('salons')
      .select('*')
      .eq('owner_id', ownerId)
      .maybeSingle();
    if (error) throw error;
    return data;
  },

  /** Get salon by slug (public booking page) */
  getBySlug: async (slug: string): Promise<Salon | null> => {
    const { data, error } = await supabase
      .from('salons')
      .select('*')
      .eq('slug', slug)
      .maybeSingle();
    if (error) throw error;
    return data;
  },

  /** Update salon settings */
  update: async (salonId: string, input: UpdateSalonInput): Promise<Salon> => {
    const { data, error } = await supabase
      .from('salons')
      .update(input)
      .eq('id', salonId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },
};

// ─── STAFF ────────────────────────────────────────────────────

export const staff = {
  list: async (salonId: string): Promise<SalonStaff[]> => {
    const { data, error } = await supabase
      .from('salon_staff')
      .select('*')
      .eq('salon_id', salonId)
      .eq('active', true)
      .order('sort_order');
    if (error) throw error;
    return data;
  },

  create: async (salonId: string, input: Omit<SalonStaff, 'id' | 'salon_id' | 'created_at'>): Promise<SalonStaff> => {
    const { data, error } = await supabase
      .from('salon_staff')
      .insert({ salon_id: salonId, ...input })
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  update: async (staffId: string, input: Partial<SalonStaff>): Promise<SalonStaff> => {
    const { data, error } = await supabase
      .from('salon_staff')
      .update(input)
      .eq('id', staffId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  deactivate: async (staffId: string): Promise<void> => {
    const { error } = await supabase
      .from('salon_staff')
      .update({ active: false })
      .eq('id', staffId);
    if (error) throw error;
  },
};

// ─── SERVICES ─────────────────────────────────────────────────

export const services = {
  list: async (salonId: string): Promise<Service[]> => {
    const { data, error } = await supabase
      .from('services')
      .select('*, category:service_categories(*)')
      .eq('salon_id', salonId)
      .eq('active', true)
      .order('sort_order');
    if (error) throw error;
    return data as Service[];
  },

  create: async (salonId: string, input: Omit<Service, 'id' | 'salon_id' | 'created_at'>): Promise<Service> => {
    const { data, error } = await supabase
      .from('services')
      .insert({ salon_id: salonId, ...input })
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  update: async (serviceId: string, input: Partial<Service>): Promise<Service> => {
    const { data, error } = await supabase
      .from('services')
      .update(input)
      .eq('id', serviceId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  delete: async (serviceId: string): Promise<void> => {
    const { error } = await supabase
      .from('services')
      .update({ active: false })
      .eq('id', serviceId);
    if (error) throw error;
  },
};

// ─── PRODUCTS ─────────────────────────────────────────────────

export const products = {
  list: async (salonId: string): Promise<Product[]> => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('salon_id', salonId)
      .order('name');
    if (error) throw error;
    return data;
  },

  upsert: async (salonId: string, product: Partial<Product>): Promise<Product> => {
    const { data, error } = await supabase
      .from('products')
      .upsert({ salon_id: salonId, ...product })
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  updateStock: async (productId: string, delta: number): Promise<void> => {
    // Atomic stock adjustment using RPC (prevents race conditions)
    // TODO: add adjust_product_stock RPC in schema
    const { error } = await supabase.rpc('adjust_product_stock' as never, {
      p_product_id: productId,
      p_delta: delta,
    });
    if (error) throw error;
  },

  delete: async (productId: string): Promise<void> => {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', productId);
    if (error) throw error;
  },
};

// ─── APPOINTMENTS ─────────────────────────────────────────────

export const appointments = {
  /** Owner: get all appointments for date range */
  listForSalon: async (
    salonId:   string,
    startDate: string,  // ISO date
    endDate:   string,
    options:   { includeHidden?: boolean } = {}
  ): Promise<Appointment[]> => {
    let query = supabase
      .from('appointments')
      .select('*')
      .eq('salon_id', salonId)
      .gte('starts_at', startDate)
      .lte('starts_at', endDate)
      .order('starts_at');

    if (!options.includeHidden) {
      query = query.eq('is_hidden', false);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data;
  },

  /** Client: get own appointments */
  listForClient: async (clientId: string): Promise<Appointment[]> => {
    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .eq('client_id', clientId)
      .order('starts_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  /** Get available time slots */
  getAvailableSlots: async (
    salonId:  string,
    date:     string,  // YYYY-MM-DD
    staffId:  string,
    duration: number
  ): Promise<TimeSlot[]> => {
    const { data, error } = await supabase.rpc('get_available_slots', {
      p_salon_id: salonId,
      p_date:     date,
      p_staff_id: staffId,
      p_duration: duration,
    });
    if (error) throw error;
    return data;
  },

  /** Create a new appointment */
  create: async (input: CreateAppointmentInput): Promise<Appointment> => {
    // Fetch service to get duration and price
    const { data: svc } = await supabase
      .from('services')
      .select('name, price, duration_mins')
      .eq('id', input.service_id)
      .single();

    // Fetch staff name
    const { data: st } = input.staff_id
      ? await supabase.from('salon_staff').select('name').eq('id', input.staff_id).single()
      : { data: null };

    const endsAt = new Date(new Date(input.starts_at).getTime() + (svc?.duration_mins ?? 30) * 60000).toISOString();

    const { data, error } = await supabase
      .from('appointments')
      .insert({
        salon_id:         input.salon_id,
        client_id:        (await supabase.auth.getUser()).data.user?.id ?? null,
        client_name:      input.client_name,
        client_phone:     input.client_phone ?? null,
        client_email:     input.client_email ?? null,
        service_id:       input.service_id,
        service_name:     svc?.name ?? '',
        service_price:    svc?.price ?? 0,
        service_duration: svc?.duration_mins ?? 30,
        staff_id:         input.staff_id ?? null,
        staff_name:       st?.name ?? null,
        starts_at:        input.starts_at,
        ends_at:          endsAt,
        payment_method:   input.payment_method ?? 'store',
        notes:            input.notes ?? null,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  /** Toggle hidden status */
  toggleHidden: async (id: string, hidden: boolean): Promise<void> => {
    const { error } = await supabase
      .from('appointments')
      .update({ is_hidden: hidden })
      .eq('id', id);
    if (error) throw error;
  },

  /** Update status */
  updateStatus: async (id: string, status: Appointment['status']): Promise<void> => {
    const { error } = await supabase
      .from('appointments')
      .update({ status })
      .eq('id', id);
    if (error) throw error;
  },

  /** Mark as completed (triggers review notification via Edge Function) */
  complete: async (id: string): Promise<void> => {
    const { error } = await supabase.rpc('complete_appointment', { p_id: id });
    if (error) throw error;
  },

  /** Delete appointment */
  delete: async (id: string): Promise<void> => {
    const { error } = await supabase
      .from('appointments')
      .delete()
      .eq('id', id);
    if (error) throw error;
  },

  /** Real-time subscription for owner dashboard */
  subscribe: (salonId: string, onUpdate: (appt: Appointment) => void) => {
    return supabase
      .channel(`appointments:${salonId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'appointments', filter: `salon_id=eq.${salonId}` },
        (payload) => onUpdate(payload.new as Appointment)
      )
      .subscribe();
  },
};

// ─── STATS ────────────────────────────────────────────────────

export const stats = {
  /** Revenue for date range */
  getRevenue: async (salonId: string, startDate: string, endDate: string) => {
    const { data, error } = await supabase
      .from('appointments')
      .select('service_price, service_name, payment_status, status')
      .eq('salon_id', salonId)
      .eq('status', 'completed')
      .gte('starts_at', startDate)
      .lte('starts_at', endDate);

    if (error) throw error;

    const total  = data.reduce((s, a) => s + (a.service_price ?? 0), 0);
    const paid   = data.filter(a => ['paid', 'prepaid'].includes(a.payment_status)).reduce((s, a) => s + (a.service_price ?? 0), 0);
    const pending = total - paid;

    // Group by service
    const byService: Record<string, { count: number; revenue: number }> = {};
    for (const a of data) {
      if (!byService[a.service_name]) byService[a.service_name] = { count: 0, revenue: 0 };
      byService[a.service_name].count   += 1;
      byService[a.service_name].revenue += a.service_price ?? 0;
    }

    return { total, paid, pending, byService };
  },

  /** Salon overview for dashboard header */
  getOverview: async (salonId: string) => {
    const today = new Date().toISOString().split('T')[0];
    const weekStart = new Date(Date.now() - 7 * 86400000).toISOString();

    const [todayAppts, weekRevenue, uniqueClients, pendingPayments] = await Promise.all([
      supabase.from('appointments').select('id', { count: 'exact', head: true })
        .eq('salon_id', salonId).gte('starts_at', today).neq('status', 'cancelled'),
      supabase.from('appointments').select('service_price')
        .eq('salon_id', salonId).gte('starts_at', weekStart).eq('status', 'completed'),
      supabase.from('appointments').select('client_id', { count: 'estimated', head: true })
        .eq('salon_id', salonId).not('client_id', 'is', null),
      supabase.from('appointments').select('service_price')
        .eq('salon_id', salonId).eq('payment_status', 'pending').neq('status', 'cancelled'),
    ]);

    return {
      todayCount:      todayAppts.count ?? 0,
      weekRevenue:     (weekRevenue.data ?? []).reduce((s, a) => s + (a.service_price ?? 0), 0),
      uniqueClients:   uniqueClients.count ?? 0,
      pendingPayments: (pendingPayments.data ?? []).reduce((s, a) => s + (a.service_price ?? 0), 0),
    };
  },
};

// ─── EXPORT ALL ───────────────────────────────────────────────
const db = { auth, salons, staff, services, products, appointments, stats };
export default db;
