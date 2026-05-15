"use client";
import { useState, useEffect } from 'react';
import { Download, FileText, CheckCircle, Search, Filter, Trash2, Loader2 } from 'lucide-react';
import axios from 'axios';

export default function DownloadCenter() {
  const [searchTerm, setSearchTerm] = useState("");
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFiles = async () => {
      try {
        const res = await axios.get('/api/letters');
        // Flat map the batch files for display
        const allFiles: any[] = [];
        res.data.forEach((batch: any) => {
          batch.files.forEach((filename: string) => {
            allFiles.push({
              name: filename,
              batch_id: batch.batch_id,
              date: new Date(parseInt(batch.timestamp.split('-')[0]) || Date.now()).toLocaleString(),
              count: batch.total_records
            });
          });
        });
        setFiles(allFiles.reverse());
      } catch (err) {
        console.error("Failed to fetch files");
      } finally {
        setLoading(false);
      }
    };
    fetchFiles();
  }, []);

  const handleDownload = (filename: string) => {
    const url = `/api/download/${filename}`;
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredFiles = files.filter(f => 
    f.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    f.batch_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gov-blue mb-2">डाउनलोड सेंटर</h1>
          <p className="text-slate-600">आपके द्वारा जनरेट किए गए सभी पत्र यहाँ सुरक्षित हैं।</p>
        </div>
      </div>

      <div className="card-gov mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="नाम या बैच आईडी से खोजें..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-gov-blue"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 font-medium">
            <Filter size={18} />
            फ़िल्टर
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center p-12"><Loader2 className="animate-spin text-gov-blue" size={40} /></div>
      ) : (
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-4 font-bold text-slate-700">फाइल का नाम</th>
                <th className="p-4 font-bold text-slate-700">रिकॉर्ड्स</th>
                <th className="p-4 font-bold text-slate-700">दिनांक</th>
                <th className="p-4 font-bold text-slate-700 text-right">एक्शन</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredFiles.map((file, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 flex items-center gap-3">
                    <div className={`p-2 rounded ${
                      file.name.endsWith('zip') ? 'bg-orange-100 text-orange-600' : 
                      file.name.endsWith('xlsx') ? 'bg-green-100 text-green-600' : 
                      'bg-blue-100 text-blue-600'
                    }`}>
                      <FileText size={20} />
                    </div>
                    <div>
                      <span className="font-semibold text-slate-800 block">{file.name}</span>
                      <span className="text-[10px] text-slate-400 uppercase font-bold">Batch: {file.batch_id.slice(0,8)}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="bg-slate-100 px-2 py-1 rounded text-xs font-bold text-slate-600">
                      {file.count} पत्र
                    </span>
                  </td>
                  <td className="p-4 text-sm text-slate-500">{file.date}</td>
                  <td className="p-4 text-right space-x-2">
                    <button 
                      onClick={() => handleDownload(file.name)}
                      className="p-2 text-gov-blue hover:bg-gov-blue/10 rounded-lg transition-all" 
                      title="Download"
                    >
                      <Download size={20} />
                    </button>
                    <button className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all" title="Delete">
                      <Trash2 size={20} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredFiles.length === 0 && (
                <tr><td colSpan={4} className="p-12 text-center text-slate-400">कोई फाइल नहीं मिली</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-8 flex justify-center">
        <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
          <CheckCircle size={16} />
          सभी जनरेटेड फाइल्स 30 दिनों के बाद ऑटो-डिलीट कर दी जाती हैं।
        </div>
      </div>
    </div>
  );
}
