const projects = {
  office: {
    before: "beforeoffice.jpg",
    after: "afteroffice.jpg",
    caption: "Office Deep Clean"
  },
  carpet: {
    before: "carpetbefore.jpg",
    after: "carpetafter.jpg",
    caption: "Carpet Restoration"
  },
  kitchen: {
    before: "beforekitchen.jpg",
    after: "afterkitchen.jpg",
    caption: "Kitchen Deep Clean"
  }
};

function changeProject(type) {
  document.getElementById("before-img").src = projects[type].before;
  document.getElementById("after-img").src = projects[type].after;
  document.getElementById("caption").textContent = projects[type].caption;

  // Update button styles
  document.querySelectorAll(".buttons button").forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");
}