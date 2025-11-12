import { useEffect, useState, useRef } from 'react';
import { Typography, Table, Tag, Spin, Alert, Button, Modal, Form, Input, Switch, Popconfirm, message, Space, Select } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import { getAllNews, createNews, getNews, updateNews, deleteNews } from '../../../../services/newsArticle.service';
import { getAllCategories } from '../../../../services/category.service';
import { getAllTags } from '../../../../services/tag.service';
import { getProfile } from '../../../../services/systemAccount.service';
import useAuthStore from '../../../../stores/useAuthStore';

const { Title } = Typography;

type RawNews = {
  newsArticleId: number;
  newsTitle: string;
  headline?: string;
  createdDate?: string;
  newsContent?: string;
  newsSource?: string;
  categoryId?: number | null;
  newsStatus?: boolean;
  createdById: number;
};

const NewsPage = () => {
  const [news, setNews] = useState<RawNews[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pageCurrent, setPageCurrent] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [total, setTotal] = useState<number>(0);
  const [searchText, setSearchText] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string | undefined>(undefined);
  const [categories, setCategories] = useState<Array<{ categoryId: number; categoryName: string }>>([]);
  const [tags, setTags] = useState<Array<{ tagId?: number; tagName: string }>>([]);
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const searchDebounceRef = useRef<number | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [viewing, setViewing] = useState(false);
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);
  const auth = useAuthStore();

  const parsePageResult = (resp: any) => {
    // Accept a few shapes: ApiResponse.Data = PageResult or direct PageResult
    const page = resp?.data ?? resp;
    const pageResult = page?.data ?? page; // if ApiResponse.Data is PageResult, pageResult.data holds items
    const items = pageResult?.data ?? pageResult ?? [];
    const pc = page?.pageCurrent ?? pageResult?.pageCurrent ?? page?.pageCurrent ?? pageResult?.pageCurrent ?? page?.pageCurrent ?? 1;
    const ps = page?.pageSize ?? pageResult?.pageSize ?? page?.pageSize ?? pageResult?.pageSize ?? page?.pageSize ?? 10;
    const tot = page?.total ?? pageResult?.total ?? page?.total ?? pageResult?.total ?? 0;
    return { items, pageCurrent: pc, pageSize: ps, total: tot };
  };

  const load = async (opts?: { page?: number; pageSize?: number; search?: string }) => {
    setLoading(true);
    setError(null);
    try {
      const params: any = {
        pageCurrent: opts?.page ?? pageCurrent,
        pageSize: opts?.pageSize ?? pageSize,
      };
      if ((opts?.search ?? searchText)?.trim()) params.title = opts?.search ?? searchText;
      if (categoryFilter) params.categoryId = categoryFilter;
      if (statusFilter && statusFilter !== 'all') params.newsStatus = statusFilter === 'active';
      // include creator filter when available
      const createdById = auth?.user?.accountId ?? auth?.user?.AccountId ?? auth?.user?.id ?? undefined;
      if (createdById) params.createdById = createdById;

      const resp: any = await getAllNews(params);
      const parsed = parsePageResult(resp);
      setNews(parsed.items ?? []);
      setPageCurrent(parsed.pageCurrent ?? params.pageCurrent);
      setPageSize(parsed.pageSize ?? params.pageSize);
      setTotal(parsed.total ?? 0);
    } catch (err: any) {
      const msg = err?.message ?? JSON.stringify(err) ?? 'Failed to load news';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load({ page: 1 }); }, []);

  const loadCategories = async () => {
    try {
      // fetch all active categories (use large pageSize to get all)
      const page = await getAllCategories({ pageCurrent: 1, pageSize: 1000, isActive: true });
      const items = page?.data ?? [];
      const arr = Array.isArray(items) ? items : [];
      const mapped = arr.map((c: any) => ({
        categoryId: c?.categoryId ?? c?.CategoryId ?? c?.categoryID ?? c?.CategoryID ?? c?.id ?? c?.ID ?? 0,
        categoryName: c?.categoryName ?? c?.CategoryName ?? c?.name ?? c?.Name ?? c?.category ?? ''
      })).filter((x: any) => x.categoryId && x.categoryName);
      setCategories(mapped);
    } catch (err) {
      // show and log error to help debugging when no data appears
      // eslint-disable-next-line no-console
      console.error('Failed to load categories', err);
      try { message.error('Failed to load categories'); } catch (_) {}
      setCategories([]);
    }
  };

  useEffect(() => { loadCategories(); }, []);

  const loadTags = async () => {
    try {
      const arr = await getAllTags();
      const mapped = (Array.isArray(arr) ? arr : []).map((t: any) => ({ tagId: t?.tagId ?? t?.TagId ?? t?.id ?? t?.ID, tagName: t?.tagName ?? t?.TagName ?? t?.name ?? t?.Name ?? t?.tag ?? '' })).filter((x: any) => x.tagName);
      setTags(mapped);
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Failed to load tags', err);
      try { message.error('Failed to load tags'); } catch (_) {}
      setTags([]);
    }
  };

  useEffect(() => { loadTags(); }, []);

  // debounce search input
  useEffect(() => {
    if (searchDebounceRef.current) window.clearTimeout(searchDebounceRef.current);
    // debounce 300ms
    // @ts-ignore
    searchDebounceRef.current = window.setTimeout(() => {
      setPageCurrent(1);
      load({ page: 1, search: searchText });
    }, 300);
    return () => { if (searchDebounceRef.current) window.clearTimeout(searchDebounceRef.current); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText, categoryFilter, statusFilter]);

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
      const data: any = await getNews(id);
      form.setFieldsValue({ title: data?.newsTitle, headline: data?.headline, content: data?.newsContent, source: data?.newsSource, categoryId: data?.categoryId, status: !!data?.newsStatus });
    } catch (err) {
      message.error('Failed to load news for edit');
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
      const data: any = await getNews(id);
      form.setFieldsValue({ title: data?.newsTitle, headline: data?.headline, content: data?.newsContent, source: data?.newsSource, categoryId: data?.categoryId, status: !!data?.newsStatus });
    } catch (err) {
      message.error('Failed to load news');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      setLoading(true);
      const resp: any = await deleteNews(id);
      // normalize response shapes
      const ok = resp && (resp.statusCode === 200 || resp.status === 200 || resp.status === 204 || resp?.message?.toLowerCase?.().includes('success'));
      if (ok) message.success('News deleted'); else message.info(resp?.message ?? 'Delete may have failed');
    } catch (err: any) {
      message.error(err?.message ?? 'Delete failed');
    } finally {
      setLoading(false);
      // refresh current page
      await load({ page: pageCurrent });
    }
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      setSubmitting(true);
      // include current account id as CreatedById (and UpdatedById on update)
      // determine current account id: prefer auth store, fallback to profile call
      let accountId: number | null = null;
      try {
        // try auth store first (fast, cached if login included user)
        accountId = auth?.user?.accountId ?? auth?.user?.AccountId ?? auth?.user?.AccountID ?? auth?.user?.id ?? null;
      } catch (_) {
        accountId = null;
      }
      if (!accountId) {
        try {
          const profile: any = await getProfile();
          accountId = profile?.accountId ?? profile?.AccountId ?? profile?.accountID ?? profile?.AccountID ?? profile?.AccountId ?? null;
        } catch (e) {
          // ignore profile fetch error; accountId may remain null
        }
      }

      const payload: any = {
        NewsTitle: values.title,
        Headline: values.headline,
        NewsContent: values.content,
        NewsSource: values.source,
        CategoryId: values.categoryId ?? null,
        TagNames: Array.isArray(values.tagNames) ? values.tagNames : (values.tagNames ? [values.tagNames] : []),
        NewsStatus: !!values.status,
      };
      if (editingId) {
        // always include UpdatedById for updates, set to the logged-in account when available
        payload.UpdatedById = accountId ?? undefined;
        await updateNews(editingId, payload);
        message.success('News updated');
      } else {
        // include CreatedById on create when available
        if (accountId) payload.CreatedById = accountId;
        await createNews(payload);
        message.success('News created');
      }
      setIsModalOpen(false);
      form.resetFields();
      // after create/update, refresh the first page
      setPageCurrent(1);
      await load({ page: 1 });
    } catch (err: any) {
      if (err?.errorFields) return;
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

  const dataSource = news.map(n => ({ key: String(n.newsArticleId), id: n.newsArticleId, title: n.newsTitle, headline: n.headline, createdDate: n.createdDate, status: n.newsStatus }));

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: 'Title', dataIndex: 'title', key: 'title' },
    { title: 'Headline', dataIndex: 'headline', key: 'headline' },
    { title: 'Created', dataIndex: 'createdDate', key: 'createdDate' },
    { title: 'Status', dataIndex: 'status', key: 'status', render: (v: boolean) => <Tag color={v ? 'green' : 'default'}>{v ? 'active' : 'inactive'}</Tag> },
    { title: 'Actions', key: 'actions', render: (_: any, record: any) => (
      <Space>
        <Button icon={<EyeOutlined />} onClick={() => openView(record.id)} />
        <Button icon={<EditOutlined />} onClick={() => openEdit(record.id)} />
        <Popconfirm title="Delete this news?" onConfirm={() => handleDelete(record.id)} okText="Yes" cancelText="No">
          <Button danger icon={<DeleteOutlined />} />
        </Popconfirm>
      </Space>
    ) },
  ];

  return (
    <div>
      <Title level={3}>News Management</Title>
      <div style={{ marginBottom: 16, display: 'flex', gap: 8, alignItems: 'center' }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>Add News</Button>
        <Input placeholder="Search title" style={{ width: 240 }} value={searchText} onChange={e => setSearchText(e.target.value)} />
        <Input placeholder="Category ID" style={{ width: 140 }} value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} />
        <Select value={statusFilter} onChange={v => setStatusFilter(v)} style={{ width: 140 }}>
          <Select.Option value="all">All</Select.Option>
          <Select.Option value="active">Active</Select.Option>
          <Select.Option value="inactive">Inactive</Select.Option>
        </Select>
      </div>
      {error && <Alert type="error" message={error} className="mb-3" />}
      {loading ? <Spin /> : (
        <Table
          dataSource={dataSource}
          columns={columns}
          pagination={{
            current: pageCurrent,
            pageSize: pageSize,
            total,
            showSizeChanger: true,
            onChange: (page: number, size?: number) => {
              setPageCurrent(page);
              if (size && size !== pageSize) setPageSize(size);
              load({ page, pageSize: size ?? pageSize, search: searchText });
            }
          }}
        />
      )}

      <Modal title={viewing ? 'View News' : (editingId ? 'Edit News' : 'Create News')} open={isModalOpen} onOk={handleOk} onCancel={handleCancel} okButtonProps={{ loading: submitting }} width={800}>
        <Form form={form} layout="vertical">
          <Form.Item label="Title" name="title" rules={[{ required: true, message: 'Please input title' }]}>
            <Input disabled={viewing} />
          </Form.Item>
          <Form.Item label="Headline" name="headline">
            <Input disabled={viewing} />
          </Form.Item>
          <Form.Item label="Content" name="content">
            <Input.TextArea disabled={viewing} rows={6} />
          </Form.Item>
          <Form.Item label="Source" name="source">
            <Input disabled={viewing} />
          </Form.Item>
          <Form.Item label="Category" name="categoryId">
            <Select disabled={viewing} allowClear placeholder="Select category">
              {categories.map(c => (
                <Select.Option key={c.categoryId} value={c.categoryId}>{c.categoryName}</Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item label="Tags" name="tagNames">
            <Select disabled={viewing} mode="multiple" allowClear placeholder="Select tags">
              {tags.map(t => (
                <Select.Option key={t.tagId ?? t.tagName} value={t.tagName}>{t.tagName}</Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item label="Status" name="status" valuePropName="checked">
            <Switch disabled={viewing} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default NewsPage;
