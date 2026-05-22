import { Helmet } from 'react-helmet'
import AppRoutes from './routes/AppRoutes'
import { AuthProvider } from './contexts/AuthContext'

function App() {
  return (
    <AuthProvider>
      <Helmet>
        <title>SRIRAM TECHNOLOGIES | Reliable WiFi. Smart Security.</title>
        <meta
          name="description"
          content="SRIRAM TECHNOLOGIES delivers WiFi cameras, CCTV installation, networking solutions and smart security systems." />
      </Helmet>
      <div className="min-h-screen bg-background text-white">
        <AppRoutes />
      </div>
    </AuthProvider>
  )
}

export default App
