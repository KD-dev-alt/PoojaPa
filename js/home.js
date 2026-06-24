document.addEventListener("DOMContentLoaded", function () {
  const navbarToggle = document.getElementById("navbarToggle");
  const mainNavbar = document.getElementById("mainNavbar");

  if (navbarToggle && mainNavbar) {
    navbarToggle.addEventListener("click", function () {
      mainNavbar.classList.toggle("show");

      const icon = navbarToggle.querySelector("i");

      if (icon) {
        icon.classList.toggle("fa-bars-staggered");
        icon.classList.toggle("fa-xmark");
      }
    });
  }

  document.querySelectorAll(".custom-dropdown").forEach(function (dropdown) {
    const arrow = dropdown.querySelector(".dropdown-arrow");

    if (arrow) {
      arrow.addEventListener("click", function (e) {
        if (window.innerWidth <= 991) {
          e.preventDefault();
          e.stopPropagation();

          document
            .querySelectorAll(".custom-dropdown")
            .forEach(function (item) {
              if (item !== dropdown) {
                item.classList.remove("open");
              }
            });

          dropdown.classList.toggle("open");
        }
      });
    }
  });

  document
    .querySelectorAll(".dropdown-item, .nav-link:not(.dropdown-toggle)")
    .forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.innerWidth <= 991 && mainNavbar) {
          mainNavbar.classList.remove("show");

          const icon = navbarToggle ? navbarToggle.querySelector("i") : null;

          if (icon) {
            icon.classList.add("fa-bars-staggered");
            icon.classList.remove("fa-xmark");
          }
        }
      });
    });

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    { threshold: 0.12 },
  );

  document.querySelectorAll(".reveal").forEach(function (element) {
    observer.observe(element);
  });
});

const glow = document.querySelector(".cursor-glow");

if (glow && window.innerWidth > 991) {
  document.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
  });
}
