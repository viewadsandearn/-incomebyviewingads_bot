const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// একটি সাধারণ ইন-মেমরি ডাটাবেস (বাস্তব অ্যাপের জন্য MongoDB বা PostgreSQL ব্যবহার করুন)
let users = {
    // উদাহরণ ডেটা: 'telegram_user_id': { balance: 120, totalAds: 12, adsToday: 3 }
    "7558717650": { balance: 500, totalAds: 50, adsToday: 5 } // আপনার আইডি দিয়ে উদাহরণ
};

// ব্যবহারকারীর তথ্য পাওয়ার জন্য API
app.get('/user/:userId', (req, res) => {
    const userId = req.params.userId;
    if (users[userId]) {
        res.json(users[userId]);
    } else {
        // নতুন ব্যবহারকারী হলে তৈরি করুন
        users[userId] = { balance: 0, totalAds: 0, adsToday: 0 };
        res.json(users[userId]);
    }
});

// বিজ্ঞাপন দেখার পর ডেটা আপডেট করার API
app.post('/ad-watched', (req, res) => {
    const { userId } = req.body;
    if (users[userId]) {
        users[userId].balance += 10; // প্রতি অ্যাডে ১০ পয়েন্ট
        users[userId].totalAds += 1;
        users[userId].adsToday += 1;
        res.status(200).json({ message: 'User data updated', data: users[userId] });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});