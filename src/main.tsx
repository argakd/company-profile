import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import './index.css'
import './lib/backendless'

import Layout from './components/Layout'
import Home from './pages/Hero'
import About from './pages/About'
import Services from './pages/Services'
import Teams from './pages/Teams'
import Blog from './pages/Blog'
import CreateBlog from './pages/CreateBlog'
import Login from './pages/Login'
import { useAuth } from './stores/useAuth'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'services', element: <Services /> },
      { path: 'teams', element: <Teams /> },
      { path: 'blog', element: <Blog /> },
      { path: 'blog/create', element: <CreateBlog /> },
      { path: 'login', element: <Login /> },
    ],
  },
])

function AppRoot() {
  const checkAuth = useAuth((s) => s.checkAuth)
  useEffect(() => { checkAuth() }, [checkAuth])
  return <RouterProvider router={router} />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppRoot />
  </StrictMode>,
)
