$(document).ready(function() {
    const $ftList = $("#ft_list");
    const $newBtn = $("#new-btn");

    function saveTodos() {
        const items = [];
        $ftList.find("div").each(function() {
            items.push($(this).text());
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
        const $div = $("<div></div>").text(text);

        $div.on("click", function() {
            if (confirm("Do you want to remove this TO DO?")) {
                $(this).remove(); // ลบออกจาก DOM ถาวร
                saveTodos();      // อัปเดต Cookie ใหม่
            }
        });

        $ftList.prepend($div);

        if (shouldSave) {
            saveTodos();
        }
    }

    $newBtn.on("click", function() {
        const text = prompt("Enter a new TO DO:");
        if (text !== null && text.trim() !== "") {
            addTodoElement(text.trim(), true);
        }
    });

    loadTodos();
});

