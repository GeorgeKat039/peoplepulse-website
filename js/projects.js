// Select filter buttons and project items

const filterButtons = document.querySelectorAll(".pp-filter-btn");
const projectItems = document.querySelectorAll(".pp-project-item");


// Project filtering

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Remove active class from all buttons

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        // Activate selected button

        button.classList.add("active");

        // Get selected filter

        const filter = button.dataset.filter;

        // Filter project items

        projectItems.forEach(function(item) {

            const category = item.dataset.category;

            if (filter === "all" || filter === category) {
                item.style.display = "";
            } else {
                item.style.display = "none";
            }

        });

    });

});