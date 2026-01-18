import { useState } from 'react';
import { RiskIndicator } from '../../components/riskIndicator/RiskIndicator';
import { useCredit } from '../../hooks/useCredit';
import { useHealthFactor } from '../../hooks/useHealthFactor'; // <--- Import mới
import './CreditCard.css';

export default function CreditCard() {
  const [amount, setAmount] = useState('');
  const [activeTab, setActiveTab] = useState<'borrow' | 'repay'>('borrow');
  
  const { borrow, repay } = useCredit();
  // Lấy chỉ số sức khỏe từ Hook
  const { healthFactor } = useHealthFactor();

  const handleAction = () => {
    if (activeTab === 'borrow') {
      borrow(amount, () => setAmount(''));
    } else {
      repay(amount, () => setAmount(''));
    }
  };

  return (
    <div className="card-container">
      <div className="card-header">
        <h3 className="card-title">Vay Tức Thì</h3>
        <div className="status-safe">
          <div className="dot"></div>
          <span>Đang hoạt động</span>
        </div>
      </div>

      {/* Truyền giá trị động vào đây */}
      <RiskIndicator value={healthFactor} />

      {/* Khu vực chuyển Tab */}
      <div className="tab-group-credit">
        <button 
          className={`tab-btn-credit ${activeTab === 'borrow' ? 'active' : ''}`}
          onClick={() => setActiveTab('borrow')}
        >
          Vay Thêm
        </button>
        <button 
          className={`tab-btn-credit ${activeTab === 'repay' ? 'active' : ''}`}
          onClick={() => setActiveTab('repay')}
        >
          Trả Nợ
        </button>
      </div>

      <div className="input-wrapper">
        <input 
          className="input-field"
          type="number" 
          placeholder={activeTab === 'borrow' ? "Số tiền muốn vay (USDC)" : "Số tiền muốn trả (USDC)"}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div className="action-row">
        <button 
          className={`btn-action ${activeTab === 'borrow' ? 'btn-borrow' : 'btn-repay-submit'}`}
          onClick={handleAction}
        >
          {activeTab === 'borrow' ? "Xác Nhận Vay" : "Xác Nhận Trả Nợ"}
        </button>
      </div>
    </div>
  );
}