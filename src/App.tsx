import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import ConnectPage from './pages/ConnectPage'
import SuccessPage from './pages/SuccessPage'
import ErrorPage from './pages/ErrorPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/connect" element={<ConnectPage />} />
        <Route path="/connect/success" element={<SuccessPage />} />
        <Route path="/connect/error" element={<ErrorPage />} />
        <Route path="*" element={<Navigate to="/connect" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
