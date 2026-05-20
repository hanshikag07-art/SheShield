// =========================
// LOADER
// =========================

window.onload = function () {

    let loader =
    document.getElementById("loader");

    if(loader){

        loader.style.display = "none";

    }

};


// =========================
// SOS POPUP
// =========================

let sosBtn =
document.getElementById("sosBtn");

let popup =
document.getElementById("popup");

let closePopup =
document.getElementById("closePopup");

let popupText =
document.getElementById("popupText");


if(sosBtn){

    sosBtn.onclick = function () {

        popup.classList.add("show");

        popupText.innerHTML =
        "Sending emergency alert...";

        setTimeout(() => {

            popupText.innerHTML =
            "✅ Emergency alert sent successfully!";


            // Save SOS History

            let currentTime =

            new Date().toLocaleString();


            localStorage.setItem(

                "sosHistory",

                currentTime

            );


            let historyBox =
            document.getElementById("historyBox");


            if(historyBox){

                historyBox.innerHTML =

                `
                🚨 Last Emergency Alert:

                <br><br>

                ${currentTime}
                `;

            }

        }, 2000);

    };

}


if(closePopup){

    closePopup.onclick = function () {

        popup.classList.remove("show");

    };

}


// =========================
// THEME TOGGLE
// =========================

let themeBtn =
document.getElementById("themeToggle");


// Load Saved Theme

if(localStorage.getItem("theme") === "light"){

    document.body.classList.add("light-mode");

    themeBtn.innerHTML = "☀️";

}


if(themeBtn){

    themeBtn.onclick = function () {

        document.body.classList.toggle("light-mode");


        if(document.body.classList.contains("light-mode")){

            themeBtn.innerHTML = "☀️";

            localStorage.setItem(

                "theme",

                "light"

            );

        }

        else{

            themeBtn.innerHTML = "🌙";

            localStorage.setItem(

                "theme",

                "dark"

            );

        }

    };

}


// =========================
// LIVE LOCATION
// =========================

let locationBtn =
document.getElementById("locationBtn");

let locationText =
document.getElementById("locationText");


if(locationBtn){

    locationBtn.onclick = function () {

        locationText.innerHTML =
        "📍 Fetching your live location...";

        if (navigator.geolocation) {

            navigator.geolocation.getCurrentPosition(

                function (position) {

                    let latitude =
                    position.coords.latitude;

                    let longitude =
                    position.coords.longitude;

                    let mapsLink =

                    `https://www.google.com/maps?q=${latitude},${longitude}`;


                    locationText.innerHTML =

                    `
                    ✅ Location shared successfully

                    <br><br>

                    Latitude: ${latitude}

                    <br><br>

                    Longitude: ${longitude}

                    <br><br>

                    <a href="${mapsLink}"
                    target="_blank">

                    Open In Google Maps

                    </a>
                    `;

                },

                function () {

                    locationText.innerHTML =
                    "❌ Location permission denied.";

                }

            );

        }

        else {

            locationText.innerHTML =
            "❌ Geolocation not supported.";

        }

    };

}


// =========================
// HAMBURGER MENU
// =========================

let menuToggle =
document.getElementById("menuToggle");

let navLinks =
document.getElementById("navLinks");


if(menuToggle){

    menuToggle.onclick = function () {

        navLinks.classList.toggle("active");

    };

}


// =========================
// SCROLL ANIMATION
// =========================

let hiddenElements =
document.querySelectorAll(".hidden");


window.addEventListener("scroll", function () {

    hiddenElements.forEach(function (element) {

        let elementTop =
        element.getBoundingClientRect().top;

        let windowHeight =
        window.innerHeight;

        if (elementTop < windowHeight - 100) {

            element.classList.add("show");

        }

    });

});


// =========================
// BACK TO TOP BUTTON
// =========================

let topBtn =
document.getElementById("topBtn");


window.addEventListener("scroll", function () {

    if (topBtn){

        if (window.scrollY > 300) {

            topBtn.style.display = "block";

        }

        else {

            topBtn.style.display = "none";

        }

    }

});


if(topBtn){

    topBtn.onclick = function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    };

}


// =========================
// CONTACT FORM VALIDATION
// =========================

let sendBtn =
document.getElementById("sendBtn");


if(sendBtn){

    sendBtn.onclick = function () {

        let name =
        document.getElementById("name").value;

        let email =
        document.getElementById("email").value;

        let message =
        document.getElementById("message").value;

        let formMessage =
        document.getElementById("formMessage");


        if (name === "" || email === "" || message === "") {

            alert("❌ Please fill all fields");

        }

        else {

            alert("✅ Message Sent Successfully");

            formMessage.innerHTML =
            "✅ Message Sent Successfully";

        }

    };

}


// =========================
// EMERGENCY CONTACT SAVE
// =========================

let saveContactBtn =
document.getElementById("saveContactBtn");

let savedContacts =
document.getElementById("savedContacts");


if(saveContactBtn){

    saveContactBtn.onclick = function () {

        let name =
        document.getElementById("contactName").value;

        let relation =
        document.getElementById("contactRelation").value;

        let phone =
        document.getElementById("contactPhone").value;


        if (name === "" || relation === "" || phone === "") {

            alert("❌ Please fill all fields");

            return;

        }


        let contact = {

            name: name,

            relation: relation,

            phone: phone

        };


        let contacts =

        JSON.parse(localStorage.getItem("contacts"))

        || [];


        contacts.push(contact);


        localStorage.setItem(

            "contacts",

            JSON.stringify(contacts)

        );


        displayContacts();


        document.getElementById("contactName").value = "";

        document.getElementById("contactRelation").value = "";

        document.getElementById("contactPhone").value = "";


        alert("✅ Contact Saved Successfully");

    };

}


// =========================
// DISPLAY CONTACTS
// =========================

function displayContacts() {

    if(!savedContacts){

        return;

    }

    let contacts =

    JSON.parse(localStorage.getItem("contacts"))

    || [];


    savedContacts.innerHTML = "";


    contacts.forEach((contact) => {

        savedContacts.innerHTML +=

        `
        <div class="saved-contact">

            <h2>${contact.name}</h2>

            <p>${contact.relation}</p>

            <p>${contact.phone}</p>

        </div>
        `;

    });

}


displayContacts();


// =========================
// LOAD SOS HISTORY
// =========================

let savedHistory =

localStorage.getItem("sosHistory");


let historyBox =
document.getElementById("historyBox");


if(savedHistory && historyBox){

    historyBox.innerHTML =

    `
    🚨 Last Emergency Alert:

    <br><br>

    ${savedHistory}
    `;

}


// =========================
// VOICE ALERT SYSTEM
// =========================

let voiceBtn =
document.getElementById("voiceBtn");


if(voiceBtn){

    voiceBtn.onclick = function(){

        let speech =

        new SpeechSynthesisUtterance(

            "Emergency Alert Activated. Your live location has been shared successfully."

        );

        speech.lang = "en-US";

        speech.volume = 1;

        speech.rate = 1;

        speech.pitch = 1;

        window.speechSynthesis.speak(speech);

    };

}