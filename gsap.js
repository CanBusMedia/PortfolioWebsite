const openContactDialog = document.querySelector("#openContactDialog");
const contactDialog = document.querySelector("#contactDialog");

openContactDialog?.addEventListener("click", () => {
  contactDialog?.showModal();
});

contactDialog?.addEventListener("click", (event) => {
  if (event.target === contactDialog) {
    contactDialog.close();
  }
});