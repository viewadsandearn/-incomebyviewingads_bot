document.addEventListener('DOMContentLoaded', function () {
    const tg = window.Telegram.WebApp;
    tg.ready();

    const userIdElement = document.getElementById('userId');
    const balanceElement = document.getElementById('balance');
    const adsTodayElement = document.getElementById('adsToday');
    const totalAdsElement = document.getElementById('totalAds');
    const watchAdBtn = document.getElementById('watchAdBtn');
    const referralLinkElement = document.getElementById('referralLink');
    const copyRefLinkBtn = document.getElementById('copyRefLinkBtn');
    const withdrawBtn = document.getElementById('withdrawBtn');

    let userData = null;

    // ১. ব্যবহারকারীর তথ্য লোড করা
    if (tg.initDataUnsafe?.user) {
        userData = tg.initDataUnsafe.user;
        userIdElement.textContent = userData.id;

        // আপনার ব্যাকএন্ড থেকে ব্যবহারকারীর ডেটা লোড করার জন্য একটি ফাংশন কল করতে হবে
        // loadUserDataFromServer(userData.id);

        // রেফারেল লিঙ্ক তৈরি করা
        const botUsername = 'incomebyviewingads_bot'; // আপনার বট ইউজারনেম
        const referralLink = `https://t.me/${botUsername}?start=${userData.id}`;
        referralLinkElement.value = referralLink;
    } else {
        userIdElement.textContent = "ব্যবহারকারী সনাক্ত করা যায়নি";
        watchAdBtn.disabled = true;
    }

    // ২. বিজ্ঞাপন দেখার বোতামে ক্লিক করলে
    watchAdBtn.addEventListener('click', () => {
        // এখানে Monetag বিজ্ঞাপন দেখানোর কোড রান করবে।
        // Monetag SDK নিজে থেকেই বিজ্ঞাপন দেখাবে যখন উপযুক্ত সময় হবে।
        // বিজ্ঞাপন সফলভাবে দেখার পর Monetag SDK থেকে কলব্যাক পাওয়া গেলে পয়েন্ট বাড়াতে হবে।
        // আপাতত, আমরা একটি সিমুলেশন করছি:
        console.log("বিজ্ঞাপন দেখার অনুরোধ করা হয়েছে...");
        tg.showPopup({
            title: 'বিজ্ঞাপন',
            message: 'বিজ্ঞাপন লোড হচ্ছে... দেখা শেষ হলে আপনি পয়েন্ট পাবেন।',
            buttons: [{ type: 'ok', text: 'ঠিক আছে' }]
        });
        
        // বিজ্ঞাপন সফল হলে এই ফাংশনটি কল করতে হবে (Monetag API অনুযায়ী)
        // onAdWatchedSuccessfully(); 
    });

    // ৩. রেফারেল লিঙ্ক কপি করা
    copyRefLinkBtn.addEventListener('click', () => {
        referralLinkElement.select();
        document.execCommand('copy');
        tg.showAlert('রেফারেল লিঙ্ক কপি করা হয়েছে!');
    });

    // ৪. টাকা তোলার বোতাম
    withdrawBtn.addEventListener('click', () => {
        tg.showPopup({
            title: 'টাকা তুলুন',
            message: 'এই ফিচারটি শীঘ্রই আসছে। আপনার পয়েন্ট সুরক্ষিত আছে।',
            buttons: [{ type: 'ok', text: 'ধন্যবাদ' }]
        });
    });

    // সিমুলেশন: বিজ্ঞাপন দেখার পর ব্যবহারকারীর পয়েন্ট বাড়ানো
    // নোট: বাস্তবে এই ফাংশনটি Monetag-এর কলব্যাক থেকে কল করতে হবে
    function onAdWatchedSuccessfully() {
        // এখানে ব্যাকএন্ডে একটি রিকোয়েস্ট পাঠাতে হবে যে ব্যবহারকারী একটি বিজ্ঞাপন দেখেছে।
        // POST /ad-watched  { userId: userData.id }
        
        // সফলভাবে ব্যাকএন্ডে ডেটা আপডেট হলে ফ্রন্টএন্ড আপডেট হবে
        let currentBalance = parseInt(balanceElement.textContent);
        let currentTotalAds = parseInt(totalAdsElement.textContent);
        
        balanceElement.textContent = currentBalance + 10; // প্রতিটি বিজ্ঞাপনের জন্য ১০ পয়েন্ট
        totalAdsElement.textContent = currentTotalAds + 1;
        
        tg.HapticFeedback.notificationOccurred('success');
        tg.showAlert('আপনি ১০ পয়েন্ট পেয়েছেন!');
    }

    // ব্যাকএন্ড থেকে ডেটা লোড করার একটি উদাহরণ
    function loadUserDataFromServer(userId) {
        // fetch(`https://your-backend-url.com/user/${userId}`)
        //     .then(response => response.json())
        //     .then(data => {
        //         balanceElement.textContent = data.balance;
        //         totalAdsElement.textContent = data.totalAds;
        //         adsTodayElement.textContent = data.adsToday;
        //     })
        //     .catch(err => console.error("Failed to load user data:", err));
    }
    
    // ডেমো ডেটা দিয়ে দেখানো হলো
     loadDemoData();
     function loadDemoData(){
         balanceElement.textContent = 120;
         totalAdsElement.textContent = 12;
         adsTodayElement.textContent = 3;
     }

});