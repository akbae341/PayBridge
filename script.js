
/* =====================================
   PAYBRIDGE - PREMIUM JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // 1. Get HTML Elements

    const paymentForm = document.getElementById("paymentForm");
    const currencySelect = document.getElementById("currency");
    const amountInput = document.getElementById("amount");
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");


    // 2. Currency Configuration

    const currencySettings = {
        PKR: {
            symbol: "Rs.",
            locale: "en-PK"
        },

        USD: {
            symbol: "$",
            locale: "en-US"
        }
    };


    // 3. Update Currency Display

    function updateCurrency() {

        const selectedCurrency = currencySelect.value;

        const settings = currencySettings[selectedCurrency];

        if (settings) {
            amountInput.placeholder =
                "Enter amount in " + selectedCurrency;
        }
    }

    if (currencySelect) {
        currencySelect.addEventListener(
            "change",
            updateCurrency
        );
    }


    // 4. Create Notification System

    const notification = document.createElement("div");

    notification.id = "paybridge-notification";

    notification.setAttribute("role", "status");
    notification.setAttribute("aria-live", "polite");

    notification.style.cssText = `
        position: fixed;
        top: 25px;
        right: 25px;
        max-width: 340px;
        padding: 18px 22px;
        background: #10264d;
        color: white;
        border-radius: 12px;
        box-shadow: 0 8px 30px rgba(0,0,0,0.2);
        z-index: 9999;
        font-size: 14px;
        line-height: 1.6;
        display: none;
    `;

    document.body.appendChild(notification);


    function showNotification(message, type) {

        notification.style.display = "block";

        notification.style.background =
            type === "error" ? "#a52a2a" : "#10264d";

        notification.textContent = message;

        notification.style.borderLeft =
            type === "error"
                ? "5px solid #ffaaaa"
                : "5px solid #21b6a8";

        window.clearTimeout(notification.timer);

        notification.timer = window.setTimeout(function () {
            notification.style.display = "none";
        }, 4500);
    }


    // 5. Payment Form Validation

    if (paymentForm) {

        paymentForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = nameInput.value.trim();

            const email = emailInput.value.trim();

            const amount = Number(amountInput.value);

            const currency = currencySelect.value;

            const reference =
                document.getElementById("reference").value.trim();


            // Validate Name

            if (name.length < 2) {

                showNotification(
                    "Please enter a valid full name.",
                    "error"
                );

                nameInput.focus();

                return;
            }


            // Validate Email

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                showNotification(
                    "Please enter a valid email address.",
                    "error"
                );

                emailInput.focus();

                return;
            }


            // Validate Amount

            if (!Number.isFinite(amount) || amount <= 0) {

                showNotification(
                    "Please enter a valid payment amount.",
                    "error"
                );

                amountInput.focus();

                return;
            }


            // Validate Currency

            if (!currencySettings[currency]) {

                showNotification(
                    "Please select a valid currency.",
                    "error"
                );

                return;
            }


            // Format Amount

            const formattedAmount =
                new Intl.NumberFormat(
                    currencySettings[currency].locale,
                    {
                        style: "currency",
                        currency: currency,
                        maximumFractionDigits: 2
                    }
                ).format(amount);


            // Display Confirmation

            const confirmation =
                "Your payment information is ready.\n\n" +
                "Name: " + name + "\n" +
                "Email: " + email + "\n" +
                "Amount: " + formattedAmount + "\n" +
                "Reference: " + (reference || "Not provided") +
                "\n\nNo payment has been processed.";

            showNotification(
                "PayBridge: Your information has been validated. Payment processing is not connected yet.",
                "success"
            );

            console.log(confirmation);

            console.log("Currency:", currency);

            console.log("Amount:", formattedAmount);

        });

    }


    // 6. Navigation Interaction

    const navigationLinks =
        document.querySelectorAll(".nav-links a");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navigationLinks.forEach(function (item) {

                item.style.color = "";

            });

            link.style.color = "#2868d7";

        });

    });


    // 7. Console Welcome Message

    console.log(
        "Welcome to PayBridge!"
    );

    console.log(
        "Premium Fintech Interface Loaded Successfully."
    );

    console.log(
        "PKR and USD currency selection is active."
    );


    // 8. Initialize Currency

    updateCurrency();

});
