// js qr code
document.addEventListener("DOMContentLoaded", function () {
    new QRCode(document.getElementById("footer-qr"), {
        text: "https://drive.google.com/file/d/1TgBfdu9M2OJC37KDScpyEYfGWi8EQZ4X/view?usp=sharing",
        width: 150,
        height: 150
    });
});

// products
function filterSelection(category) {
            const items = document.getElementsByClassName("filter-item");
            const buttons = document.getElementsByClassName("btn-custom");

            

            for (let i = 0; i < items.length; i++) {
                items[i].classList.remove("d-none");
                items[i].classList.remove("fade-in");

                if (category == "all" || items[i].getAttribute("data-category") == category) {
                    items[i].classList.add("fade-in");
                } else {
                    items[i].classList.add("d-none");
                }
            }
        }
        // about us counter
        const counters = document.querySelectorAll(".counter");

        counters.forEach(counter => {
            const target = +counter.dataset.target;
            let current = 0;
            const speed = 200;

            const updateCounter = () => {
                const increment = Math.ceil(target / speed);
                current += increment;

                if (current < target) {
                    counter.innerText = current;
                    setTimeout(updateCounter, 20);
                } else {
                    counter.innerText = target;
                }
            };

            updateCounter();
        });
        // faqs css
        document.addEventListener("DOMContentLoaded", function() {
    
    // Select all elements with the unique class name
    const faqQuestions = document.querySelectorAll(".faqs-question");

    faqQuestions.forEach(question => {
        question.addEventListener("click", () => {
            
            // 1. Check for currently active item to close it (Accordion behavior)
            const currentlyActive = document.querySelector(".faqs-question.active");
            
            if(currentlyActive && currentlyActive !== question) {
                currentlyActive.classList.remove("active");
                currentlyActive.nextElementSibling.style.maxHeight = null;
            }

            // 2. Toggle the clicked item
            question.classList.toggle("active");
            
            // 3. Handle the slide animation
            const answer = question.nextElementSibling;
            
            if(question.classList.contains("active")){
                // Set max-height to the scrollHeight (actual height of content)
                answer.style.maxHeight = answer.scrollHeight + "px";
            } else {
                // Collapse it
                answer.style.maxHeight = null;
            }
        });
    });

});
