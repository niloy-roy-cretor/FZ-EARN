// ===== লাকি স্পিন সেটিংস =====
const DAILY_SPIN_LIMIT = 1; // দিনে ১টি ফ্রি স্পিন
let isSpinning = false;
let currentRotation = 0;

// ৬টি সেগমেন্টের পুরস্কার তালিকা (চাকার সাথে মিল রেখে)
// ক্রমানুসারে: ৳২০, খালি, ৳৫, খালি, ৳১০, খালি
const prizes = [
  { name: "৳২০ টাকা", amount: 20 },
  { name: "খালি", amount: 0 },
  { name: "৳৫ টাকা", amount: 5 },
  { name: "খালি", amount: 0 },
  { name: "৳১০ টাকা", amount: 10 },
  { name: "খালি", amount: 0 }
];

// ✅ হোমপেজের বক্স স্বয়ংক্রিয়ভাবে আপডেট করার ফাংশন
function syncSpinHomeUI() {
  if (typeof getDaily !== "function") return;
  const left = getDaily("fz_spin", DAILY_SPIN_LIMIT);

  // হোমপেজের "লাকি স্পিন" কার্ড খুঁজে আপডেট করা
  const statCards = document.querySelectorAll(".stat-item-card");
  statCards.forEach(card => {
    if (card.innerText.includes("লাকি স্পিন")) {
      const valEl = card.querySelector(".stat-value");
      const tagEl = card.querySelector(".stat-footer-tag");
      if (valEl) {
        valEl.innerText = left > 0 ? "১টি বাকি" : "০টি বাকি";
        valEl.style.color = left > 0 ? "#ffffff" : "#ef4444";
      }
      if (tagEl) {
        tagEl.innerText = left > 0 ? "ঘুরিয়ে জিতুন" : "আজকের শেষ";
        tagEl.style.color = left > 0 ? "#94a3b8" : "#f87171";
      }
    }
  });

  // স্পিন পেজের বাটনের লেখা আপডেট
  const btn = document.getElementById("spinBtn");
  if (btn && !isSpinning) {
    if (left <= 0) {
      btn.innerText = "⏳ আজকের স্পিন শেষ";
      btn.style.opacity = "0.7";
    } else {
      btn.innerText = "🎡 চাকা ঘোরান";
      btn.style.opacity = "1";
    }
  }
}

function spinWheel() {
  if (isSpinning) return;

  const wheel = document.getElementById("wheel");
  const btn = document.getElementById("spinBtn");

  if (!wheel || !btn) return;

  // আজকের স্পিন বাকি আছে কি না চেক
  let spinsLeft = getDaily("fz_spin", DAILY_SPIN_LIMIT);
  if (spinsLeft <= 0) {
    return notify("⏳ আজকের স্পিন শেষ! আগামীকাল আবার বিনামূল্যে চাকা ঘোরাতে পারবেন।");
  }

  isSpinning = true;
  btn.disabled = true;
  btn.innerText = "🎡 ঘুরছে...";

  // র‍্যান্ডম বিজয়ী সেগমেন্ট নির্ধারণ (০ থেকে ৫)
  const winningIndex = Math.floor(Math.random() * prizes.length);
  const winningPrize = prizes[winningIndex];

  // কোণ (Angle) হিসাব করা
  const segmentDegrees = 60;
  const stopAngle = 360 - (winningIndex * segmentDegrees + 30);
  const extraSpins = 360 * 6; // পুরো ৬ চক্কর ঘুরবে
  currentRotation += extraSpins + (stopAngle - (currentRotation % 360));

  // চাকা ঘোরানো অ্যানিমেশন
  wheel.style.transition = "transform 4.5s cubic-bezier(0.15, 0.9, 0.25, 1)";
  wheel.style.transform = `rotate(${currentRotation}deg)`;

  // ৪.৫ সেকেন্ড পর চাকা থামলে পুরস্কার দেওয়া
  setTimeout(() => {
    isSpinning = false;
    btn.disabled = false;

    // স্পিন সংখ্যা ১ কমিয়ে সেভ করা
    spinsLeft -= 1;
    setDaily("fz_spin", spinsLeft);

    // ✅ সাথে সাথে হোমপেজে লেখা পরিবর্তন করে "০টি বাকি" করে দেওয়া
    syncSpinHomeUI();

    // ফলাফল নোটিফিকেশন ও ব্যালেন্স যোগ
    if (winningPrize.amount > 0) {
      addBal(winningPrize.amount);
      notify(`🎉 অভিনন্দন! আপনি চাকা ঘুরিয়ে জিতেছেন +৳${winningPrize.amount} টাকা!`);
    } else {
      notify("😢 এবার খালি পড়েছে! মন খারাপ করবেন না, আগামীকাল আবার চেষ্টা করুন।");
    }
  }, 4600);
}

// অ্যাপ ওপেন হলেই হোমপেজের লেখা ঠিক করা
window.addEventListener("DOMContentLoaded", syncSpinHomeUI);
setTimeout(syncSpinHomeUI, 300);
setTimeout(syncSpinHomeUI, 1200);
