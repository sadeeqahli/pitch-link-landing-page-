import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, Landmark, Loader2 } from 'lucide-react';
import { api, errorText } from '../api';
import { linkTo } from '../router';
import { Alert, Badge, Button, Field, LinkButton, Modal, Pager, Paged, Spinner, Stat, card, cx, formatDateTime, inputClass, naira, useApi } from '../ui';
import { PageTitle } from './PortalLayout';

export const MIN_WITHDRAWAL = 2000;

interface WalletSummary { availableBalance: number; pendingWithdrawals: number; pendingWithdrawalCount: number; totalEarned: number; totalReversed: number; totalWithdrawn: number; netEarnings: number }
interface Txn { id: number; date: string; type: string; direction: 'CREDIT' | 'DEBIT'; amount: number; balanceAfter: number; reference: string; description: string | null }
interface Withdrawal { id: number; reference: string; amount: number; status: string; bankName: string; accountNumber: string; requestedAt: string; reviewedAt: string | null; paymentReference: string | null; rejectionReason: string | null }
export interface Bank { bankName: string; bankCode: string | null; accountName: string; accountNumber: string; verificationStatus: string; verifiedAt: string | null; autoVerified?: boolean }

const WalletPage: React.FC = () => {
  const wallet = useApi<WalletSummary>('/agent/wallet');
  const bank = useApi<Bank | null>('/agent/bank-account');
  const [tab, setTab] = useState<'transactions' | 'withdrawals'>('transactions');
  const [tPage, setTPage] = useState(1);
  const [wPage, setWPage] = useState(1);
  const txns = useApi<Paged<Txn>>(tab === 'transactions' ? `/agent/wallet/transactions?page=${tPage}&limit=20` : null);
  const withdrawals = useApi<Paged<Withdrawal>>(tab === 'withdrawals' ? `/agent/withdrawals?page=${wPage}&limit=20` : null);

  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [flash, setFlash] = useState<string | null>(null);

  const w = wallet.data;
  const b = bank.data;
  const blocker = !b ? 'Add your bank account before withdrawing.'
    : b.verificationStatus !== 'VERIFIED' ? 'Your bank account is waiting for admin verification.'
    : w && w.pendingWithdrawalCount > 0 ? 'You already have a withdrawal waiting for approval.'
    : w && w.availableBalance < MIN_WITHDRAWAL ? `You need at least ${naira(MIN_WITHDRAWAL)} to withdraw.`
    : null;

  const submit = async () => {
    setErr(null);
    const n = Number(amount);
    if (!Number.isFinite(n) || n < MIN_WITHDRAWAL) return setErr(`The minimum withdrawal is ${naira(MIN_WITHDRAWAL)}`);
    if (w && n > w.availableBalance) return setErr('That is more than your available balance');
    setBusy(true);
    try {
      const res = await api<Withdrawal>('POST', '/agent/withdrawals', { amount: n });
      setOpen(false); setAmount('');
      setFlash(`Withdrawal ${res.reference} requested. We'll email you when an admin approves or rejects it.`);
      wallet.reload(); setTab('withdrawals'); setWPage(1); withdrawals.reload(); txns.reload();
    } catch (e) { setErr(errorText(e)); } finally { setBusy(false); }
  };

  if (wallet.loading && !w) return <Spinner />;
  if (wallet.error || !w) return <Alert tone="error">{wallet.error ?? 'Could not load your wallet'}</Alert>;

  return (
    <>
      <PageTitle title="Wallet" subtitle="Commission lands here instantly. Withdrawals are approved manually by PitchLink." />
      {flash && <div className="mb-4"><Alert tone="success">{flash}</Alert></div>}

      <div className={cx(card, 'p-6 mb-4 flex flex-col md:flex-row md:items-center gap-6 justify-between')}>
        <div>
          <p className="text-sm text-gray-400">Available balance</p>
          <p className={cx('text-4xl font-bold mt-1', w.availableBalance < 0 ? 'text-red-400' : 'text-white')}>{naira(w.availableBalance)}</p>
          {w.pendingWithdrawals > 0 && <p className="text-sm text-amber-300 mt-1">{naira(w.pendingWithdrawals)} waiting for withdrawal approval</p>}
          {w.availableBalance < 0 && <p className="text-xs text-red-300 mt-1">A refund reversed commission you had already withdrawn. Future commission will cover it first.</p>}
        </div>
        <div className="flex flex-col items-start md:items-end gap-2">
          <Button onClick={() => { setErr(null); setOpen(true); }} disabled={!!blocker} icon={<ArrowUpRight size={16} />}>Withdraw</Button>
          {blocker && <p className="text-xs text-gray-500 max-w-xs md:text-right">{blocker} {!b || b.verificationStatus !== 'VERIFIED' ? <a href="/agents/portal/bank" onClick={linkTo('/agents/portal/bank')} className="text-brand">Bank details</a> : null}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <Stat label="Total earned" value={naira(w.totalEarned)} />
        <Stat label="Reversed" value={naira(w.totalReversed)} />
        <Stat label="Withdrawn" value={naira(w.totalWithdrawn)} />
        <Stat label="Net earnings" value={naira(w.netEarnings)} accent />
      </div>

      <div className="flex gap-2 mb-4">
        {(['transactions', 'withdrawals'] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={cx('px-4 py-2 rounded-full text-sm capitalize', tab === t ? 'bg-brand text-black font-semibold' : 'bg-[#111] text-gray-400 hover:text-white')}>{t}</button>
        ))}
      </div>

      {tab === 'transactions' && (txns.loading && !txns.data ? <Spinner /> : txns.error ? <Alert tone="error">{txns.error}</Alert> : txns.data && (
        txns.data.items.length === 0 ? <p className="text-sm text-gray-500 py-8 text-center">No transactions yet.</p> : (
          <>
            <div className={cx(card, 'divide-y divide-[#1A1A1A]')}>
              {txns.data.items.map((t) => (
                <div key={t.id} className="flex items-center gap-4 p-4">
                  <div className={cx('w-9 h-9 rounded-full flex items-center justify-center shrink-0', t.direction === 'CREDIT' ? 'bg-brand/10 text-brand' : 'bg-red-500/10 text-red-300')}>
                    {t.direction === 'CREDIT' ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2"><Badge status={t.type} /></div>
                    <p className="text-xs text-gray-400 mt-1 truncate">{t.description ?? t.reference}</p>
                    <p className="text-[11px] text-gray-600">{formatDateTime(t.date)}</p>
                  </div>
                  <div className="text-right">
                    <p className={cx('font-semibold', t.direction === 'CREDIT' ? 'text-brand' : 'text-red-300')}>{t.direction === 'CREDIT' ? '+' : '−'}{naira(t.amount)}</p>
                    <p className="text-[11px] text-gray-500">Balance {naira(t.balanceAfter)}</p>
                  </div>
                </div>
              ))}
            </div>
            <Pager page={txns.data.page} totalPages={txns.data.totalPages} onPage={setTPage} />
          </>
        )
      ))}

      {tab === 'withdrawals' && (withdrawals.loading && !withdrawals.data ? <Spinner /> : withdrawals.error ? <Alert tone="error">{withdrawals.error}</Alert> : withdrawals.data && (
        withdrawals.data.items.length === 0 ? <p className="text-sm text-gray-500 py-8 text-center">No withdrawals yet.</p> : (
          <>
            <div className={cx(card, 'divide-y divide-[#1A1A1A]')}>
              {withdrawals.data.items.map((x) => (
                <div key={x.id} className="p-4 flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap"><span className="font-mono text-sm">{x.reference}</span><Badge status={x.status} label={x.status === 'APPROVED' ? 'Paid' : undefined} /></div>
                    <p className="text-xs text-gray-500 mt-1">{x.bankName} {x.accountNumber} · Requested {formatDateTime(x.requestedAt)}</p>
                    {x.status === 'APPROVED' && x.paymentReference && <p className="text-xs text-gray-400 mt-1">Payment reference: {x.paymentReference}</p>}
                    {x.status === 'REJECTED' && <p className="text-xs text-red-300 mt-1">Rejected{x.rejectionReason ? `: ${x.rejectionReason}` : ''}. The amount was returned to your wallet.</p>}
                  </div>
                  <p className="font-semibold">{naira(x.amount)}</p>
                </div>
              ))}
            </div>
            <Pager page={withdrawals.data.page} totalPages={withdrawals.data.totalPages} onPage={setWPage} />
          </>
        )
      ))}

      <Modal open={open} title="Withdraw to your bank" onClose={() => setOpen(false)}
        footer={<><Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={submit} loading={busy}>Request withdrawal</Button></>}>
        <div className="space-y-4">
          {err && <Alert tone="error">{err}</Alert>}
          {b && <div className="flex items-center gap-3 text-sm bg-[#111] rounded-xl p-3"><Landmark size={18} className="text-brand" /><div><p className="font-semibold">{b.accountName}</p><p className="text-gray-400 text-xs">{b.bankName} {b.accountNumber}</p></div></div>}
          <Field label="Amount (₦)" hint={`Available: ${naira(w.availableBalance)} · Minimum ${naira(MIN_WITHDRAWAL)}`}>
            <div className="flex gap-2">
              <input type="number" min={MIN_WITHDRAWAL} step="0.01" className={inputClass} value={amount} onChange={(e) => setAmount(e.target.value)} autoFocus />
              <Button variant="secondary" onClick={() => setAmount(String(w.availableBalance))}>Max</Button>
            </div>
          </Field>
          <p className="text-xs text-gray-500">The amount leaves your available balance now. If an admin rejects the request, it comes straight back to your wallet.</p>
        </div>
      </Modal>
    </>
  );
};

export const BankPage: React.FC = () => {
  const { data: bank, error, loading, reload } = useApi<Bank | null>('/agent/bank-account');
  const [editing, setEditing] = useState(false);

  if (loading && bank === null && !error) return <Spinner />;
  return (
    <>
      <PageTitle title="Bank details" subtitle="Where approved withdrawals are paid. Must be in your own name." />
      {error && <Alert tone="error">{error}</Alert>}
      {bank && !editing ? (
        <div className={cx(card, 'p-6 max-w-xl')}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-lg font-semibold">{bank.accountName}</p>
              <p className="text-gray-400">{bank.bankName} · {bank.accountNumber}</p>
            </div>
            <Badge status={bank.verificationStatus} label={bank.verificationStatus === 'VERIFIED' ? 'Verified' : bank.verificationStatus === 'PENDING' ? 'Awaiting verification' : undefined} />
          </div>
          {bank.verificationStatus === 'VERIFIED' && bank.autoVerified && <p className="text-sm text-gray-400 mt-4">Checked with your bank: the account name matches your agent account.</p>}
          {bank.verificationStatus === 'PENDING' && <p className="text-sm text-gray-400 mt-4">The account name doesn't match your agent account, so an admin will review it before your first withdrawal.</p>}
          {bank.verificationStatus === 'FAILED' && <div className="mt-4"><Alert tone="error">These details couldn't be verified. Please check them and save again.</Alert></div>}
          <Button variant="secondary" className="mt-5" onClick={() => setEditing(true)}>Change bank details</Button>
        </div>
      ) : (
        <BankForm initial={bank} onCancel={bank ? () => setEditing(false) : undefined} onSaved={() => { setEditing(false); reload(); }} />
      )}
      <LinkButton to="/agents/portal/wallet" variant="ghost" className="mt-4">← Back to wallet</LinkButton>
    </>
  );
};

interface BankOption { name: string; code: string }
interface Resolved { bankName: string; bankCode: string; accountNumber: string; accountName: string; nameMatches: boolean; registeredName: string }

/**
 * The agent picks a bank and types the account number; the account name is
 * looked up from the bank (via Monnify) and can't be typed in.
 */
const BankForm: React.FC<{ initial: Bank | null; onCancel?: () => void; onSaved: () => void }> = ({ initial, onCancel, onSaved }) => {
  const { data: banks, error: banksError, loading: banksLoading } = useApi<BankOption[]>('/agent/banks');
  const [search, setSearch] = useState('');
  const [bankCode, setBankCode] = useState(initial?.bankCode ?? '');
  const [accountNumber, setAccountNumber] = useState('');
  const [resolved, setResolved] = useState<Resolved | null>(null);
  const [checking, setChecking] = useState(false);
  const [checkErr, setCheckErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const lastCheck = useRef(0);

  const shown = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = banks ?? [];
    const hits = q ? list.filter((b) => b.name.toLowerCase().includes(q)) : list;
    const chosen = list.find((b) => b.code === bankCode);
    return chosen && !hits.includes(chosen) ? [chosen, ...hits] : hits;
  }, [banks, search, bankCode]);

  // Look the account up as soon as there's a bank and 10 digits.
  useEffect(() => {
    setResolved(null);
    setCheckErr(null);
    setChecking(false);
    if (!bankCode || !/^\d{10}$/.test(accountNumber)) return;
    const id = ++lastCheck.current;
    setChecking(true);
    const t = setTimeout(async () => {
      try {
        const r = await api<Resolved>('POST', '/agent/bank-account/verify', { bankCode, accountNumber });
        if (id === lastCheck.current) setResolved(r);
      } catch (e) {
        if (id === lastCheck.current) setCheckErr(errorText(e));
      } finally {
        if (id === lastCheck.current) setChecking(false);
      }
    }, 400);
    return () => clearTimeout(t);
  }, [bankCode, accountNumber]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resolved) return;
    setErr(null);
    setBusy(true);
    try {
      await api('PUT', '/agent/bank-account', { bankCode, accountNumber });
      onSaved();
    } catch (e) { setErr(errorText(e)); } finally { setBusy(false); }
  };

  return (
    <form onSubmit={save} className={cx(card, 'p-6 max-w-xl space-y-5')}>
      {err && <Alert tone="error">{err}</Alert>}
      {banksError && <Alert tone="error">{banksError}</Alert>}
      {initial && <Alert tone="warning">Saving new details replaces your current account. If the name doesn't match yours, you can't withdraw until an admin approves it.</Alert>}
      <Field label="Bank" required>
        <input className={cx(inputClass, 'mb-2')} placeholder={banksLoading ? 'Loading banks…' : 'Search banks'} value={search} onChange={(e) => setSearch(e.target.value)} disabled={!banks} />
        <select className={inputClass} value={bankCode} onChange={(e) => setBankCode(e.target.value)} disabled={!banks}>
          <option value="">{shown.length ? 'Choose…' : 'No bank matches your search'}</option>
          {shown.map((b) => <option key={b.code} value={b.code}>{b.name}</option>)}
        </select>
      </Field>
      <Field label="Account number" required>
        <input className={cx(inputClass, 'font-mono')} inputMode="numeric" maxLength={10} value={accountNumber} onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ''))} />
      </Field>
      <Field label="Account name" hint="Filled in from your bank. It must match the name on your agent account.">
        <div className={cx(inputClass, 'flex items-center gap-2 min-h-[2.75rem]', !resolved && 'text-gray-500')}>
          {checking ? <><Loader2 size={16} className="animate-spin" /> Checking with your bank…</> : resolved ? resolved.accountName : 'Choose a bank and enter 10 digits'}
        </div>
      </Field>
      {checkErr && <Alert tone="error">{checkErr}</Alert>}
      {resolved && (resolved.nameMatches
        ? <Alert tone="success">This account is in your name. It will be verified as soon as you save.</Alert>
        : <Alert tone="warning" title="Name doesn't match">This account is in the name {resolved.accountName}, but your agent account is {resolved.registeredName}. You can still save it, but an admin must approve it before you can withdraw.</Alert>)}
      <div className="flex gap-3">
        <Button type="submit" loading={busy} disabled={!resolved || checking}>Save bank details</Button>
        {onCancel && <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>}
      </div>
    </form>
  );
};

export default WalletPage;
