import { createBrowserRouter } from 'react-router-dom'
import Home from '../pages/Home'
import Login from '../features/auth/pages/Login'
import Register from '../features/auth/pages/Register'
import Dashboard from '../pages/Dashboard'
import ResumeList from '../features/resume/pages/ResumeList'
import ResumeBuilder from '../features/resume/pages/ResumeBuilder'
import NotFound from '../pages/NotFound'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/dashboard',
    element: <Dashboard />,
  },
  {
    path: '/resume',
    element: <ResumeList />,
  },
  {
    path: '/resume/create',
    element: <ResumeBuilder />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
])
