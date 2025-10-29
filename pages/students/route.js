import { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, message } from 'antd';
import axios from 'axios';

const { Column } = Table;

export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get('/api/students');
      const data = Array.isArray(response.data) ? response.data : [];
      setStudents(data);
    } catch (error) {
      message.error('Failed to fetch students');
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddStudent = async (values) => {
    try {
      await axios.post('/api/students', values);
      message.success('Student added successfully');
      setIsModalVisible(false);
      form.resetFields();
      fetchStudents(); // Refresh the table
    } catch (error) {
      message.error('Failed to add student');
    }
  };

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Students</h1>
      <Button type="primary" onClick={showModal} style={{ marginBottom: 16 }}>
        Add Student
      </Button>
      <Table dataSource={students} loading={loading} rowKey="id">
        <Column title="Name" dataIndex="name" key="name" />
        <Column title="NIS (Student ID)" dataIndex="nis" key="nis" />
        <Column title="Class" dataIndex="class_name" key="class_name" />
        <Column title="Major" dataIndex="major" key="major" />
      </Table>
      <Modal
        title="Add New Student"
        visible={isModalVisible}
        onCancel={handleCancel}
        footer={null}
      >
        <Form form={form} onFinish={handleAddStudent}>
          <Form.Item
            name="name"
            label="Name"
            rules={[{ required: true, message: 'Please input the name!' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="nis"
            label="NIS"
            rules={[{ required: true, message: 'Please input the NIS!' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="class"
            label="Class"
            rules={[{ required: true, message: 'Please input the class!' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="major"
            label="Major"
            rules={[{ required: true, message: 'Please input the major!' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              Submit
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
