(function () {
  const tg = window.Telegram ? window.Telegram.WebApp : null;
  if (tg) { tg.ready(); tg.expand(); }

  const q = new URLSearchParams(window.location.search);
  const tgUser = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) ? tg.initDataUnsafe.user : null;
  if (tgUser && tgUser.first_name) {
    localStorage.setItem("fz_uname", tgUser.first_name);
  }
  const userName = (tgUser && tgUser.first_name) || q.get("uname") || localStorage.getItem("fz_uname") || "বন্ধু";

  const style = document.createElement("style");
  style.textContent = `
    /* ব্যাকগ্রাউন্ড অ্যাম্বিয়েন্ট গ্লো */
    .w-overlay {
      position: fixed; inset: 0;
      background: radial-gradient(circle at 50% 25%, rgba(212, 175, 55, 0.18) 0%, rgba(10, 12, 18, 0.95) 55%, #05060a 100%);
      z-index: 9999; display: flex; flex-direction: column; justify-content: center; align-items: center;
      padding: 20px; text-align: center;
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      transition: opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.5s;
    }
    .w-overlay.hide {
      opacity: 0; transform: scale(1.05); visibility: hidden; pointer-events: none;
    }

    /* রিয়েল আল্ট্রা-প্রিমিয়াম গ্লাস কার্ড */
    .w-frame {
      width: 100%; max-width: 340px;
      background: rgba(18, 21, 31, 0.68);
      backdrop-filter: blur(24px) saturate(190%);
      -webkit-backdrop-filter: blur(24px) saturate(190%);
      border: 1px solid rgba(255, 215, 0, 0.28);
      border-top: 1px solid rgba(255, 255, 255, 0.45);
      border-radius: 30px;
      padding: 34px 22px 28px;
      box-shadow: 0 30px 60px rgba(0, 0, 0, 0.8), 0 0 35px rgba(212, 175, 55, 0.12), inset 0 0 20px rgba(255, 215, 0, 0.04);
      position: relative;
      animation: wFloat 4s ease-in-out infinite;
    }

    @keyframes wFloat {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-6px); }
    }

    /* টপ গ্লাস ব্যাজ */
    .w-crest {
      display: inline-flex; align-items: center; gap: 6px;
      font-size: 11px; font-weight: 700; letter-spacing: 1.2px; color: #fef08a;
      border: 1px solid rgba(212, 175, 55, 0.35);
      background: rgba(212, 175, 55, 0.12);
      backdrop-filter: blur(10px);
      padding: 6px 16px; border-radius: 999px; margin-bottom: 22px;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
    }

    /* গোল্ডেন গ্লাস লোগো রিং */
    .w-ring {
      position: relative; width: 104px; height: 104px; margin: 0 auto 18px;
      padding: 3px; border-radius: 50%;
      background: linear-gradient(135deg, #ffe066, #b38728, #fdf497, #aa771c);
      box-shadow: 0 0 30px rgba(212, 175, 55, 0.38), 0 12px 25px rgba(0, 0, 0, 0.6);
      animation: wGlow 3s ease-in-out infinite alternate;
    }

    @keyframes wGlow {
      0% { box-shadow: 0 0 20px rgba(212, 175, 55, 0.25); }
      100% { box-shadow: 0 0 36px rgba(212, 175, 55, 0.55); }
    }

    .w-logo {
      width: 100%; height: 100%; border-radius: 50%;
      background: radial-gradient(circle at 35% 35%, #25231e, #0c0e14 80%);
      display: flex; align-items: center; justify-content: center;
      border: 2px solid rgba(255, 255, 255, 0.15);
    }
    .w-monogram {
      font-family: Georgia, serif; font-size: 36px; font-weight: 800; letter-spacing: 2px;
      background: linear-gradient(135deg, #fff099 0%, #d4af37 50%, #fef9c3 100%);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.9));
    }

    /* ব্র্যান্ড নাম ও ডিভাইডার */
    .w-brand {
      font-size: 28px; font-weight: 900; letter-spacing: 2px;
      background: linear-gradient(90deg, #fef08a 0%, #d4af37 50%, #fef9c3 100%);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      margin-bottom: 6px;
    }
    .w-divider {
      display: flex; align-items: center; justify-content: center; gap: 8px;
      margin: 4px auto 14px; width: 130px;
    }
    .w-divider span { flex: 1; height: 1px; background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.6), transparent); }
    .w-divider i { font-style: normal; font-size: 11px; color: #fef08a; }

    /* লেখা ও সাবটাইটেল */
    .w-hello {
      font-size: 20px; font-weight: 700; color: #ffffff; margin-bottom: 6px;
    }
    .w-hello span { color: #fde047; text-shadow: 0 0 12px rgba(253, 224, 71, 0.4); }
    .w-sub {
      font-size: 13px; color: #cbd5e1; line-height: 1.55; margin-bottom: 24px; padding: 0 6px;
    }

    /* সুপার শাইনি গ্লাস গোল্ডেন বাটন */
    .w-btn {
      position: relative; overflow: hidden; width: 100%;
      border: none; border-radius: 16px; padding: 16px;
      font-size: 16px; font-weight: 800; color: #0b0c10;
      background: linear-gradient(135deg, #fef08a 0%, #d4af37 50%, #fde047 100%);
      box-shadow: 0 8px 25px rgba(212, 175, 55, 0.4), inset 0 1px 1px rgba(255, 255, 255, 0.8);
      cursor: pointer;
      transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .w-btn:active { transform: scale(0.96); }
    .w-btn::after {
      content: ""; position: absolute; top: -50%; left: -120%;
      width: 70%; height: 200%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.75), transparent);
      transform: rotate(25deg);
      animation: wBtnShine 3s infinite ease-in-out;
    }
    @keyframes wBtnShine {
      0% { left: -120%; }
      40%, 100% { left: 160%; }
    }

    /* ফুটার */
    .w-foot {
      margin-top: 16px; font-size: 11px; color: #94a3b8; letter-spacing: 0.6px;
      display: flex; align-items: center; justify-content: center; gap: 5px;
    }
  `;
  document.head.appendChild(style);

  const root = document.getElementById("welcomeRoot");
  if (!root) return;

  root.innerHTML = `
    <div class="w-overlay" id="welcomeScreen">
      <div class="w-frame">
        <div class="w-crest">✦ অফিসিয়াল মেম্বার পোর্টাল ✦</div>
        <div class="w-ring">
          <div class="w-logo">
            <div id="wFallbackSvg" class="w-monogram">FZ</div>
          </div>
        </div>
        <div class="w-brand">FZ EARN</div>
        <div class="w-divider"><span></span><i>✦</i><span></span></div>
        <div class="w-hello">স্বাগতম, <span id="wUserName"></span>!</div>
        <div class="w-sub">বিজ্ঞাপন দেখে ও রেফার করে প্রতিদিন টাকা আয় করার সেরা প্ল্যাটফর্ম।</div>
        <button class="w-btn" id="wEnterBtn">ড্যাশবোর্ডে প্রবেশ করুন 🚀</button>
        <div class="w-foot">🛡️ ভেরিফাইড টেলিগ্রাম মিনি অ্যাপ</div>
      </div>
    </div>
  `;

  document.getElementById("wUserName").innerText = userName;
  document.getElementById("wEnterBtn").addEventListener("click", function () {
    document.getElementById("welcomeScreen").classList.add("hide");
  });
})();
