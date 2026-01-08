const animated = document.querySelectorAll(".animate");

window.addEventListener("scroll", () => {
  animated.forEach(el => {
    const pos = el.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
});


  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const maxScroll = document.body.scrollHeight - window.innerHeight;

    const hue = (scrollY / maxScroll) * 20; // subtle shift (0–20deg)
    document.querySelector(".gradient-bg")
      .style.setProperty("--scroll-shift", `${hue}deg`);
  });


  document.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth) * 100;
    const y = (e.clientY / window.innerHeight) * 100;

    const bg = document.querySelector(".gradient-bg");
    bg.style.setProperty("--mouse-x", `${x}%`);
    bg.style.setProperty("--mouse-y", `${y}%`);
  });

 document.addEventListener("DOMContentLoaded", () => {
    const heading = document.querySelector(".hero h1");
    const nameSpan = heading.querySelector("span");

    const staticText = "Hello, I’m ";
    const nameText = nameSpan.innerText;

    // Reset safely
    heading.innerHTML = staticText + "<span></span>";

    const span = heading.querySelector("span");
    let index = 0;

    function typeName() {
      if (index < nameText.length) {
        span.innerText += nameText.charAt(index);
        index++;
        setTimeout(typeName, 200); // typing speed
      }
    }

    typeName();
  });

  /* =========================
   SHOW HERO ON PAGE LOAD
   ========================= */
window.addEventListener("load", () => {
  document.querySelectorAll(".animate").forEach(el => {
    el.classList.add("show");
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".animate").forEach(el => {
  observer.observe(el);
});
