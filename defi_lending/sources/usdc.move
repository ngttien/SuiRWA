// module defi_lending::usdc {

//     use sui::coin;
//     use sui::tx_context::TxContext;
//     use sui::transfer;

//     public struct USDC has store, drop {}

//     public fun init(ctx: &mut TxContext) {
//         let (cap, metadata) = coin::create_currency<USDC>(
//             USDC {},
//             6,
//             b"USDC",
//             b"USD Coin",
//             b"",
//             ctx
//         );

//         transfer::public_freeze_object(metadata);
//         transfer::transfer(cap, tx_context::sender(ctx));
//     }
// }
