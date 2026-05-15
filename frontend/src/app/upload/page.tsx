"use client";
import { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const onDrop = (acceptedFiles: File[]) => {
    setFile(acceptedFiles[0]);
    setError(null);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'text/csv': ['.csv'],
      'application/pdf': ['.pdf']
    },
    multiple: false
  });

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post('/api/upload', formData);
      localStorage.setItem('upload_data', JSON.stringify(response.data));
      router.push('/mapping');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Upload failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gov-blue mb-2">डाटा अपलोड करें</h1>
          <p className="text-slate-600">Excel (.xlsx), CSV या PDF फाइल अपलोड करें जिसमें अभ्यर्थियों का विवरण हो।</p>
        </div>
        <a 
          href="/static/sample_template.xlsx" 
          download 
          className="text-sm font-bold text-gov-blue hover:underline flex items-center gap-1 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm"
        >
          <FileText size={16} />
          सैंपल फाइल डाउनलोड करें
        </a>
      </div>

      <div className="card-gov space-y-6">
        <div 
          {...getRootProps()} 
          className={`border-2 border-dashed rounded-xl p-12 text-center transition-all cursor-pointer ${
            isDragActive ? 'border-gov-saffron bg-gov-saffron/5' : 'border-slate-300 hover:border-gov-blue bg-slate-50'
          }`}
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md text-gov-blue">
              <Upload size={32} />
            </div>
            {file ? (
              <div className="text-gov-green flex items-center gap-2 font-medium text-lg">
                <CheckCircle size={20} />
                {file.name}
              </div>
            ) : (
              <div>
                <p className="text-lg font-semibold text-slate-700">ड्रैग एंड ड्रॉप करें या फाइल चुनें</p>
                <p className="text-sm text-slate-500 mt-1">अधिकतम फाइल साइज: 10MB</p>
              </div>
            )}
          </div>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-center gap-3 border border-red-100">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        <div className="flex justify-end pt-4">
          <button 
            onClick={handleUpload}
            disabled={!file || loading}
            className={`btn-gov flex items-center gap-2 ${(!file || loading) ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {loading ? <Loader2 className="animate-spin" /> : <Upload size={20} />}
            अपलोड और प्रोसेस करें
          </button>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4">
            <FileText size={20} />
          </div>
          <h3 className="font-bold text-slate-800 mb-2">Excel/CSV सपोर्ट</h3>
          <p className="text-sm text-slate-600">सभी मानक कॉलम जैसे नाम, पद, विभाग आदि को ऑटो-डिटेक्ट किया जाता है।</p>
        </div>
        <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mb-4">
            <Upload size={20} />
          </div>
          <h3 className="font-bold text-slate-800 mb-2">PDF OCR</h3>
          <p className="text-sm text-slate-600">स्कैन किए गए PDF से भी AI के माध्यम से डाटा निकाला जा सकता है।</p>
        </div>
        <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-4">
            <CheckCircle size={20} />
          </div>
          <h3 className="font-bold text-slate-800 mb-2">स्मार्ट मैपिंग</h3>
          <p className="text-sm text-slate-600">कॉलम के नामों को AI ऑटोमैटिकली सही फील्ड्स से मैप कर देता है।</p>
        </div>
      </div>
    </div>
  );
}
