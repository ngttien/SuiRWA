import { useCurrentAccount } from '@mysten/dapp-kit';
import { useMemo } from 'react';

export const useHealthFactor = () => {
    const account = useCurrentAccount();

    // Dữ liệu giả lập (Mock Data) để test giao diện
    // Sau này sẽ thay bằng lệnh gọi Blockchain: client.getObject(...)
    const healthFactor = useMemo(() => {
        if (!account) return 0; // Chưa kết nối ví

        // --- LOGIC GIẢ LẬP ĐỂ TEST MÀU SẮC ---
        // Bạn có thể sửa số này thành 1.05 để test màu Đỏ, 1.3 để test màu Vàng
        return 2.5; 
    }, [account]);

    return { 
        healthFactor,
        // Helper để xác định trạng thái màu sắc và text
        status: healthFactor < 1.1 ? 'Nguy hiểm' : (healthFactor < 1.5 ? 'Cần chú ý' : 'An toàn'),
        color: healthFactor < 1.1 ? '#EF4444' : (healthFactor < 1.5 ? '#FACC15' : '#22C55E')
    };
}