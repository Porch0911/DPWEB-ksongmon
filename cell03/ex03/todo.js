const ftList = document.getElementById("ft_list");
const newBtn = document.getElementById("new-btn");

function saveTodos() {
    const items = [];
    const divs = ftList.querySelectorAll("div");
    divs.forEach(div => {
        items.push(div.textContent);
    });
    const encoded = encodeURIComponent(JSON.stringify(items));
    document.cookie = "todos=" + encoded + "; path=/; max-age=" + (60 * 60 * 24 * 7);
}

function loadTodos() {
    const cookies = document.cookie.split("; ");
    for (let i = 0; i < cookies.length; i++) {
        const parts = cookies[i].split("=");
        if (parts[0] === "todos" && parts[1]) {
            try {
                const items = JSON.parse(decodeURIComponent(parts[1]));
                for (let j = items.length - 1; j >= 0; j--) {
                    addTodoElement(items[j], false);
                }
            } catch (e) {
                console.error("Error parsing cookie", e);
            }
        }
    }
}

function addTodoElement(text, shouldSave = true) {
    const div = document.createElement("div");
    div.textContent = text;

    div.addEventListener("click", function () {
        if (confirm("Do you want to remove this TO DO?")) {
            div.remove(); // ลบออกจาก DOM ถาวร
            saveTodos();  // อัปเดต Cookie ใหม่
        }
    });

    ftList.prepend(div);

    if (shouldSave) {
        saveTodos();
    }
}

newBtn.addEventListener("click", function () {
    const text = prompt("Enter a new TO DO:");
    if (text !== null && text.trim() !== "") {
        addTodoElement(text.trim(), true);
    }
});

loadTodos();
