module aptx_coin::aptx_coin {
  use std::string::utf8;
  use std::signer;
  use aptos_framework::aptos_account;
  use aptos_framework::coin;
  
  const DECIMALS: u8 = 6;
  const NAME: vector<u8> = b"Aptos_xyz";
  const SYMBOL: vector<u8> = b"APTX";
  const TOTAL_SUPPLY: u64 = 100000000000;
  
  struct Aptx_coin {}
  
  entry fun init_module(acc: &signer) {
    let (burn_cap, freeze_cap, mint_cap) = coin::initialize<Aptx_coin>(
      acc, utf8(NAME), utf8(SYMBOL), DECIMALS, true,
    );
    
    let minted_coins = coin::mint(TOTAL_SUPPLY, &mint_cap);
    aptos_account::deposit_coins(signer::address_of(acc), minted_coins);
    
    coin::destroy_burn_cap(burn_cap);
    coin::destroy_freeze_cap(freeze_cap);
    coin::destroy_mint_cap(mint_cap);
  }
}