import { RootRouter } from '@/routes'
import { RouterProvider } from 'react-router-dom'

function App() {
  return (
    <>
      <RouterProvider router={RootRouter} />
    </>
  )
}

export default App
