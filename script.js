document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("agendaInput");
  const submitBtn = document.getElementById("submitBtn");
  const agendaList = document.getElementById("agendaList");

  
  submitBtn.addEventListener("click", () => {
    const value = input.value.trim();
    if (value !== "") {
      const li = document.createElement("li");

      
      const textBox = document.createElement("input");
      textBox.type = "text";
      textBox.value = value;
      textBox.readOnly = true;

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Hapus";
      deleteBtn.className = "deleteBtn";

      
      deleteBtn.addEventListener("click", () => {
        agendaList.removeChild(li);
      });

      li.appendChild(textBox);
      li.appendChild(deleteBtn);
      agendaList.appendChild(li);

      input.value = "";
    }
  });

  
  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      submitBtn.click();
    }
  });
});
