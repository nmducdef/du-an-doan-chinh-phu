import HomePage from '@/pages'
import { AppRoutes } from '@/shared/appRoutes'
import { createBrowserRouter } from 'react-router-dom'

export const RootRouter = createBrowserRouter([
  {
    path: AppRoutes.PUBLIC.HOME,
    element: <HomePage />
  }
])
