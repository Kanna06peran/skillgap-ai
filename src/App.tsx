import { createBrowserRouter, RouterProvider } from 'react-router'
import Shell from './components/Shell.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Upload from './pages/Upload.jsx'
import Jobs from './pages/Jobs.jsx'
import Home from './pages/Home.jsx'

const router = createBrowserRouter([{ path: '/', Component: Shell, children: [
  { index: true, Component: Dashboard },
  { path: 'home', Component: Home },
  { path: 'dashboard', Component: Dashboard },
  { path: 'resume', Component: Upload },
  { path: 'jobs', Component: Jobs },
  { path: '*', Component: Home },
] }])

export default function App() { return <RouterProvider router={router} /> }
