import { Typography } from 'antd';
import { Link } from 'react-router-dom';

const { Title, Paragraph } = Typography;

const LecturePage = () => {
  return (
    <div className="p-6">
      <Title level={2}>Lecture Dashboard (Demo)</Title>
      <Paragraph>Welcome, Lecture — this is a demo page accessible only to Lecture role.</Paragraph>
      <Paragraph>
        Try navigating back to <Link to="/">Home</Link> or visit other role pages.
      </Paragraph>
    </div>
  );
};

export default LecturePage;
