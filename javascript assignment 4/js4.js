const loadBtn = document.getElementById("loadBtn");
const userList = document.getElementById("userList");
const message = document.getElementById("message");

loadBtn.addEventListener("click", () => {

    // Clear previous data
    userList.innerHTML = "";
    message.textContent = "Loading...";

    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => {

            if (!response.ok) {
                throw new Error("Failed to fetch users");
            }

            return response.json();
        })
        .then(users => {

            message.textContent = "";

            users.forEach(user => {

                const li = document.createElement("li");

                li.innerHTML = `
                    <strong>${user.name}</strong><br>
                    Email: ${user.email}<br>
                    Phone: ${user.phone}<br>
                    Website: ${user.website}
                `;

                userList.appendChild(li);
            });

        })
        .catch(error => {
            message.textContent = "Error: " + error.message;
            message.style.color = "red";
        });

});