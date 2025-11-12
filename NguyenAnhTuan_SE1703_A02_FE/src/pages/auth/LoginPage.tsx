
import { useState } from "react";
import { useNavigate, Link, Navigate } from "react-router-dom";
import useAuthStore from "../../stores/useAuthStore";
import { Form, Input, Button, Alert, Typography } from "antd";

const { Title } = Typography;

const LoginPage = () => {
  const { login, loading: storeLoading, error: storeError } = useAuthStore();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const loading = storeLoading;
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const accessToken = useAuthStore(s => s.accessToken);
  if (accessToken) {
    // already logged in -> redirect to home
    return <Navigate to="/" replace />;
  }

  const onFinish = async (values: { email: string; password: string }) => {
    setSubmitError(null);
    try {
      const user = await login(values);
      // route by normalized role: 'admin' -> /admin, 'staff' -> /staff, 'lecture' -> / (home)
      const role = (user && (user.role ?? user?.roles ?? null)) ?? null;
      const r = typeof role === 'string' ? role.toLowerCase() : role;
      if (r === 'admin') {
        navigate('/admin');
      } else if (r === 'staff') {
        navigate('/staff');
      } else {
        // default / home for lecture or unknown roles
        navigate('/');
      }
    } catch (err: any) {
      const message = err?.message ?? err?.raw?.message ?? storeError ?? "Login failed. Please try again.";
      setSubmitError(message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-sm bg-white p-6 rounded shadow">
        <Title level={3} className="mb-4">Sign in</Title>

        {submitError && <Alert className="mb-3" type="error" message={submitError} />}

        <Form
          form={form}
          layout="vertical"
          name="login"
          initialValues={{ email: "", password: "" }}
          onFinish={onFinish}
        >
          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, message: 'Please enter your email' }, { type: 'email', message: 'Enter a valid email' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: 'Please enter your password' }, { min: 6, message: 'Password must be at least 6 characters' }]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              Sign in
            </Button>
          </Form.Item>
        </Form>

        <div className="mt-2 text-sm text-center">
          Don't have an account?{' '}
          <Link to="/register" className="text-blue-600 underline">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
