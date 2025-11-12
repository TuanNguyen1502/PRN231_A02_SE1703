import React from 'react';
import { Layout, Typography, Button, Space } from 'antd';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useAuthStore from '../../stores/useAuthStore';
import { getProfile } from '../../services/systemAccount.service';

const { Header, Content } = Layout;
const { Title } = Typography;

const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [email, setEmail] = useState<string | null>(null);
  const logout = useAuthStore((s) => s.logout);
  const authUser = useAuthStore((s) => s.user);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      // prefer auth store user if present
      if (authUser && (authUser.accountEmail || authUser.AccountEmail || authUser.email)) {
        const e = authUser.accountEmail ?? authUser.AccountEmail ?? authUser.email ?? null;
        if (mounted) setEmail(e);
        return;
      }
      try {
        const p: any = await getProfile();
        const e = p?.accountEmail ?? p?.AccountEmail ?? p?.email ?? null;
        if (mounted) setEmail(e);
      } catch (_) {
        if (mounted) setEmail(null);
      }
    };
    load();
    return () => { mounted = false; };
  }, [authUser]);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ background: '#fff', padding: '8px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/"> <Title level={4} style={{ margin: 0 }}>Public</Title> </Link>
        <div>
          <Space>
            {email ? (
              <>
                <span>{email}</span>
                <Button type="link" onClick={() => logout()}>Logout</Button>
              </>
            ) : (
              <Link to="/login"><Button type="primary" size="small">Login</Button></Link>
            )}
          </Space>
        </div>
      </Header>
      <Content style={{ margin: 16, background: '#fff', padding: 16 }}>{children}</Content>
    </Layout>
  );
};

export default PublicLayout;
