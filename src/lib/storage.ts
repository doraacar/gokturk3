import { supabase } from './supabase';

interface Listing {
  id: string;
  title: string;
  category: string;
  price: string;
  m2: string;
  description: string;
  image_url: string;
  location: string;
  graphic_type: string;
  created_at: string;
  updated_at: string;
}

interface Settings {
  [key: string]: string;
}

export const storageService = {
  async initializeData() {
    return;
  },

  listings: {
    async getAll(): Promise<Listing[]> {
      const { data, error } = await supabase
        .from('listings')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching listings:', error);
        return [];
      }

      return data || [];
    },

    async add(listing: Omit<Listing, 'id' | 'created_at' | 'updated_at'>): Promise<Listing | null> {
      const { data, error } = await supabase
        .from('listings')
        .insert([listing])
        .select()
        .single();

      if (error) {
        console.error('Error adding listing:', error);
        return null;
      }

      return data;
    },

    async update(id: string, updates: Partial<Listing>): Promise<Listing | null> {
      const { data, error } = await supabase
        .from('listings')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (error) {
        console.error('Error updating listing:', error);
        return null;
      }

      return data;
    },

    async delete(id: string): Promise<boolean> {
      const { error } = await supabase
        .from('listings')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting listing:', error);
        return false;
      }

      return true;
    },
  },

  settings: {
    async getAll(): Promise<Settings> {
      const { data, error } = await supabase
        .from('site_settings')
        .select('*');

      if (error) {
        console.error('Error fetching settings:', error);
        return {};
      }

      const settings: Settings = {};
      data?.forEach((setting) => {
        settings[setting.key] = setting.value;
      });

      return settings;
    },

    async update(key: string, value: string): Promise<void> {
      const { error } = await supabase
        .from('site_settings')
        .upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: 'key' });

      if (error) {
        console.error('Error updating setting:', error);
      }
    },

    async updateMultiple(updates: Record<string, string>): Promise<void> {
      const entries = Object.entries(updates).map(([key, value]) => ({
        key,
        value,
        updated_at: new Date().toISOString(),
      }));

      const { error } = await supabase
        .from('site_settings')
        .upsert(entries, { onConflict: 'key' });

      if (error) {
        console.error('Error updating settings:', error);
      }
    },
  },

  admin: {
    async getCredentials() {
      const { data, error } = await supabase
        .from('admin_credentials')
        .select('*')
        .maybeSingle();

      if (error) {
        console.error('Error fetching credentials:', error);
        return null;
      }

      return data;
    },

    async verifyPassword(password: string): Promise<boolean> {
      const creds = await this.getCredentials();
      if (!creds) return false;
      return creds.password_hash === password;
    },

    async updatePassword(newPassword: string): Promise<void> {
      const creds = await this.getCredentials();
      if (!creds) return;

      const { error } = await supabase
        .from('admin_credentials')
        .update({ password_hash: newPassword, updated_at: new Date().toISOString() })
        .eq('id', creds.id);

      if (error) {
        console.error('Error updating password:', error);
      }
    },
  },
};
