"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Check, AlertCircle, RefreshCcw } from 'lucide-react';

const REQUIRED_FIELDS = [
  { id: 'serial_no', label: 'अनुक्रमांक (Roll Number)' },
  { id: 'name', label: 'नाम (Name)' },
  { id: 'father_husband_name', label: 'पिता/पति का नाम' },
  { id: 'address', label: 'पता (Address)' },
  { id: 'district', label: 'जिला (District)' },
  { id: 'mobile', label: 'मोबाइल नंबर' },
  { id: 'designation', label: 'पदनाम (Designation)' },
  { id: 'department', label: 'विभाग (Department)' },
  { id: 'date', label: 'दिनांक (Date)' },
];

export default function MappingPage() {
  const [columns, setColumns] = useState<string[]>([]);
  const [mapping, setMapping] = useState<Record<string, string>>({});
  const [preview, setPreview] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const data = localStorage.getItem('upload_data');
    if (data) {
      const parsed = JSON.parse(data);
      setColumns(parsed.columns || []);
      setPreview(parsed.preview || []);
      
      // Initial auto-mapping (simplistic)
      const initialMapping: Record<string, string> = {};
      REQUIRED_FIELDS.forEach(field => {
        const match = parsed.columns?.find((col: string) => 
          col.toLowerCase().includes(field.id.replace('_', '')) || 
          (field.id === 'serial_no' && col.toLowerCase().includes('roll')) || 
          field.label.split(' ')[0].includes(col)
        );
        if (match) initialMapping[field.id] = match;
      });
      setMapping(initialMapping);
    } else {
      router.push('/upload');
    }
  }, [router]);

  const handleSaveMapping = () => {
    localStorage.setItem('field_mapping', JSON.stringify(mapping));
    router.push('/preview');
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gov-blue mb-2">फील्ड मैपिंग</h1>
          <p className="text-slate-600">सुनिश्चित करें कि आपकी फाइल के कॉलम सही फील्ड्स से जुड़े हैं।</p>
        </div>
        <button className="flex items-center gap-2 text-gov-blue font-semibold hover:underline">
          <RefreshCcw size={18} />
          AI री-स्कैन करें
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card-gov">
          <h3 className="font-bold text-lg mb-6 border-b pb-4">मैपिंग कॉन्फ़िगरेशन</h3>
          <div className="space-y-4">
            {REQUIRED_FIELDS.map((field) => (
              <div key={field.id} className="flex flex-col gap-1">
                <label className="text-sm font-bold text-slate-700">{field.label}</label>
                <select 
                  className="w-full p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-gov-blue outline-none"
                  value={mapping[field.id] || ''}
                  onChange={(e) => setMapping({...mapping, [field.id]: e.target.value})}
                >
                  <option value="">-- कॉलम चुनें --</option>
                  {columns.map(col => (
                    <option key={col} value={col}>{col}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <button 
              onClick={handleSaveMapping}
              className="btn-gov w-full flex items-center justify-center gap-2"
            >
              आगे बढ़ें (Preview)
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card-gov h-full">
            <h3 className="font-bold text-lg mb-4">डाटा प्रीव्यू</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 border-y">
                  <tr>
                    {columns.slice(0, 4).map(col => (
                      <th key={col} className="p-3 text-left font-bold text-slate-700">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {preview.map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50/50">
                      {columns.slice(0, 4).map(col => (
                        <td key={col} className="p-3 text-slate-600">{row[col]}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500 mt-4 italic">* केवल पहले 5 रिकॉर्ड दिखाए जा रहे हैं।</p>
          </div>
        </div>
      </div>
    </div>
  );
}
