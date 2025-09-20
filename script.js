// script.js - shared across pages

// --- Utility: set active bottom nav based on body data-page ---
document.addEventListener("DOMContentLoaded", () => {
  try {
    const page = document.body.dataset.page || ""; // pages set data-page="home", "inbox", etc.
    const navLinks = document.querySelectorAll(".bottom-nav a[data-nav]");
    navLinks.forEach(a => {
      a.classList.toggle("active", a.dataset.nav === page);
    });
  } catch (e) { /* ignore */ }

  // Dark mode restore
  const saved = localStorage.getItem("healnet-theme");
  if (saved === "dark") document.documentElement.setAttribute("data-theme", "dark");

  const toggleBtns = document.querySelectorAll("#darkToggle, .dark-toggle");
  toggleBtns.forEach(btn => btn.addEventListener("click", () => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    if (dark) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("healnet-theme","light");
    } else {
      document.documentElement.setAttribute("data-theme","dark");
      localStorage.setItem("healnet-theme","dark");
    }
  }));

  // Generate QR if element exists
  if (document.getElementById("qrcode")) {
    try {
      // QRCode library from qrcodejs expects new QRCode(element, options) where element is DOM node
      const el = document.getElementById("qrcode");
      // Clear any children
      el.innerHTML = "";
      // Use a simple library if present
      if (window.QRCode) {
        new QRCode(el, {
          text: "CareWallet|USER:HLN-0099",
          width: 200,
          height: 200,
          colorDark: "#1f78d1",
          colorLight: "#ffffff",
          correctLevel: QRCode.CorrectLevel.H
        });
      } else {
        // fallback: draw a simple placeholder
        el.innerHTML = "<div style='width:180px;height:180px;background:linear-gradient(135deg,#f8fafc,#eef6ff);display:flex;align-items:center;justify-content:center;border-radius:8px;color:#9aa8bd'>QR</div>";
      }
    } catch(e){ console.error(e) }
  }

  // Start QR scanner if reader element exists (html5-qrcode)
  if (document.getElementById("reader") && window.Html5Qrcode) {
    const readerId = "reader";
    const html5QrCode = new Html5Qrcode(readerId);
    Html5Qrcode.getCameras().then(cameras => {
      if (cameras && cameras.length) {
        const cameraId = cameras[0].id;
        html5QrCode.start(cameraId, { fps: 10, qrbox: 250 },
          (decoded) => { alert("QR Scanned: " + decoded); html5QrCode.stop(); },
          (err) => { /* scanning */ }
        ).catch(err => console.error("start fail",err));
      }
    }).catch(err => {
      console.log("No camera or html5-qrcode lib not available", err);
    });
  }
});
