'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { supabase } from '@/lib/supabase/client'
import { formatPrice } from '@/lib/utils'
import { Plus, Edit, Trash2 } from 'lucide-react'

interface MembershipPlan {
  id: string
  name: string
  price: number
  features: string[]
  duration: string
  popular: boolean
}

export function MembershipManager() {
  const [plans, setPlans] = useState<MembershipPlan[]>([])
  const [loading, setLoading] = useState(true)
  const [editingPlan, setEditingPlan] = useState<MembershipPlan | null>(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    fetchPlans()
  }, [])

  const fetchPlans = async () => {
    try {
      const { data, error } = await supabase
        .from('membership_plans')
        .select('*')
        .order('price')

      if (error) throw error
      setPlans(data || [])
    } catch (error) {
      console.error('Error fetching plans:', error)
    } finally {
      setLoading(false)
    }
  }

  const deletePlan = async (id: string) => {
    if (!confirm('Are you sure you want to delete this plan?')) return

    try {
      const { error } = await supabase
        .from('membership_plans')
        .delete()
        .eq('id', id)

      if (error) throw error
      
      setPlans(prev => prev.filter(p => p.id !== id))
      alert('Plan deleted successfully!')
    } catch (error) {
      console.error('Error deleting plan:', error)
      alert('Error deleting plan')
    }
  }

  if (loading) {
    return <div className="text-white">Loading...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white">Membership Plans</h1>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Plan
        </Button>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div key={plan.id} className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                {plan.popular && (
                  <span className="inline-block bg-red-500 text-white text-xs px-2 py-1 rounded-full mt-1">
                    Popular
                  </span>
                )}
              </div>
              <div className="flex space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setEditingPlan(plan)
                    setShowForm(true)
                  }}
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deletePlan(plan.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div className="mb-4">
              <span className="text-3xl font-bold text-white">
                {formatPrice(plan.price)}
              </span>
              <span className="text-gray-400">/{plan.duration}</span>
            </div>
            
            <ul className="space-y-2">
              {plan.features.map((feature, index) => (
                <li key={index} className="text-gray-300 text-sm">
                  • {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Form Modal */}
      {showForm && (
        <PlanForm
          plan={editingPlan}
          onSave={(plan) => {
            if (editingPlan) {
              setPlans(prev => prev.map(p => p.id === plan.id ? plan : p))
            } else {
              setPlans(prev => [...prev, plan])
            }
            setShowForm(false)
            setEditingPlan(null)
          }}
          onCancel={() => {
            setShowForm(false)
            setEditingPlan(null)
          }}
        />
      )}
    </div>
  )
}

function PlanForm({ plan, onSave, onCancel }: {
  plan: MembershipPlan | null
  onSave: (plan: MembershipPlan) => void
  onCancel: () => void
}) {
  const [formData, setFormData] = useState({
    name: plan?.name || '',
    price: plan?.price || 0,
    duration: plan?.duration || 'month',
    features: plan?.features.join('\n') || '',
    popular: plan?.popular || false
  })
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      const planData = {
        name: formData.name,
        price: formData.price,
        duration: formData.duration,
        features: formData.features.split('\n').filter(f => f.trim()),
        popular: formData.popular
      }

      if (plan) {
        // Update existing plan
        const { error } = await supabase
          .from('membership_plans')
          .update(planData)
          .eq('id', plan.id)

        if (error) throw error
        onSave({ ...plan, ...planData })
      } else {
        // Create new plan
        const { data, error } = await supabase
          .from('membership_plans')
          .insert(planData)
          .select()
          .single()

        if (error) throw error
        onSave(data)
      }

      alert('Plan saved successfully!')
    } catch (error) {
      console.error('Error saving plan:', error)
      alert('Error saving plan')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold text-white mb-4">
          {plan ? 'Edit Plan' : 'Add New Plan'}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Plan name"
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Price</label>
              <Input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData(prev => ({ ...prev, price: Number(e.target.value) }))}
                placeholder="0"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Duration</label>
              <select
                value={formData.duration}
                onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                className="w-full h-11 rounded-md border border-gray-600 bg-gray-800 px-3 py-2 text-sm text-white"
              >
                <option value="month">Month</option>
                <option value="year">Year</option>
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Features (one per line)
            </label>
            <textarea
              value={formData.features}
              onChange={(e) => setFormData(prev => ({ ...prev, features: e.target.value }))}
              placeholder="Feature 1&#10;Feature 2&#10;Feature 3"
              rows={5}
              className="w-full rounded-md border border-gray-600 bg-gray-800 px-3 py-2 text-sm text-white placeholder:text-gray-400"
              required
            />
          </div>
          
          <div className="flex items-center">
            <input
              type="checkbox"
              id="popular"
              checked={formData.popular}
              onChange={(e) => setFormData(prev => ({ ...prev, popular: e.target.checked }))}
              className="mr-2"
            />
            <label htmlFor="popular" className="text-sm text-gray-300">
              Mark as popular
            </label>
          </div>
          
          <div className="flex space-x-4">
            <Button type="submit" disabled={saving} className="flex-1">
              {saving ? 'Saving...' : 'Save Plan'}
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