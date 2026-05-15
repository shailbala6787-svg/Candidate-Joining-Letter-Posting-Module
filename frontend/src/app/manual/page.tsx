"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, User, FileText, Calendar, MapPin, Phone, Briefcase, Building, Loader2 } from 'lucide-react';
import axios from 'axios';

export default function ManualEntryPage() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    serial_no: '',
    name: '',
    father_husband_name: '',
    address: '',
    district: '',
    mobile: '',
    designation: 'कम्प्यूटर आपरेटर ग्रेड-ए',
    department: 'उ0प्र0 पुलिस तकनीकी सेवायें मुख्यालय',
    date: new Date().toLocaleDateString('en-GB').split('/').join('.')
  });
  const router = useRouter();

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('/api/generate-single', data);
      alert("नियुक्ति पत्र सफलतापूर्वक जनरेट किया गया!");
      router.push('/download');
    } catch (err) {
      alert("Generation failed. Please check the form data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gov-blue mb-2">मैनुअल डेटा एंट्री</h1>
        <p className="text-slate-600">एकल नियुक्ति पत्र जनरेट करने के लिए विवरण भरें।</p>
      </div>

      <form onSubmit={handleGenerate} className="card-gov space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <FileText size={16} className="text-gov-blue" />
              अनुक्रमांक (Roll Number)
            </label>
            <input 
              required
              className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-gov-blue outline-none"
              value={data.serial_no}
              onChange={(e) => setData({...data, serial_no: e.target.value})}
              placeholder="e.g. 1455418"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <User size={16} className="text-gov-blue" />
              अभ्यर्थी का नाम (Candidate Name)
            </label>
            <input 
              required
              className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-gov-blue outline-none"
              value={data.name}
              onChange={(e) => setData({...data, name: e.target.value})}
              placeholder="e.g. राहुल कुमार"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <User size={16} className="text-gov-blue" />
              पिता/पति का नाम
            </label>
            <input 
              required
              className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-gov-blue outline-none"
              value={data.father_husband_name}
              onChange={(e) => setData({...data, father_husband_name: e.target.value})}
              placeholder="e.g. श्री सुरेश प्रसाद"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <Calendar size={16} className="text-gov-blue" />
              दिनांक (Date)
            </label>
            <input 
              required
              className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-gov-blue outline-none"
              value={data.date}
              onChange={(e) => setData({...data, date: e.target.value})}
              placeholder="e.g. 15.05.2026"
            />
          </div>

          <div className="md:col-span-2 space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <MapPin size={16} className="text-gov-blue" />
              पूरा पता (Full Address)
            </label>
            <textarea 
              required
              rows={3}
              className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-gov-blue outline-none"
              value={data.address}
              onChange={(e) => setData({...data, address: e.target.value})}
              placeholder="ग्राम, पोस्ट, थाना, तहसील, जिला..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <MapPin size={16} className="text-gov-blue" />
              जिला (District)
            </label>
            <input 
              required
              className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-gov-blue outline-none"
              value={data.district}
              onChange={(e) => setData({...data, district: e.target.value})}
              placeholder="e.g. लखनऊ"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <Phone size={16} className="text-gov-blue" />
              मोबाइल नंबर
            </label>
            <input 
              className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-gov-blue outline-none"
              value={data.mobile}
              onChange={(e) => setData({...data, mobile: e.target.value})}
              placeholder="e.g. 9876543210"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <Briefcase size={16} className="text-gov-blue" />
              पदनाम (Designation)
            </label>
            <input 
              className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-gov-blue outline-none"
              value={data.designation}
              onChange={(e) => setData({...data, designation: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <Building size={16} className="text-gov-blue" />
              विभाग (Department)
            </label>
            <input 
              className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-gov-blue outline-none"
              value={data.department}
              onChange={(e) => setData({...data, department: e.target.value})}
            />
          </div>
        </div>

        <div className="pt-6 border-t flex justify-end">
          <button 
            type="submit"
            disabled={loading}
            className="btn-gov flex items-center gap-2 px-8 py-3"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Save size={20} />}
            जनरेट करें और सेव करें
          </button>
        </div>
      </form>
    </div>
  );
}
