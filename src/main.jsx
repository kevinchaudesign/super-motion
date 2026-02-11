import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.jsx'
import AdminLayout from './admin/AdminLayout.jsx'
import AdminLogin from './admin/pages/AdminLogin.jsx'
import AdminDashboard from './admin/pages/AdminDashboard.jsx'
import AdminContent from './admin/pages/AdminContent.jsx'
import AdminProjects from './admin/pages/AdminProjects.jsx'
import AdminProfiles from './admin/pages/AdminProfiles.jsx'
import AdminMediaLibrary from './admin/pages/AdminMediaLibrary.jsx'
import AdminSettings from './admin/pages/AdminSettings.jsx'
import ProtectedRoute from './admin/components/ProtectedRoute.jsx'
import { SupabaseProvider } from './lib/SupabaseContext.jsx'
import { AuthProvider } from './lib/AuthContext.jsx'
import { LanguageProvider } from './lib/LanguageContext.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <HelmetProvider>
        <LanguageProvider>
          <AuthProvider>
            <SupabaseProvider>
              <Routes>
              {/* Routes publiques */}
              <Route path="/" element={<App />} />
              
              {/* Routes admin */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }>
                <Route index element={<AdminDashboard />} />
                <Route path="content" element={<AdminContent />} />
                <Route path="projects" element={<AdminProjects />} />
                <Route path="profiles" element={<AdminProfiles />} />
                <Route path="media" element={<AdminMediaLibrary />} />
                <Route path="settings" element={<AdminSettings />} />
              </Route>
              </Routes>
            </SupabaseProvider>
          </AuthProvider>
        </LanguageProvider>
      </HelmetProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
