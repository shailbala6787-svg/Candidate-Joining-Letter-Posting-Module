"use client";
import { useState } from 'react';
import { Save, Upload, Type, Image as ImageIcon, PenTool, Layout } from 'lucide-react';

export default function AdminPanel() {
  const [template, setTemplate] = useState(`नियुक्ति आदेश

अनुक्रमांक : {serial_no}
श्री/कु०/श्रीमती : {name}
पुत्र/पुत्री/पत्नी : {father_husband_name}
पता : {address}

1- आपको पुलिस अधिनियम 1861 (अधिनियम संख्या 5, 1861) की धारा 2 एवं उत्तर प्रदेश पुलिस कम्प्यूटर कर्मचारी वर्ग सेवा नियमावली (अराजपत्रित) 2011 के अन्तर्गत उत्तर प्रदेश पुलिस कम्प्यूटर केन्द्र, लखनऊ में सीधी भर्ती में उत्तर प्रदेश पुलिस भर्ती एवं प्रोन्नति बोर्ड लखनऊ द्वारा सम्पादित की गयी लिखित परीक्षा एवं कम्प्यूटर टंकण परीक्षा में अन्तिम रूप से चयनित होने पर कम्प्यूटर आपरेटर ग्रेड-ए के पद पर वेतनमान 5200-20200, (ग्रेड पे रू0 2400) वेतन मैट्रिक्स लेवल-4 पर अस्थाई रूप से नियुक्त किया जाता है। कार्यभार ग्रहण करने की तिथि से दो वर्ष तक आप परिवीक्षाधीन रहेंगे। आपकी नियुक्ति प्रथमतः उ0प्र0 पुलिस तकनीकी सेवायें मुख्यालय, लखनऊ में की जाती है।

2- नियुक्ति स्थान पर कार्यभार ग्रहण करने हेतु किसी प्रकार का यात्रा भत्ता देय नहीं होगा और न ही कार्यभार ग्रहण काल मिलेगा। 

3- यह नियुक्ति पूर्ण रूपेण अस्थाई है।

4- यदि शैक्षिक प्रमाण-पत्रों एवं पूर्ववृत्त सत्यापन में कोई विपरीत तथ्य प्रकाश में आते हैं, तो यह नियुक्ति निरस्त करते हुए नियमानुसार वैधानिक कार्यवाही की जा सकती है। ऐसी दशा में आप किसी क्षतिपूर्ति आदि के लिए दावेदार नहीं होंगे।

5- यदि आप किसी अन्य विभाग में कार्यरत है और वहॉ से नियमानुसार कार्यमुक्त/पूर्ववर्ती विभाग की सेवायें छोड़कर पुलिस विभाग में योगदान देते हैं, तो आपको अपने पूर्व विभाग से अदेयता/अनापत्ति प्रमाण-पत्र को कार्यभार ग्रहण करने से पूर्व प्रस्तुत करना होगा।

6- चयनित अभ्यर्थी की ज्येष्ठता उत्तर प्रदेश पुलिस भर्ती एवं प्रोन्नति बोर्ड लखनऊ द्वारा घोषित परीक्षा परिणाम के आधार पर जारी अन्तिम वरिष्ठता सूची के अनुसार होगी।

7- आप दिनाँक-{date} को उ0प्र0 पुलिस तकनीकी सेवायें मुख्यालय, पुलिस मुख्यालय (सिग्नेचर बिल्डिंग) लखनऊ में कार्यभार ग्रहण करने हेतु उपस्थित हो। यदि आप नियत समय के अन्दर अपनी नियुक्ति हेतु बिना किसी औचित्य के उपस्थित नहीं होते हैं तो यह समझा जायेगा कि आप उपरोक्त सेवा हेतु इच्छुक नहीं है, और आपका चयन स्वतः निरस्त मानते हुए अनुमोदन सूची में से नाम काट दिया जायेगा, जिसके लिए आप स्वयं उत्तरदायी होंगे।

( XYZ )
उ0प्र0 पुलिस कम्प्यूटर केन्द्र, लखनऊ।`);

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gov-blue">एडमिन पैनल</h1>
          <p className="text-slate-600">सिस्टम सेटिंग्स और टेम्पलेट कॉन्फ़िगरेशन।</p>
        </div>
        <button className="btn-gov flex items-center gap-2">
          <Save size={20} />
          सेटिंग्स सुरक्षित करें
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="card-gov">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Type size={20} className="text-gov-blue" />
              नियुक्ति पत्र टेम्पलेट (हिंदी)
            </h3>
            <div className="bg-slate-50 p-4 rounded-lg mb-4">
              <p className="text-xs text-slate-500 font-bold mb-2">उपलब्ध वैरियेबल्स:</p>
              <div className="flex flex-wrap gap-2">
                {['{name}', '{serial_no}', '{department}', '{designation}', '{date}', '{address}'].map(v => (
                  <code key={v} className="bg-white px-2 py-1 rounded border text-xs text-gov-blue font-bold">{v}</code>
                ))}
              </div>
            </div>
            <textarea 
              className="w-full h-[500px] p-6 rounded-lg border border-slate-200 font-serif leading-relaxed outline-none focus:ring-2 focus:ring-gov-blue"
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="card-gov">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <ImageIcon size={20} className="text-gov-blue" />
              ब्रांडिंग और लोगो
            </h3>
            <div className="space-y-4">
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:bg-slate-50 transition-all cursor-pointer">
                <Upload size={24} className="mx-auto text-slate-400 mb-2" />
                <p className="text-xs font-bold text-slate-600 uppercase">मुख्य लोगो अपलोड करें</p>
              </div>
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:bg-slate-50 transition-all cursor-pointer">
                <Upload size={24} className="mx-auto text-slate-400 mb-2" />
                <p className="text-xs font-bold text-slate-600 uppercase">डिजिटल हस्ताक्षर अपलोड करें</p>
              </div>
            </div>
          </div>

          <div className="card-gov">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Layout size={20} className="text-gov-blue" />
              पेज लेआउट सेटिंग्स
            </h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between">
                <span>वॉटरमार्क दिखाएं</span>
                <input type="checkbox" defaultChecked className="w-4 h-4" />
              </div>
              <div className="flex items-center justify-between">
                <span>QR कोड शामिल करें</span>
                <input type="checkbox" className="w-4 h-4" />
              </div>
              <div className="flex items-center justify-between">
                <span>हेडर/फुटर एक्टिव करें</span>
                <input type="checkbox" defaultChecked className="w-4 h-4" />
              </div>
            </div>
          </div>

          <div className="bg-gov-saffron/10 border border-gov-saffron/20 p-6 rounded-xl">
            <div className="flex items-center gap-2 text-gov-gold mb-2">
              <PenTool size={20} />
              <h4 className="font-bold">एडिटर टिप</h4>
            </div>
            <p className="text-xs text-gov-gold leading-relaxed">
              टेम्पलेट में वैरियेबल्स का उपयोग सही तरीके से करें। गलत स्पेलिंग से डाटा मैपिंग में समस्या आ सकती है।
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
