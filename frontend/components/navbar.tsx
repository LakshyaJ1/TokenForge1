"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { MobileNav } from "./mobile-nav"
import { usePathname } from "next/navigation"
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import ConnectWallet from "./ConnectWallet"
import { formatAddress } from "@/utils/helperFn"
import { BtnLoader } from "./Loader";
import Image from "next/image"
import { Coins } from "lucide-react"


export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const pathname = usePathname()
    const [showWallet, setShowWallet] = useState(false);
  const { account, connected, disconnect, isLoading } = useWallet();
  const address=account?.address?.toString()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-xl border-b border-slate-200/50 shadow-lg shadow-slate-200/20"
          : "bg-transparent"
      )}
    >
      <div className='container mx-auto flex h-20 items-center justify-between px-6'>
        <Link href='/' className='flex items-center gap-3 group'>
          <div className='w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300'>
            <Coins className='w-6 h-6 text-white' />
          </div>
          <div>
            <span className='font-bold text-2xl text-slate-800 group-hover:text-emerald-600 transition-colors'>
              TokenForge
            </span>
            <p className='text-xs text-slate-500 -mt-1'>Professional Platform</p>
          </div>
        </Link>
   
        <div className='flex items-center gap-6'>
          <Button
            variant='ghost'
            className='text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 font-medium transition-all duration-200'
            asChild
          >
            <Link href='/create-token'>Launch Token</Link>
          </Button>
          <Button 
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 min-w-36" 
            onClick={() => connected ? disconnect() : setShowWallet(true)}
          >
            {isLoading
              ? <BtnLoader/>
              : connected
              ? formatAddress(address)
              : "Connect Wallet"}
          </Button>
          <MobileNav open={mobileNavOpen} setOpen={setMobileNavOpen} />
        </div>
      </div>

      {showWallet ? <ConnectWallet close={() => setShowWallet(false)} /> : null}
    </header>
  );
}

