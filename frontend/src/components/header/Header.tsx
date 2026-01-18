import { ConnectButton, useCurrentAccount, useSuiClientQuery } from '@mysten/dapp-kit';
import './Header.css';

export default function Header() {
  // 1. Lấy tài khoản đang kết nối
  const account = useCurrentAccount();

  // 2. Gọi Blockchain lấy số dư SUI
  const { data: balance } = useSuiClientQuery(
    'getBalance',
    { owner: account?.address || '' },
    { enabled: !!account } // Chỉ chạy khi đã kết nối ví
  );

  // 3. Tính toán: 1 tỷ MIST = 1 SUI. Làm tròn 2 số lẻ.
  const amount = balance 
    ? (Number(balance.totalBalance) / 1_000_000_000).toFixed(2) 
    : '0';

  return (
    <nav className="nav-bar">
      <div className="brand-logo">
        Sui<span className="brand-highlight">RWA</span>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        {/* Chỉ hiện số dư khi đã kết nối */}
        {account && (
          <div style={{ textAlign: 'right', lineHeight: '1.2' }}>
            <span style={{ display: 'block', fontSize: '0.8rem', color: '#9CA3AF' }}>
              Số dư khả dụng
            </span>
            <span style={{ fontSize: '1rem', fontWeight: 'bold', color: '#F3F4F6' }}>
              {amount} SUI
            </span>
          </div>
        )}

        <ConnectButton />
      </div>
    </nav>
  );
}