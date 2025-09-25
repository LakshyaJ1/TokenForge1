import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, ExternalLink, Share2 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import TokenHolders from "@/components/tokenHolders"
import { supabase } from "@/services/supabase"
import { calculateAge } from "@/utils/helperFn"
  import { format } from "date-fns";
import CopyButton from "@/components/Copy"
import SwapMessage from "@/components/SwapMessage"
import Updates from "@/components/Updates"
import Iframe from "@/components/Iframe"

export const revalidate = 10

interface TokenPageProps {
  params: {
    tokenName: string
  }
}

export default async function TokenPage({ params }: TokenPageProps) {


  const tokenName =  decodeURI(params?.tokenName);

     
  const fetchData = async () => {
    try {
      console.log("🔍 Starting data fetch for token:", tokenName);
      
      // Fetch token first
      const { data: token, error } = await supabase
        .from("tokens")
        .select("*")
        .eq("name", tokenName?.split("-").join(" "))
        .single();
  
      if (error) {
        throw new Error(`Error fetching token details: ${error.message}`);
      }
      console.log("✅ Fetched Token from Supabase:", token);
  
      if (!token) throw new Error("Token not found");
  
      // Prepare to fetch the pair and holders data
      let pairData = null;
      let holdersData = null;
      let poolUUID = null;
  
      // New GeckoTerminal API Request for new pools
      try {
        console.log("🌐 Fetching new pools from GeckoTerminal API...");
        const pairResponse = await fetch(
          `https://api.geckoterminal.com/api/v2/networks/aptos/new_pools?page=1`
        );
        
        if (!pairResponse.ok) {
          throw new Error(`Failed to fetch pair data: ${pairResponse.statusText}`);
        }
        
        const pairResult = await pairResponse.json();
        console.log("📊 Raw API Response:", pairResult);
        
        // Normalize token address to match API format
        const normalizeTokenAddress = (address: string) => {
          if (!address) return address;
          return address.replace(/^0x0+/, '0x');
        };
        
        const cleanTokenAddress = normalizeTokenAddress(token?.tokenAddress);
        const tokenId = `aptos_${cleanTokenAddress}`;
        console.log("🔎 Searching for token ID:", tokenId);
        
        // Try to find the token with normalized address
        pairData = pairResult?.data?.find((pool: any) => 
          pool?.relationships?.base_token?.data?.id === tokenId
        );
        
        // If not found, try with original address format
        if (!pairData) {
          const originalTokenId = `aptos_${token?.tokenAddress}`;
          console.log("🔄 Trying with original token ID:", originalTokenId);
          pairData = pairResult?.data?.find((pool: any) => 
            pool?.relationships?.base_token?.data?.id === originalTokenId
          );
        }
  
        // 🟩 GET UUID FROM POOL ADDRESS
        if (pairData?.attributes?.address) {
          const poolAddress = pairData.attributes.address;
          console.log("🏊 Found pool address:", poolAddress);
          
          // Clean Unicode escapes (\u003c -> <, \u003e -> >)
          const cleanAddress = poolAddress
            .replace(/\\u003c/g, '<')
            .replace(/\\u003e/g, '>');
          
          // URL encode the address
          const encodedAddress = encodeURIComponent(cleanAddress);
          console.log("🔗 Encoded address:", encodedAddress);
          
          // Fetch UUID from pools endpoint
          try {
            const uuidResponse = await fetch(
              `https://api.geckoterminal.com/api/v2/networks/aptos/pools/${encodedAddress}`
            );
            
            if (uuidResponse.ok) {
              const uuidData = await uuidResponse.json();
              poolUUID = uuidData?.data?.id;
              console.log("🆔 GeckoTerminal UUID:", poolUUID);
            } else {
              console.error("❌ Failed to fetch UUID:", uuidResponse.statusText);
            }
          } catch (uuidError) {
            console.error("❌ Error fetching UUID:", uuidError);
          }
        } else {
          console.log("❌ No pool address found");
        }
  
      } catch (error) {
        console.error("❌ Error fetching pair data:", error);
      }
  
      // API Request for holders data
      try {
        console.log("👥 Fetching holders data...");
        const holdersResponse = await fetch(
          `https://api.geckoterminal.com/api/v2/networks/aptos/tokens/${token?.tokenAddress}/token_holders?page=1`
        );
        
        if (!holdersResponse.ok) {
          throw new Error(`Failed to fetch holders data: ${holdersResponse.statusText}`);
        }
        
        holdersData = await holdersResponse.json();
        console.log("✅ Holders Data:", holdersData);
      } catch (error) {
        console.error("❌ Error fetching holders data:", error);
      }
  
      // Return the data
      console.log("📤 Returning data with UUID:", { token, pairData, holdersData, poolUUID });
      return {
        token,
        pairData: pairData || {},
        holdersData,
        holderAmount: holdersData?.data || {},
        poolUUID, // This is now the GeckoTerminal UUID!
      };
    } catch (error) {
      console.error("Error fetching token details:", error);
      return {
        token: {},
        pairData: {},
        holdersData: {},
        holderAmount: {},
      };
    }
  };
  
  
  
  
  const tokenData=await fetchData()


     console.log({tokenData});
     
  // In a real app, you would fetch token data based on the tokenName


  const formattedDate = tokenData?.token?.created_at && format(new Date(tokenData?.token?.created_at), "MMMM d, yyyy");



  // Process token data with new API structure
  console.log("🔄 Processing token data with new API structure...");
  
  const token = {
    name: tokenName,
    symbol: tokenData?.token?.symbol,
    price: tokenData?.pairData?.attributes?.base_token_price_usd
      ? `$${parseFloat(tokenData?.pairData.attributes.base_token_price_usd).toFixed(6)}`
      : "N/A",
    change: tokenData?.pairData?.attributes?.price_change_percentage?.h24
      ? `${tokenData?.pairData.attributes.price_change_percentage.h24}%`
      : "0%",
    marketCap: tokenData?.pairData?.attributes?.market_cap_usd
      ? `$${tokenData?.pairData?.attributes?.market_cap_usd}`
      : tokenData?.pairData?.attributes?.fdv_usd
      ? `$${tokenData?.pairData?.attributes?.fdv_usd}`
      : "N/A",
    volume24h: tokenData?.pairData?.attributes?.volume_usd?.h24
      ? `$${tokenData?.pairData?.attributes?.volume_usd?.h24}`
      : "N/A",
    totalSupply: tokenData?.token?.initialSupply,
    circulatingSupply: tokenData?.pairData?.attributes?.reserve_in_usd
      ? `$${tokenData?.pairData?.attributes?.reserve_in_usd}`
      : "N/A",
    creator: tokenData?.token?.owner,
    createdAt: formattedDate,
    description: tokenData?.token?.description,
    website: tokenData?.token?.projectUrl,
    contractAddress: tokenData?.token?.tokenAddress,
    age: calculateAge(tokenData?.pairData?.attributes?.pool_created_at),
    holders: tokenData?.holdersData?.data?.coin_holders_list?.length,
  };
  
  console.log("📊 Processed token data:", token);


    const tokenfrom = "0x1::aptos_coin::AptosCoin";
    const swapurl = `https://liquidswap.com/?from=${tokenfrom}&to=${token?.contractAddress}&curve=unstable&version=0.5&target=swap`;


  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30'>
      {/* Background Pattern */}
      <div className='absolute inset-0 bg-[url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fillRule="evenodd"%3E%3Cg fill="%2316a34a" fillOpacity="0.05"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")] opacity-40'></div>
      
      <div className='container mx-auto pt-24 pb-16 px-6 relative z-10'>
        <SwapMessage open={!tokenData?.pairData ? true : false} />

        <div className='flex flex-col space-y-8'>
          <div className='flex items-center mb-8'>
            <Link
              href='/'
              className='flex items-center text-slate-600 hover:text-emerald-600 transition-colors'
            >
              <ArrowLeft className='mr-2 h-4 w-4' />
              <span className='font-medium'>Back to Home</span>
            </Link>
          </div>

          {/* Token Header */}
          <div className='bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-slate-200/50 p-8'>
            <div className='flex flex-col md:flex-row md:items-center justify-between gap-6'>
              <div className='flex items-center gap-6'>
                <div className='relative'>
                  <div className='w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center shadow-lg'>
                    <Image
                      src={tokenData?.token?.iconUrl}
                      alt={token.name}
                      width={64}
                      height={64}
                      className='object-cover h-full w-full rounded-2xl'
                    />
                  </div>
                  <div className='absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center'>
                    <span className='text-white text-xs font-bold'>✓</span>
                  </div>
                </div>
                <div>
                  <h1 className='text-4xl font-bold text-slate-800 mb-2'>{token.name}</h1>
                  <div className='flex items-center gap-4'>
                    <span className='px-3 py-1 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-full text-sm font-medium'>
                      {token.symbol}
                    </span>
                    <span className='text-slate-600'>
                      Created {token.createdAt}
                    </span>
                  </div>
                </div>
              </div>
              <div className='flex gap-3'>
                <a href={swapurl} target='_blank'>
                  <Button size='sm' className='bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg rounded-xl'>
                    Swap on LiquidSwap
                    <ExternalLink className='ml-2 h-4 w-4' />
                  </Button>
                </a>
                <Button variant='outline' size='sm' asChild className='border-blue-300 text-blue-600 hover:bg-blue-50 rounded-xl'>
                  <a
                    href={`https://explorer.aptoslabs.com/coin/${token?.contractAddress}?type=mainnet`}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <ExternalLink className='mr-2 h-4 w-4' />
                    Explorer
                  </a>
                </Button>
              </div>
            </div>
          </div>

        {/* Token Price Card */}
        <Card>
          <CardHeader className='pb-2'>
            <CardTitle>Token Price</CardTitle>
            <CardDescription>Current market data</CardDescription>
          </CardHeader>
          <CardContent>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
              <div>
                <p className='text-sm text-muted-foreground'>Price</p>
                <p className='text-2xl font-bold'>{token.price}</p>
                <p className='text-sm text-green-500'>{token.change}</p>
              </div>
              <div>
                <p className='text-sm text-muted-foreground'>Market Cap</p>
                <p className='text-2xl font-bold'>{token.marketCap}</p>
              </div>
              <div>
                <p className='text-sm text-muted-foreground'>24h Volume</p>
                <p className='text-2xl font-bold'>{token.volume24h}</p>
              </div>
              <div>
                <p className='text-sm text-muted-foreground'>Liquidity</p>
                <p className='text-2xl font-bold'>{token.circulatingSupply}</p>
                {/* <p className="text-sm text-muted-foreground">of {token.totalSupply}</p> */}
              </div>
              <div>
                <p className='text-sm text-muted-foreground'>Age</p>
                <p className='text-2xl font-bold'>{token.age}</p>
              </div>
              {/* <div>
                <p className='text-sm text-muted-foreground'>Holders</p>
                <p className='text-2xl font-bold'>{token.holders}</p>
              </div> */}
            </div>
          </CardContent>
        </Card>

        {/* Price Chart */}
        <Card>
          {/* <CardHeader className='pb-2'> */}
          {/* <CardTitle>Price History</CardTitle> */}
          {/* <CardDescription>Last 30 days</CardDescription> */}
          {/* </CardHeader> */}
          <CardContent className='min-h-[64vh]'>
          <Iframe poolUUID={tokenData?.poolUUID} />

          </CardContent>
        </Card>

        {/* Token Info */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          {/* About */}
          <Card className='md:col-span-2'>
            <CardHeader>
              <CardTitle>About</CardTitle>
            </CardHeader>
            <CardContent>
              <p className='text-muted-foreground'>{token.description}</p>

              <div className='mt-6 space-y-4'>
                <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-2 border-b'>
                  <span className='text-sm text-muted-foreground'>Website</span>
                  <a
                    href={token.website}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-primary hover:underline flex items-center'
                  >
                    {token.website}
                    <ExternalLink className='ml-1 h-3 w-3' />
                  </a>
                </div>

                <div className='flex flex-col sm:flex-row sm:items-center justify-between py-2 border-b'>
                  <span className='text-sm text-muted-foreground'>
                    Token Address
                  </span>
                  <div className='flex items-center gap-3'>
                    <a
                      href={`https://explorer.aptoslabs.com/coin/${token?.contractAddress}?type=mainnet`}
                      target='_blank'
                      className='font-mono text-xs truncate hover:text-primary hover:underline'
                    >
                      {token.contractAddress}
                    </a>
                    <CopyButton text={token?.contractAddress} />
                  </div>
                </div>

                <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-2 border-b'>
                  <span className='text-sm text-muted-foreground'>Creator</span>
                  <a
                    target='_blank'
                    href={`https://explorer.aptoslabs.com/account/${token?.creator}/transactions?network=mainnet`}
                    className='font-mono text-xs truncate hover:text-primary hover:underline'
                  >
                    {token.creator}
                  </a>
                </div>

                <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-2 border-b'>
                  <span className='text-sm text-muted-foreground'>
                    Total Supply
                  </span>
                  <span>{token.totalSupply}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Token Holders */}
          {/* <Card>
            <CardHeader>
              <CardTitle>
                Holders (
                {tokenData?.holdersData?.data?.coin_holders_list?.length})
              </CardTitle>
            </CardHeader>
            <CardContent> */}
              <TokenHolders token={tokenData} />
            {/* </CardContent> */}
          {/* </Card> */}
        </div>

        <Updates token={tokenData?.token} />
        </div>
      </div>
    </div>
  );
}

