'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { supabase } from '@/lib/supabase/client'
import { Plus, Trash2, Upload } from 'lucide-react'

interface GalleryImage {
  id: string
  cloudinary_url: string
  category: string
  alt_text: string | null
  created_at: string
}

export function GalleryManager() {
  const [images, setImages] = useState<GalleryImage[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [categories, setCategories] = useState<string[]>(['Equipment', 'Classes', 'Facilities'])

  useEffect(() => {
    fetchImages()
  }, [])

  const fetchImages = async () => {
    try {
      const { data, error } = await supabase
        .from('gallery_images')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setImages(data || [])
    } catch (error) {
      console.error('Error fetching images:', error)
    } finally {
      setLoading(false)
    }
  }

  const deleteImage = async (id: string) => {
    if (!confirm('Are you sure you want to delete this image?')) return

    try {
      const { error } = await supabase
        .from('gallery_images')
        .delete()
        .eq('id', id)

      if (error) throw error
      
      setImages(prev => prev.filter(img => img.id !== id))
      alert('Image deleted successfully!')
    } catch (error) {
      console.error('Error deleting image:', error)
      alert('Error deleting image')
    }
  }

  if (loading) {
    return <div className="text-white">Loading...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white">Gallery Management</h1>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Image
        </Button>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm">All</Button>
        {categories.map((category) => (
          <Button key={category} variant="outline" size="sm">
            {category}
          </Button>
        ))}
      </div>

      {/* Images Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {images.map((image) => (
          <div key={image.id} className="bg-gray-800 rounded-lg overflow-hidden">
            <div className="aspect-square relative">
              <img
                src={image.cloudinary_url}
                alt={image.alt_text || 'Gallery image'}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 right-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteImage(image.id)}
                  className="bg-red-500 hover:bg-red-600 text-white"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="p-4">
              <div className="text-sm text-gray-400 mb-1">{image.category}</div>
              <div className="text-white text-sm">{image.alt_text || 'No description'}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Image Form */}
      {showForm && (
        <ImageForm
          categories={categories}
          onSave={(image) => {
            setImages(prev => [image, ...prev])
            setShowForm(false)
          }}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  )
}

function ImageForm({ categories, onSave, onCancel }: {
  categories: string[]
  onSave: (image: GalleryImage) => void
  onCancel: () => void
}) {
  const [formData, setFormData] = useState({
    cloudinary_url: '',
    category: categories[0] || '',
    alt_text: ''
  })
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      const { data, error } = await supabase
        .from('gallery_images')
        .insert(formData)
        .select()
        .single()

      if (error) throw error
      
      onSave(data)
      alert('Image added successfully!')
    } catch (error) {
      console.error('Error adding image:', error)
      alert('Error adding image')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold text-white mb-4">Add New Image</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Image URL (Cloudinary)
            </label>
            <Input
              value={formData.cloudinary_url}
              onChange={(e) => setFormData(prev => ({ ...prev, cloudinary_url: e.target.value }))}
              placeholder="https://res.cloudinary.com/..."
              required
            />
            <p className="text-xs text-gray-400 mt-1">
              Upload your image to Cloudinary and paste the URL here
            </p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
              className="w-full h-11 rounded-md border border-gray-600 bg-gray-800 px-3 py-2 text-sm text-white"
              required
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Alt Text (Description)
            </label>
            <Input
              value={formData.alt_text}
              onChange={(e) => setFormData(prev => ({ ...prev, alt_text: e.target.value }))}
              placeholder="Describe the image for accessibility"
            />
          </div>
          
          <div className="flex space-x-4">
            <Button type="submit" disabled={saving} className="flex-1">
              {saving ? 'Adding...' : 'Add Image'}
            </Button>
            <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}