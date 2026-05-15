import { 
  Users, 
  FileCheck, 
  Clock, 
  TrendingUp, 
  ArrowRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const stats = [
    { label: 'कुल जनरेटेड पत्र', value: '1,284', icon: FileCheck, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'सक्रिय अभ्यर्थी', value: '452', icon: Users, color: 'text-orange-600', bg: 'bg-orange-100' },
    { label: 'पेंडिंग वेरफिकेशन', value: '12', icon: Clock, color: 'text-red-600', bg: 'bg-red-100' },
    { label: 'सफलता दर', value: '99.2%', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-100' },
  ];

  return (
    <div className="space-y-10">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gov-blue">नमस्ते, एडमिन</h1>
          <p className="text-slate-600">आज आप 452 अभ्यर्थियों के नियुक्ति पत्र जनरेट कर सकते हैं।</p>
        </div>
        <Link href="/upload" className="btn-gov flex items-center gap-2">
          नया बैच शुरू करें
          <ArrowRight size={20} />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="card-gov flex items-center gap-6">
              <div className={`w-14 h-14 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center`}>
                <Icon size={28} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 card-gov">
          <h3 className="font-bold text-lg mb-6">हालिया गतिविधियां</h3>
          <div className="space-y-6">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex items-center justify-between border-b border-slate-100 pb-4 last:border-0">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                    <FileCheck size={18} className="text-slate-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">बैच #4829 जनरेट किया गया</p>
                    <p className="text-xs text-slate-500">शिक्षा विभाग • 120 पत्र • 2 मिनट पहले</p>
                  </div>
                </div>
                <button className="text-gov-blue text-sm font-bold hover:underline">विवरण</button>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="card-gov bg-gradient-to-br from-gov-blue to-gov-navy text-white relative overflow-hidden">
            <Zap size={80} className="absolute -right-4 -bottom-4 opacity-10" />
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <ShieldCheck size={20} />
              AI असिस्टेंट
            </h3>
            <p className="text-sm text-slate-300 mb-6">
              AI ने आपके पिछले बैच में 4 डुप्लीकेट रिकॉर्ड और 12 गलत पते पकड़े हैं। 
            </p>
            <button className="w-full py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-bold transition-all border border-white/20">
              रिपोर्ट देखें
            </button>
          </div>
          
          <div className="card-gov border-l-4 border-l-gov-saffron">
            <h3 className="font-bold text-slate-800 mb-2 italic">जरूरी सूचना</h3>
            <p className="text-sm text-slate-600">
              कृपया डिजिटल सिग्नेचर सर्टिफिकेट (DSC) अपडेट करें, यह 3 दिन में एक्सपायर हो रहा है।
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
