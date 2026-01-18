import Dashboard from './screens/Dashboard';
import { Toaster } from 'react-hot-toast'; // <--- Import mới

function App() {
  return (
    <div className="app">
      <Dashboard />
      
      {/* Cấu hình thông báo giao diện Dark Mode */}
      <Toaster 
        position="top-center"
        toastOptions={{
          style: {
            background: '#1F2937',  // Nền xám tối
            color: '#F3F4F6',       // Chữ trắng
            border: '1px solid #374151',
            borderRadius: '12px',
            fontSize: '0.95rem',
          },
          success: {
            iconTheme: {
              primary: '#22C55E', // Icon check màu xanh lá
              secondary: '#FFFFFF',
            },
          },
          error: {
            iconTheme: {
              primary: '#EF4444', // Icon lỗi màu đỏ
              secondary: '#FFFFFF',
            },
          },
        }}
      />
    </div>
  );
}

export default App;