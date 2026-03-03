const drawer = document.getElementById("drawer");
const menuBtn = document.getElementById("menuBtn");
const closeDrawerBtn = document.getElementById("closeDrawerBtn");
const drawerDemoBtn = document.getElementById("drawerDemoBtn");

const modal = document.getElementById("modal");
const openModalBtn = document.getElementById("openModalBtn");
const openModalBtn2 = document.getElementById("openModalBtn2");
const closeModalBtn = document.getElementById("closeModalBtn");
const demoForm = document.getElementById("demoForm");
const formNote = document.getElementById("formNote");

function openDrawer(){
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
}
function closeDrawer(){
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
}
function openModal(){
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}
function closeModal(){
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}

menuBtn.addEventListener("click", openDrawer);
closeDrawerBtn.addEventListener("click", closeDrawer);
drawer.addEventListener("click", (e) => { if(e.target === drawer) closeDrawer(); });

[openModalBtn, openModalBtn2, drawerDemoBtn].forEach(btn => {
  btn.addEventListener("click", () => {
    closeDrawer();
    openModal();
  });
});

closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if(e.target === modal) closeModal(); });

document.addEventListener("keydown", (e) => {
  if(e.key === "Escape"){
    closeDrawer();
    closeModal();
  }
});

demoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const fd = new FormData(demoForm);
  const name = (fd.get("name") || "").toString().trim();
  const email = (fd.get("email") || "").toString().trim();
  const msg = (fd.get("message") || "").toString().trim();

  // Sample client-side validation message
  if(!name || !email || !msg){
    formNote.textContent = "Please fill all fields.";
    return;
  }
  formNote.textContent = "Sent! (Sample UI) In real projects, I connect this to your API/email service.";
  demoForm.reset();
});