// ============================================================
//  SalonOS · TypeScript Types  (Phase 2)
//  Auto-generated from Supabase schema — edit with care
// ============================================================

// ─── ENUMS ───────────────────────────────────────────────────
export type UserRole       = 'owner' | 'client';
export type ApptStatus     = 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';
export type PaymentMethod  = 'online' | 'store';
export type PaymentStatus  = 'pending' | 'paid' | 'prepaid' | 'free' | 'refunded';
export type ProfileType    = 'main' | 'reception';

// ─── Working Hours ────────────────────────────────────────────
export interface DayHours {
  open:    string;   // "HH:MM"
  close:   string;   // "HH:MM"
  enabled: boolean;
}

export interface WorkingHours {
  mon: DayHours;
  tue: DayHours;
  wed: DayHours;
  thu: DayHours;
  fri: DayHours;
  sat: DayHours;
  sun: DayHours;
}

// ─── TABLE TYPES ──────────────────────────────────────────────

export interface Profile {
  id:          string;
  role:        UserRole;
  full_name:   string | null;
  phone:       string | null;
  avatar_url:  string | null;
  created_at:  string;
  updated_at:  string;
}

export interface Salon {
  id:                       string;
  owner_id:                 string;
  name:                     string;
  slug:                     string | null;
  address:                  string | null;
  city:                     string | null;
  phone:                    string | null;
  email:                    string | null;
  logo_url:                 string | null;
  cover_url:                string | null;
  description:              string | null;
  timezone:                 string;
  working_hours:            WorkingHours;
  google_calendar_enabled:  boolean;
  google_calendar_id:       string | null;
  stripe_enabled:           boolean;
  stripe_account_id:        string | null;
  resend_enabled:           boolean;
  resend_from_email:        string | null;
  whatsapp_enabled:         boolean;
  whatsapp_phone:           string | null;
  review_link:              string | null;
  review_delay_hours:       number;
  booking_buffer_minutes:   number;
  advance_booking_days:     number;
  created_at:               string;
  updated_at:               string;
}

export interface SalonStaff {
  id:          string;
  salon_id:    string;
  name:        string;
  role:        string;
  initials:    string | null;
  color:       string | null;
  avatar_url:  string | null;
  active:      boolean;
  sort_order:  number;
  created_at:  string;
}

export interface ServiceCategory {
  id:          string;
  salon_id:    string;
  name:        string;
  sort_order:  number;
}

export interface Service {
  id:              string;
  salon_id:        string;
  category_id:     string | null;
  name:            string;
  description:     string | null;
  duration_mins:   number;
  price:           number;
  active:          boolean;
  sort_order:      number;
  created_at:      string;
  // joined
  category?:       ServiceCategory;
}

export interface Product {
  id:                    string;
  salon_id:              string;
  name:                  string;
  brand:                 string | null;
  category:              string | null;
  price:                 number | null;
  stock:                 number;
  low_stock_threshold:   number;
  created_at:            string;
  updated_at:            string;
}

export interface Appointment {
  id:                string;
  salon_id:          string;
  client_id:         string | null;
  client_name:       string;
  client_phone:      string | null;
  client_email:      string | null;
  service_id:        string | null;
  service_name:      string;
  service_price:     number;
  service_duration:  number;
  staff_id:          string | null;
  staff_name:        string | null;
  starts_at:         string;    // ISO timestamp
  ends_at:           string;    // ISO timestamp
  status:            ApptStatus;
  payment_method:    PaymentMethod | null;
  payment_status:    PaymentStatus;
  amount_paid:       number;
  is_hidden:         boolean;
  gcal_event_id:     string | null;
  notes:             string | null;
  internal_notes:    string | null;
  created_at:        string;
  updated_at:        string;
}

export interface SalonProfileConfig {
  id:                  string;
  salon_id:            string;
  user_id:             string | null;
  name:                string;
  type:                ProfileType;
  pin:                 string | null;
  show_hidden_appts:   boolean;
  show_client_phone:   boolean;
  show_client_email:   boolean;
  show_payments:       boolean;
  created_at:          string;
}

export interface Payment {
  id:                      string;
  appointment_id:          string;
  salon_id:                string;
  amount:                  number;
  currency:                string;
  stripe_payment_intent:   string | null;
  stripe_charge_id:        string | null;
  status:                  'pending' | 'succeeded' | 'failed' | 'refunded';
  refund_reason:           string | null;
  metadata:                Record<string, unknown> | null;
  created_at:              string;
}

