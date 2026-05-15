from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from docx import Document
import os

class Generator:
    def __init__(self, font_path: str = None):
        self.font_path = font_path or "fonts/hind.ttf" # Example path
        self.font_name = "HindiFont"
        
        # Try to register Hindi font if it exists
        if os.path.exists(self.font_path):
            pdfmetrics.registerFont(TTFont(self.font_name, self.font_path))
        else:
            self.font_name = "Helvetica" # Fallback

    def generate_pdf(self, data: dict, output_path: str):
        print(f"DEBUG: Starting PDF generation for {output_path}")
        try:
            c = canvas.Canvas(output_path, pagesize=A4)
            width, height = A4
            
            c.setFont(self.font_name, 16)
            c.drawCentredString(width/2, height - 60, "नियुक्ति आदेश")
            
            c.setFont(self.font_name, 11)
            y_position = height - 100
            margin = 70
            line_height = 18
            
            # Header Info
            c.drawString(margin, y_position, f"अनुक्रमांक : {data.get('serial_no', '')}")
            y_position -= line_height
            c.drawString(margin, y_position, f"श्री/कु०/श्रीमती : {data.get('name', '')}")
            y_position -= line_height
            c.drawString(margin, y_position, f"पुत्र/पुत्री/पत्नी : {data.get('father_husband_name', '')}")
            y_position -= line_height
            c.drawString(margin, y_position, f"पता : {data.get('address', '')}")
            y_position -= 30

            # Body Paragraphs
            paragraphs = [
                f"1- आपको पुलिस अधिनियम 1861 (अधिनियम संख्या 5, 1861) की धारा 2 एवं उत्तर प्रदेश पुलिस कम्प्यूटर कर्मचारी वर्ग सेवा नियमावली (अराजपत्रित) 2011 के अन्तर्गत उत्तर प्रदेश पुलिस कम्प्यूटर केन्द्र, लखनऊ में सीधी भर्ती में उत्तर प्रदेश पुलिस भर्ती एवं प्रोन्नति बोर्ड लखनऊ द्वारा सम्पादित की गयी लिखित परीक्षा एवं कम्प्यूटर टंकण परीक्षा में अन्तिम रूप से चयनित होने पर कम्प्यूटर आपरेटर ग्रेड-ए के पद पर वेतनमान 5200-20200, (ग्रेड पे रू0 2400) वेतन मैट्रिक्स लेवल-4 पर अस्थाई रूप से नियुक्त किया जाता है। कार्यभार ग्रहण करने की तिथि से दो वर्ष तक आप परिवीक्षाधीन रहेंगे। आपकी नियुक्ति प्रथमतः उ0प्र0 पुलिस तकनीकी सेवायें मुख्यालय, लखनऊ में की जाती है।",
                "2- नियुक्ति स्थान पर कार्यभार ग्रहण करने हेतु किसी प्रकार का यात्रा भत्ता देय नहीं होगा और न ही कार्यभार ग्रहण काल मिलेगा।",
                "3- यह नियुक्ति पूर्ण रूपेण अस्थाई है।",
                "4- यदि शैक्षिक प्रमाण-पत्रों एवं पूर्ववृत्त सत्यापन में कोई विपरीत तथ्य प्रकाश में आते हैं, तो यह नियुक्ति निरस्त करते हुए नियमानुसार वैधानिक कार्यवाही की जा सकती है। ऐसी दशा में आप किसी क्षतिपूर्ति आदि के लिए दावेदार नहीं होंगे।",
                "5- यदि आप किसी अन्य विभाग में कार्यरत है और वहॉ से नियमानुसार कार्यमुक्त/पूर्ववर्ती विभाग की सेवायें छोड़कर पुलिस विभाग में योगदान देते हैं, तो आपको अपने पूर्व विभाग से अदेयता/अनापत्ति प्रमाण-पत्र को कार्यभार ग्रहण करने से पूर्व प्रस्तुत करना होगा।",
                "6- चयनित अभ्यर्थी की ज्येष्ठता उत्तर प्रदेश पुलिस भर्ती एवं प्रोन्नति बोर्ड लखनऊ द्वारा घोषित परीक्षा परिणाम के आधार पर जारी अन्तिम वरिष्ठता सूची के अनुसार होगी।",
                f"7- आप दिनाँक-{data.get('date', 'XX.XX.XXXX')} को उ0प्र0 पुलिस तकनीकी सेवायें मुख्यालय, पुलिस मुख्यालय (सिग्नेचर बिल्डिंग) लखनऊ में कार्यभार ग्रहण करने हेतु उपस्थित हो । यदि आप नियत समय के अन्दर अपनी नियुक्ति हेतु बिना किसी औचित्य के उपस्थित नहीं होते हैं तो यह समझा जायेगा कि आप उपरोक्त सेवा हेतु इच्छुक नहीं है, और आपका चयन स्वतः निरस्त मानते हुए अनुमोदन सूची में से नाम काट दिया जायेगा, जिसके लिए आप स्वयं उत्तरदायी होंगे।"
            ]

            for para in paragraphs:
                # Simple text wrapping logic
                words = para.split()
                line = ""
                for word in words:
                    if c.stringWidth(line + " " + word, self.font_name, 11) < (width - 2 * margin):
                        line += (" " if line else "") + word
                    else:
                        c.drawString(margin, y_position, line)
                        y_position -= line_height
                        line = word
                c.drawString(margin, y_position, line)
                y_position -= (line_height + 5)
                
                if y_position < 100: # Simple page break check
                    c.showPage()
                    c.setFont(self.font_name, 11)
                    y_position = height - 60

            # Footer
            y_position -= 40
            c.drawCentredString(width - 150, y_position, "( XYZ )")
            y_position -= line_height
            c.drawCentredString(width - 150, y_position, "उ0प्र0 पुलिस कम्प्यूटर केन्द्र, लखनऊ।")
            
            c.save()
            print(f"DEBUG: PDF saved successfully at {output_path}")
        except Exception as e:
            print(f"DEBUG ERROR in generate_pdf: {str(e)}")
            raise e

    def generate_docx(self, data: dict, output_path: str):
        print(f"DEBUG: Starting DOCX generation for {output_path}")
        try:
            doc = Document()
            
            title = doc.add_heading('नियुक्ति आदेश', 0)
            title.alignment = 1 # Center
            
            doc.add_paragraph(f"अनुक्रमांक : {data.get('serial_no', '')}")
            doc.add_paragraph(f"श्री/कु०/श्रीमती : {data.get('name', '')}")
            doc.add_paragraph(f"पुत्र/पुत्री/पत्नी : {data.get('father_husband_name', '')}")
            doc.add_paragraph(f"पता : {data.get('address', '')}")
            doc.add_paragraph("")

            paragraphs = [
                f"1- आपको पुलिस अधिनियम 1861 (अधिनियम संख्या 5, 1861) की धारा 2 एवं उत्तर प्रदेश पुलिस कम्प्यूटर कर्मचारी वर्ग सेवा नियमावली (अराजपत्रित) 2011 के अन्तर्गत उत्तर प्रदेश पुलिस कम्प्यूटर केन्द्र, लखनऊ में सीधी भर्ती में उत्तर प्रदेश पुलिस भर्ती एवं प्रोन्नति बोर्ड लखनऊ द्वारा सम्पादित की गयी लिखित परीक्षा एवं कम्प्यूटर टंकण परीक्षा में अन्तिम रूप से चयनित होने पर कम्प्यूटर आपरेटर ग्रेड-ए के पद पर वेतनमान 5200-20200, (ग्रेड पे रू0 2400) वेतन मैट्रिक्स लेवल-4 पर अस्थाई रूप से नियुक्त किया जाता है। कार्यभार ग्रहण करने की तिथि से दो वर्ष तक आप परिवीक्षाधीन रहेंगे। आपकी नियुक्ति प्रथमतः उ0प्र0 पुलिस तकनीकी सेवायें मुख्यालय, लखनऊ में की जाती है।",
                "2- नियुक्ति स्थान पर कार्यभार ग्रहण करने हेतु किसी प्रकार का यात्रा भत्ता देय नहीं होगा और न ही कार्यभार ग्रहण काल मिलेगा।",
                "3- यह नियुक्ति पूर्ण रूपेण अस्थाई है।",
                "4- यदि शैक्षिक प्रमाण-पत्रों एवं पूर्ववृत्त सत्यापन में कोई विपरीत तथ्य प्रकाश में आते हैं, तो यह नियुक्ति निरस्त करते हुए नियमानुसार वैधानिक कार्यवाही की जा सकती है। ऐसी दशा में आप किसी क्षतिपूर्ति आदि के लिए दावेदार नहीं होंगे।",
                "5- यदि आप किसी अन्य विभाग में कार्यरत है और वहॉ से नियमानुसार कार्यमुक्त/पूर्ववर्ती विभाग की सेवायें छोड़कर पुलिस विभाग में योगदान देते हैं, तो आपको अपने पूर्व विभाग से अदेयता/अनापत्ति प्रमाण-पत्र को कार्यभार ग्रहण करने से पूर्व प्रस्तुत करना होगा।",
                "6- चयनित अभ्यर्थी की ज्येष्ठता उत्तर प्रदेश पुलिस भर्ती एवं प्रोन्नति बोर्ड लखनऊ द्वारा घोषित परीक्षा परिणाम के आधार पर जारी अन्तिम वरिष्ठता सूची के अनुसार होगी।",
                f"7- आप दिनाँक-{data.get('date', 'XX.XX.XXXX')} को उ0प्र0 पुलिस तकनीकी सेवायें मुख्यालय, पुलिस मुख्यालय (सिग्नेचर बिल्डिंग) लखनऊ में कार्यभार ग्रहण करने हेतु उपस्थित हो । यदि आप नियत समय के अन्दर अपनी नियुक्ति हेतु बिना किसी औचित्य के उपस्थित नहीं होते हैं तो यह समझा जायेगा कि आप उपरोक्त सेवा हेतु इच्छुक नहीं है, और आपका चयन स्वतः निरस्त मानते हुए अनुमोदन सूची में से नाम काट दिया जायेगा, जिसके लिए आप स्वयं उत्तरदायी होंगे।"
            ]

            for para_text in paragraphs:
                p = doc.add_paragraph(para_text)
                p.paragraph_format.space_after = 10

            footer = doc.add_paragraph("\n\n( XYZ )")
            footer.alignment = 2 # Right
            footer2 = doc.add_paragraph("उ0प्र0 पुलिस कम्प्यूटर केन्द्र, लखनऊ।")
            footer2.alignment = 2
            
            doc.save(output_path)
            print(f"DEBUG: DOCX saved successfully at {output_path}")
        except Exception as e:
            print(f"DEBUG ERROR in generate_docx: {str(e)}")
            raise e    c.drawCentredString(width - 150, y_position, "उ0प्र0 पुलिस कम्प्यूटर केन्द्र, लखनऊ।")
        
        c.save()

    def generate_docx(self, data: dict, output_path: str):
        doc = Document()
        
        title = doc.add_heading('नियुक्ति आदेश', 0)
        title.alignment = 1 # Center
        
        doc.add_paragraph(f"अनुक्रमांक : {data.get('serial_no', '')}")
        doc.add_paragraph(f"श्री/कु०/श्रीमती : {data.get('name', '')}")
        doc.add_paragraph(f"पुत्र/पुत्री/पत्नी : {data.get('father_husband_name', '')}")
        doc.add_paragraph(f"पता : {data.get('address', '')}")
        doc.add_paragraph("")

        paragraphs = [
            f"1- आपको पुलिस अधिनियम 1861 (अधिनियम संख्या 5, 1861) की धारा 2 एवं उत्तर प्रदेश पुलिस कम्प्यूटर कर्मचारी वर्ग सेवा नियमावली (अराजपत्रित) 2011 के अन्तर्गत उत्तर प्रदेश पुलिस कम्प्यूटर केन्द्र, लखनऊ में सीधी भर्ती में उत्तर प्रदेश पुलिस भर्ती एवं प्रोन्नति बोर्ड लखनऊ द्वारा सम्पादित की गयी लिखित परीक्षा एवं कम्प्यूटर टंकण परीक्षा में अन्तिम रूप से चयनित होने पर कम्प्यूटर आपरेटर ग्रेड-ए के पद पर वेतनमान 5200-20200, (ग्रेड पे रू0 2400) वेतन मैट्रिक्स लेवल-4 पर अस्थाई रूप से नियुक्त किया जाता है। कार्यभार ग्रहण करने की तिथि से दो वर्ष तक आप परिवीक्षाधीन रहेंगे। आपकी नियुक्ति प्रथमतः उ0प्र0 पुलिस तकनीकी सेवायें मुख्यालय, लखनऊ में की जाती है।",
            "2- नियुक्ति स्थान पर कार्यभार ग्रहण करने हेतु किसी प्रकार का यात्रा भत्ता देय नहीं होगा और न ही कार्यभार ग्रहण काल मिलेगा।",
            "3- यह नियुक्ति पूर्ण रूपेण अस्थाई है।",
            "4- यदि शैक्षिक प्रमाण-पत्रों एवं पूर्ववृत्त सत्यापन में कोई विपरीत तथ्य प्रकाश में आते हैं, तो यह नियुक्ति निरस्त करते हुए नियमानुसार वैधानिक कार्यवाही की जा सकती है। ऐसी दशा में आप किसी क्षतिपूर्ति आदि के लिए दावेदार नहीं होंगे।",
            "5- यदि आप किसी अन्य विभाग में कार्यरत है और वहॉ से नियमानुसार कार्यमुक्त/पूर्ववर्ती विभाग की सेवायें छोड़कर पुलिस विभाग में योगदान देते हैं, तो आपको अपने पूर्व विभाग से अदेयता/अनापत्ति प्रमाण-पत्र को कार्यभार ग्रहण करने से पूर्व प्रस्तुत करना होगा।",
            "6- चयनित अभ्यर्थी की ज्येष्ठता उत्तर प्रदेश पुलिस भर्ती एवं प्रोन्नति बोर्ड लखनऊ द्वारा घोषित परीक्षा परिणाम के आधार पर जारी अन्तिम वरिष्ठता सूची के अनुसार होगी।",
            f"7- आप दिनाँक-{data.get('date', 'XX.XX.XXXX')} को उ0प्र0 पुलिस तकनीकी सेवायें मुख्यालय, पुलिस मुख्यालय (सिग्नेचर बिल्डिंग) लखनऊ में कार्यभार ग्रहण करने हेतु उपस्थित हो। यदि आप नियत समय के अन्दर अपनी नियुक्ति हेतु बिना किसी औचित्य के उपस्थित नहीं होते हैं तो यह समझा जायेगा कि आप उपरोक्त सेवा हेतु इच्छुक नहीं है, और आपका चयन स्वतः निरस्त मानते हुए अनुमोदन सूची में से नाम काट दिया जायेगा, जिसके लिए आप स्वयं उत्तरदायी होंगे।"
        ]

        for para_text in paragraphs:
            p = doc.add_paragraph(para_text)
            p.paragraph_format.space_after = 10

        footer = doc.add_paragraph("\n\n( XYZ )")
        footer.alignment = 2 # Right
        footer2 = doc.add_paragraph("उ0प्र0 पुलिस कम्प्यूटर केन्द्र, लखनऊ।")
        footer2.alignment = 2
        
        doc.save(output_path)
