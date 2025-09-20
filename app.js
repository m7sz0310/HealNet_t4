document.addEventListener("DOMContentLoaded", () => {
  const walletView = document.getElementById("walletView");
  const profileView = document.getElementById("profileView");

  const navButtons = document.querySelectorAll(".bottom-nav button");

  function activateTab(tab) {
    navButtons.forEach(btn => btn.classList.remove("active"));
    tab.classList.add("active");

    // show relevant view
    if (tab.id === "navProfile") {
      profileView.classList.add("active");
      walletView.classList.remove("active");
    } else {
      walletView.classList.add("active");
      profileView.classList.remove("active");
    }
  }

  navButtons.forEach(btn => {
    btn.addEventListener("click", () => activateTab(btn));
  });

  // default active tab
  activateTab(document.getElementById("navHome"));

  // Feature card click simulation
  document.querySelectorAll(".card").forEach((btn) => {
    btn.addEventListener("click", () => {
      switch (btn.dataset.feature) {
        case "healthcare":
          alert("Healthcare: Records, immunizations, hospital credits.");
          break;
        case "nutrition":
          alert("Nutrition: BMI scan, credits, farmer co-op redemption.");
          break;
        case "aid":
          alert("Aid & Benefits: 4Ps, pensions, PWD, feeding programs.");
          break;
        case "disaster":
          alert("Disaster Relief: Automatic ayuda, flood-safe hybrid aid.");
          break;
      }
    });
  });
});
