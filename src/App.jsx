import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'

const Landing = lazy(() => import('./pages/Landing.jsx'))
const Assessment = lazy(() => import('./pages/Assessment.jsx'))
const Results = lazy(() => import('./pages/Results.jsx'))
const ReturnPage = lazy(() => import('./pages/Return.jsx'))

function App() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center">
          <div className="spinner text-gb-red" />
        </main>
      }
    >
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/avaliacao" element={<Assessment />} />
        <Route path="/resultado/:refCode" element={<Results />} />
        <Route path="/retomar" element={<ReturnPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  )
}

export default App
