import { Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from 'antd'
import { useSelector } from 'react-redux'
import Login from './pages/Login'
import Register from './pages/Register'
import Products from './pages/Products'
import Todos from './pages/Todos'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'

const { Content } = Layout

const App = () => {
  const { token } = useSelector(state => state.auth)

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {token && <Navbar />}
      <Content style={{ padding: '24px' }}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/products" element={
            <ProtectedRoute>
              <Products />
            </ProtectedRoute>
          } />
          <Route path="/todos" element={
            <ProtectedRoute>
              <Todos />
            </ProtectedRoute>
          } />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Content>
    </Layout>
  )
}

export default App