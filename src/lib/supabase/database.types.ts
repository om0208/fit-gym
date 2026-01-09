export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      gym_content: {
        Row: {
          id: string
          section: string
          content: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          section: string
          content: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          section?: string
          content?: Json
          created_at?: string
          updated_at?: string
        }
      }
      membership_plans: {
        Row: {
          id: string
          name: string
          price: number
          features: string[]
          duration: string
          popular: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          price: number
          features: string[]
          duration: string
          popular?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          price?: number
          features?: string[]
          duration?: string
          popular?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      contact_submissions: {
        Row: {
          id: string
          name: string
          email: string
          phone: string | null
          message: string
          status: 'pending' | 'reviewed' | 'responded'
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          phone?: string | null
          message: string
          status?: 'pending' | 'reviewed' | 'responded'
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          phone?: string | null
          message?: string
          status?: 'pending' | 'reviewed' | 'responded'
          created_at?: string
        }
      }
      gallery_images: {
        Row: {
          id: string
          cloudinary_url: string
          category: string
          alt_text: string | null
          created_at: string
        }
        Insert: {
          id?: string
          cloudinary_url: string
          category: string
          alt_text?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          cloudinary_url?: string
          category?: string
          alt_text?: string | null
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}