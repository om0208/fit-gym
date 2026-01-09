'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { 
  Home, 
  Settings, 
  Users, 
  MessageSquare, 
  Image as ImageIcon, 
  CreditCard,
  LogOut,
  Dumbbell
} from 'lucide-react'
import { ContentEditor } from './content-editor'
import { MembershipManager } from './membership-manager'
import { ContactManager } from './contact-manager'
import { GalleryManager } from './gallery-manager'

type TabType = 'content' | 'memberships' | 'contacts' | 'gallery'

const tabs = [
  { id: 'content' as TabType, name: 'Content', icon: Home },
  { id: 'memberships' as TabType, name: 'Memberships', icon: CreditCard },
  { id: 'contacts' as TabType, name: 'Contacts', icon: MessageSquare },
  { id: 'gallery' as TabType, name: 'Gallery', icon: ImageIcon },
]

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('content')
  const router = useRouter()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/admin/login')
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'content':
        return <ContentEditor />
      case 'memberships':
        return <MembershipManager />
      case 'contacts':
        return <ContactManager />
      case 'gallery':
        return <GalleryManager />
      default:
        return <ContentEditor />
    }
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Dumbbell className="h-8 w-8 text-red-500" />
              <span className="text-xl font-bold text-white">FitGym Admin</span>
            </div>
            <Button variant="ghost" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <nav className="w-64 bg-gray-800 min-h-screen border-r border-gray-700">
          <div className="p-4">
            <ul className="space-y-2">
              {tabs.map((tab) => (
                <li key={tab.id}>
                  <button
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center px-4 py-2 text-left rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'bg-red-500 text-white'
                        : 'text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    <tab.icon className="h-5 w-5 mr-3" />
                    {tab.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {renderTabContent()}
        </main>
      </div>
    </div>
  )
}