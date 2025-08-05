document.addEventListener("DOMContentLoaded", () => {
  const calendarDays = document.getElementById("calendarDays");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  const monthSelect = document.getElementById("monthSelect");
  const yearSelect = document.getElementById("yearSelect");
  const monthDropdown = document.getElementById("monthDropdown");
  const yearDropdown = document.getElementById("yearDropdown");

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  let current = new Date();
  let holidays = {};

  function renderCalendar(date) {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const end = new Date(year, month + 1, 0).getDate();

    calendarDays.innerHTML = "";
    monthSelect.textContent = months[month];
    yearSelect.textContent = year;

    for (let i = 0; i < firstDay; i++) {
      calendarDays.innerHTML += "<div></div>";
    }

    for (let day = 1; day <= end; day++) {
      const today = new Date();
      const thisDate = new Date(year, month, day);
      let classes = "";
      let holidayName = "";

      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

      if (
        thisDate.getDate() === today.getDate() &&
        thisDate.getMonth() === today.getMonth() &&
        thisDate.getFullYear() === today.getFullYear()
      ) {
        classes = "today";
      }

      if (holidays[dateStr]) {
        classes = "holiday";
        holidayName = holidays[dateStr];
      }

      calendarDays.innerHTML += `<div class="${classes}" ${holidayName ? `data-holiday="${holidayName}"` : ""}>${day}</div>`;
    }
  }

  function fetchHolidays() {
    fetch('/api/holidays')
      .then(res => res.json())
      .then(data => {
        holidays = data;
        renderCalendar(current);
      });
  }

  // Arrows
  prevBtn.addEventListener("click", () => {
    current.setMonth(current.getMonth() - 1);
    renderCalendar(current);
  });

  nextBtn.addEventListener("click", () => {
    current.setMonth(current.getMonth() + 1);
    renderCalendar(current);
  });

  // Generate dropdown content
  months.forEach((monthName, index) => {
    const div = document.createElement("div");
    div.textContent = monthName;
    div.onclick = () => {
      current.setMonth(index);
      renderCalendar(current);
      monthDropdown.classList.add("hidden");
    };
    monthDropdown.appendChild(div);
  });

  for (let y = 1990; y <= 2050; y++) {
    const div = document.createElement("div");
    div.textContent = y;
    div.onclick = () => {
      current.setFullYear(y);
      renderCalendar(current);
      yearDropdown.classList.add("hidden");
    };
    yearDropdown.appendChild(div);
  }

  // Toggle dropdown visibility
  monthSelect.addEventListener("click", () => {
    monthDropdown.classList.toggle("hidden");
    yearDropdown.classList.add("hidden");
  });

  yearSelect.addEventListener("click", () => {
    yearDropdown.classList.toggle("hidden");
    monthDropdown.classList.add("hidden");
  });

  fetchHolidays();
});
