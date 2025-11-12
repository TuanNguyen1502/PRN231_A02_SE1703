import { Menu } from 'antd';
import { Link, useLocation } from 'react-router-dom';

const StaffSidebar = () => {
  const loc = useLocation();
  return (
    <Menu selectedKeys={[loc.pathname]} mode="inline">
      <Menu.Item key="/staff">
        <Link to="/staff">Dashboard</Link>
      </Menu.Item>
      <Menu.Item key="/staff/categories">
        <Link to="/staff/categories">Category Management</Link>
      </Menu.Item>
      <Menu.Item key="/staff/news">
        <Link to="/staff/news">News Management</Link>
      </Menu.Item>
    </Menu>
  );
};

export default StaffSidebar;
