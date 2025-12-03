const sendBtn = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

// Puedes usar este archivo para animaciones o futuras interacciones
console.log("Sitio web del Chatbot de Salud cargado correctamente");


sendBtn.addEventListener("click", () => {
    const userText = userInput.value.trim();
    if (userText === "") return;

    // Mostrar mensaje del usuario
    const userMsg = document.createElement("div");
    userMsg.classList.add("user-message");
    userMsg.textContent = userText;
    chatBox.appendChild(userMsg);

    // Simular respuesta del bot
    const botMsg = document.createElement("div");
    botMsg.classList.add("bot-message");
    botMsg.textContent = "Gracias por tu mensaje. Pronto podré ayudarte con información sobre salud básica 😊";
    chatBox.appendChild(botMsg);

    // Limpiar campo y mantener scroll abajo
    userInput.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
});
