// ==========================================================================
// 📺 FZ EARN - অফিসিয়াল ADSGRAM বিজ্ঞাপন সিস্টেম
// ==========================================================================

const DAILY_AD_LIMIT = 10;   // দিনে সর্বোচ্চ ১০টি বিজ্ঞাপন
const AD_REWARD_TAKA = 5;    // প্রতি বিজ্ঞাপনে ৫ টাকা পুরস্কার
const ADSGRAM_BLOCK_ID = "63907"; // ✅ আপনার অফিশিয়াল Adsgram Block ID

// Adsgram-এর অফিশিয়াল স্ক্রিপ্ট স্বয়ংক্রিয়ভাবে লোড করা
(function loadAdsgramSDK() {
  if (!window.Adsgram) {
    const script = document.createElement("script");
    script.src = "https://sad.adsgram.ai/js/sad.min.js";
    script.async = true;
    document.head.appendChild(script);
  }
})();

// আজকের বিজ্ঞাপনের হিসাব বের করা
let adsLeft = (typeof getDaily === "function") ? getDaily("fz_ads", DAILY_AD_LIMIT) : DAILY_AD_LIMIT;

// ১০-এর বেশি সংখ্যা যেন কোনো অবস্থাতেই না দেখায়
if (adsLeft > DAILY_AD_LIMIT || typeof adsLeft !== "number") {
  adsLeft = DAILY_AD_LIMIT;
  if (typeof setDaily === "function") setDaily("fz_ads", adsLeft);
}

// স্ক্রিনে দেখানো
const adsLeftEl = document.getElementById("adsLeft");
if (adsLeftEl) adsLeftEl.innerText = adsLeft;

let isAdLoading = false;

// বিজ্ঞাপন দেখার মূল ফাংশন
function watchAd() {
  if (isAdLoading) return;

  // লিমিট চেক
  if (adsLeft <= 0) {
    return notify("⏳ আজকের " + DAILY_AD_LIMIT + "টি বিজ্ঞাপন শেষ! আগামীকাল আবার দেখুন।");
  }

  // Adsgram SDK চেক
  if (!window.Adsgram) {
    return notify("⚠️ বিজ্ঞাপন লোড হচ্ছে, ২ সেকেন্ড পর আবার চেষ্টা করুন...");
  }

  const btn = document.getElementById("adBtn");
  if (btn) btn.innerText = "বিজ্ঞাপন লোড হচ্ছে...";
  isAdLoading = true;

  try {
    // আপনার ৬৩৯০৭ ব্লকে ভিডিও কল করা
    const AdController = window.Adsgram.init({ blockId: ADSGRAM_BLOCK_ID });

    AdController.show()
      .then((result) => {
        // ✅ ব্যবহারকারী সফলভাবে পুরো বিজ্ঞাপন দেখেছে
        isAdLoading = false;
        if (btn) btn.innerText = "বিজ্ঞাপন দেখুন (+৳" + AD_REWARD_TAKA + " টাকা)";
        rewardUser();
      })
      .catch((result) => {
        // ❌ ব্যবহারকারী আগেই কেটে দিয়েছে বা কোনো নেটওয়ার্ক সমস্যা হয়েছে
        isAdLoading = false;
        if (btn) btn.innerText = "বিজ্ঞাপন দেখুন (+৳" + AD_REWARD_TAKA + " টাকা)";
        
        if (result && result.error) {
          notify("⚠️ বর্তমানে কোনো বিজ্ঞাপন পাওয়া যায়নি, একটু পর চেষ্টা করুন।");
        } else {
          notify("❌ আপনি পুরো ভিডিও দেখেননি! তাই কোনো রিওয়ার্ড যোগ হয়নি।");
        }
      });

  } catch (error) {
    isAdLoading = false;
    if (btn) btn.innerText = "বিজ্ঞাপন দেখুন (+৳" + AD_REWARD_TAKA + " টাকা)";
    notify("⚠️ বিজ্ঞাপন চালু করতে সমস্যা হচ্ছে, একটু পর চেষ্টা করুন।");
  }
}

// সফলভাবে বিজ্ঞাপন দেখা শেষ হলে পুরস্কার দেওয়া
function rewardUser() {
  adsLeft -= 1;
  if (typeof setDaily === "function") setDaily("fz_ads", adsLeft);
  
  if (adsLeftEl) adsLeftEl.innerText = adsLeft;
  
  if (typeof addBal === "function") {
    addBal(AD_REWARD_TAKA);
  }
  
  notify("🎉 অভিনন্দন! আপনি সফলভাবে বিজ্ঞাপন দেখে +৳" + AD_REWARD_TAKA + " টাকা পেয়েছেন!");
}
