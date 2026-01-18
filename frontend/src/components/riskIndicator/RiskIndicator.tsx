import './RiskIndicator.css';

interface Props {
  value: number;
}

export const RiskIndicator = ({ value }: Props) => {
  let color = '#22C55E'; // Xanh lá
  let status = 'An toàn';
  
  if (value < 1.1) {
    color = '#EF4444'; // Đỏ
    status = 'Nguy hiểm (Sắp thanh lý)';
  } else if (value < 1.5) {
    color = '#FACC15'; // Vàng
    status = 'Cần chú ý';
  }

  const widthPercentage = Math.min((value / 3) * 100, 100); 

  return (
    <div className="risk-container">
      <div className="risk-header">
        <span className="label">Sức Khỏe Tài Khoản</span>
        <span className="value">{value.toFixed(2)}</span>
      </div>
      
      <div className="bar-track">
        <div 
          className="bar-fill" 
          style={{ width: `${widthPercentage}%`, backgroundColor: color }}
        />
      </div>
      
      <div className="status-text" style={{ color: color }}>
        {status}
      </div>
    </div>
  );
};