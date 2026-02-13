const eventList = document.getElementById("eventList");

    function addEvent() {
      const title = document.getElementById("title").value;
      const date = document.getElementById("date").value;
      const category = document.getElementById("category").value;
      const desc = document.getElementById("desc").value;

      if (title === "" || date === "") {
        alert("Please fill Title and Date");
        return;
      }

      if (eventList.innerHTML.includes("No events")) {
        eventList.innerHTML = "";
      }

      const div = document.createElement("div");
      div.className = "event-item";
      div.innerHTML = `<strong>${title}</strong> (${category})<br>${date}<br>${desc}`;

      eventList.appendChild(div);

      document.getElementById("title").value = "";
      document.getElementById("date").value = "";
      document.getElementById("desc").value = "";
    }

    function clearEvents() {
      eventList.innerHTML = "<p>No events yet. Add your first event!</p>";
    }

    function addSampleEvents() {
      eventList.innerHTML = "";

      const samples = [
        { title: "Tech Conference", date: "2026-02-01", cat: "Conference", desc: "AI & Web Dev" },
        { title: "Team Meeting", date: "2026-02-05", cat: "Meeting", desc: "Project discussion" }
      ];

      samples.forEach(e => {
        const div = document.createElement("div");
        div.className = "event-item";
        div.innerHTML = `<strong>${e.title}</strong> (${e.cat})<br>${e.date}<br>${e.desc}`;
        eventList.appendChild(div);
      });
    }

    document.addEventListener("keydown", function(e) {
      document.getElementById("keyBox").innerText = "You Pressed: " + e.key;
    });