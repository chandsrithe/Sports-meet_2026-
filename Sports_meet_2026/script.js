// Date & Time
function updateDateTime() {
  const now = new Date();
  const dateTime = document.getElementById("dateTime");
  if (dateTime) dateTime.innerHTML = now.toLocaleString();
}
setInterval(updateDateTime, 1000);


// Registration
let registrations = [];
const registrationForm = document.getElementById("registrationForm");

if (registrationForm) {
  const participationType = document.getElementById("participationType");
  participationType.addEventListener("change", function () {
    const tf = document.getElementById("teamFields");
    tf.style.display = this.value === "Team" ? "block" : "none";
  });

  registrationForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("studentName").value.trim();
    const regNo = document.getElementById("registerNumber").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const event = document.getElementById("eventSelect").value;
    const part = document.getElementById("participationType").value;
    const tName = document.getElementById("teamName").value.trim();
    const tMem = parseInt(document.getElementById("teamMembers").value);
    const msg = document.getElementById("message");

    const nameP = /^[A-Za-z ]+$/;
    const emailP = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobP = /^[0-9]{10}$/;
    // Accepts multiple department prefixes + 5 or 6 digit register numbers
const regP = /^(?:CB\.EN\.AI\.(?:U4|U2|U3|U5)[A-Z]{2,}|BL(?:\.AI)?|SC|AID|ECE|AI)\d{5,6}$/;


    function showMessage(t, c) { msg.innerHTML = t; msg.className = c; }

    if (!nameP.test(name)) { showMessage("Invalid Name", "error"); return; }
    if (!emailP.test(email)) { showMessage("Invalid Email", "error"); return; }
    if (!mobP.test(mobile)) { showMessage("Mobile must be 10 digits", "error"); return; }
    if (!regP.test(regNo)) { showMessage("Invalid Register Number", "error"); return; }
    if (event === "") { showMessage("Select an Event", "error"); return; }

    // Sport-specific team size validation
    if (part === "Team") {
      if (tName === "") { showMessage("Enter Team Name", "error"); return; }
      if (event === "Football" || event === "Cricket") {
        if (tMem !== 11) { showMessage("Team size must be 11 players", "error"); return; }
      } else if (event === "Basketball") {
        if (tMem !== 5) { showMessage("Team size must be 5 players", "error"); return; }
      } else if (event === "Badminton") {
        if (tMem !== 2) { showMessage("Team size must be 2 players", "error"); return; }
      } else if (event === "Athletics") {
        if (tMem < 2 || tMem > 6) { showMessage("Athletics team size: 2-6", "error"); return; }
      }
    }

    const dup = registrations.find(r => r.regNo === regNo && r.event === event);
    if (dup) { showMessage("Duplicate Registration", "error"); return; }

    registrations.push({ name, regNo, event });
    showMessage("Registration Successful", "success");
    displayParticipant(name, regNo, event);
    document.getElementById("count").innerHTML = registrations.length;
    registrationForm.reset();
    document.getElementById("teamFields").style.display = "none";
  });
}

function displayParticipant(name, regNo, event) {
  const p = document.getElementById("participants");
  const div = document.createElement("div");
  div.classList.add("card");
  div.innerHTML = `<h4>${name}</h4><p>${regNo}</p><p>${event}</p>`;
  p.appendChild(div);
}

// Feedback
let ratings = [];
const feedbackForm = document.getElementById("feedbackForm");

if (feedbackForm) {
  feedbackForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("fbName").value;
    const reg = document.getElementById("fbReg").value;
    const event = document.getElementById("fbEvent").value;
    const rating = document.getElementById("rating").value;
    const comments = document.getElementById("comments").value;
    const fbMsg = document.getElementById("feedbackMessage");

    function showFeedback(t, c) { fbMsg.innerHTML = t; fbMsg.className = c; }

    if (rating === "") { showFeedback("Select Rating", "error"); return; }
    if (comments.length < 20) { showFeedback("Comments must be at least 20 characters", "error"); return; }
    if (reg === "") { showFeedback("Register Number Required", "error"); return; }
    if (event === "") { showFeedback("Select Event", "error"); return; }

    ratings.push(Number(rating));
    const avg = ratings.reduce((a, b) => a + b, 0) / ratings.length;
    document.getElementById("averageRating").innerHTML = avg.toFixed(1);
    showFeedback("Feedback Submitted", "success");

    const list = document.getElementById("feedbackList");
    const div = document.createElement("div");
    div.classList.add("card");
    div.innerHTML = `
      <h4>${name}</h4>
      <p>${event}</p>
      <p>Rating: ${rating}</p>
      <p>${comments}</p>`;
    list.appendChild(div);
    feedbackForm.reset();
  });
}
