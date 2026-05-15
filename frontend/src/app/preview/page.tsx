"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FileDown, Printer, Settings, Loader2, CheckCircle, FileText } from 'lucide-react';
import axios from 'axios';

export default function PreviewPage() {
  const [mapping, setMapping] = useState<any>(null);
  const [fileId, setFileId] = useState<string>("");
  const [previewData, setPreviewData] = useState<any>(null);
  const [generating, setGenerating] = useState(false);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const map = localStorage.getItem('field_mapping');
    const upload = localStorage.getItem('upload_data');
    if (map && upload) {
      const parsedMap = JSON.parse(map);
      const parsedUpload = JSON.parse(upload);
      setMapping(parsedMap);
      setFileId(parsedUpload.file_id);
      
      // Map first record for preview
      const firstRecord = parsedUpload.preview[0];
      const mapped = Object.keys(parsedMap).reduce((acc: any, key) => {
        acc[key] = firstRecord[parsedMap[key]];
        return acc;
      }, {});
      setPreviewData(mapped);
    } else {
      router.push('/upload');
    }
  }, [router]);

  const handleGenerate = async (format: 'pdf' | 'docx' | 'zip') => {
    setGenerating(true);
    try {
      const response = await axios.post('/api/generate', {
        file_id: fileId,
        mapping: mapping,
        format: format
      });
      setSuccess(true);
      // Wait a bit then go to download center
      setTimeout(() => router.push('/download'), 2000);
    } catch (err) {
      alert("Generation failed");
    } finally {
      setGenerating(false);
    }
  };

  if (!previewData) return <div className="p-12 text-center">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gov-blue">पत्र प्रीव्यू</h1>
          <p className="text-slate-600">अंतिम रूप से जांचें और जनरेशन शुरू करें।</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => handleGenerate('excel')}
            disabled={generating}
            className="btn-gov flex items-center gap-2 bg-gov-saffron hover:bg-orange-700"
          >
            {generating ? <Loader2 className="animate-spin" /> : <FileText size={20} />}
            Excel Report
          </button>
          <button 
            onClick={() => handleGenerate('zip')}
            disabled={generating}
            className="btn-gov flex items-center gap-2 bg-gov-green hover:bg-green-700"
          >
            {generating ? <Loader2 className="animate-spin" /> : <FileDown size={20} />}
            Bulk Generate (ZIP)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2">
          <div className="bg-white p-12 shadow-2xl rounded-sm border border-slate-200 min-h-[800px] font-serif relative overflow-hidden">
            {/* Watermark */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none rotate-[-45deg] text-8xl font-bold">
              PREVIEW
            </div>

            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold border-b-2 border-black inline-block pb-1">नियुक्ति आदेश</h2>
            </div>

            <div className="space-y-1 mb-8 text-sm">
              <p><strong>अनुक्रमांक :</strong> {previewData.serial_no}</p>
              <p><strong>श्री/कु०/श्रीमती :</strong> {previewData.name}</p>
              <p><strong>पुत्र/पुत्री/पत्नी :</strong> {previewData.father_husband_name}</p>
              <p><strong>पता :</strong> {previewData.address}</p>
            </div>

            <div className="space-y-4 text-xs leading-relaxed text-justify">
              <p>
                1- आपको पुलिस अधिनियम 1861 (अधिनियम संख्या 5, 1861) की धारा 2 एवं उत्तर प्रदेश पुलिस कम्प्यूटर कर्मचारी वर्ग सेवा नियमावली (अराजपत्रित)2011 के अन्तर्गत उत्तर प्रदेश पुलिस कम्प्यूटर केन्द्र, लखनऊ में सीधी भर्ती में उत्तर प्रदेश पुलिस भर्ती एवं प्रोन्नति बोर्ड लखनऊ द्वारा सम्पादित की गयी लिखित परीक्षा एवं कम्प्यूटर टंकण परीक्षा में अन्तिम रूप से चयनित होने पर कम्प्यूटर आपरेटर ग्रेड-ए के पद पर वेतनमान 5200-20200, (ग्रेड पे रू0 2400) वेतन मैट्रिक्स लेवल-4 पर अस्थाई रूप से नियुक्त किया जाता है। कार्यभार ग्रहण करने की तिथि से दो वर्ष तक आप परिवीक्षाधीन रहेंगे। आपकी नियुक्ति प्रथमतः उ0प्र0 पुलिस तकनीकी सेवायें मुख्यालय, लखनऊ में की जाती है।
              </p>
              <p>
                2- नियुक्ति स्थान पर कार्यभार ग्रहण करने हेतु किसी प्रकार का यात्रा भत्ता देय नहीं होगा और न ही कार्यभार ग्रहण काल मिलेगा।
              </p>
              <p>
                3- यह नियुक्ति पूर्ण रूपेण अस्थाई है।
              </p>
              <p>
                4- यदि शैक्षिक प्रमाण-पत्रों एवं पूर्ववृत्त सत्यापन में कोई विपरीत तथ्य प्रकाश में आते हैं, तो यह नियुक्ति निरस्त करते हुए नियमानुसार वैधानिक कार्यवाही की जा सकती है। ऐसी दशा में आप किसी क्षतिपूर्ति आदि के लिए दावेदार नहीं होंगे।
              </p>
              <p>
                5- यदि आप किसी अन्य विभाग में कार्यरत है और वहॉ से नियमानुसार कार्यमुक्त/पूर्ववर्ती विभाग की सेवायें छोड़कर पुलिस विभाग में योगदान देते हैं, तो आपको अपने पूर्व विभाग से अदेयता/अनापत्ति प्रमाण-पत्र को कार्यभार ग्रहण करने से पूर्व प्रस्तुत करना होगा।
              </p>
              <p>
                6- चयनित अभ्यर्थी की ज्येष्ठता उत्तर प्रदेश पुलिस भर्ती एवं प्रोन्नति बोर्ड लखनऊ द्वारा घोषित परीक्षा परिणाम के आधार पर जारी अन्तिम वरिष्ठता सूची के अनुसार होगी।
              </p>
              <p>
                7- आप दिनाँक-<strong>{previewData.date || 'XX.XX.XXXX'}</strong> को उ0प्र0 पुलिस तकनीकी सेवायें मुख्यालय,पुलिस मुख्यालय(सिग्नेचर बिल्डिंग) लखनऊ में कार्यभार ग्रहण करने हेतु उपस्थित हो । यदि आप नियत समय के अन्दर अपनी नियुक्ति हेतु बिना किसी औचित्य के उपस्थित नहीं होते हैं तो यह समझा जायेगा कि आप उपरोक्त सेवा हेतु इच्छुक नहीं है, और आपका चयन स्वतः निरस्त मानते हुए अनुमोदन सूची में से नाम काट दिया जायेगा, जिसके लिए आप स्वयं उत्तरदायी होंगे।
              </p>
            </div>

            <div className="mt-16 text-right">
              <div className="inline-block text-center mr-8">
                <p className="font-bold">( XYZ )</p>
                <p className="text-xs">उ0प्र0 पुलिस कम्प्यूटर केन्द्र, लखनऊ।</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card-gov">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Settings size={20} className="text-gov-blue" />
              क्विक सेटिंग्स
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">डिजिटल हस्ताक्षर जोड़ें</span>
                <input type="checkbox" className="w-5 h-5 accent-gov-blue" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">QR कोड जनरेट करें</span>
                <input type="checkbox" className="w-5 h-5 accent-gov-blue" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">हिंदी फॉन्ट स्टैंडर्डाइजेशन</span>
                <input type="checkbox" defaultChecked className="w-5 h-5 accent-gov-blue" />
              </div>
            </div>
          </div>

          <div className="card-gov bg-gov-blue text-white">
            <h3 className="font-bold text-lg mb-2">एकल डाउनलोड</h3>
            <p className="text-xs text-slate-300 mb-4">केवल इस अभ्यर्थी का पत्र डाउनलोड करें।</p>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => handleGenerate('pdf')}
                className="bg-white/10 hover:bg-white/20 p-2 rounded text-sm font-bold transition-all"
              >
                PDF Format
              </button>
              <button 
                onClick={() => handleGenerate('docx')}
                className="bg-white/10 hover:bg-white/20 p-2 rounded text-sm font-bold transition-all"
              >
                DOCX Format
              </button>
            </div>
          </div>

          {success && (
            <div className="bg-green-500 text-white p-4 rounded-xl flex items-center gap-3 animate-bounce">
              <CheckCircle size={24} />
              <div className="font-bold">सफलतापूर्वक जनरेट किया गया!</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
