const express = require('express');
const multer = require('multer');
const nodemailer = require('nodemailer');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// =============================================================
// 🔒 आपकी डिटेल्स यहाँ पूरी तरह सुरक्षित और सेट हैं
// =============================================================
const MY_GMAIL = "vs8463797@gmail.com";          
const MY_APP_PASSWORD = "mqcfoidrxzfeqhcr";      
// =============================================================

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: MY_GMAIL,
        pass: MY_APP_PASSWORD
    }
});

app.post('/verify-payment', upload.single('paymentFile'), (req, res) => {
    const { 
        candidateName, relativeName, selectedPlan, jobType, 
        mobileNumber, fullAddress, district, state, pincode, landmark, utrNumber 
    } = req.body;
    
    const file = req.file;

    if (!file) {
        return res.status(400).send('<h3>Error: कृपया पेमेंट स्क्रीनशॉट अपलोड करें।</h3>');
    }

    const mailOptions = {
        from: MY_GMAIL,
        to: MY_GMAIL,
        subject: `🔔 New Job Application: ${candidateName}`,
        text: `नमस्ते एडमिन,
        
वेबसाइट पर एक नया वर्क-फ्रॉम-होम आवेदन आया है। विवरण नीचे दिया गया है:

[कैंडिडेट की जानकारी]
👤 नाम: ${candidateName}
👨‍👩‍👦 पिता/पति का नाम: ${relativeName}
📱 मोबाइल नंबर (WhatsApp): ${mobileNumber}

[प्रोजेक्ट की जानकारी]
📚 चुना गया प्लान: ${selectedPlan}
💼 जॉब का प्रकार: ${jobType}

[शिपिंग एड्रेस]
📍 पता: ${fullAddress}
🏙️ जिला: ${district}
🇮🇳 राज्य: ${state}
📌 पिनकोड: ${pincode}
🏢 लैंडमार्क: ${landmark}

[पेमेंट वेरिफिकेशन]
🔢 UTR / ट्रांजैक्शन संख्या: ${utrNumber}

कृपया स्क्रीनशॉट नीचे अटैचमेंट में जांचें।`,
        attachments: [
            {
                filename: file.originalname,
                content: file.buffer
            }
        ]
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error("Gmail Transmit Error: ", error);
            return res.status(500).send('<h3>सर्वर एरर: डेटा सेंड नहीं हो पाया।</h3>');
        }
        
        res.send(`
            <div style="text-align: center; margin-top: 80px; font-family: sans-serif;">
                <h1 style="color: #28a745; font-size: 40px;">✅ आवेदन सफल रहा!</h1>
                <p style="font-size: 18px; color: #555;">आपका नाम, UTR कोड और पता सुरक्षित रूप से पंजीकृत कर लिया गया है।</p>
                <p style="color: #777;">हमारी समीक्षा टीम अगले 2 घंटे में आपके नंबर पर संपर्क करेगी।</p>
                <br>
                <a href="/" style="background: #1a73e8; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block;">← वापस जाएं</a>
            </div>
        `);
    });
});

const PORT = process.env.PORT || 3026;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});

