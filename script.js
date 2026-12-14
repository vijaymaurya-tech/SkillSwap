
// ==========================================
// 1. DEMO MEMBERS
// ==========================================

const members = [
    { id: 1, name: "Aarav" },
    { id: 2, name: "Priya" },
    { id: 3, name: "Rahul" },
    { id: 4, name: "Ananya" }
];

let currentMember = 1;


// ==========================================
// 2. SKILL OFFERS
// ==========================================

const offers = [
    { id: 1, title: "Python Programming", mentor: "Priya", mentorId: 2, category: "Programming", level: "Beginner", duration: 60, cost: 3, rating: 4.8 },
    { id: 2, title: "Java Basics", mentor: "Rahul", mentorId: 3, category: "Programming", level: "Beginner", duration: 60, cost: 4, rating: 4.5 },
    { id: 3, title: "Web Development", mentor: "Ananya", mentorId: 4, category: "Programming", level: "Intermediate", duration: 60, cost: 5, rating: 4.9 },
    { id: 4, title: "HTML & CSS", mentor: "Aarav", mentorId: 1, category: "Programming", level: "Beginner", duration: 30, cost: 2, rating: 4.6 },
    { id: 5, title: "Logo Designing", mentor: "Priya", mentorId: 2, category: "Design", level: "Intermediate", duration: 60, cost: 3, rating: 4.7 },
    { id: 6, title: "Canva Design", mentor: "Rahul", mentorId: 3, category: "Design", level: "Beginner", duration: 30, cost: 2, rating: 4.3 },
    { id: 7, title: "Photoshop Basics", mentor: "Ananya", mentorId: 4, category: "Design", level: "Advanced", duration: 60, cost: 5, rating: 4.9 },
    { id: 8, title: "English Speaking", mentor: "Aarav", mentorId: 1, category: "Language", level: "Beginner", duration: 30, cost: 2, rating: 4.4 },
    { id: 9, title: "French Language", mentor: "Priya", mentorId: 2, category: "Language", level: "Intermediate", duration: 60, cost: 4, rating: 4.6 },
    { id: 10, title: "Guitar Basics", mentor: "Rahul", mentorId: 3, category: "Music", level: "Beginner", duration: 60, cost: 3, rating: 4.8 },
    { id: 11, title: "Mathematics", mentor: "Ananya", mentorId: 4, category: "Academic", level: "Intermediate", duration: 30, cost: 2, rating: 4.5 },
    { id: 12, title: "Data Structures", mentor: "Priya", mentorId: 2, category: "Programming", level: "Advanced", duration: 60, cost: 5, rating: 4.9 },
    {
        id: 13,
        title: "Python Advanced",
        mentor: "Aarav",
        mentorId: 1,
        category: "Programming",
        level: "Advanced",
        duration: 60,
        cost: 4,
        rating: 4.7
    },
    {
        id: 14,
        title: "Java OOP",
        mentor: "Priya",
        mentorId: 2,
        category: "Programming",
        level: "Intermediate",
        duration: 60,
        cost: 3,
        rating: 4.8
    },
    {
        id: 15,
        title: "React Basics",
        mentor: "Rahul",
        mentorId: 3,
        category: "Programming",
        level: "Beginner",
        duration: 60,
        cost: 4,
        rating: 4.6
    },
    {
        id: 16,
        title: "UI UX Design",
        mentor: "Ananya",
        mentorId: 4,
        category: "Design",
        level: "Intermediate",
        duration: 60,
        cost: 4,
        rating: 4.9
    },
    {
        id: 17,
        title: "Figma Basics",
        mentor: "Aarav",
        mentorId: 1,
        category: "Design",
        level: "Beginner",
        duration: 30,
        cost: 2,
        rating: 4.5
    },
    {
        id: 18,
        title: "Video Editing",
        mentor: "Priya",
        mentorId: 2,
        category: "Design",
        level: "Intermediate",
        duration: 60,
        cost: 3,
        rating: 4.7
    },
    {
        id: 19,
        title: "Public Speaking",
        mentor: "Rahul",
        mentorId: 3,
        category: "Language",
        level: "Beginner",
        duration: 30,
        cost: 2,
        rating: 4.6
    },
    {
        id: 20,
        title: "Spanish Basics",
        mentor: "Ananya",
        mentorId: 4,
        category: "Language",
        level: "Beginner",
        duration: 60,
        cost: 3,
        rating: 4.8
    },
    {
        id: 21,
        title: "Piano Basics",
        mentor: "Aarav",
        mentorId: 1,
        category: "Music",
        level: "Beginner",
        duration: 60,
        cost: 3,
        rating: 4.7
    },
    {
        id: 22,
        title: "Excel Basics",
        mentor: "Priya",
        mentorId: 2,
        category: "Academic",
        level: "Beginner",
        duration: 30,
        cost: 2,
        rating: 4.5
    },
    {
        id: 23,
        title: "DBMS Concepts",
        mentor: "Rahul",
        mentorId: 3,
        category: "Academic",
        level: "Intermediate",
        duration: 60,
        cost: 4,
        rating: 4.8
    },
    {
        id: 24,
        title: "C Programming",
        mentor: "Ananya",
        mentorId: 4,
        category: "Programming",
        level: "Beginner",
        duration: 60,
        cost: 3,
        rating: 4.6
    }
];

