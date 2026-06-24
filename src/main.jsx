import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google'
import RouteGuard from './Context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId="324146538543-d352celriees1n57fqtlhbiabqcn6fmk.apps.googleusercontent.com">
      <BrowserRouter>
        <RouteGuard>
          <App />
        </RouteGuard>
      </BrowserRouter>
    </GoogleOAuthProvider> 
  </StrictMode>,
)
