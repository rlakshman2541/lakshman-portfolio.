const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
}));

// Replace these values with the real public GitHub repository URLs when ready.
const projectLinks = {
  supply: "", // Example: https://github.com/rlakshman2541/supply-chain-analysis-powerbi
  hr: "",     // Add your HR Analytics project repository URL
  health: ""  // Add your Healthcare Analysis project repository URL
};
document.querySelectorAll("[data-link]").forEach(link => {
  const url = projectLinks[link.dataset.link];
  if (url) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "View project ↗";
  } else {
    link.addEventListener("click", event => {
      event.preventDefault();
      alert("Add your public GitHub repository URL for this project in script.js, then upload the updated website.");
    });
  }
});

const resumeLink = "assets/Lakshman_Ragipeta_Product_Analytics_Data_Analyst_Resume.pdf";
fetch(resumeLink, { method: "HEAD" }).then(response => {
  if (!response.ok) {
    document.querySelectorAll("#resumeNav").forEach(link => {
      link.href = "https://www.linkedin.com/in/lakshmanragipeta/";
      link.textContent = "LinkedIn ↗";
    });
  }
}).catch(() => {});
