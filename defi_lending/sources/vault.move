module defi_lending::vault {
    use sui::coin::{Self, Coin, TreasuryCap};
    use sui::balance::{Self, Balance};

    /// Cấu trúc của Vault lưu trữ Stablecoin
    public struct Vault<phantom T> has key {
        id: UID,
        underlying_balance: Balance<T>,
        total_shares: u64,
    }

    /// OTW (One-Time Witness) - BẮT BUỘC TRÙNG TÊN MODULE VIẾT HOA
    public struct VAULT has drop {}

    /// Hàm khởi tạo - Sẽ tạo ra TreasuryCap cho VAULT_SHARE
    fun init(witness: VAULT, ctx: &mut TxContext) {
        // Sử dụng create_currency theo chuẩn mới nhất
        let (treasury, metadata) = coin::create_currency(
            witness, 
            9, 
            b"VSHARE", 
            b"Vault Share", 
            b"Share token for DeFi Lending", 
            std::option::none(), 
            ctx
        );
        // Chia sẻ Metadata để ai cũng có thể đọc thông tin token
        transfer::public_share_object(metadata);
        // Chuyển quyền quản lý (Mint/Burn) cho người deploy
        transfer::public_transfer(treasury, tx_context::sender(ctx));
    }

    /// Tạo Vault mới (Bỏ entry để tránh warning lint)
    public fun create_vault<T>(ctx: &mut TxContext) {
        let vault = Vault<T> {
            id: object::new(ctx),
            underlying_balance: balance::zero(),
            total_shares: 0,
        };
        transfer::share_object(vault);
    }

    /// Nạp Stablecoin vào và nhận lại Shares
    public fun deposit<T>(
        vault: &mut Vault<T>,
        payment: Coin<T>,
        treasury_cap: &mut TreasuryCap<VAULT>, // Đổi VAULT_SHARE thành VAULT
        ctx: &mut TxContext
    ): Coin<VAULT> {
        let amount = coin::value(&payment);
        let shares_to_mint = amount; 
        balance::join(&mut vault.underlying_balance, coin::into_balance(payment));
        vault.total_shares = vault.total_shares + shares_to_mint;
        coin::mint(treasury_cap, shares_to_mint, ctx)
    }

    /// Rút Stablecoin
    public fun withdraw<T>(
        vault: &mut Vault<T>,
        shares: Coin<VAULT>, // Đổi VAULT_SHARE thành VAULT
        treasury_cap: &mut TreasuryCap<VAULT>,
        ctx: &mut TxContext
    ): Coin<T> {
        let share_amount = coin::value(&shares);
        let amount_to_return = share_amount; 
        vault.total_shares = vault.total_shares - share_amount;
        coin::burn(treasury_cap, shares); 
        let withdraw_balance = balance::split(&mut vault.underlying_balance, amount_to_return);
        coin::from_balance(withdraw_balance, ctx)
    }

    public(package) fun borrow_balance_mut<T>(vault: &mut Vault<T>): &mut Balance<T> {
        &mut vault.underlying_balance
    }
    // Thêm vào trong module defi_lending::vault
public entry fun deposit_entry<T>(
    vault: &mut Vault<T>,
    payment: Coin<T>,
    treasury_cap: &mut TreasuryCap<VAULT>,
    ctx: &mut TxContext
) {
    // Gọi hàm deposit cũ
    let share_coin = deposit(vault, payment, treasury_cap, ctx);
    // Chuyển token nhận được về ví người nạp
    transfer::public_transfer(share_coin, tx_context::sender(ctx));
}
}