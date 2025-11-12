import { useEffect, useState } from 'react';
import { Typography, Table, Tag, Spin, Alert, Button, Modal, Form, Input, Switch, Popconfirm, message, Space } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import { getAllCategories, createCategory, getCategory, updateCategory, deleteCategory } from '../../../../services/category.service';

const { Title } = Typography;

type RawCategory = {
  categoryId: number;
  categoryName: string;
  categoryDescription?: string;
  parentCategoryId?: number | null;
  isActive?: boolean;
};

const mapActive = (v?: boolean) => (v ? 'active' : 'inactive');

const CategoriesPage = () => {
  const [categories, setCategories] = useState<RawCategory[]>([]);
  const [pageCurrent, setPageCurrent] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [total, setTotal] = useState<number>(0);
  const [searchName, setSearchName] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [viewing, setViewing] = useState(false);
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);

  const load = async (opts?: { pageCurrent?: number; pageSize?: number; name?: string }) => {
    setLoading(true);
    setError(null);
    try {
      const current = opts?.pageCurrent ?? pageCurrent;
      const size = opts?.pageSize ?? pageSize;
      const name = opts?.name ?? searchName ?? undefined;
      const page = await getAllCategories({ pageCurrent: current, pageSize: size, name });
      setCategories(page.data as RawCategory[]);
      setPageCurrent(page.pageCurrent);
      setPageSize(page.pageSize);
      setTotal(page.total);
    } catch (err: any) {
      const msg = err?.message ?? JSON.stringify(err) ?? 'Failed to load categories';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Debounce searchName changes so we don't call API on every keystroke immediately
  useEffect(() => {
    const handler = setTimeout(() => {
      // when searchName changes, load first page with current pageSize
      load({ pageCurrent: 1, pageSize, name: searchName });
    }, 300);

    return () => clearTimeout(handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchName]);

  const handlePageChange = async (page: number, size?: number) => {
    const newSize = size ?? pageSize;
    await load({ pageCurrent: page, pageSize: newSize, name: searchName });
  };

  const openCreate = () => {
    setEditingId(null);
    setViewing(false);
    form.resetFields();
    setIsModalOpen(true);
  };

  const openEdit = async (id: number) => {
    setViewing(false);
    setEditingId(id);
    setIsModalOpen(true);
    setSubmitting(true);
    try {
      const data: any = await getCategory(id);
      form.setFieldsValue({ name: data?.categoryName, description: data?.categoryDescription, isActive: !!data?.isActive });
    } catch (err) {
      message.error('Failed to load category for edit');
    } finally {
      setSubmitting(false);
    }
  };

  const openView = async (id: number) => {
    setViewing(true);
    setEditingId(id);
    setIsModalOpen(true);
    setSubmitting(true);
    try {
      const data: any = await getCategory(id);
      form.setFieldsValue({ name: data?.categoryName, description: data?.categoryDescription, isActive: !!data?.isActive });
    } catch (err) {
      message.error('Failed to load category');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      setLoading(true);
      const resp: any = await deleteCategory(id);
      if (resp && resp.success) {
        message.success(resp.message ?? 'Category deleted');
      } else {
        const msg = resp?.message ?? 'Delete failed';
        message.error(msg);
      }
    } catch (err: any) {
      message.error(err?.message ?? 'Delete failed');
    } finally {
      setLoading(false);
      await load({ pageCurrent: pageCurrent, pageSize: pageSize, name: searchName });
    }
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      setSubmitting(true);
      const payload = {
        categoryName: values.name,
        categoryDescription: values.description,
        isActive: !!values.isActive,
      };
      if (editingId) {
        const resp: any = await updateCategory(editingId, payload);
        if (resp && resp.success) {
          message.success(resp.message ?? 'Category updated');
        } else {
          message.error(resp?.message ?? 'Update failed');
          return;
        }
      } else {
        const resp: any = await createCategory(payload);
        if (resp && resp.success) {
          message.success(resp.message ?? 'Category created');
        } else {
          message.error(resp?.message ?? 'Create failed');
          return;
        }
      }
      setIsModalOpen(false);
      form.resetFields();
      await load({ pageCurrent: 1, pageSize: pageSize, name: searchName });
    } catch (err: any) {
      // validation or request error
      if (err?.errorFields) return; // validation
      message.error(err?.message ?? 'Save failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setViewing(false);
    setEditingId(null);
    form.resetFields();
  };

  const dataSource = categories.map(c => ({ key: String(c.categoryId), id: c.categoryId, name: c.categoryName, description: c.categoryDescription, active: c.isActive }));

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Description', dataIndex: 'description', key: 'description' },
    { title: 'Status', dataIndex: 'active', key: 'active', render: (v: boolean) => <Tag color={v ? 'green' : 'default'}>{mapActive(v)}</Tag> },
    { title: 'Actions', key: 'actions', render: (_: any, record: any) => (
      <Space>
        <Button icon={<EyeOutlined />} onClick={() => openView(record.id)} />
        <Button icon={<EditOutlined />} onClick={() => openEdit(record.id)} />
        <Popconfirm title="Delete this category?" onConfirm={() => handleDelete(record.id)} okText="Yes" cancelText="No">
          <Button danger icon={<DeleteOutlined />} />
        </Popconfirm>
      </Space>
    ) },
  ];

  return (
    <div>
      <Title level={3}>Category Management</Title>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>Add Category</Button>
        </div>
        <div>
          <Input.Search
            placeholder="Search category name"
            allowClear
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            onSearch={async (value) => {
              // immediate search when user presses Enter or clicks Search
              setSearchName(value);
              await load({ pageCurrent: 1, pageSize: pageSize, name: value });
            }}
            style={{ width: 300 }}
          />
        </div>
      </div>
      {error && <Alert type="error" message={error} className="mb-3" />}
      {loading ? (
        <Spin />
      ) : (
        <Table
          dataSource={dataSource}
          columns={columns}
          pagination={{
            current: pageCurrent,
            pageSize: pageSize,
            total: total,
            showSizeChanger: true,
            onChange: handlePageChange,
            onShowSizeChange: handlePageChange,
          }}
        />
      )}

      <Modal title={viewing ? 'View Category' : (editingId ? 'Edit Category' : 'Create Category')} open={isModalOpen} onOk={handleOk} onCancel={handleCancel} okButtonProps={{ loading: submitting }}>
        <Form form={form} layout="vertical">
          <Form.Item label="Name" name="name" rules={[{ required: true, message: 'Please input category name' }]}>
            <Input disabled={viewing} />
          </Form.Item>
          <Form.Item label="Description" name="description">
            <Input.TextArea disabled={viewing} rows={3} />
          </Form.Item>
          <Form.Item label="Active" name="isActive" valuePropName="checked">
            <Switch disabled={viewing} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default CategoriesPage;
