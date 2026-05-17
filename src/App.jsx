import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Range from './pages/Range'
import ModelDetail from './pages/ModelDetail'
import Collections from './pages/Collections'
import Experiences from './pages/Experiences'
import About from './pages/About'

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        { path: 'range', element: <Range /> },
        { path: 'range/:modelSlug', element: <ModelDetail /> },
        { path: 'collections', element: <Collections /> },
        { path: 'experiences', element: <Experiences /> },
        { path: 'about', element: <About /> },
        { path: '*', element: <Home /> },
      ],
    },
  ],
  {
    future: {
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    },
  }
)

export default function App() {
  return (
    <RouterProvider
      router={router}
      future={{ v7_startTransition: true }}
    />
  )
}
