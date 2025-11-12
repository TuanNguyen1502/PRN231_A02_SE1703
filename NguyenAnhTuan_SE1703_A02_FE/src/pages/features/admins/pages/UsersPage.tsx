import { useEffect, useState } from "react";
import {
  Typography,
  Table,
  Tag,
  Alert,
  Spin,
  Button,
  Modal,
  Form,
  Input,
  Select,
  Descriptions,
  message,
} from "antd";
import {
  getAllAccounts,
  createAccount,
  getAccountById,
  deleteAccount,
} from "../../../../services/systemAccount.service";

const { Title } = Typography;

type RawAccount = {
  accountId: number;
  accountName: string;
  accountEmail: string;
  accountRole: number;
  accountPassword?: string;
  newsArticleCreatedBies?: any[];
  newsArticleUpdatedBies?: any[];
};

const mapRole = (r: number | null | undefined) => {
  if (r === 0) return "admin";
  if (r === 1) return "staff";
  if (r === 2) return "lecture";
  return "other";
};

const UsersPage = () => {
  const [users, setUsers] = useState<RawAccount[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm();
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [selectedDetails, setSelectedDetails] = useState<RawAccount | null>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [lastDeleteDebug, setLastDeleteDebug] = useState<any>(null);

  useEffect(() => {
    let mounted = true;
    const fetchUsers = async () => {
      setLoading(true);
      setError(null);
      try {
        // Use service layer to fetch accounts (service will normalize old-format)
        const list: RawAccount[] = await getAllAccounts();
        if (mounted) setUsers(list);
      } catch (err: any) {
        const msg =
          err?.message ??
          err?.raw?.message ??
          JSON.stringify(err) ??
          "Could not load users";
        if (mounted) setError(msg);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchUsers();
    return () => {
      mounted = false;
    };
  }, []);

  // when modal opens reset and focus the first field to ensure fresh state
  useEffect(() => {
    if (isModalOpen) {
      form.resetFields();
      // small delay so modal input exists in DOM
      setTimeout(() => {
        const el = document.querySelector(
          'input[name="accountName"]'
        ) as HTMLInputElement | null;
        if (el) el.focus();
      }, 150);
    }
  }, [isModalOpen]);

  const dataSource = users.map((u) => ({
    key: String(u.accountId),
    id: u.accountId,
    name: u.accountName,
    email: u.accountEmail,
    role: mapRole(u.accountRole),
  }));

  const columns = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Email", dataIndex: "email", key: "email" },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
      render: (r: string) => {
        const color =
          r === "admin"
            ? "red"
            : r === "staff"
            ? "blue"
            : r === "lecture"
            ? "green"
            : "default";
        return <Tag color={color}>{r}</Tag>;
      },
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: any) => (
        <>
          <Button type="link" onClick={() => handleView(record.id)}>View</Button>
          <Button type="link" danger onClick={() => handleDelete(record.id)}>Delete</Button>
        </>
      ),
    },
  ];

  const handleView = async (id: number) => {
    setDetailsLoading(true);
    try {
      const data = await getAccountById(id);
      setSelectedDetails(data as RawAccount);
      setDetailsModalOpen(true);
    } catch (err: any) {
      console.error('Failed to load account details', err);
      setError(err?.message ?? JSON.stringify(err));
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleDelete = (id: number) => {
    console.debug('[UsersPage] handleDelete clicked', id);
    if (id === null || id === undefined) {
      console.warn('[UsersPage] handleDelete called with empty id', id);
      message.error('Cannot delete: missing id');
      return;
    }
    Modal.confirm({
      title: 'Delete user',
      content: 'Are you sure you want to delete this user?',
      okText: 'Delete',
      okType: 'danger',
      onOk: async () => {
        try {
          console.debug('[UsersPage] deleting account id=', id);
          const resp: any = await deleteAccount(id);
          console.debug('[UsersPage] delete response:', resp);
          setLastDeleteDebug(resp);
          // if API returns wrapper { message, statusCode }
          const ok = resp && (resp.statusCode === 200 || resp?.status === 200 || resp?.message?.toLowerCase()?.includes('success'));
          if (!ok) {
            const errMsg = resp?.message ?? JSON.stringify(resp);
            console.warn('[UsersPage] delete response indicates failure:', errMsg);
            message.error(errMsg || 'Delete failed');
            return;
          }
          // refresh list
          const updated = await getAllAccounts();
          setUsers(updated);
          message.success('User deleted');
        } catch (err: any) {
          console.error('[UsersPage] Delete failed exception', err);
          setLastDeleteDebug(err);
          // check axios-style error payload
          const server = err?.response ?? err;
          const msg = server?.data?.message ?? server?.message ?? JSON.stringify(server);
          message.error(msg || 'Delete failed');
        }
      }
    });
  };

  return (
    <div>
      <Title level={3}>User Management</Title>
      <div className="mb-3">
        <Button type="primary" onClick={() => setIsModalOpen(true)}>
          Add User
        </Button>
      </div>
      {error && <Alert type="error" message={error} className="mb-3" />}
      {loading ? (
        <div className="flex items-center justify-center">
          <Spin />
        </div>
      ) : (
        <Table dataSource={dataSource} columns={columns} />
      )}

      <Modal
        title="Add User"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form
          form={form}
          layout="vertical"
          validateTrigger={["onChange", "onBlur"]}
          onValuesChange={(changed, all) => {
            console.debug("[UsersPage] form changed", changed, all);
          }}
          onFinishFailed={(errorInfo) => {
            console.warn("[UsersPage] onFinishFailed", errorInfo);
            setError("Please fix validation errors in the form");
          }}
          onFinish={async () => {
            setSubmitting(true);
            try {
              // ensure latest values and validate
              const vals = await form.validateFields();
              const payload = {
                accountName: vals.accountName,
                accountEmail: vals.accountEmail,
                accountRole: Number(vals.accountRole),
                accountPassword: vals.accountPassword,
              };
              console.log("Creating account with payload:", vals);
              await createAccount(payload);
              // refresh list
              const updated = await getAllAccounts();
              setUsers(updated);
              form.resetFields();
              setIsModalOpen(false);
            } catch (e: any) {
              // validateFields throws on validation failure; show error if it's a network/server error
              if (e && e.errorFields) {
                // validation error - do nothing, UI shows field errors
              } else {
                setError(e?.message ?? JSON.stringify(e));
              }
            } finally {
              setSubmitting(false);
            }
          }}
        >
          <Form.Item
            name="accountName"
            label="Name"
            rules={[{ required: true, message: "'accountName' is required" }]}
          >
            <Input
              autoFocus
              onChange={(e) =>
                console.debug(
                  "[UsersPage] accountName onChange",
                  e.target.value
                )
              }
            />
          </Form.Item>
          <Form.Item
            name="accountEmail"
            label="Email"
            rules={[
              { required: true, message: "'accountEmail' is required" },
              { type: "email", message: "Enter a valid email" },
            ]}
          >
            <Input
              onChange={(e) =>
                console.debug(
                  "[UsersPage] accountEmail onChange",
                  e.target.value
                )
              }
            />
          </Form.Item>
          <Form.Item
            name="accountPassword"
            label="Password"
            rules={[
              { required: true, message: "'accountPassword' is required" },
              { min: 6, message: "Password must be at least 6 characters" },
            ]}
          >
            <Input.Password
              onChange={(e: any) =>
                console.debug(
                  "[UsersPage] accountPassword onChange",
                  e?.target?.value
                )
              }
            />
          </Form.Item>
          <Form.Item
            name="accountRole"
            label="Role"
            rules={[{ required: true, message: "'accountRole' is required" }]}
            initialValue={1}
          >
            <Select>
              <Select.Option value={0}>Admin</Select.Option>
              <Select.Option value={1}>Staff</Select.Option>
              <Select.Option value={2}>Lecture</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={submitting}>
              Add
            </Button>
          </Form.Item>
        </Form>
      </Modal>
      {lastDeleteDebug && (
        <div style={{ marginTop: 12 }}>
          <Alert type="info" message={<pre style={{ whiteSpace: 'pre-wrap' }}>{JSON.stringify(lastDeleteDebug, null, 2)}</pre>} />
        </div>
      )}
      <Modal
        title="User Details"
        open={detailsModalOpen}
        onCancel={() => setDetailsModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        {detailsLoading ? (
          <div className="flex items-center justify-center"><Spin /></div>
        ) : selectedDetails ? (
          <Descriptions bordered column={1}>
            <Descriptions.Item label="ID">{selectedDetails.accountId}</Descriptions.Item>
            <Descriptions.Item label="Name">{selectedDetails.accountName}</Descriptions.Item>
            <Descriptions.Item label="Email">{selectedDetails.accountEmail}</Descriptions.Item>
            <Descriptions.Item label="Role">{mapRole(selectedDetails.accountRole)}</Descriptions.Item>
          </Descriptions>
        ) : (
          <div>No details</div>
        )}
      </Modal>
    </div>
  );
};

export default UsersPage;
