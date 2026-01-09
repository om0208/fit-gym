'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { supabase } from '@/lib/supabase/client'

interface ContentSection {
  id: string
  section: string
  content: any
}

export function ContentEditor() {
  const [sections, setSections] = useState<ContentSection[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchContent()
  }, [])

  const fetchContent = async () => {
    try {
      const { data, error } = await supabase
        .from('gym_content')
        .select('*')
        .order('section')

      if (error) throw error
      setSections(data || [])
    } catch (error) {
      console.error('Error fetching content:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateSection = async (sectionName: string, content: any) => {
    setSaving(true)
    try {
      const { error } = await supabase
        .from('gym_content')
        .upsert({
          section: sectionName,
          content,
          updated_at: new Date().toISOString()
        })

      if (error) throw error
      
      // Update local state
      setSections(prev => {
        const existing = prev.find(s => s.section === sectionName)
        if (existing) {
          return prev.map(s => 
            s.section === sectionName 
              ? { ...s, content }
              : s
          )
        } else {
          return [...prev, { id: Date.now().toString(), section: sectionName, content }]
        }
      })
      
      alert('Content updated successfully!')
    } catch (error) {
      console.error('Error updating content:', error)
      alert('Error updating content')
    } finally {
      setSaving(false)
    }
  }

  const getSection = (sectionName: string) => {
    return sections.find(s => s.section === sectionName)?.content || {}
  }

  if (loading) {
    return <div className="text-white">Loading...</div>
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-white">Content Management</h1>
      
      {/* Hero Section */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Hero Section</h2>
        <HeroEditor 
          content={getSection('hero')} 
          onSave={(content: any) => updateSection('hero', content)}
          saving={saving}
        />
      </div>

      {/* Services Section */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Services Section</h2>
        <ServicesEditor 
          content={getSection('services')} 
          onSave={(content: any) => updateSection('services', content)}
          saving={saving}
        />
      </div>

      {/* Testimonials Section */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Testimonials Section</h2>
        <TestimonialsEditor 
          content={getSection('testimonials')} 
          onSave={(content: any) => updateSection('testimonials', content)}
          saving={saving}
        />
      </div>
    </div>
  )
}

function HeroEditor({ content, onSave, saving }: any) {
  const [formData, setFormData] = useState({
    title: content.title || 'Transform Your Body',
    subtitle: content.subtitle || 'Achieve Your Fitness Goals',
    description: content.description || 'Join our premium gym and experience world-class equipment...',
    primaryButtonText: content.primaryButtonText || 'Start Your Journey',
    secondaryButtonText: content.secondaryButtonText || 'View Plans',
    backgroundImage: content.backgroundImage || ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
          <Input
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            placeholder="Hero title"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Subtitle</label>
          <Input
            value={formData.subtitle}
            onChange={(e) => setFormData(prev => ({ ...prev, subtitle: e.target.value }))}
            placeholder="Hero subtitle"
          />
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
        <Textarea
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          placeholder="Hero description"
          rows={3}
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Primary Button Text</label>
          <Input
            value={formData.primaryButtonText}
            onChange={(e) => setFormData(prev => ({ ...prev, primaryButtonText: e.target.value }))}
            placeholder="Primary button text"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Secondary Button Text</label>
          <Input
            value={formData.secondaryButtonText}
            onChange={(e) => setFormData(prev => ({ ...prev, secondaryButtonText: e.target.value }))}
            placeholder="Secondary button text"
          />
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Background Image URL</label>
        <Input
          value={formData.backgroundImage}
          onChange={(e) => setFormData(prev => ({ ...prev, backgroundImage: e.target.value }))}
          placeholder="Background image URL"
        />
      </div>
      
      <Button type="submit" disabled={saving}>
        {saving ? 'Saving...' : 'Save Hero Content'}
      </Button>
    </form>
  )
}

function ServicesEditor({ content, onSave, saving }: any) {
  const [formData, setFormData] = useState({
    title: content.title || 'Our Services',
    subtitle: content.subtitle || 'Everything you need to achieve your fitness goals',
    services: content.services || []
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
          <Input
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            placeholder="Services title"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Subtitle</label>
          <Input
            value={formData.subtitle}
            onChange={(e) => setFormData(prev => ({ ...prev, subtitle: e.target.value }))}
            placeholder="Services subtitle"
          />
        </div>
      </div>
      
      <Button type="submit" disabled={saving}>
        {saving ? 'Saving...' : 'Save Services Content'}
      </Button>
    </form>
  )
}

function TestimonialsEditor({ content, onSave, saving }: any) {
  const [formData, setFormData] = useState({
    title: content.title || 'What Our Members Say',
    subtitle: content.subtitle || 'Real stories from real people who transformed their lives',
    testimonials: content.testimonials || []
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
          <Input
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            placeholder="Testimonials title"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Subtitle</label>
          <Input
            value={formData.subtitle}
            onChange={(e) => setFormData(prev => ({ ...prev, subtitle: e.target.value }))}
            placeholder="Testimonials subtitle"
          />
        </div>
      </div>
      
      <Button type="submit" disabled={saving}>
        {saving ? 'Saving...' : 'Save Testimonials Content'}
      </Button>
    </form>
  )
}