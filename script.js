function addReview() {
    const name = document.getElementById("name").value;
    const review = document.getElementById("review").value;

    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `<h3>${name}</h3><p>${review}</p>`;

    document.getElementById("reviewsList").appendChild(div);
}