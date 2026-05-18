import Home from './pages/home/Home'
import About from './pages/about/About'
import Accomodation from './pages/accomodation/Accomodation'
import ErrorPage from './pages/errorPage/ErrorPage'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />
  },
  {
    path: '/accomodation/:id',
    element: <Accomodation />
  },
  {
    path: '/about',
    element: <About />
  },
  {
    path: '*',
    element: <ErrorPage />
  }
])

function App() {
  return <RouterProvider router={router} />
}

export default App