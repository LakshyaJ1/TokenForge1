"use client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Upload } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import useImgApi from "../../hooks/useImgApi";
import { supabase } from "../../services/supabase";
import { useWallet } from "@aptos-labs/wallet-adapter-react"
import { useNotification } from "@/hooks/useNotification"
import TransactionPopup from "./TransactionPopup"
import { BtnLoader } from "@/components/Loader"
import { Textarea } from "@/components/ui/textarea"


export const init = {
  name: "",
  symbol: "",
  decimals: 6,
  iconUrl: "",
  projectUrl: "",
  mintFee: null,
  initialSupply: "",
  description: "",
};

export default function TokenCreationForm() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState(init)
    const [showTransactionPopup, setShowTransactionPopup] = useState(false);
  const { connected } = useWallet();
    const { showMessage } = useNotification();
  const [errors, setErrors] = useState({
    name: "",
    symbol: "",
    projectUrl: "",
    iconUrl: '',
    description: "",
    initialSupply: "",
  });

  const [imagePreview, setImagePreview] = useState('')
  const { apiFn ,loading:imgLoading} = useImgApi();

  const handleImageChange = async (event:any) => {
    const file = event.target.files[0];

    const result = await apiFn({
      file: file,
    });
    if (result?.response) {
      setFormData((data:any) => ({ ...data, iconUrl: result.response }));
      setImagePreview(result?.response);
    } else if (result?.error) {
      console.log(result.error);
      return;
    }
  };

  const validateForm = () => {
    let valid = true;
    let newErrors:any = {};

    if (!formData.name) {
      newErrors.name = "Token name is required";
      valid = false;
    }
    if (!formData.symbol) {
      newErrors.symbol = "Token symbol is required";
      valid = false;
    }

    if (!formData.iconUrl) {
      newErrors.iconUrl = "Image is required";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };



   const handleSubmit = async (e:any) => {
     e.preventDefault();
     console.log(formData);
     try {
       if (!connected) {
         showMessage({
           type: "error",
           value: "Connect the wallet to create token",
         });
         return;
       }
       if (!validateForm()) return;

       setLoading(true);
       const { data: fetchData, error: fetchDataError } = await supabase
         .from("tokens")
         .select("*")
         .eq("name", formData?.name);
       console.log(fetchData);
       if (fetchDataError) {
         setErrors((errors) => ({
           ...errors,
           name: "Error verifying the token name",
         }));
         setLoading(false);
         return;
       }
       if (fetchData.length) {
         setLoading(false);
         setErrors((errors) => ({
           ...errors,
           name: "Token Name should be unique",
         }));
         return;
       }

       setShowTransactionPopup(true);
     } catch (error) {
       console.log("Error inserting data:", error);
     }
   };

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30'>
      {/* Background Pattern */}
      <div
        className='absolute inset-0 bg-[url("data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%2316a34a%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")] opacity-40'
      ></div>
      <div className='container max-w-4xl mx-auto pt-24 pb-16 px-6 relative z-10'>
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

          <div className='text-center space-y-4 mb-12'>
            <div className='inline-flex items-center px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-6'>
              <span className='w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse'></span>
              Token Creation Platform
            </div>
            <h1 className='text-4xl md:text-6xl font-bold'>
              <span className='text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600'>
                Craft Your
              </span>
              <br />
              <span className='text-slate-800'>Digital Token</span>
            </h1>
            <p className='text-xl text-slate-600 max-w-2xl mx-auto'>
              Create professional tokens on Aptos with our advanced token creation platform. 
              Deploy, manage, and trade with enterprise-grade security.
            </p>
          </div>

        <div className='bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-slate-200/50 p-8'>
          <form onSubmit={handleSubmit} className='space-y-8'>
            <div className='grid md:grid-cols-2 gap-8'>
              <div className='space-y-2'>
                <Label
                  htmlFor='tokenName'
                  className='text-sm font-semibold text-slate-700 uppercase tracking-wide'
                >
                  Token Name
                </Label>
                <Input
                  id='tokenName'
                  placeholder='e.g. My Awesome Token'
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className='h-12 border-2 border-slate-200 focus:border-emerald-500 rounded-xl'
                  required
                />
                {errors.name && (
                  <p className='text-red-500 text-sm font-medium'>{errors.name}</p>
                )}
              </div>

              <div className='space-y-2'>
                <Label
                  htmlFor='tokenSymbol'
                  className='text-sm font-semibold text-slate-700 uppercase tracking-wide'
                >
                  Token Symbol
                </Label>
                <Input
                  id='tokenSymbol'
                  placeholder='e.g. MAT'
                  value={formData.symbol}
                  onChange={(e) =>
                    setFormData({ ...formData, symbol: e.target.value })
                  }
                  className='h-12 border-2 border-slate-200 focus:border-emerald-500 rounded-xl'
                  required
                />
              </div>
            </div>

            <div className='grid md:grid-cols-2 gap-8'>
              <div className='space-y-2'>
                <Label
                  htmlFor='projectUrl'
                  className='text-sm font-semibold text-slate-700 uppercase tracking-wide'
                >
                  Project URL
                </Label>
                <Input
                  id='projectUrl'
                  placeholder='https://yourproject.com'
                  type='url'
                  value={formData.projectUrl}
                  onChange={(e) =>
                    setFormData({ ...formData, projectUrl: e.target.value })
                  }
                  className='h-12 border-2 border-slate-200 focus:border-emerald-500 rounded-xl'
                />
              </div>

              <div className='space-y-2'>
                <Label
                  htmlFor='tokenImage'
                  className='text-sm font-semibold text-slate-700 uppercase tracking-wide'
                >
                  Token Image
                </Label>
                <input
                  id='tokenImage'
                  type='file'
                  accept='image/*'
                  className='hidden'
                  onChange={handleImageChange}
                />
                <label
                  htmlFor='tokenImage'
                  className='flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-2xl p-8 cursor-pointer hover:border-emerald-500 hover:bg-emerald-50/50 transition-all duration-300'
                >
                  {imagePreview ? (
                    <img
                      src={
                        typeof formData?.iconUrl === "string"
                          ? formData?.iconUrl
                          : "/placeholder.svg"
                      }
                      alt='Token preview'
                      className='w-20 h-20 object-cover rounded-2xl mb-4 shadow-lg'
                    />
                  ) : (
                    <div className='w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center mb-4 shadow-lg'>
                      {imgLoading ? (
                        <BtnLoader />
                      ) : (
                        <Upload className='h-8 w-8 text-emerald-600' />
                      )}
                    </div>
                  )}
                  <span className='text-sm font-medium text-slate-600'>
                    {imagePreview ? "Change image" : "Upload token image"}
                  </span>
                </label>
              </div>
            </div>

            <div className='space-y-2'>
              <Label
                htmlFor='description'
                className='text-sm font-semibold text-slate-700 uppercase tracking-wide'
              >
                Description
              </Label>
              <Textarea
                id='description'
                className='resize-none h-24 border-2 border-slate-200 focus:border-emerald-500 rounded-xl'
                placeholder='Describe your token and its purpose...'
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              />
            </div>

            <div className='space-y-2'>
              <Label
                htmlFor='initialSupply'
                className='text-sm font-semibold text-slate-700 uppercase tracking-wide'
              >
                Total Supply
              </Label>
              <Input
                id='initialSupply'
                placeholder='e.g. 1000000'
                type='number'
                min='1'
                value={formData.initialSupply}
                onChange={(e) =>
                  setFormData({ ...formData, initialSupply: e.target.value })
                }
                className='h-12 border-2 border-slate-200 focus:border-emerald-500 rounded-xl'
                required
              />
            </div>

            <div className='flex flex-col sm:flex-row gap-4 pt-8'>
              <Button type='button' variant='outline' asChild className='flex-1 h-12 border-2 border-slate-300 hover:border-slate-400 rounded-xl'>
                <Link href='/'>Cancel</Link>
              </Button>
              <Button
                type='submit'
                className='flex-1 h-12 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl'
              >
                {loading ? <BtnLoader /> : "Create Token"}
              </Button>
            </div>
          </form>
        </div>
        </div>
      </div>

      {showTransactionPopup && (
        <TransactionPopup
          onClose={() => {
            setShowTransactionPopup(false);
            setLoading(false);
          }}
          createTokenParams={formData}
          setLoading={setLoading}
          setCreateTokenParams={setFormData}
        />
      )}
    </div>
  );
}

