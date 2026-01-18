import { useState } from 'react';
import { useVault } from '../../hooks/useVault';
import './VaultCard.css';

export default function VaultCard() {
  const [amount, setAmount] = useState('');
  // State quản lý đang ở Tab nào ('deposit' hay 'withdraw')
  const [activeTab, setActiveTab] = useState<'deposit' | 'withdraw'>('deposit');
  
  const { deposit, withdraw } = useVault();

  // Hàm xử lý chung khi bấm nút
  const handleAction = () => {
    if (activeTab === 'deposit') {
      deposit(amount, () => setAmount('')); // Nạp xong xóa ô input
    } else {
      withdraw(amount, () => setAmount('')); // Rút xong xóa ô input
    }
  };

  return (
    <div className="vault-card-container">
      <div className="card-header">
        <h3 className="card-title">Kho Lợi Nhuận</h3>
        <span className="info-badge">Lãi suất 12%</span>
      </div>

      {/* --- KHU VỰC TAB (MỚI) --- */}
      <div className="tab-group">
        <button 
          className={`tab-btn ${activeTab === 'deposit' ? 'active' : ''}`}
          onClick={() => setActiveTab('deposit')}
        >
          Nạp Tiền
        </button>
        <button 
          className={`tab-btn ${activeTab === 'withdraw' ? 'active' : ''}`}
          onClick={() => setActiveTab('withdraw')}
        >
          Rút Tiền
        </button>
      </div>
      
      {/* Mô tả thay đổi theo Tab */}
      <p className="card-desc">
        {activeTab === 'deposit' 
          ? "Nạp token SUI vào kho để nhận cổ phần RWA. Lãi suất được cộng dồn tự động theo thời gian thực."
          : "Rút token SUI gốc và lợi nhuận tích lũy về ví của bạn ngay lập tức. Phí rút là 0.1%."}
      </p>

      <div>
        <input 
          className="input-field"
          type="number" 
          placeholder={activeTab === 'deposit' ? "Số lượng SUI muốn nạp" : "Số lượng SUI muốn rút"} 
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      {/* Nút bấm thay đổi màu và chữ theo Tab */}
      <button 
        className={`btn-action ${activeTab === 'deposit' ? 'btn-deposit' : 'btn-withdraw'}`} 
        onClick={handleAction}
      >
        {activeTab === 'deposit' ? "Nạp Tài Sản Ngay" : "Rút Tài Sản Về Ví"}
      </button>
    </div>
  );
}