import { Typography } from 'antd';
import { Link } from 'react-router-dom';

const { Title, Paragraph } = Typography;

const AdminPage = () => {
  return (
    <div className="p-6">
      <Title level={2}>Admin Dashboard (Demo)</Title>
      <Paragraph>Welcome, Admin — this is a demo page accessible only to Admin role.</Paragraph>
      <Paragraph>
        Try navigating back to <Link to="/">Home</Link> or visit other role pages.
      </Paragraph>
    </div>
  );
};

export default AdminPage;
