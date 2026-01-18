module defi_lending::credit_line {
    use sui::coin::{Self, Coin};
    use sui::balance::{Self, Balance};
    // Import module vault để có thể mượn balance
    use defi_lending::vault::{Self, VAULT, Vault}; 

    /// Các mã lỗi
    const EHealthFactorTooLow: u64 = 1;

    /// Cấu trúc quản lý rủi ro
    public struct RiskParams has key {
        id: UID,
        max_ltv: u64,           // Ví dụ: 7500 cho 75%
        liq_threshold: u64,     // Ví dụ: 8000 cho 80%
        liq_penalty: u64,
    }

    /// Vị thế vay của người dùng
    public struct Position has key {
        id: UID,
        collateral: Balance<VAULT>,
        debt_principal: u64,
        last_update_timestamp: u64,
    }

    /// Hàm tạo Position mới cho người dùng
    public entry fun create_position(ctx: &mut TxContext) {
        let pos = Position {
            id: object::new(ctx),
            collateral: balance::zero(),
            debt_principal: 0,
            last_update_timestamp: 0,
        };
        transfer::transfer(pos, tx_context::sender(ctx));
    }

    /// Tính toán Health Factor (HF)
    public fun calculate_health_factor(
        collateral_amount: u64,
        debt_amount: u64,
        params: &RiskParams
    ): u64 {
        if (debt_amount == 0) return 10000; 
        let collateral_value = collateral_amount; 
        (collateral_value * params.liq_threshold) / debt_amount
    }

    /// --- HÀM VAY ENTRY (Dành cho Terminal/dApp) ---
    public entry fun borrow_entry<T>(
        position: &mut Position,
        params: &RiskParams,
        vault: &mut Vault<T>,
        amount: u64,
        ctx: &mut TxContext
    ) {
        // 1. Lấy quyền truy cập balance từ Vault (Cần hàm borrow_balance_mut bên module vault)
        let vault_balance = vault::borrow_balance_mut(vault);
        
        // 2. Thực hiện logic vay
        let borrow_coin = borrow(position, params, amount, vault_balance, ctx);
        
        // 3. Chuyển tiền về ví người vay
        transfer::public_transfer(borrow_coin, tx_context::sender(ctx));
    }

    /// Hàm Vay logic gốc
    public fun borrow<T>(
        position: &mut Position,
        params: &RiskParams,
        amount: u64,
        vault_balance: &mut Balance<T>,
        ctx: &mut TxContext
    ): Coin<T> {
        let current_collateral = balance::value(&position.collateral);
        let new_debt = position.debt_principal + amount;
        
        let hf = calculate_health_factor(current_collateral, new_debt, params);
        assert!(hf >= 1000, EHealthFactorTooLow);

        position.debt_principal = new_debt;
        
        let borrow_balance = balance::split(vault_balance, amount);
        coin::from_balance(borrow_balance, ctx)
    }

    /// Nạp thêm tài sản thế chấp
    public entry fun add_collateral(
        position: &mut Position,
        share_coin: Coin<VAULT>
    ) {
        balance::join(&mut position.collateral, coin::into_balance(share_coin));
    }

    public entry fun create_risk_params(ctx: &mut TxContext) {
        let params = RiskParams {
            id: object::new(ctx),
            max_ltv: 7500,
            liq_threshold: 8000,
            liq_penalty: 500,
        };
        transfer::share_object(params);
    }
}