// ===== বিজ্ঞাপন সেটিংস =====
const DAILY_AD_LIMIT = 10;   // দিনে সর্বোচ্চ ১০টি বিজ্ঞাপন
const AD_REWARD_TAKA = 5;    // প্রতি বিজ্ঞাপনে ৫ টাকা
const AD_WAIT_SECONDS = 15;  // পুরো ১৫ সেকেন্ড দেখতে হবে

// মেমোরি থেকে ডেটা নেওয়া
let adsLeft = getDaily("fz_ads", DAILY_AD_LIMIT);

// ✅ ফিক্স: পুরোনো মেমোরিতে যদি ১০-এর বেশি (যেমন ১৪) থাকে, তবে সাথে সাথে ১০ বানিয়ে দেওয়া
if (adsLeft > DAILY_AD_LIMIT || typeof adsLeft !== "number") {
  adsLeft = DAILY_AD_LIMIT;
  setDaily("fz_ads", adsLeft);
}

// স্ক্রিনে দেখানো
const adsLeftEl = document.getElementById("adsLeft");
if (adsLeftEl) adsLeftEl.innerText = adsLeft;

let adTimer = null;
let timeLeft = 0;

function watchAd() {
  if (adsLeft <= 0) {
    return notify("⏳ আজকের " + DAILY_AD_LIMIT + "টি বিজ্ঞাপন শেষ! আগামীকাল আবার দেখুন।");
  }

  // ১৫ সেকেন্ডের কাউন্টডাউন শুরু
  timeLeft = AD_WAIT_SECONDS;
  showAdModal();
}

// বিজ্ঞাপন পপ-আপ স্ক্রিন
function showAdModal() {
  let modal = document.getElementById("adModalBox");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "adModalBox";
    modal.style = `
      position: fixed; top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(0,0,0,0.92); z-index: 99999;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      color: #fff; font-family: sans-serif; text-align: center; padding: 20px; box-sizing: border-box;
    `;
    document.body.appendChild(modal);
  }

  modal.style.display = "flex";
  updateModalContent();

  // ১৫ সেকেন্ড টাইমার
  adTimer = setInterval(() => {
    timeLeft--;
    if (timeLeft > 0) {
      updateModalContent();
    } else {
      clearInterval(adTimer);
      rewardUser();
    }
  }, 1000);
}

// পপ-আপ স্ক্রিনের লেখা
function updateModalContent() {
  const modal = document.getElementById("adModalBox");
  modal.innerHTML = `
    <div style="background:#1a1a2e; border: 2px solid #e94560; border-radius: 16px; padding: 25px; max-width: 320px; width: 100%;">
      <div style="font-size: 45px; margin-bottom: 10px;">📺</div>
      <h3 style="margin: 0 0 10px 0; color: #ffeb3b;">বিজ্ঞাপন চলছে...</h3>
      <p style="font-size: 14px; color: #ccc; margin-bottom: 15px;">পুরো ১৫ সেকেন্ড না দেখলে কোনো রিওয়ার্ড পাবেন না!</p>
      
      <div style="font-size: 28px; font-weight: bold; color: #00ffcc; margin: 15px 0;">
        ⏳ ${timeLeft} সেকেন্ড বাকি
      </div>

      <button onclick="skipAd()" style="
        background: #e94560; color: #fff; border: none; padding: 10px 20px;
        border-radius: 8px; font-weight: bold; cursor: pointer; margin-top: 10px;
      ">❌ বন্ধ করুন (Skip)</button>
    </div>
  `;
}

// স্কিপ করলে
function skipAd() {
  clearInterval(adTimer);
  document.getElementById("adModalBox").style.display = "none";
  notify("❌ আপনি পুরো ১৫ সেকেন্ড বিজ্ঞাপন দেখেননি! কোনো টাকা যোগ হয়নি।");
}

// রিওয়ার্ড দেওয়া
function rewardUser() {
  document.getElementById("adModalBox").style.display = "none";
  adsLeft -= 1;
  setDaily("fz_ads", adsLeft);
  
  if (adsLeftEl) adsLeftEl.innerText = adsLeft;
  
  addBal(AD_REWARD_TAKA);
  notify("🎉 অভিনন্দন! আপনি সফলভাবে বিজ্ঞাপন দেখে +৳" + AD_REWARD_TAKA + " টাকা পেয়েছেন!");
}
