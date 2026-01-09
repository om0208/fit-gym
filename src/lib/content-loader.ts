import { createClient } from '@/lib/supabase/server'

export async function getContentBySection(section: string) {
  try {
    const supabase = await createClient()
    
    const { data, error } = await supabase
      .from('gym_content')
      .select('content')
      .eq('section', section)
      .single()

    if (error) {
      console.error(`Error fetching ${section} content:`, error)
      return null
    }

    return data?.content
  } catch (error) {
    console.error(`Error in getContentBySection for ${section}:`, error)
    return null
  }
}

export async function getMembershipPlans() {
  try {
    const supabase = await createClient()
    
    const { data, error } = await supabase
      .from('membership_plans')
      .select('*')
      .order('price')

    if (error) {
      console.error('Error fetching membership plans:', error)
      return []
    }

    return data || []
  } catch (error) {
    console.error('Error in getMembershipPlans:', error)
    return []
  }
}

export async function getGalleryImages() {
  try {
    const supabase = await createClient()
    
    const { data, error } = await supabase
      .from('gallery_images')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching gallery images:', error)
      return []
    }

    return data || []
  } catch (error) {
    console.error('Error in getGalleryImages:', error)
    return []
  }
}