// Load previously created offers
let customOffers = JSON.parse(
    localStorage.getItem("skillSwapCustomOffers")
) || [];

offers.push(...customOffers);


// ==========================================
// 3. WALLET AND LOCAL STORAGE
// ==========================================

let walletData = JSON.parse(
    localStorage.getItem("skillSwapWallet")
);

if (!walletData) {

    walletData = {};

    members.forEach(member => {
        walletData[member.id] = {
            balance: 10,
            history: []
        };
    });

    saveWallet();
}

function saveWallet() {

    localStorage.setItem(
        "skillSwapWallet",
        JSON.stringify(walletData)
    );
}

function displayWallet() {

    const wallet = walletData[currentMember];

    document.getElementById("walletBalance").textContent =
        wallet.balance;

    const history = document.getElementById("transactionHistory");

    history.innerHTML = "";

    if (wallet.history.length === 0) {

        history.innerHTML =
            `<tr><td colspan="4">No transactions yet.</td></tr>`;

        return;
    }

    wallet.history.forEach(transaction => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${transaction.type}</td>
            <td>${transaction.amount > 0 ? "+" : ""}${transaction.amount}</td>
            <td>${transaction.date}</td>
            <td>${transaction.session}</td>
        `;

        history.appendChild(row);
    });
}


// ==========================================
// 4. AVAILABLE TIME SLOTS
// ==========================================

function generateSlots(offer) {

    const slots = [];

    for (let day = 1; day <= 7; day++) {

        const date = new Date();

        date.setDate(date.getDate() + day);

        [10, 14, 18].forEach(hour => {

            const start = new Date(
                date.getFullYear(),
                date.getMonth(),
                date.getDate(),
                hour, 0, 0
            );

            const end = new Date(
                start.getTime() + offer.duration * 60000
            );

            slots.push({
                id: `${offer.id}-${start.getTime()}`,
                start: start.toISOString(),
                end: end.toISOString()
            });
        });
    }

    return slots;
}

function createOffer() {
    const title = document.getElementById("skillTitle").value.trim();
    const category = document.getElementById("skillCategory").value;
    const level = document.getElementById("skillLevel").value;
    const duration = Number(document.getElementById("skillDuration").value);
    const cost = Number(document.getElementById("skillCost").value);

    // Title validation
    if (title.length < 3) {
        alert("Skill title must contain at least 3 characters!");
        return;
    }

    // Duplicate validation
    const duplicate = offers.some(offer =>
        offer.title.toLowerCase() === title.toLowerCase() &&
        offer.mentorId === currentMember
    );

    if (duplicate) {
        alert("You already created this skill!");
        return;
    }

    // Input validation
    if (
        !["Programming", "Design", "Language", "Music", "Academic"].includes(category) ||
        !["Beginner", "Intermediate", "Advanced"].includes(level) ||
        ![30, 60].includes(duration) ||
        ![1, 2, 3, 4, 5].includes(cost)
    ) {
        alert("Please select valid offer details!");
        return;
    }

    // Time slot validation
    const newSlots = generateSlots({
        id: Math.max(...offers.map(o => o.id)) + 1,
        duration
    });

    if (!newSlots || newSlots.length === 0) {
        alert("Please add at least one available time slot!");
        return;
    }

    const member = members.find(m => m.id === currentMember);

    if (!member) {
        alert("Please select a valid member!");
        return;
    }

    const newOffer = {
        id: Math.max(...offers.map(o => o.id)) + 1,
        title,
        mentor: member.name,
        mentorId: currentMember,
        category,
        level,
        duration,
        cost,
        rating: 0
    };

    offers.push(newOffer);
    customOffers.push(newOffer);

    localStorage.setItem(
        "skillSwapCustomOffers",
        JSON.stringify(customOffers)
    );

    offerSlots[newOffer.id] = newSlots;

    localStorage.setItem(
        "skillSwapSlots",
        JSON.stringify(offerSlots)
    );

    document.getElementById("skillTitle").value = "";

    displayOffers();
    displayMentorSessions();

    alert("Skill Offer Created Successfully!");
}

let offerSlots = JSON.parse(
    localStorage.getItem("skillSwapSlots")
) || {};

// Generate slots for every offer that does not have saved slots
offers.forEach(offer => {
    if (!Array.isArray(offerSlots[offer.id]) ||
        offerSlots[offer.id].length === 0) {

        offerSlots[offer.id] = generateSlots(offer);
    }
});

localStorage.setItem(
    "skillSwapSlots",
    JSON.stringify(offerSlots)
);


// ==========================================
// 5. BOOKING DATA
// ==========================================

let bookings = JSON.parse(
    localStorage.getItem("skillSwapBookings")
) || [];

updateOfferRatings();

function updateOfferRatings() {
    offers.forEach(offer => {
        const ratedBookings = bookings.filter(
            booking =>
                booking.offerId === offer.id &&
                Number.isFinite(booking.rating)
        );

        if (ratedBookings.length > 0) {
            const totalRating = ratedBookings.reduce(
                (sum, booking) => sum + booking.rating,
                0
            );

            offer.rating = Number(
                (totalRating / ratedBookings.length).toFixed(1)
            );
        }
    });
}

function saveBookings() {

    localStorage.setItem(
        "skillSwapBookings",
        JSON.stringify(bookings)
    );
}

function displaySessions() {
    const container = document.getElementById("sessionsContainer");

    const myBookings = bookings.filter(
        booking => booking.learnerId === currentMember
    );

    if (myBookings.length === 0) {
        container.innerHTML = "<p>No sessions booked yet.</p>";
        return;
    }

    container.innerHTML = myBookings.map(booking => {
        const offer = offers.find(o => o.id === booking.offerId);

        return `
            <div class="session-card">
                <h3>${booking.skill || offer.title}</h3>
                <p>Booking ID: ${booking.bookingId}</p>
                <p>Mentor: ${booking.mentor}</p>
                <p>Date: ${new Date(booking.start).toLocaleString()}</p>
                <p>Credits: ${booking.credits}</p>
                <span class="session-status">${booking.status}</span>

                ${booking.status === "Booked" ? `
                    <br><br>
                    <button class="cancel-btn"
                        onclick="cancelBooking('${booking.bookingId}')">
                        Cancel Booking
                    </button>
                ` : ""}

                ${booking.status === "Completed" && !booking.rating ? `
                    <br><br>
                    <select id="rating-${booking.bookingId}">
                        <option value="">Select Rating</option>
                        <option value="1">1 Star</option>
                        <option value="2">2 Stars</option>
                        <option value="3">3 Stars</option>
                        <option value="4">4 Stars</option>
                        <option value="5">5 Stars</option>
                    </select>

                    <button onclick="rateSession('${booking.bookingId}')">
                        Submit Rating
                    </button>
                ` : ""}

                ${booking.rating ? `<p>Your Rating: ⭐ ${booking.rating}/5</p>` : ""}
            </div>
        `;
    }).join("");
}

function rateSession(bookingId) {

    const booking = bookings.find(
        b => b.bookingId === bookingId
    );

    if (!booking || booking.status !== "Completed") {
        alert("Only completed sessions can be rated!");
        return;
    }

    if (booking.rating) {
        alert("You have already rated this session!");
        return;
    }

    const ratingInput = document.getElementById(
        `rating-${bookingId}`
    );

    const rating = Number(ratingInput.value);

    if (rating < 1 || rating > 5) {
        alert("Please select a rating from 1 to 5!");
        return;
    }

    booking.rating = rating;

    // Calculate mentor offer's average rating
    const offer = offers.find(
        o => o.id === booking.offerId
    );

    const ratedBookings = bookings.filter(
        b => b.offerId === booking.offerId && b.rating
    );

    const totalRating = ratedBookings.reduce(
        (sum, b) => sum + b.rating, 0
    );

    offer.rating = Number(
        (totalRating / ratedBookings.length).toFixed(1)
    );

    // Save ratings
    localStorage.setItem(
        "skillSwapBookings",
        JSON.stringify(bookings)
    );

    localStorage.setItem(
        "skillSwapCustomOffers",
        JSON.stringify(customOffers)
    );

    displaySessions();
    displayOffers();

    alert("Thank you! Your rating has been submitted.");
}

function displayMentorSessions() {
    const container = document.getElementById("mentorSessionsContainer");

    const mySessions = bookings
        .filter(booking => booking.mentorId === currentMember)
        .sort((a, b) => new Date(a.start) - new Date(b.start));

    if (mySessions.length === 0) {
        container.innerHTML = "<p>No mentor bookings yet.</p>";
        return;
    }

    container.innerHTML = mySessions.map(booking => {
        const offer = offers.find(o => o.id === booking.offerId);

        const canComplete =
            booking.status === "Booked" &&
            new Date(booking.start) <= new Date();

        return `
            <div class="mentor-session-card">
                <h3>${booking.skill || (offer ? offer.title : "Unknown Skill")}</h3>
                <p>Booking ID: ${booking.bookingId}</p>
                <p>Learner ID: ${booking.learnerId}</p>
                <p>Mentor: ${booking.mentor}</p>
                <p>Date: ${new Date(booking.start).toLocaleString()}</p>
                <p>Status: ${booking.status}</p>

                ${canComplete ? `
                    <button class="complete-btn"
                        onclick="completeSession('${booking.bookingId}')">
                        Mark Completed
                    </button>
                ` : ""}
            </div>
        `;
    }).join("");
}

function completeSession(bookingId) {
    const booking = bookings.find(b => b.bookingId === bookingId);

    if (!booking || booking.status !== "Booked" ||
        booking.mentorId !== currentMember) {
        alert("This session cannot be completed.");
        return;
    }

    if (new Date(booking.start) > new Date()) {
        alert("You can complete the session only after its start time.");
        return;
    }

    booking.status = "Completed";

    const mentorWallet = walletData[booking.mentorId];

    mentorWallet.balance += booking.credits;

    mentorWallet.history.push({
        type: "Earning",
        amount: booking.credits,
        date: new Date().toLocaleString(),
        session: booking.bookingId
    });

    saveBookings();
    saveWallet();

    displayMentorSessions();
    displayWallet();

    alert("Session completed! Mentor earned " + booking.credits + " credits.");
}

function cancelBooking(bookingId) {
    const booking = bookings.find(b => b.bookingId === bookingId);

    if (!booking || booking.status !== "Booked" ||
        booking.learnerId !== currentMember) {
        alert("Booking cannot be cancelled.");
        return;
    }

    const now = new Date();
    const sessionTime = new Date(booking.start);
    const hoursLeft = (sessionTime - now) / (1000 * 60 * 60);

    if (hoursLeft <= 0) {
        alert("Past sessions cannot be cancelled.");
        return;
    }

    const fullRefund = hoursLeft >= 2;

    const refund = fullRefund
        ? booking.credits
        : Math.floor(booking.credits / 2);

    booking.status = "Cancelled";

    walletData[currentMember].balance += refund;

    walletData[currentMember].history.push({
        type: "Refund",
        amount: refund,
        date: new Date().toLocaleString(),
        session: booking.bookingId
    });

    saveBookings();
    saveWallet();

    displaySessions();
    displayWallet();
    displayOffers();

    alert("Booking cancelled! Refund: " + refund + " credits");
}



// ==========================================
// 6. DISPLAY SKILL OFFERS
// ==========================================

function displayOffers() {

    const container =
        document.getElementById("offersContainer");

    const search =
        document.getElementById("searchInput").value.toLowerCase();

    const category =
        document.getElementById("categoryFilter").value;

    const level =
        document.getElementById("levelFilter").value;

    const sort =
        document.getElementById("sortFilter").value;

    let filteredOffers = offers.filter(offer => {

        const matchesSearch =
            offer.title.toLowerCase().includes(search) ||
            offer.mentor.toLowerCase().includes(search);

        const matchesCategory =
            category === "All" || offer.category === category;

        const matchesLevel =
            level === "All" || offer.level === level;

        return matchesSearch && matchesCategory && matchesLevel;
    });

    // Sorting

    if (sort === "cost") {
        filteredOffers.sort((a, b) => a.cost - b.cost);
    }

    if (sort === "rating") {
        filteredOffers.sort((a, b) => b.rating - a.rating);
    }

    container.innerHTML = "";

    if (filteredOffers.length === 0) {

        container.innerHTML = "<p>No skills found.</p>";

        return;
    }

    filteredOffers.forEach(offer => {

        const isOwnOffer =
            offer.mentorId === currentMember;

        const availableSlots = offerSlots[offer.id].filter(slot => {

            return new Date(slot.start) > new Date() &&
                !bookings.some(booking =>
                    booking.slotId === slot.id &&
                    booking.status !== "Cancelled"
                );
        });

        const isFull = availableSlots.length === 0;

        const card = document.createElement("div");

        card.className = "offer-card";

        const slotOptions = availableSlots.map(slot => {

            const date = new Date(slot.start);

            return `
                <option value="${slot.id}">
                    ${date.toLocaleString()}
                </option>
            `;

        }).join("");

        card.innerHTML = `
            <h3>${offer.title}</h3>

            <p><b>Mentor:</b> ${offer.mentor}</p>
            <p><b>Category:</b> ${offer.category}</p>
            <p><b>Level:</b> ${offer.level}</p>
            <p><b>Duration:</b> ${offer.duration} minutes</p>
            <p><b>Credits:</b> ${offer.cost}</p>
            <p><b>Rating:</b> ⭐ ${offer.rating}</p>
            <p><b>Open Slots:</b> ${availableSlots.length}</p>

            <p class="status">
                ${isFull ? "Fully Booked" : ""}
                ${isOwnOffer ? "Your Own Offer" : ""}
            </p>

            <select class="slot-select"
                id="slot-${offer.id}"
                ${isFull || isOwnOffer ? "disabled" : ""}>

                ${isFull
                ? `<option>No slots available</option>`
                : slotOptions}
            </select>

            <button
                onclick="bookSession(${offer.id})"
                ${isFull || isOwnOffer ? "disabled" : ""}>

                ${isFull
                ? "Fully Booked"
                : isOwnOffer
                    ? "Your Offer"
                    : "Book Now"}

            </button>
        `;

        container.appendChild(card);
    });
}


// ==========================================
// 7. BOOKING FUNCTION
// ==========================================

function bookSession(offerId) {

    const offer = offers.find(
        item => item.id === offerId
    );

    const selectedSlotId =
        document.getElementById(`slot-${offerId}`).value;

    const slot = offerSlots[offerId].find(
        item => item.id === selectedSlotId
    );

    // Check own offer

    if (offer.mentorId === currentMember) {

        alert("You cannot book your own offer!");

        return;
    }

    // Check valid slot

    if (!slot || new Date(slot.start) <= new Date()) {

        alert("Invalid or past time slot!");

        return;
    }

    // Check slot availability

    const isTaken = bookings.some(booking =>
        booking.slotId === selectedSlotId &&
        booking.status !== "Cancelled"
    );

    if (isTaken) {

        alert("This slot is already booked!");

        displayOffers();

        return;
    }

    // Check credits

    if (walletData[currentMember].balance < offer.cost) {

        alert("Not enough credits!");

        return;
    }

    // Check active bookings

    const activeBookings = bookings.filter(booking =>
        booking.learnerId === currentMember &&
        booking.status === "Booked"
    );

    if (activeBookings.length >= 3) {

        alert("Booking limit reached! Maximum 3 active bookings.");

        return;
    }

    // Check overlapping sessions

    const newStart = new Date(slot.start);
    const newEnd = new Date(slot.end);

    const hasOverlap = activeBookings.some(booking => {

        const oldStart = new Date(booking.start);
        const oldEnd = new Date(booking.end);

        return newStart < oldEnd && newEnd > oldStart;
    });

    if (hasOverlap) {

        alert("You already have another session at this time!");

        return;
    }

    // Generate unique booking ID

    const bookingId =
        "SS" + Date.now() +
        Math.floor(Math.random() * 1000);

    // Create booking

    const newBooking = {

        bookingId: bookingId,
        offerId: offer.id,
        slotId: slot.id,
        learnerId: currentMember,
        mentorId: offer.mentorId,
        skill: offer.title,
        mentor: offer.mentor,
        start: slot.start,
        end: slot.end,
        credits: offer.cost,
        status: "Booked"
    };

    bookings.push(newBooking);

    saveBookings();

    // Deduct credits

    walletData[currentMember].balance -= offer.cost;

    walletData[currentMember].history.push({

        type: "Booking",
        amount: -offer.cost,
        date: new Date().toLocaleString(),
        session: offer.title + " (" + bookingId + ")"

    });

    saveWallet();

    // Update screen

    displayWallet();
    displaySessions();
    displayMentorSessions();
    displayOffers();

    alert(
        "Booking Successful!\n" +
        "Booking ID: " + bookingId + "\n" +
        "Skill: " + offer.title + "\n" +
        "Credits Deducted: " + offer.cost
    );
}


// ==========================================
// 8. SEARCH AND FILTER EVENTS
// ==========================================

document.getElementById("searchInput")
    .addEventListener("input", displayOffers);

document.getElementById("categoryFilter")
    .addEventListener("change", displayOffers);

document.getElementById("levelFilter")
    .addEventListener("change", displayOffers);

document.getElementById("sortFilter")
    .addEventListener("change", displayOffers);


// ==========================================
// 9. MEMBER SWITCHING
// ==========================================

document.getElementById("memberSelect")
    .addEventListener("change", function () {

        currentMember = Number(this.value);

        displayOffers();
        displayWallet();
        displaySessions();
        displayMentorSessions();
    });


// ==========================================
// 10. INITIAL DISPLAY
// ==========================================

displayOffers();
displayWallet();
displaySessions();
displayMentorSessions();

