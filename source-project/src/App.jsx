import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import DemoPage from './pages/DemoPage'
import HowItWorksPage from './pages/HowItWorksPage'
import DeployPage from './pages/DeployPage'
import './App.css'

export default function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/demo" element={<DemoPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/deploy" element={<DeployPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  )
}
