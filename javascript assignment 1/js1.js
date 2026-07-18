function showDetails() {

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let course = document.getElementById("course").value;

    if (name === "" || age === "" || course === "") {
        alert("Please fill all fields.");
        return;
    }

    document.getElementById("card").innerHTML =`
        <div class="student-card">
            <h2>Student Details</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Age:</strong> ${age}</p>
            <p><strong>Course:</strong> ${course}</p>
            <button onclick="closeCard()">Close</button>
        </div>
    `;

    // Clear input fields
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("course").value = "";
}
function closeCard(){
    document.getElementById("card").innerHTML="";
}