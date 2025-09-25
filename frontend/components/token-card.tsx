import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ExternalLink, Target } from "lucide-react";
import Image from "next/image";
import { calculateAge, formatAddress } from "@/utils/helperFn";
import CopyButton from "./Copy";
import Link from "next/link";


export default function TokenForgeCard({ tokens }: any) {
  return (
    <div className='grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
      {tokens && tokens?.length ? (
        tokens.map((token: any) => <TokenForgeItem token={token} key={token?.id} />)
      ) : (
        <div className='col-span-full flex flex-col items-center justify-center py-16'>
          <div className='w-24 h-24 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full flex items-center justify-center mb-6'>
            <Coins className='w-12 h-12 text-emerald-600' />
          </div>
          <h3 className='text-xl font-semibold text-slate-800 mb-2'>No Tokens Yet</h3>
          <p className='text-slate-600 text-center max-w-md'>
            Be the first to create a token on TokenForge and showcase it to the community.
          </p>
        </div>
      )}
    </div>
  );
}

async function TokenForgeItem({ token }: { token: any }) {
  const fetchData = async () => {
    try {
      console.log("🔍 Fetching data for token card:", token?.name);
      
      // Use new GeckoTerminal API for new pools
      const pairResponse = await fetch(
        `https://api.geckoterminal.com/api/v2/networks/aptos/new_pools?page=1`
      );
      
      if (!pairResponse.ok) {
        throw new Error(`Failed to fetch pair data: ${pairResponse.statusText}`);
      }
      
      const pairResult = await pairResponse.json();
      console.log("📊 Token card API response:", pairResult);
      
      // Search for token in the pools data
      // Normalize token address to match API format
      const normalizeTokenAddress = (address: string) => {
        if (!address) return address;
        // Remove leading zeros after 0x but keep at least one digit
        return address.replace(/^0x0+/, '0x');
      };
      
      const cleanTokenAddress = normalizeTokenAddress(token?.tokenAddress);
      const tokenId = `aptos_${cleanTokenAddress}`;
      console.log("🔎 Searching for token ID in card:", tokenId);
      console.log("🔧 Original token address:", token?.tokenAddress);
      console.log("🔧 Cleaned token address:", cleanTokenAddress);
      
      // Try to find the token with normalized address
      let pairData = pairResult?.data?.find((pool: any) => 
        pool?.relationships?.base_token?.data?.id === tokenId
      );
      
      // If not found, try with original address format
      if (!pairData) {
        const originalTokenId = `aptos_${token?.tokenAddress}`;
        console.log("🔄 Trying with original token ID in card:", originalTokenId);
        pairData = pairResult?.data?.find((pool: any) => 
          pool?.relationships?.base_token?.data?.id === originalTokenId
        );
      }
      
      if (pairData) {
        console.log("✅ Found matching pool data for card:", pairData);
        return pairData;
      } else {
        console.log("❌ No matching pool found for token card:", tokenId);
        return null;
      }
    } catch (error) {
      console.error("❌ Error fetching token card data:", error);
      return null;
    }
  };
  
  const pairData = await fetchData();
  const data = {
    price: pairData?.attributes?.base_token_price_usd 
      ? parseFloat(pairData.attributes.base_token_price_usd).toFixed(6) 
      : 0.0,
    volume: pairData?.attributes?.volume_usd?.h24 || 0,
    marketCap: pairData?.attributes?.market_cap_usd || pairData?.attributes?.fdv_usd || 0,
  };
  
  console.log("📊 Token card processed data:", data);

  
  return (
    <Link href={`/token/${token?.name}`} className='group'>
      <Card className='w-full hover:shadow-2xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm hover:bg-white hover:scale-105 overflow-hidden'>
        <CardHeader className='p-6'>
          <div className='flex items-start justify-between mb-4'>
            <div className='flex items-center gap-4'>
              <div className='relative'>
                <div className='w-16 h-16 rounded-2xl overflow-hidden bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center shadow-lg'>
                  <Image
                    src={token?.iconUrl || "/placeholder.svg"}
                    alt={token?.symbol}
                    width={48}
                    height={48}
                    className='object-cover h-full w-full rounded-2xl'
                  />
                </div>
                <div className='absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center'>
                  <span className='text-white text-xs font-bold'>✓</span>
                </div>
              </div>
              <div>
                <h3 className='font-bold text-xl text-slate-800 group-hover:text-emerald-600 transition-colors'>
                  {token?.name}
                </h3>
                <div className='flex items-center gap-2 mt-1'>
                  <Badge className='bg-gradient-to-r from-emerald-500 to-teal-600 text-white border-0 font-mono'>
                    {token?.symbol}
                  </Badge>
                  <span className='text-sm text-slate-500'>
                    {calculateAge(pairData?.attributes?.pool_created_at)}
                  </span>
                </div>
              </div>
            </div>
            <div className='text-right'>
              <div className='text-2xl font-bold text-slate-800'>
                ${data?.price || '0.00'}
              </div>
              <div className='text-sm text-slate-500'>Current Price</div>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className='p-6 pt-0'>
          <div className='grid grid-cols-2 gap-4 mb-6'>
            <div className='bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-4 border border-emerald-100'>
              <div className='text-sm text-slate-600 mb-1'>24h Volume</div>
              <div className='font-bold text-slate-800'>${data?.volume || '0'}</div>
            </div>
            <div className='bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-100'>
              <div className='text-sm text-slate-600 mb-1'>Market Cap</div>
              <div className='font-bold text-slate-800'>${data?.marketCap || '0'}</div>
            </div>
          </div>
          
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <div className='w-8 h-8 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center'>
                <span className='text-xs font-bold text-slate-600'>👤</span>
              </div>
              <div>
                <div className='text-xs text-slate-500'>Creator</div>
                <div className='text-sm font-medium text-slate-700'>
                  {formatAddress(token?.owner)}
                </div>
              </div>
            </div>
            <div className='flex items-center gap-2'>
              <Button size='sm' variant='outline' className='border-emerald-200 text-emerald-600 hover:bg-emerald-50'>
                <ExternalLink className='w-4 h-4 mr-1' />
                View
              </Button>
              <a
                href={`https://explorer.aptoslabs.com/coin/${token?.tokenAddress}?type=mainnet`}
                target='_blank'
                rel='noopener noreferrer'
              >
                <Button size='sm' variant='outline' className='border-blue-200 text-blue-600 hover:bg-blue-50'>
                  <ExternalLink className='w-4 h-4 mr-1' />
                  Explorer
                </Button>
              </a>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
