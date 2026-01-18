// module defi_lending::vault_share {

//     use sui::coin;
//     use sui::coin::TreasuryCap;
//     use sui::transfer;

//     /// Vault Share token
//     public struct VaultShare has store, drop {}

//     /// Capability giữ quyền mint/burn
//     public struct VaultShareCap has key {
//         id: UID,
//         cap: TreasuryCap<VaultShare>,
//     }

//     fun init(ctx: &mut TxContext) {
//         let (cap, metadata) = coin::create_currency<VaultShare>(
//             VaultShare {},
//             6,
//             b"Vault Share",
//             b"VSHARE",
//             b"Vault share token",
//             option::none(),
//             ctx
//         );

//         transfer::public_share_object(metadata);

//         let share_cap = VaultShareCap {
//             id: object::new(ctx),
//             cap,
//         };

//         transfer::share_object(share_cap);
//     }
// }