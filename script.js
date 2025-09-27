textbodynum = 0
function createbody() {
    textbodynum++;
    let ids = "text_body" + textbodynum;
    const container = document.createElement("div");
    container.className = "text_body_container";
    container.id = "cont" + ids;

    const textarea = document.createElement("textarea");
    textarea.className = "text_body";
    textarea.placeholder = "Type here ...";
    textarea.id = ids;
    textarea.onchange = function() { save(ids); };

    const addBtn = document.createElement("div");
    addBtn.className = "add button";
    addBtn.textContent = "+";
    addBtn.onclick = add;

    const deleteBtn = document.createElement("div");
    deleteBtn.className = "delete button";
    deleteBtn.textContent = "-";
    deleteBtn.onclick = function() { deletefunc(ids); };
    deleteBtn.id = "delete" + textbodynum;

    container.appendChild(textarea);
    container.appendChild(addBtn);
    container.appendChild(deleteBtn);

    document.body.appendChild(container);
    textarea.value = localStorage.getItem(ids) || "";

    container.style.top = 10 + (textbodynum - 1) * 43 + "%";
    localStorage.setItem("previoususer", true);
    localStorage.setItem("textboxnum", textbodynum);
}

function save(id) {
    var data = document.getElementById(id).value
    localStorage.setItem(id, data)
}

window.onload = function() {
    if (localStorage.getItem("previoususer") === null) {
        createbody()
    }
    else {
        textbodynum = 0;
        let num = Number(localStorage.getItem("textboxnum"));
        for (let i = 0; i < num; i++ ) {
            createbody();
        }
    }
}

function add()
{
    createbody()
    localStorage.setItem("previoususer", True)
    localStorage.setItem("textboxnum" , textbodynum)
}

function deletefunc(id) {
    if (textbodynum != 1)
    {
        let num = id.replace(/\D/g, "");
        localStorage.setItem("text_body"+num,"");
        document.body.removeChild(document.getElementById("conttext_body" + num));
        textbodynum--;
        let count = 0;
        for (let element of document.getElementsByClassName("text_body_container")) {
            count++;
            element.id = "conttext_body" + count;
            element.style.top = 10 + (count - 1) * 43 + "%";
        }
        count = 0;
        for (let element of document.getElementsByClassName("delete")) {
            count++;
            element.id = "delete" + count;
            element.onclick = function() { deletefunc("text_body" + count); };
        }
        count = 0;
        for (let element of document.getElementsByClassName("text_body")) {
            count++;
            element.id = "text_body" + count;
            element.placeholder = "Type here ... ";
        }
        let textareas = document.getElementsByClassName("text_body");
        for (let i = 0; i < textareas.length; i++) {
            let newId = "text_body" + (i + 1);
            let value = textareas[i].value;
            localStorage.setItem(newId, value);
        }
        let oldNum = Number(localStorage.getItem("textboxnum"));
        for (let i = textareas.length + 1; i <= oldNum; i++) {
            localStorage.removeItem("text_body" + i);
        }
        localStorage.setItem("textboxnum" , textbodynum)
    }
    else 
    {
        window.alert("You must have at least one Textbox")
    }
}