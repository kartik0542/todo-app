import { useState } from "react";
import {
  Card,
  Table,
  Button,
  Modal,
  Form,
  Input,
  Typography,
  Tag,
  Space,
  Popconfirm,
  message,
  Row,
  Col,
  Statistic,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  CheckOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import {
  addTodo,
  updateTodo,
  deleteTodo,
  toggleTodo,
} from "../store/slices/todoSlice";

const { Title } = Typography;
const { TextArea } = Input;

const Todos = () => {
  const dispatch = useDispatch();
  const { todos } = useSelector((state) => state.todos);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [form] = Form.useForm();

  // Stats
  const totalTodos = todos.length;
  const completedTodos = todos.filter((t) => t.completed).length;
  const pendingTodos = totalTodos - completedTodos;

  // Modal open — Add
  const handleAdd = () => {
    setEditingTodo(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  // Modal open — Edit
  const handleEdit = (todo) => {
    setEditingTodo(todo);
    form.setFieldsValue(todo);
    setIsModalOpen(true);
  };

  // Delete
  const handleDelete = (id) => {
    dispatch(deleteTodo(id));
    message.success("Todo delete ho gaya!");
  };

  // Toggle complete
  const handleToggle = (id) => {
    dispatch(toggleTodo(id));
  };

  // Submit form
  const handleSubmit = (values) => {
    if (editingTodo) {
      dispatch(updateTodo({ ...editingTodo, ...values }));
      message.success("Todo update ho gaya!");
    } else {
      dispatch(addTodo(values));
      message.success("Todo add ho gaya!");
    }
    setIsModalOpen(false);
    form.resetFields();
  };

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 80,
    },
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      render: (text, record) => (
        <span
          style={{
            textDecoration: record.completed ? "line-through" : "none",
            color: record.completed ? "#999" : "inherit",
          }}
        >
          {text}
        </span>
      ),
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      render: (text, record) => (
        <span
          style={{
            textDecoration: record.completed ? "line-through" : "none",
            color: record.completed ? "#999" : "inherit",
          }}
        >
          {text}
        </span>
      ),
    },
    {
      title: "Status",
      dataIndex: "completed",
      key: "completed",
      render: (completed) => (
        <Tag color={completed ? "green" : "orange"}>
          {completed ? "Completed" : "Pending"}
        </Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button
            icon={<CheckOutlined />}
            onClick={() => handleToggle(record.id)}
            type={record.completed ? "default" : "primary"}
            size="small"
          >
            {record.completed ? "Undo" : "Complete"}
          </Button>
          <Button
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
            size="small"
          >
            Edit
          </Button>
          <Popconfirm
            title="Delete karna chahte ho?"
            onConfirm={() => handleDelete(record.id)}
            okText="Haan"
            cancelText="Nahi"
          >
            <Button icon={<DeleteOutlined />} danger size="small">
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <>
      {/* Stats Cards */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={8}>
          <Card>
            <Statistic
              title="Total Todos"
              value={totalTodos}
              valueStyle={{ color: "#1677ff" }}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic
              title="Completed"
              value={completedTodos}
              valueStyle={{ color: "#52c41a" }}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic
              title="Pending"
              value={pendingTodos}
              valueStyle={{ color: "#faad14" }}
            />
          </Card>
        </Col>
      </Row>

      {/* Todo Table */}
      <Card>
        <Space
          style={{
            width: "100%",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <Title level={3} style={{ margin: 0 }}>
            Todos ({totalTodos} total)
          </Title>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAdd}
            size="large"
          >
            Add Todo
          </Button>
        </Space>

        <Table
          columns={columns}
          dataSource={todos}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showTotal: (total) => `Total ${total} todos`,
          }}
          bordered
          locale={{ emptyText: "Koi todo nahi hai. Add karo! 👆" }}
        />
      </Card>

      {/* Add/Edit Modal */}
      <Modal
        title={editingTodo ? "Todo Edit Karo" : "Naya Todo Add Karo"}
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          form.resetFields();
        }}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            label="Title"
            name="title"
            rules={[{ required: true, message: "Title daalo!" }]}
          >
            <Input placeholder="Todo title daalo" size="large" />
          </Form.Item>

          <Form.Item
            label="Description"
            name="description"
            rules={[{ required: true, message: "Description daalo!" }]}
          >
            <TextArea placeholder="Todo description daalo" rows={4} />
          </Form.Item>

          <Form.Item>
            <Space style={{ width: "100%", justifyContent: "flex-end" }}>
              <Button onClick={() => setIsModalOpen(false)}>Cancel</Button>
              <Button type="primary" htmlType="submit">
                {editingTodo ? "Update Karo" : "Add Karo"}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default Todos;
