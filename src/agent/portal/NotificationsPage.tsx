import React, { useState } from 'react';
import { Bell } from 'lucide-react';
import { api } from '../api';
import { Button, Empty, Pager, Paged, Spinner, Alert, card, cx, formatDateTime, useApi } from '../ui';
import { NOTIFICATIONS_CHANGED, PageTitle } from './PortalLayout';

interface Notification { id: number; title: string; body: string; readAt: string | null; createdAt: string }

const NotificationsPage: React.FC = () => {
  const [page, setPage] = useState(1);
  const { data, error, loading, reload } = useApi<Paged<Notification>>(`/agent/notifications?page=${page}&limit=20`);
  const [busy, setBusy] = useState(false);
  const hasUnread = data?.items.some((n) => !n.readAt);

  const markAll = async () => {
    setBusy(true);
    try {
      await api('POST', '/agent/notifications/read', {});
      window.dispatchEvent(new Event(NOTIFICATIONS_CHANGED));
      reload();
    } finally { setBusy(false); }
  };

  return (
    <>
      <PageTitle title="Notifications" action={hasUnread && <Button variant="secondary" onClick={markAll} loading={busy}>Mark all as read</Button>} />
      {error && <Alert tone="error">{error}</Alert>}
      {loading && !data ? <Spinner /> : data && data.items.length === 0 ? (
        <Empty icon={<Bell size={28} />} title="No notifications yet">Updates on your pitch owners, earnings and withdrawals will appear here.</Empty>
      ) : data && (
        <>
          <div className={cx(card, 'divide-y divide-[#1A1A1A]')}>
            {data.items.map((n) => (
              <div key={n.id} className={cx('p-4 flex gap-3', !n.readAt && 'bg-brand/[0.03]')}>
                <span className={cx('w-2 h-2 rounded-full mt-2 shrink-0', n.readAt ? 'bg-transparent' : 'bg-brand')} />
                <div>
                  <p className={cx('text-sm', n.readAt ? 'text-gray-300' : 'text-white font-semibold')}>{n.title}</p>
                  <p className="text-sm text-gray-400 mt-0.5">{n.body}</p>
                  <p className="text-[11px] text-gray-600 mt-1">{formatDateTime(n.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
          <Pager page={data.page} totalPages={data.totalPages} onPage={setPage} />
        </>
      )}
    </>
  );
};

export default NotificationsPage;
