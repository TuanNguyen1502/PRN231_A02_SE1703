import React from 'react';
import { Layout, Button, Typography } from 'antd';
import StaffSidebar from '../silebars/StaffSidebar';
import useAuthStore from '../../stores/useAuthStore';
import { getProfile } from '../../services/systemAccount.service';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

const { Header, Content, Sider } = Layout;
const { Title } = Typography;

const StaffLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const logout = useAuthStore((s) => s.logout);
  const user = useAuthStore((s) => s.user);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (user && (user.accountEmail || user.AccountEmail || user.email)) {
        if (mounted) setEmail(user.accountEmail ?? user.AccountEmail ?? user.email ?? null);
        return;
      }
      try {
        const p: any = await getProfile();
        if (mounted) setEmail(p?.accountEmail ?? p?.AccountEmail ?? p?.email ?? null);
      } catch (_) {
        if (mounted) setEmail(null);
      }
    })();
    return () => { mounted = false; };
  }, [user]);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider width={220} style={{ background: '#fff' }}>
        <div style={{ padding: 16 }}>
          <Link to="/"> <Title level={4}>Staff</Title> </Link>
        </div>
        <StaffSidebar />
      </Sider>
      <Layout>
        <Header style={{ background: '#fff', padding: '0 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div />
          <div>
            {email ? (
              <>
                <span style={{ marginRight: 8 }}>{email}</span>
                <Button type="link" onClick={() => logout()}>Logout</Button>
              </>
            ) : (
              <Button type="link" onClick={() => logout()}>Logout</Button>
            )}
          </div>
        </Header>
        <Content style={{ margin: 16, background: '#fff', padding: 16 }}>{children}</Content>
      </Layout>
    </Layout>
  );
};

export default StaffLayout;
