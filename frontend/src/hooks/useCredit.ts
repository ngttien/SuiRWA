import { useSignAndExecuteTransaction } from '@mysten/dapp-kit';
import { Transaction } from '@mysten/sui/transactions';
import { PACKAGE_ID, CREDIT_MODULE, CREDIT_OBJECT_ID, CLOCK_OBJECT_ID } from '../utils/constants';
import toast from 'react-hot-toast';

export const useCredit = () => {
    const { mutate: signAndExecute } = useSignAndExecuteTransaction();

    // Đổi tên tham số onSuccess -> onComplete
    const borrow = (amount: string, onComplete?: () => void) => {
        if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
            toast.error("Số tiền vay không hợp lệ!");
            return;
        }

        const tx = new Transaction();
        tx.moveCall({
            target: `${PACKAGE_ID}::${CREDIT_MODULE}::borrow`,
            arguments: [
                tx.object(CREDIT_OBJECT_ID),
                tx.object(CLOCK_OBJECT_ID),
                tx.pure.u64(Number(amount) * 1_000_000_000)
            ],
        });

        const toastId = toast.loading("Đang khởi tạo khoản vay...");

        signAndExecute({ transaction: tx }, {
            onSuccess: (result) => {
                toast.dismiss(toastId);
                toast.success(`Vay ${amount} USDC thành công!`);
                console.log("Borrow Success:", result);
                if (onComplete) onComplete();
            },
            onError: (err) => {
                toast.dismiss(toastId);
                toast.error("Giao dịch vay thất bại.");
                console.error("Borrow Error:", err);
            }
        });
    }

    const repay = (amount: string, onComplete?: () => void) => {
        if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
            toast.error("Số tiền trả không hợp lệ!");
            return;
        }

        const tx = new Transaction();
        const [coin] = tx.splitCoins(tx.gas, [tx.pure.u64(Number(amount) * 1_000_000_000)]);

        tx.moveCall({
            target: `${PACKAGE_ID}::${CREDIT_MODULE}::repay`,
            arguments: [
                tx.object(CREDIT_OBJECT_ID),
                tx.object(CLOCK_OBJECT_ID),
                coin
            ],
        });

        const toastId = toast.loading("Đang xử lý hoàn trả...");

        signAndExecute({ transaction: tx }, {
            onSuccess: (result) => {
                toast.dismiss(toastId);
                toast.success("Trả nợ thành công!");
                console.log("Repay Success:", result);
                if (onComplete) onComplete();
            },
            onError: (err) => {
                toast.dismiss(toastId);
                toast.error("Trả nợ thất bại.");
                console.error("Repay Error:", err);
            }
        });
    }

    return { borrow, repay };
}