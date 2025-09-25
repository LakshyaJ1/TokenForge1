// "use client"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronRight, Coins, Brain, Loader, Lock, Zap } from "lucide-react"
import Link from "next/link"
import FeatureCard from "@/components/feature-card"
import TokenForgeCreationSteps from "@/components/token-creation-steps"
import HeroAnimation from "@/components/hero-animation"
import TokenForgeCard from "@/components/token-card"
import { supabase } from "../services/supabase";
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { motion, AnimatePresence } from "framer-motion"
import TokenForgeEcosystem from "@/components/FuturisticAnimation"
import HowItWorksModal from "@/components/how-it-works-modal"
export const revalidate = 10

export default async function Home() {

  const fetchToken = async () => {
    try {
      const { data, error } = await supabase
        .from("tokens")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching data:", error);
        return;
      }

      console.log("Fetched Tokens:", data); // Log data before updating state
      return data
    } catch (error) {
      console.error("Fetch Error: ", error);
    }
  };

  const tokens = await fetchToken()


  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30'>
      {/* Hero Section - New Layout */}
      <section className='relative overflow-hidden pt-20 pb-16'>
        {/* Background Pattern */}
        <div className='absolute inset-0 bg-[url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%2316a34a" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")] opacity-40'></div>
        
        <div className='container mx-auto px-6 relative z-10'>
          {/* Main Hero Content */}
          <div className='text-center max-w-4xl mx-auto mb-20'>
            <div className='inline-flex items-center px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-6'>
              <span className='w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse'></span>
              Live on Aptos Blockchain
            </div>
            
            <h1 className='text-5xl md:text-7xl font-bold mb-6'>
              <span className='text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600'>
                Craft Your
              </span>
              <br />
              <span className='text-slate-800'>Digital Assets</span>
            </h1>
            
            <p className='text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed'>
              Professional AI Agent & Meme coin launchpad. Deploy, manage, and trade tokens on Aptos with enterprise-grade security and intuitive design.
            </p>
            
            <div className='flex flex-col sm:flex-row gap-4 justify-center items-center mb-12'>
              <Link href='/create-token'>
                <Button size='lg' className='bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-8 py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300'>
                  <Coins className='w-5 h-5 mr-2' />
                  Start Creating
                  <ArrowRight className='w-5 h-5 ml-2' />
                </Button>
              </Link>
              <HowItWorksModal
                trigger={
                  <Button size='lg' variant='outline' className='px-8 py-4 text-lg border-2 border-slate-300 hover:border-emerald-500 hover:text-emerald-600'>
                    Learn More
                  </Button>
                }
              />
            </div>

            {/* Stats */}
            {tokens && tokens.length ? (
              <div className='flex items-center justify-center space-x-8 text-slate-600'>
                <div className='flex items-center space-x-2'>
                  <div className='flex -space-x-2'>
                    {tokens?.slice(0,5)?.map((token, i) => (
                      <Link href={`/token/${token?.name}`} key={i}
                        className='inline-block hover:scale-110 duration-200 rounded-full ring-2 ring-white shadow-md'
                      >
                        <img
                          src={token?.iconUrl}
                          alt='Token'
                          className='w-8 h-8 rounded-full bg-white'
                        />
                      </Link>
                    ))}
                  </div>
                  <span className='text-sm font-medium'>
                    {tokens?.length}+ tokens created
                  </span>
                </div>
              </div>
            ) : null}
          </div>

          {/* Interactive Demo Section */}
          <div className='max-w-6xl mx-auto'>
            <TokenForgeEcosystem />
          </div>
        </div>
      </section>

      {/* Features Section */}
      {/* <section className='bg-muted/50 py-16 md:py-24' id='how-it-works'>
        <div className='container px-4 md:px-6'>
          <div className='flex flex-col items-center justify-center space-y-4 text-center'>
            <div className='space-y-2'>
              <div className='inline-block rounded-lg bg-muted px-3 py-1 text-sm'>
                How It Works
              </div>
              <h2 className='text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl'>
                Create tokens in minutes
              </h2>
              <p className='max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed'>
                Our platform simplifies the token creation process with a
                user-friendly interface and powerful features.
              </p>
            </div>
          </div>
          <div className='mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 md:grid-cols-3'>
            <FeatureCard
              icon={<Zap className='h-10 w-10 text-primary' />}
              title='Fast & Simple'
              description='Create custom tokens in just a few clicks without any coding knowledge required.'
            />
            <FeatureCard
              icon={<Lock className='h-10 w-10 text-primary' />}
              title='Secure & Reliable'
              description='Built on secure blockchain infrastructure with audited smart contracts.'
            />
            <FeatureCard
              icon={<Coins className='h-10 w-10 text-primary' />}
              title='Full Control'
              description='Customize supply, name, symbol, and advanced tokenomics to suit your needs.'
            />
          </div>
        </div>
      </section> */}

      {/* Token Creation Steps */}
      {/* <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Three simple steps</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Creating your own token has never been easier. Follow these steps to launch your token.
              </p>
            </div>
          </div>
          <TokenCreationSteps />
          <div className="flex justify-center mt-12">
            <Button size="lg" className="gap-1.5 group">
              Start Creating Now
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </section> */}

      {/* Features Section - New Layout */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-6'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl md:text-5xl font-bold text-slate-800 mb-4'>
              Why Choose TokenForge?
            </h2>
            <p className='text-xl text-slate-600 max-w-2xl mx-auto'>
              Built for professionals who demand excellence in token creation and management
            </p>
          </div>
          
          <div className='grid md:grid-cols-3 gap-8 mb-20'>
            <div className='text-center p-8 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100'>
              <div className='w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg'>
                <Zap className='w-8 h-8 text-white' />
              </div>
              <h3 className='text-xl font-bold text-slate-800 mb-4'>Lightning Fast</h3>
              <p className='text-slate-600'>Deploy tokens in seconds with our optimized smart contracts and streamlined process.</p>
            </div>
            
            <div className='text-center p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100'>
              <div className='w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg'>
                <Lock className='w-8 h-8 text-white' />
              </div>
              <h3 className='text-xl font-bold text-slate-800 mb-4'>Enterprise Security</h3>
              <p className='text-slate-600'>Bank-grade security with audited contracts and multi-layer protection for your assets.</p>
            </div>
            
            <div className='text-center p-8 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100'>
              <div className='w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg'>
                <Brain className='w-8 h-8 text-white' />
              </div>
              <h3 className='text-xl font-bold text-slate-800 mb-4'>AI-Powered</h3>
              <p className='text-slate-600'>Intelligent tokenomics and automated management powered by advanced AI algorithms.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Token Marketplace Section - New Layout */}
      <section className='py-20 bg-gradient-to-br from-slate-50 to-emerald-50/30'>
        <div className='container mx-auto px-6'>
          <div className='text-center mb-16'>
            <div className='inline-flex items-center px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-6'>
              <span className='w-2 h-2 bg-emerald-500 rounded-full mr-2'></span>
              Live Marketplace
            </div>
            <h2 className='text-4xl md:text-5xl font-bold text-slate-800 mb-4'>
              Discover Amazing Tokens
            </h2>
            <p className='text-xl text-slate-600 max-w-2xl mx-auto'>
              Explore tokens created by our community and discover the next big thing in the Aptos ecosystem
            </p>
          </div>
          
          <div className='max-w-7xl mx-auto'>
            <TokenForgeCard tokens={tokens as any[]} />
          </div>
          
          <div className='text-center mt-12'>
            <Link href='/create-token'>
              <Button size='lg' className='bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-8 py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300'>
                Create Your Token
                <ArrowRight className='w-5 h-5 ml-2' />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      
    </div>
  );
}
