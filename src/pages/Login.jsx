import { useState, useEffect } from 'react'
import { Form, Input, Button, Card, Typography, Alert } from 'antd'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { loginUser, clearError } from '../store/slices/authSlice'

const { Title, Text } = Typography

const Login = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error, token } = useSelector(state => state.auth)

  // Agar already logged in hai toh products page pe bhejo
  useEffect(() => {
    if (token) navigate('/products')
  }, [token])

  // Error clear karo jab page load ho
  useEffect(() => {
    dispatch(clearError())
  }, [dispatch])

  const onFinish = (values) => {
    dispatch(loginUser(values))
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f0f2f5'
    }}>
      <Card style={{ width: 400, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
        <Title level={2} style={{ textAlign: 'center', marginBottom: 24 }}>
          Login
        </Title>

        {error && (
          <Alert
            message={error}
            type="error"
            showIcon
            style={{ marginBottom: 16 }}
          />
        )}

        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item
            label="Username"
            name="username"
            rules={[{ required: true, message: 'Username daalo!' }]}
          >
            <Input placeholder="Username daalo" size="large" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: 'Password daalo!' }]}
          >
            <Input.Password placeholder="Password daalo" size="large" />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              size="large"
            >
              Login
            </Button>
          </Form.Item>
        </Form>

        <div style={{ textAlign: 'center' }}>
          <Text>Account nahi hai? </Text>
          <Link to="/register">Register karo</Link>
        </div>

        {/* Test credentials */}
        <Alert
          message="Test Credentials"
          description="Username: emilys | Password: emilyspass"
          type="info"
          showIcon
          style={{ marginTop: 16 }}
        />
      </Card>
    </div>
  )
}

export default Login