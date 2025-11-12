import { Typography } from 'antd';
import { Link } from 'react-router-dom';

const { Title, Paragraph } = Typography;

const StaffPage = () => {
  return (
    <div className="p-6">
      <Title level={2}>Staff Dashboard (Demo)</Title>
      <Paragraph>Welcome, Staff — this is a demo page accessible only to Staff role.</Paragraph>
      <Paragraph>
        Try navigating back to <Link to="/">Home</Link> or visit other role pages.
      </Paragraph>
    </div>
  );
};

export default StaffPage;
