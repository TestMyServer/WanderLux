function calculateCost() {
    let destination = document.getElementById("destination").value;
    let travelers = document.getElementById("travelers").value;
    let days = document.getElementById("days").value;
    let budget = document.getElementById("budget").value;

    let total = destination * travelers * days * budget;

    document.getElementById("result").innerText =
        "Estimated Trip Cost: $" + total;
}
