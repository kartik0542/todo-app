import { Layout, Menu, Button, Typography } from 'antd'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useLocation } from 'react-router-dom'
import { logout } from '../store/slices/authSlice'

const { Header } = Layout
const { Text } = Typography

const Navbar = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { user } = useSelector(state => state.auth)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  const menuItems = [
    { key: '/products', label: 'Products' },
    { key: '/todos', label: 'Todos' },
  ]

  return (
    <Header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }}>
          MyApp
        </Text>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          style={{ minWidth: 200 }}
        />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {user && (
          <Text style={{ color: 'white' }}>
            Hello, {user.firstName || user.username} 👋
          </Text>
        )}
        <Button onClick={handleLogout} type="default" danger>
          Logout
        </Button>
      </div>
    </Header>
  )
}

export default Navbar