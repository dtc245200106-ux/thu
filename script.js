let currentMonth = 3;
let currentYear = 2026;

function updateMonth() {
    document.getElementById("month").innerText = `Tháng ${currentMonth}/${currentYear}`;
}

function prevMonth() {
    currentMonth--;
    if (currentMonth < 1) {
        currentMonth = 12;
        currentYear--;
    }
    updateMonth();
}

function nextMonth() {
    currentMonth++;
    if (currentMonth > 12) {
        currentMonth = 1;
        currentYear++;
    }
    updateMonth();
}

/* Giả lập dữ liệu */
const rooms = [
    { name: "Phòng 101", tenant: "Nguyễn Văn A", status: "Đã thuê" },
    { name: "Phòng 102", tenant: "", status: "Trống" }
];

function renderRooms() {
    const list = document.getElementById("rooms");
    list.innerHTML = "";

    rooms.forEach(room => {
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${room.name}</strong><br>
            ${room.status} ${room.tenant ? "- " + room.tenant : ""}
        `;
        list.appendChild(li);
    });
}

renderRooms();
updateMonth();