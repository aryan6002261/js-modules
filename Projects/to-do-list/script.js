function getAndUpdate() {

    let tit = document.getElementById("title").value;
    let desc = document.getElementById("description").value;
    let a = new Date().toLocaleString();

    let itemsJsonArray = [];

    if (localStorage.getItem("itemsJson") == null) {
        itemsJsonArray = [];
    } else {
        itemsJsonArray = JSON.parse(localStorage.getItem("itemsJson"));
    }

    itemsJsonArray.push([tit, desc, a]);
    localStorage.setItem("itemsJson", JSON.stringify(itemsJsonArray));
    update();

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
}

function update() {
    let itemsJsonArray = [];

    if (localStorage.getItem("itemsJson") == null) {
        itemsJsonArray = [];
    } else {
        itemsJsonArray = JSON.parse(localStorage.getItem("itemsJson"));
    }

    let str = "";

    itemsJsonArray.forEach((element, index) => {

        str += `
        <tr>
            <th>${index + 1}</th>
            <td>${element[0]}</td>
            <td>${element[1]}</td>
            <td>${element[2]}</td>
            <td>
                <button class="btn btn-danger btn-sm"
                onclick="deleted(${index})">
                Delete
                </button>
            </td>
        </tr>`;
    });

    document.getElementById("tableBody").innerHTML = str;
}

function deleted(itemIndex) {
    let itemsJsonArray = JSON.parse(localStorage.getItem("itemsJson"));
    itemsJsonArray.splice(itemIndex, 1);
    localStorage.setItem("itemsJson", JSON.stringify(itemsJsonArray));

    update();
}

document.getElementById("todoForm").addEventListener("submit", function (e) {
    e.preventDefault();
    getAndUpdate();
});
update();