export interface Review {
  id:              string;
  appointment_id:  string;
  salon_id:        string;
  client_id:       string | null;
  client_name:     string | null;
  rating:          1 | 2 | 3 | 4 | 5;
  comment:         string | null;
  is_public:       boolean;
  created_at:      string;
}

export interface NotificationLog {
  id:              string;
  appointment_id:  string | null;
  salon_id:        string;
  type:            'email_confirmation' | 'whatsapp_reminder' | 'review_request' | 'email_reminder';
  channel:         'email' | 'whatsapp' | 'sms';
  recipient:       string;
  status:          'sent' | 'failed' | 'delivered';
  provider_id:     string | null;
  created_at:      string;
}

// ─── VIEW TYPES ───────────────────────────────────────────────

export interface AppointmentView extends Appointment {
  salon_name:           string | null;
  client_full_name:     string | null;
  client_profile_phone: string | null;
}

export interface SalonStats {
  salon_id:        string;
  total_appointments: number;
  completed:       number;
  cancelled:       number;
  no_show:         number;
  paid_count:      number;
  total_revenue:   number;
  unique_clients:  number;
}

// ─── REQUEST / RESPONSE TYPES ─────────────────────────────────

export interface CreateAppointmentInput {
  salon_id:        string;
  service_id:      string;
  staff_id:        string | null;
  starts_at:       string;
  client_name:     string;
  client_phone?:   string;
  client_email?:   string;
  payment_method?: PaymentMethod;
  notes?:          string;
}

export interface CreateSalonInput {
  name:     string;
  address?: string;
  city?:    string;
  phone?:   string;
  email?:   string;
}

export interface UpdateSalonInput extends Partial<Omit<Salon, 'id' | 'owner_id' | 'slug' | 'created_at' | 'updated_at'>> {}

export interface TimeSlot {
  slot_time:  string;   // "HH:MM"
  available:  boolean;
}

// ─── DATABASE TYPE (for Supabase client) ─────────────────────

export interface Database {
  public: {
    Tables: {
      profiles:            { Row: Profile;           Insert: Omit<Profile, 'created_at' | 'updated_at'>;  Update: Partial<Profile> };
      salons:              { Row: Salon;             Insert: Omit<Salon, 'id' | 'slug' | 'created_at' | 'updated_at'>; Update: UpdateSalonInput };
      salon_staff:         { Row: SalonStaff;        Insert: Omit<SalonStaff, 'id' | 'created_at'>; Update: Partial<SalonStaff> };
      service_categories:  { Row: ServiceCategory;   Insert: Omit<ServiceCategory, 'id'>; Update: Partial<ServiceCategory> };
      services:            { Row: Service;           Insert: Omit<Service, 'id' | 'created_at'>; Update: Partial<Service> };
      products:            { Row: Product;           Insert: Omit<Product, 'id' | 'created_at' | 'updated_at'>; Update: Partial<Product> };
      appointments:        { Row: Appointment;       Insert: Omit<Appointment, 'id' | 'created_at' | 'updated_at'>; Update: Partial<Appointment> };
      salon_profiles:      { Row: SalonProfileConfig; Insert: Omit<SalonProfileConfig, 'id' | 'created_at'>; Update: Partial<SalonProfileConfig> };
      payments:            { Row: Payment;           Insert: Omit<Payment, 'id' | 'created_at'>; Update: Partial<Payment> };
      reviews:             { Row: Review;            Insert: Omit<Review, 'id' | 'created_at'>; Update: Partial<Review> };
      notifications_log:   { Row: NotificationLog;  Insert: Omit<NotificationLog, 'id' | 'created_at'>; Update: never };
    };
    Views: {
      v_appointments:  { Row: AppointmentView };
      v_salon_stats:   { Row: SalonStats };
    };
    Functions: {
      check_staff_availability: {
        Args: { p_staff_id: string; p_starts_at: string; p_ends_at: string; p_exclude_id?: string };
        Returns: boolean;
      };
      get_available_slots: {
        Args: { p_salon_id: string; p_date: string; p_staff_id: string; p_duration: number };
        Returns: TimeSlot[];
      };
      complete_appointment: {
        Args: { p_id: string };
        Returns: void;
      };
    };
    Enums: {
      user_role:      UserRole;
      appt_status:    ApptStatus;
      payment_method: PaymentMethod;
      payment_status: PaymentStatus;
      profile_type:   ProfileType;
    };
  };
}
