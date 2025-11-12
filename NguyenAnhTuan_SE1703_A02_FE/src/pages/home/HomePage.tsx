import { useEffect, useState } from "react";
import { Card, Typography, Modal, Spin, Alert, Divider, Tag, Space } from "antd";
import { getAllNews, getNews } from "../../services/newsArticle.service";
import useAuthStore from "../../stores/useAuthStore";

const { Title, Paragraph } = Typography;

type RawNews = {
  newsArticleId: number;
  newsTitle: string;
  headline?: string;
  createdDate?: string;
  newsContent?: string;
  newsSource?: string;
  categoryId?: number | null;
  newsStatus?: boolean;
  createdById?: number;
};

const HomePage = () => {
  const auth = useAuthStore();
  // keep reference to current user if needed for future features
  void auth;

  const [news, setNews] = useState<RawNews[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [selected, setSelected] = useState<RawNews | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const resp: any = await getAllNews({ pageCurrent: 1, pageSize: 12 });
      // normalize response shapes: ApiResponse.Data = PageResult, or direct PageResult, or array
      const api = resp?.data ?? resp ?? {};
      const page = api?.data ?? api ?? {};
      const items = page?.data ?? page ?? [];
      setNews(Array.isArray(items) ? items : []);
    } catch (err: any) {
      setError(err?.message ?? JSON.stringify(err) ?? "Failed to load news");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openDetail = async (id: number) => {
    setDetailLoading(true);
    try {
      // try to fetch detailed entry (requires auth for backend GET/{id})
      const data: any = await getNews(id);
      setSelected(data);
    } catch (err: any) {
      // If unauthorized or backend requires auth for detail, fall back to data from the list so
      // anonymous users can still view basic content.
      const isAuthError = err?.status === 401 || err?.statusCode === 401 || String(err?.message ?? '').toLowerCase().includes('unauth');
      if (isAuthError) {
        const found = news.find((n) => n.newsArticleId === id) ?? null;
        if (found) setSelected(found);
        else setError('You must be logged in to view full details');
      } else {
        setError(err?.message ?? JSON.stringify(err) ?? 'Failed to load detail');
      }
    } finally {
      setDetailLoading(false);
    }
  };

  const closeDetail = () => setSelected(null);

  const formatDate = (d?: string) => {
    if (!d) return '';
    try {
      const dt = new Date(d);
      return dt.toLocaleString();
    } catch {
      return d;
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <Title level={3} style={{ marginBottom: 16 }}>News</Title>

        {/* local styles for card shadow and hover lift to keep items visually separated */}
        <style>{`
          .news-card {
            box-shadow: 0 6px 18px rgba(3,8,18,0.08);
            border-radius: 8px;
            transition: transform .18s ease, box-shadow .18s ease;
          }
          .news-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 12px 32px rgba(3,8,18,0.12);
          }
        `}</style>

        {error && <Alert type="error" message={error} className="mb-3" />}
        {loading ? (
          <div style={{ textAlign: 'center', padding: 32 }}><Spin /></div>
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            {
              // responsive columns: compute based on viewport width
              (() => {
                const vw = typeof window !== 'undefined' ? window.innerWidth : 1200;
                let cols = 4;
                if (vw < 576) cols = 1;
                else if (vw < 768) cols = 2;
                else if (vw < 992) cols = 3;
                else cols = 4;
                const gutter = 16; // px gap between items
                const totalGutter = (cols - 1) * gutter;
                const itemWidthCalc = `calc((100% - ${totalGutter}px) / ${cols})`;
                return news.map(item => (
                  <div key={item.newsArticleId} style={{ width: itemWidthCalc, boxSizing: 'border-box' }}>
                    <div style={{ width: '100%', aspectRatio: '4 / 3' }}>
                      <Card
                        className="news-card"
                        hoverable
                        onClick={() => openDetail(item.newsArticleId)}
                        style={{ width: '100%', height: '100%' }}
                        bodyStyle={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 16, height: '100%' }}
                      >
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 8, lineHeight: '1.2em', height: 40, overflow: 'hidden' }}>{item.newsTitle}</div>
                          <Paragraph style={{ margin: 0, color: '#444' }} ellipsis={{ rows: 3 }}>{item.headline}</Paragraph>
                        </div>
                        <div style={{ marginTop: 12, fontSize: 12, color: '#888' }}>{item.createdDate}</div>
                      </Card>
                    </div>
                  </div>
                ));
              })()
            }
          </div>
        )}

        <Modal
          open={!!selected}
          title={selected?.newsTitle}
          onCancel={closeDetail}
          footer={null}
          width={800}
        >
          {detailLoading ? (
            <div style={{ textAlign: 'center', padding: 24 }}><Spin /></div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <div style={{ color: '#666', fontSize: 12 }}>{formatDate(selected?.createdDate)}</div>
                <Space size="small">
                  {selected?.newsSource ? <Tag color="blue">Source: {selected.newsSource}</Tag> : null}
                  {selected?.categoryId ? <Tag>{selected?.category?.categoryName}</Tag> : null}
                </Space>
              </div>

              {selected?.headline ? (
                <Paragraph strong style={{ margin: 0, fontSize: 16, color: '#222' }}>{selected.headline}</Paragraph>
              ) : null}

              <Divider style={{ margin: '8px 0' }} />

              <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.7, color: '#333' }}>{selected?.newsContent ?? 'No content available.'}</div>

              {selected?.newsSource ? (
                <div style={{ marginTop: 8, fontSize: 12, color: '#666' }}>Original source: <a href={selected.newsSource} target="_blank" rel="noreferrer">{selected.newsSource}</a></div>
              ) : null}
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
};

export default HomePage;
