import Link from 'next/link';
import { Typography, Button, Row, Col, Card } from 'antd';
import { UserOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '50px 24px' }}>
      <Row justify="center" align="middle" style={{ minHeight: '80vh' }}>
        <Col xs={24} sm={20} md={16} lg={12} xl={10}>
          <Card
            style={{
              textAlign: 'center',
              borderRadius: '15px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              background: 'rgba(255,255,255,0.95)',
            }}
            bodyStyle={{ padding: '40px' }}
          >
            <img src="https://media1.tenor.com/m/xwrEEmNxv5gAAAAC/march-7th-evernight.gif" alt="image" style={{ height: '80px', borderRadius: '25px', padding: '0 40px' }}></img>
            <Title level={1} style={{ color: '#333', marginBottom: '16px' }}>
              Student manager
            </Title>
            <Paragraph style={{ fontSize: '18px', color: '#666', marginBottom: '30px' }}>
              I've spent days figuring out the error
            </Paragraph>
            <Link href="/students/route">
              <Button type="primary" size="large" style={{ height: '50px', fontSize: '16px', borderRadius: '25px', padding: '0 40px' }}>
                Go to Students Page
              </Button>
            </Link>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
