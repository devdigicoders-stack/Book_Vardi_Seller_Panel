import React, { useState } from 'react';
import { 
  Store, 
  Lock, 
  Mail, 
  UserCheck, 
  AlertCircle, 
  ArrowRight, 
  Sparkles,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Phone,
  X,
  Loader2
} from 'lucide-react';
import { useSellerData } from '../context/SellerDataContext';
import { sendPhoneOtpApi } from '../utils/api';
import SellerRegistrationModal from './SellerRegistrationModal';

export default function SellerLogin() {
  const { loginSellerByPhone } = useSellerData();
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [mobileOtp, setMobileOtp] = useState('');
  const [receivedOtp, setReceivedOtp] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Top-center rectangular error toast notification state
  const [topCenterError, setTopCenterError] = useState(null);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setTopCenterError(null);

    const cleanPhone = (phone || '').replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length < 8) {
      setTopCenterError('Please enter a valid seller mobile phone number.');
      return;
    }

    setLoading(true);
    try {
      const res = await sendPhoneOtpApi(cleanPhone);
      if (!res || res.success === false) {
        setTopCenterError(res?.message || `No seller account found with mobile number +91 ${cleanPhone.slice(-10)}. Please register as a new seller first.`);
        return;
      }
      setOtpSent(true);
      if (res.otp) {
        setReceivedOtp(String(res.otp));
        setMobileOtp(String(res.otp));
      } else {
        setReceivedOtp('');
        setMobileOtp('');
      }
    } catch (err) {
      setTopCenterError(err.message || 'Failed to send login OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtpAndLogin = async (e) => {
    e.preventDefault();
    setTopCenterError(null);

    if (!mobileOtp || mobileOtp.trim().length < 4) {
      setTopCenterError('Please enter the 6-digit OTP verification code.');
      return;
    }

    setLoading(true);
    try {
      const result = await loginSellerByPhone(phone, mobileOtp.trim());
      if (!result || !result.success) {
        setTopCenterError(result?.message || 'Invalid or expired OTP code. Please enter the correct OTP sent to your phone.');
      }
    } catch (err) {
      setTopCenterError(err.message || 'OTP verification failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-950 via-brand-teal to-teal-900 flex items-center justify-center p-4 selection:bg-brand-yellow/30 selection:text-brand-yellow relative overflow-hidden">
      
      {/* Top Center Rectangular Error Toast Notification Card */}
      {topCenterError && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 max-w-lg w-full px-4 animate-in fade-in slide-in-from-top-4">
          <div className="bg-rose-950 text-white p-4 rounded-2xl shadow-2xl border-2 border-rose-500 flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <AlertCircle size={22} className="text-rose-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-extrabold text-sm text-rose-200">Seller Authorization Denied</h4>
                <p className="text-xs text-rose-300 mt-0.5 leading-snug">{topCenterError}</p>
              </div>
            </div>
            <button 
              onClick={() => setTopCenterError(null)} 
              className="text-rose-400 hover:text-white p-1 cursor-pointer transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Ambient glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand-yellow/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-brand-pink/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full relative z-10">
        
        {/* Card */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl border border-white/20 backdrop-blur-md">
          
          {/* Header */}
          <div className="text-center space-y-2 mb-6">
            <div className="flex justify-center">
              <img
                src="/logo.png"
                alt="Book Vardi"
                className="h-16 w-auto object-contain bg-white p-1.5 rounded-2xl shadow-md border border-gray-100"
              />
            </div>
            
            <div className="pt-2">
              <h1 className="font-display text-2xl font-black tracking-tight text-gray-900">
                BOOK<span className="text-brand-yellow">VARDI</span>
              </h1>
              <span className="inline-block px-3 py-0.5 rounded-full text-[10px] font-extrabold bg-teal-50 text-teal-800 border border-teal-200 uppercase tracking-widest mt-1">
                Merchant & Seller Portal
              </span>
            </div>
            
            <p className="text-xs text-gray-500 max-w-xs mx-auto">
              Login via registered mobile phone number to manage store catalog, orders & payouts.
            </p>
          </div>

          {/* Form */}
          {!otpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Registered Seller Mobile Phone Number *
                </label>
                <div className="relative">
                  <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="tel"
                    required
                    disabled={loading}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (topCenterError) setTopCenterError(null);
                    }}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-brand-yellow outline-hidden transition-all bg-gray-50/50 focus:bg-white font-mono disabled:opacity-60"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-3 px-4 rounded-xl bg-brand-teal hover:bg-brand-teal-light text-white font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin text-brand-yellow" />
                    <span>Sending Login Phone OTP...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck size={16} className="text-brand-yellow" />
                    <span>Send Login Phone OTP</span>
                    <ArrowRight size={14} />
                  </>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtpAndLogin} className="space-y-4">
              <div className="bg-teal-50 p-4 rounded-2xl border border-teal-100 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-teal-950 text-xs">Enter Mobile OTP</span>
                  <span className="text-[10px] text-teal-700 font-bold bg-teal-100/80 px-2 py-0.5 rounded-md">
                    SMS Sent via DLT
                  </span>
                </div>
                <p className="text-[11px] text-teal-700">
                  Verification OTP dispatched to <strong>+91 {phone}</strong>
                </p>

                {receivedOtp && (
                  <div className="bg-amber-100/90 border border-amber-300 rounded-xl p-3 flex items-center justify-between shadow-xs animate-in fade-in">
                    <div className="flex items-center gap-2">
                      <Sparkles size={16} className="text-amber-700 shrink-0" />
                      <div>
                        <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wide block">Your Verification OTP</span>
                        <span className="font-mono font-black text-base text-amber-950 tracking-widest">{receivedOtp}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMobileOtp(receivedOtp)}
                      className="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-[11px] rounded-lg transition-colors cursor-pointer"
                    >
                      Fill OTP
                    </button>
                  </div>
                )}

                <input
                  type="text"
                  maxLength={6}
                  required
                  disabled={loading}
                  value={mobileOtp}
                  onChange={(e) => setMobileOtp(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-teal-200 text-center font-mono tracking-widest text-base font-bold focus:ring-2 focus:ring-brand-yellow outline-hidden bg-white disabled:opacity-60"
                  placeholder="Enter 4-digit OTP"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => setOtpSent(false)}
                  className="w-1/3 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs cursor-pointer disabled:opacity-60"
                >
                  Change Phone
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-2/3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Verifying OTP...</span>
                    </>
                  ) : (
                    <>
                      <span>Verify OTP & Sign In</span>
                      <CheckCircle2 size={16} />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* Registration Section */}
          <div className="mt-6 pt-5 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-600 font-medium">
              Don't have a seller account yet?{' '}
              <button
                type="button"
                onClick={() => setIsRegisterOpen(true)}
                className="font-extrabold text-brand-teal hover:text-brand-pink underline underline-offset-4 cursor-pointer transition-colors"
              >
                Register here
              </button>
            </p>
          </div>

        </div>

      </div>

      {/* 12-Step Seller Registration Modal */}
      <SellerRegistrationModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
      />
    </div>
  );
}
