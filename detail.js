/* FIND CURRENT OBJECT */

const currentID = document.body.dataset.object;

const currentIndex = items.findIndex(function(item) {

    return item.id === currentID;

});


if (currentIndex === -1) {

    document.body.innerHTML = `

        <p>Object not found.</p>

        <a href="index.html">
            BACK TO BAG
        </a>

    `;

} else {

    renderPage(currentIndex);

}


/* GENERATE DETAIL PAGE */

function renderPage(index) {

    const item = items[index];

    const number = String(index + 1).padStart(2, "0");


    /* PREVIOUS OBJECT */

    const previous = items[
        (index - 1 + items.length) % items.length
    ];


    /* NEXT OBJECT */

    const next = items[
        (index + 1) % items.length
    ];


    /* COUNT TOTAL USAGE */

    const total = item.records.filter(function(record) {

        return record[0] !== "NOT USED";

    }).length;


    /* GENERATE USAGE RECORDS */

    const records = item.records.map(function(record) {

        return `

            <div class="usage-record">

                <h2 class="usage-time">
                    ${record[0]}
                </h2>

                <p class="usage-description">
                    ${record[1]}
                </p>

            </div>

        `;

    }).join("");


    /* PAGE TITLE */

    document.title =
        item.name + " — A Day in My Bag";


    /* PAGE STRUCTURE */

    document.body.innerHTML = `

        <header class="detail-header">

            <a href="index.html">
                ← BACK TO BAG
            </a>

            <span>
                A DAY IN MY BAG
            </span>

        </header>


        <main class="detail-main">


            <section class="image-section">

                <span class="figure-number">
                    FIG. ${number} — PERSONAL OBJECT
                </span>

                <img
                    class="detail-image"
                    src="${item.image}"
                    alt="${item.name}"
                    tabindex="0"
                    role="button"
                    aria-label="Shake ${item.name}"
                >

                <span class="image-caption">
                    CLICK THE OBJECT
                </span>

            </section>


            <section class="info-section">

                <span class="detail-index">
                    ${number} / 11
                </span>

                <h1 class="detail-title">
                    ${item.name}
                </h1>

                <span class="section-label">
                    DAILY USAGE RECORD
                </span>

                ${records}

                <div class="total-usage">

                    TOTAL USAGE —

                    ${String(total).padStart(2, "0")}

                </div>

            </section>


        </main>


        <footer class="detail-footer">

            <a
                class="previous-object"
                href="${previous.id}.html"
            >
                ← ${previous.name.toUpperCase()}
            </a>

            <span>
                ${number} / 11
            </span>

            <a
                class="next-object"
                href="${next.id}.html"
            >
                ${next.name.toUpperCase()} →
            </a>

        </footer>

    `;


    /* SELECT IMAGE */

    const image = document.querySelector(".detail-image");


    /* CLICK IMAGE TO SHAKE */

    image.addEventListener("click", function() {

        shakeElement(image);

    });


    /* KEYBOARD INTERACTION */

    image.addEventListener("keydown", function(event) {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            shakeElement(image);

        }

    });

}