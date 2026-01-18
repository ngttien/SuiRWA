import Header from '../components/header/Header';
import VaultCard from '../features/vault/VaultCard';
import CreditCard from '../features/credit/CreditCard';
import './Dashboard.css';

export default function Dashboard() {
  return (
    <div className="dashboard-wrapper">
      <Header />
      
      <main className="content-container">
        <div className="hero-header">
          <h1 className="hero-title">Quản Lý Tài Sản</h1>
          <p className="hero-subtitle">
            Nền tảng quản lý tài sản thực (RWA) và hạn mức tín dụng an toàn.
          </p>
        </div>

        <div className="finance-grid">
          <VaultCard />
          <CreditCard />
        </div>
      </main>
    </div>
  );
}