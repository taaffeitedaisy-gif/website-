const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const WHATSAPP_NUMBER = '918105333004'; // your number
const CALLMEBOT_APIKEY = 'YOUR_API_KEY'; // get this from callmebot.com

app.post('/enquiry', async (req, res) => {
    const { name, email, phone, guests, date, eventType } = req.body;

    const message = 
`New Enquiry — Taaffeite Events

Name: ${name}
Event Type: ${eventType}
Email: ${email}
Contact: ${phone}
Guest Count: ${guests}
Event Date: ${date}`;

    try {
        const url = `https://api.callmebot.com/whatsapp.php?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}&apikey=${CALLMEBOT_APIKEY}`;
        await fetch(url);

        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false });
    }
});

app.listen(3000, () => console.log('Server running on port 3000'));