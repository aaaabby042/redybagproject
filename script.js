const items = [

    {
        id: "airpods",
        name: "AirPods",
        emoji: "🎧",
        image: "airpods.PNG",
        x: 16,
        y: 17,
        records: [
            ["8:32 AM", "I put them on when I left home and started walking to the subway."]
        ]
    },

    {
        id: "laptop",
        name: "Laptop",
        emoji: "💻",
        image: "laptop.PNG",
        x: 48,
        y: 15,
        records: [
            ["9:13 AM", "I opened my laptop when my first class started."],
            ["12:10 PM", "I opened my laptop when my second class started."]
        ]
    },

    {
        id: "lipgloss",
        name: "Lip Gloss",
        emoji: "💄",
        image: "lipgloss.PNG",
        x: 81,
        y: 18,
        records: [
            ["10:24 AM", "I used my lip gloss during a class break."],
            ["4:25 PM", "I used my lip gloss on my way home."]
        ]
    },

    {
        id: "notebook",
        name: "Notebook",
        emoji: "📓",
        image: "notebook.jpg",
        x: 18,
        y: 48,
        records: [
            ["9:55 AM", "I opened my notebook to record something interesting in class."]
        ]
    },

    {
        id: "cardholder",
        name: "Card Holder",
        emoji: "💳",
        image: "cardholder.PNG",
        x: 81,
        y: 48,
        records: [
            ["8:45 AM", "I used my card holder when I took the subway to university."],
            ["2:00 PM", "I used my card holder when I bought some food."],
            ["2:20 PM", "I used my card holder when I took the subway home."]
        ]
    },

    {
        id: "perfume",
        name: "Perfume",
        emoji: "🧴",
        image: "perfume.PNG",
        x: 49,
        y: 43,
        records: [
            ["7:59 AM", "I used perfume before leaving my apartment."]
        ]
    },

    {
        id: "pencilcase",
        name: "Pencil Case",
        emoji: "✏️",
        image: "pencilcase.PNG",
        x: 12,
        y: 79,
        records: [
            ["9:54 AM", "I used my pencil case when I used my notebook."]
        ]
    },

    {
        id: "eyedrop",
        name: "Eye Drops",
        emoji: "💧",
        image: "eyedrop.PNG",
        x: 31,
        y: 76,
        records: [
            ["10:27 AM", "I used my eye drops during a class break."],
            ["1:50", "I used my eye drops when I finished class."]
        ]
    },

    {
        id: "sunglass",
        name: "Sunglasses",
        emoji: "🕶️",
        image: "sunglass.PNG",
        x: 69,
        y: 78,
        records: [
            ["8:30 AM", "I wore my sunglasses when I left home."],
            ["3:00", "I wore my sunglasses when I left university."]
        ]
    },

    {
        id: "cigarette",
        name: "Cigarette",
        emoji: "🚬",
        image: "cigarette.PNG",
        x: 88,
        y: 79,
        records: [
            ["8:24 PM", "I smoked when I was walking near my apartment."]
        ]
    },

    {
        id: "compact",
        name: "Compact",
        emoji: "🪞",
        image: "compact.PNG",
        x: 50,
        y: 79,
        records: [
            ["NOT USED", "I didn't use my compact because I was too lazy to wear makeup that day."]
        ]
    }

];


/* REUSABLE SHAKE FUNCTION */

function shakeElement(element) {

    element.classList.remove("shake");

    void element.offsetWidth;

    element.classList.add("shake");

}


/* INITIALIZE HOME PAGE */

if (document.getElementById("stage")) {

    initializeBag();

}


