import { useSignAndExecuteTransaction } from "@mysten/dapp-kit";
import { Transaction } from "@mysten/sui/transactions";
import {
    PACKAGE_ID,
    VAULT_MODULE,
    VAULT_OBJECT_ID,
    TREASURY_CAP_ID,
    POSITION_ID,
    RISK_PARAMS_ID,
} from "../utils/constants";
import toast from "react-hot-toast";

export const useVault = () => {
    const { mutate: signAndExecute } = useSignAndExecuteTransaction();

    // Đổi tên tham số onSuccess -> onComplete để tránh trùng
    const deposit = (amount: string, onComplete?: () => void) => {
        if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
            toast.error("Vui lòng nhập số lượng hợp lệ!");
            return;
        }

        const tx = new Transaction();
        const [coin] = tx.splitCoins(tx.gas, [
            tx.pure.u64(Number(amount) * 1_000_000_000),
        ]);

        tx.moveCall({
            target: `${PACKAGE_ID}::vault::deposit_entry`,
            typeArguments: ["0x2::sui::SUI"],
            arguments: [
                tx.object(VAULT_OBJECT_ID), // Tham số 0: Vault
                coin, // Tham số 1: Đồng tiền nạp
                tx.object(TREASURY_CAP_ID), // Tham số 2: Quyền in token Shares
            ],
        });

        const toastId = toast.loading("Đang xác thực giao dịch...");

        signAndExecute(
            { transaction: tx },
            {
                onSuccess: (result) => {
                    toast.dismiss(toastId);
                    toast.success(`Nạp ${amount} SUI thành công!`);
                    console.log("Deposit Success:", result); // Log kết quả để tránh lỗi unused variable
                    if (onComplete) onComplete(); // Gọi hàm callback mới
                },
                onError: (err) => {
                    toast.dismiss(toastId);
                    toast.error("Giao dịch thất bại.");
                    console.error("Deposit Error:", err);
                },
            },
        );
    };

    const withdraw = (amount: string, onComplete?: () => void) => {
        if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
            toast.error("Số lượng rút không hợp lệ!");
            return;
        }

        const tx = new Transaction();
        tx.moveCall({
            target: `${PACKAGE_ID}::credit_line::borrow_entry`,
            typeArguments: ["0x2::sui::SUI"], // Thêm typeArguments để chắc chắn
            arguments: [
                tx.object(POSITION_ID), // arg 0: Cái "Két sắt" của bạn (0xc689...)
                tx.object(RISK_PARAMS_ID), // arg 1: Thông số rủi ro (0xed1d...)
                tx.object(VAULT_OBJECT_ID),
                tx.pure.u64(Number(amount) * 1_000_000_000),
            ],
        });

        const toastId = toast.loading("Đang xử lý rút tiền...");

        signAndExecute(
            { transaction: tx },
            {
                onSuccess: (result) => {
                    toast.dismiss(toastId);
                    toast.success(`Rút ${amount} SUI thành công!`);
                    console.log("Withdraw Success:", result);
                    if (onComplete) onComplete();
                },
                onError: (err) => {
                    toast.dismiss(toastId);
                    toast.error("Rút tiền thất bại.");
                    console.error("Withdraw Error:", err);
                },
            },
        );
    };

    return { deposit, withdraw };
};
