'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { CheckCircle, XCircle, AlertCircle, RefreshCw } from 'lucide-react'
import { supabase } from '@/lib/supabase/client'

interface StatusCheck {
  name: string
  status: 'checking' | 'success' | 'error' | 'warning'
  message: string
}

export default function StatusPage() {
  const [checks, setChecks] = useState<StatusCheck[]>([
    { name: 'Environment Variables', status: 'checking', message: 'Checking...' },
    { name: 'Supabase Connection', status: 'checking', message: 'Checking...' },
    { name: 'Database Tables', status: 'checking', message: 'Checking...' },
    { name: 'Sample Data', status: 'checking', message: 'Checking...' },
  ])

  const updateCheck = (name: string, status: StatusCheck['status'], message: string) => {
    setChecks(prev => prev.map(check => 
      check.name === name ? { ...check, status, message } : check
    ))
  }

  const runChecks = async () => {
    // Reset all checks
    setChecks(prev => prev.map(check => ({ ...check, status: 'checking', message: 'Checking...' })))

    // Check 1: Environment Variables
    try {
      const hasUrl = !!process.env.NEXT_PUBLIC_SUPABASE_URL
      const hasKey = !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      
      if (hasUrl && hasKey) {
        updateCheck('Environment Variables', 'success', 'All required environment variables are set')
      } else {
        updateCheck('Environment Variables', 'error', 'Missing Supabase URL or API key')
        return
      }
    } catch (error) {
      updateCheck('Environment Variables', 'error', 'Failed to check environment variables')
      return
    }

    // Check 2: Supabase Connection
    try {
      const { data, error } = await supabase.from('gym_content').select('count').limit(1)
      
      if (error) {
        if (error.message.includes('relation "gym_content" does not exist')) {
          updateCheck('Supabase Connection', 'warning', 'Connected but tables not created')
          updateCheck('Database Tables', 'error', 'Tables do not exist - run setup SQL')
          updateCheck('Sample Data', 'error', 'No data - tables not created')
          return
        } else {
          updateCheck('Supabase Connection', 'error', `Connection failed: ${error.message}`)
          return
        }
      } else {
        updateCheck('Supabase Connection', 'success', 'Successfully connected to Supabase')
      }
    } catch (error) {
      updateCheck('Supabase Connection', 'error', 'Failed to connect to Supabase')
      return
    }

    // Check 3: Database Tables
    try {
      const tables = ['gym_content', 'membership_plans', 'contact_submissions', 'gallery_images']
      let allTablesExist = true
      
      for (const table of tables) {
        const { error } = await supabase.from(table).select('count').limit(1)
        if (error) {
          allTablesExist = false
          break
        }
      }
      
      if (allTablesExist) {
        updateCheck('Database Tables', 'success', 'All required tables exist')
      } else {
        updateCheck('Database Tables', 'error', 'Some tables are missing - run setup SQL')
        updateCheck('Sample Data', 'error', 'Cannot check data - tables missing')
        return
      }
    } catch (error) {
      updateCheck('Database Tables', 'error', 'Failed to check database tables')
      return
    }

    // Check 4: Sample Data
    try {
      const { data: contentData } = await supabase.from('gym_content').select('*')
      const { data: plansData } = await supabase.from('membership_plans').select('*')
      const { data: galleryData } = await supabase.from('gallery_images').select('*')
      
      const contentCount = contentData?.length || 0
      const plansCount = plansData?.length || 0
      const galleryCount = galleryData?.length || 0
      
      if (contentCount > 0 && plansCount > 0 && galleryCount > 0) {
        updateCheck('Sample Data', 'success', `Data loaded: ${contentCount} content sections, ${plansCount} plans, ${galleryCount} images`)
      } else if (contentCount > 0 || plansCount > 0 || galleryCount > 0) {
        updateCheck('Sample Data', 'warning', `Partial data: ${contentCount} content, ${plansCount} plans, ${galleryCount} images`)
      } else {
        updateCheck('Sample Data', 'error', 'No sample data found - run setup SQL')
      }
    } catch (error) {
      updateCheck('Sample Data', 'error', 'Failed to check sample data')
    }
  }

  useEffect(() => {
    const checkStatus = async () => {
      await runChecks()
    }
    checkStatus()
  }, [])

  const getStatusIcon = (status: StatusCheck['status']) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'error':
        return <XCircle className="h-5 w-5 text-red-500" />
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />
      case 'checking':
        return <RefreshCw className="h-5 w-5 text-blue-500 animate-spin" />
    }
  }

  const getStatusColor = (status: StatusCheck['status']) => {
    switch (status) {
      case 'success':
        return 'border-green-500 bg-green-900/20'
      case 'error':
        return 'border-red-500 bg-red-900/20'
      case 'warning':
        return 'border-yellow-500 bg-yellow-900/20'
      case 'checking':
        return 'border-blue-500 bg-blue-900/20'
    }
  }

  const allSuccess = checks.every(check => check.status === 'success')
  const hasErrors = checks.some(check => check.status === 'error')

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-white">System Status</h1>
            <Button onClick={runChecks} variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>

          <div className="space-y-4 mb-8">
            {checks.map((check) => (
              <div
                key={check.name}
                className={`border rounded-lg p-4 ${getStatusColor(check.status)}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(check.status)}
                    <span className="font-semibold text-white">{check.name}</span>
                  </div>
                </div>
                <p className="mt-2 text-gray-300 text-sm">{check.message}</p>
              </div>
            ))}
          </div>

          {allSuccess && (
            <div className="bg-green-900/20 border border-green-500 rounded-lg p-6 mb-6">
              <h2 className="text-green-400 font-semibold text-lg mb-2">🎉 All Systems Operational!</h2>
              <p className="text-green-200 mb-4">
                Your gym website is fully set up and ready to use. You can now:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Button
                  onClick={() => window.location.href = '/'}
                  className="w-full"
                >
                  View Website
                </Button>
                <Button
                  onClick={() => window.location.href = '/import-images'}
                  variant="outline"
                  className="w-full"
                >
                  Import Images
                </Button>
                <Button
                  onClick={() => window.location.href = '/admin/login'}
                  variant="outline"
                  className="w-full"
                >
                  Admin Login
                </Button>
                <Button
                  onClick={() => window.location.href = '/admin'}
                  variant="outline"
                  className="w-full"
                >
                  Admin Panel
                </Button>
              </div>
            </div>
          )}

          {hasErrors && (
            <div className="bg-red-900/20 border border-red-500 rounded-lg p-6 mb-6">
              <h2 className="text-red-400 font-semibold text-lg mb-2">⚠️ Setup Required</h2>
              <p className="text-red-200 mb-4">
                Some components need to be set up before the application can work properly.
              </p>
              <Button
                onClick={() => window.location.href = '/setup'}
                className="w-full md:w-auto"
              >
                Go to Setup Guide
              </Button>
            </div>
          )}

          <div className="bg-gray-700 rounded-lg p-4">
            <h3 className="text-white font-semibold mb-2">Quick Links</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-sm">
              <a href="/" className="text-blue-400 hover:text-blue-300">Homepage</a>
              <a href="/setup" className="text-blue-400 hover:text-blue-300">Setup Guide</a>
              <a href="/import-images" className="text-blue-400 hover:text-blue-300">Import Images</a>
              <a href="/admin/login" className="text-blue-400 hover:text-blue-300">Admin Login</a>
              <a href="https://supabase.com/dashboard/project/qejwozjwonjnhvxzobsx" target="_blank" className="text-blue-400 hover:text-blue-300">Supabase Dashboard</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}