function initializeBag() {

    const stage = document.getElementById("stage");
    const bag = document.getElementById("bag");
    const objects = document.getElementById("objects");

    const closeBag = document.getElementById("close-bag");
    const instruction = document.getElementById("instruction");

    const objectNumber = document.getElementById("object-number");
    const objectName = document.getElementById("object-name");
    const objectDescription = document.getElementById("object-description");


    /* CREATE OBJECTS */

    items.forEach(function(item, index) {

        const object = document.createElement("button");

        object.classList.add("object");

        object.setAttribute("aria-label", item.name);

        object.tabIndex = -1;

        const number = String(index + 1).padStart(2, "0");


        /* DESKTOP POSITION */

        object.style.setProperty(
            "--x",
            item.x + "%"
        );

        object.style.setProperty(
            "--y",
            item.y + "%"
        );

        object.style.setProperty(
            "--delay",
            index * 45 + "ms"
        );

        object.style.setProperty(
            "--rotation",
            Math.random() * 20 - 10 + "deg"
        );


        /* MOBILE POSITION */

        const column = index % 3;
        const row = Math.floor(index / 3);

        object.style.setProperty(
            "--mobile-x",
            18 + column * 32 + "%"
        );

        object.style.setProperty(
            "--mobile-y",
            13 + row * 22 + "%"
        );


        /* OBJECT CONTENT */

        object.innerHTML = `

            <span class="object-index">
                ${number}
            </span>

            <span class="object-visual">

                <span class="emoji" aria-hidden="true">
                    ${item.emoji}
                </span>

                <img
                    class="real-image"
                    src="${item.image}"
                    alt="${item.name}"
                >

            </span>

            <span class="object-label">
                ${item.name}
            </span>

        `;

        objects.appendChild(object);


        /* CLICK TO SHAKE */

        object.addEventListener("click", function() {

            if (!stage.classList.contains("open")) {
                return;
            }

            const visual = object.querySelector(".object-visual");

            shakeElement(visual);

            showInformation(item, index);

        });


        /* IMAGE FALLBACK */

        const image = object.querySelector(".real-image");

        function handleMissingImage() {

            image.remove();

            object.classList.add("missing-image");

        }

        image.addEventListener(
            "error",
            handleMissingImage
        );

        if (image.complete && image.naturalWidth === 0) {

            handleMissingImage();

        }

    });


    /* DISPLAY OBJECT INFORMATION */

    function showInformation(item, index) {

        objectNumber.textContent =
            String(index + 1).padStart(2, "0") + " / 11";

        objectName.textContent = item.name;

        objectDescription.innerHTML = "";


        item.records.forEach(function(record) {

            const row = document.createElement("div");

            row.classList.add("record");

            row.innerHTML = `

                <span class="record-time">
                    ${record[0]}
                </span>

                <span class="record-text">
                    ${record[1]}
                </span>

            `;

            objectDescription.appendChild(row);

        });


        /* DETAIL PAGE LINK */

        const detailLink = document.createElement("a");

        detailLink.classList.add("view-details");

        detailLink.href = item.id + ".html";

        detailLink.textContent = "VIEW DETAILS →";

        objectDescription.appendChild(detailLink);

    }


    /* OPEN BAG — ONLY WHEN CLICKED */

    function openBag() {

        if (stage.classList.contains("open")) {
            return;
        }

        const allObjects = document.querySelectorAll(".object");

        allObjects.forEach(function(object) {

            const rotation = Math.random() * 20 - 10;

            object.style.setProperty(
                "--rotation",
                rotation + "deg"
            );

            object.tabIndex = 0;

        });

        stage.classList.add("open");

        bag.tabIndex = -1;

        closeBag.disabled = false;

        instruction.textContent =
            "HOVER TO REVEAL / CLICK TO SHAKE";

        objectNumber.textContent = "11 / 11";

        objectName.textContent = "What's inside?";

        objectDescription.textContent =
            "Hover over an object to reveal its real appearance. Click to discover its story.";

    }


    /* CLOSE BAG */

    function resetBag() {

        stage.classList.remove("open");

        document.querySelectorAll(".object").forEach(function(object) {

            object.tabIndex = -1;

            object.querySelector(".object-visual")
                .classList.remove("shake");

        });

        bag.tabIndex = 0;

        closeBag.disabled = true;

        instruction.textContent =
            "CLICK THE BAG TO BEGIN";

        objectNumber.textContent = "00 / 11";

        objectName.textContent = "A day in my bag.";

        objectDescription.textContent =
            "Open the bag to discover what's inside.";

    }


    /* CLICK EVENTS */

    bag.addEventListener("click", openBag);

    closeBag.addEventListener("click", function() {

        resetBag();

        bag.focus();

    });


    /* ALWAYS START WITH A CLOSED BAG */

    resetBag();


    /* REMOVE OLD OPEN PARAMETER */

    const currentURL = new URL(window.location.href);

    if (currentURL.searchParams.has("open")) {

        currentURL.searchParams.delete("open");

        try {

            window.history.replaceState(
                null,
                "",
                currentURL.href
            );

        } catch (error) {

            // The bag remains closed even if the browser
            // does not allow the URL to be changed.

        }

    }


    /* RESET WHEN RETURNING WITH BROWSER BACK BUTTON */

    window.addEventListener("pageshow", function(event) {

        if (event.persisted) {

            resetBag();

        }

    });

}