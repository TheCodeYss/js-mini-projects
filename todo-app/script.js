let input = document.querySelector(".inp");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");

btn.addEventListener("click", () => {
    let ans = input.value;

    if (ans.trim() === "") {
        return;
    }

    let li = document.createElement("li");
    let span = document.createElement("span");

    span.innerText = ans;
    li.appendChild(span);

    let delBtn = document.createElement("button");
    delBtn.innerText = "DELETE";
    li.appendChild(delBtn);

    delBtn.addEventListener("click", () => {
        li.remove();
    });

    span.addEventListener("click", () => {
        span.classList.toggle("done");
    });

    ul.appendChild(li);

    input.value = "";
});