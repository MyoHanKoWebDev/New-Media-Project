import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { UserContextProvider } from './context/UserContext'
import Router from './routes/router'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserContextProvider>
      <Router />
    </UserContextProvider>
  </StrictMode>,
)
