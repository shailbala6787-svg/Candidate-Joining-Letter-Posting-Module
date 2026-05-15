"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, ShieldCheck, ArrowRight, Loader2, KeyRound } from 'lucide-react';
import axios from 'axios';

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1); // 1: Email, 2: OTP
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await axios.post('/api/auth/register', { email });
      setStep(2);
    } catch (err: any) {
      setError(err.response?.data?.detail || "OTP भेजना विफल रहा।");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await axios.post('/api/auth/verify', { email, otp });
      localStorage.setItem('auth_token', res.data.token);
      router.push('/');
    } catch (err: any) {
      setError(err.response?.data?.detail || "अमान्य OTP।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-gov-blue rounded-3xl mx-auto flex items-center justify-center shadow-xl mb-6">
            <ShieldCheck size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gov-blue">नियुक्ति पोर्टल</h1>
          <p className="text-slate-500 mt-2">सुरक्षित लॉगिन के लिए अपना ईमेल दर्ज करें।</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
          {step === 1 ? (
            <form onSubmit={handleSendOTP} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">ईमेल एड्रेस</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input 
                    type="email" 
                    required
                    placeholder="example@gov.in"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-gov-blue"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
              
              {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

              <button 
                type="submit" 
                disabled={loading}
                className="w-full btn-gov py-3 flex items-center justify-center gap-2 text-lg"
              >
                {loading ? <Loader2 className="animate-spin" /> : <ArrowRight size={20} />}
                OTP प्राप्त करें
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOTP} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">वेरिफिकेशन कोड (OTP)</label>
                <div className="relative">
                  <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input 
                    type="text" 
                    required
                    maxLength={6}
                    placeholder="000000"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-gov-blue tracking-[0.5em] font-bold text-center"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                  />
                </div>
                <p className="text-xs text-slate-500 mt-2">हमने {email} पर 6-अंकों का कोड भेजा है।</p>
              </div>

              {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

              <button 
                type="submit" 
                disabled={loading}
                className="w-full btn-gov py-3 flex items-center justify-center gap-2 text-lg bg-gov-green hover:bg-green-700"
              >
                {loading ? <Loader2 className="animate-spin" /> : <ShieldCheck size={20} />}
                लॉगिन करें
              </button>
              
              <button 
                type="button"
                onClick={() => setStep(1)}
                className="w-full text-sm text-slate-500 hover:text-gov-blue font-medium"
              >
                ईमेल बदलें
              </button>
            </form>
          )}
        </div>

        <div className="mt-8 text-center text-xs text-slate-400">
          सूचना: यह पोर्टल केवल अधिकृत सरकारी अधिकारियों के लिए है।<br/>
          © 2026 भर्ती विभाग
        </div>
      </div>
    </div>
  );
}
