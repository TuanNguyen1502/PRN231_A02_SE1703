import { Menu } from 'antd';
import { Link, useLocation } from 'react-router-dom';

const AdminSidebar = () => {
  const loc = useLocation();
  return (
    <Menu selectedKeys={[loc.pathname]} mode="inline">
      <Menu.Item key="/admin">
        <Link to="/admin">Dashboard</Link>
      </Menu.Item>
      <Menu.Item key="/admin/users">
        <Link to="/admin/users">User Management</Link>
      </Menu.Item>
    </Menu>
  );
};

export default AdminSidebar;
