// ==========================
// AI Hajj Timeline
// ==========================

document.addEventListener("DOMContentLoaded", function () {

    // ==========================
    // Day Switching
    // ==========================

    const buttons = document.querySelectorAll(".day-btn");
    const contents = document.querySelectorAll(".day-content");

    buttons.forEach(button => {

        button.addEventListener("click", function () {

            // Remove active class
            buttons.forEach(btn => btn.classList.remove("active"));
            contents.forEach(content => content.classList.remove("active"));

            // Add active class
            button.classList.add("active");

            const target = document.getElementById(button.dataset.day);

            target.classList.add("active");

            // Smooth scroll
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    // ==========================
    // Step Card Animation
    // ==========================

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {
        threshold: 0.2
    });

    document.querySelectorAll(".step-card").forEach(card => {

        observer.observe(card);

    });


    // ==========================
    // Progress Bar
    // ==========================

    const progress = document.createElement("div");

    progress.className = "progress-bar";

    document.body.appendChild(progress);

    window.addEventListener("scroll", () => {

        const totalHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        const progressHeight =
            (window.pageYOffset / totalHeight) * 100;

        progress.style.width = progressHeight + "%";

    });


    // ==========================
    // Hero Button
    // ==========================

    const heroBtn = document.querySelector(".hero-btn");

    if (heroBtn) {

        heroBtn.addEventListener("click", function (e) {

            e.preventDefault();

            document.querySelector("#timeline").scrollIntoView({

                behavior: "smooth"

            });

        });

    }


    // ==========================
    // Active Navigation on Scroll
    // ==========================

    window.addEventListener("scroll", function () {

        const cards = document.querySelectorAll(".step-card");

        cards.forEach(card => {

            const top = card.getBoundingClientRect().top;

            if (top < window.innerHeight - 100) {

                card.classList.add("show");

            }

        });

    });

});

// Animate AI Tips & Duas Cards

document.querySelectorAll(".info-card").forEach(card => {
    observer.observe(card);
});

// ==========================
// Q&A (Hajj & Umrah) interactivity
// ==========================

document.addEventListener('DOMContentLoaded', function () {
    function initQA() {
        const questions = document.querySelectorAll('.qa-question');
        const search = document.getElementById('qa-search');
        const clearBtn = document.getElementById('qa-clear');
        const sideBtns = document.querySelectorAll('.assistant-sidebar .side-btn');

        // question click toggles
        questions.forEach(q => {
            q.addEventListener('click', function () {
                const already = q.classList.contains('active');
                document.querySelectorAll('.qa-card').forEach(x => x.classList.remove('active'));
                if (!already) q.classList.add('active');
                const id = q.dataset.answer;
                const el = document.getElementById(id);
                if (el) el.scrollIntoView({behavior: 'smooth', block: 'center'});
            });
        });

        // sidebar navigation
        sideBtns.forEach(btn => {
            btn.addEventListener('click', function () {
                sideBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const target = btn.dataset.target;
                document.querySelectorAll('.qa-area').forEach(area => area.style.display = 'none');
                const el = document.getElementById(target);
                if (el) el.style.display = '';
                // show 'all' if target missing
                if (!el && target === 'all') document.getElementById('all').style.display = '';
            });
        });

        // search within visible area
        if (search) {
            search.addEventListener('input', function () {
                const term = this.value.trim().toLowerCase();
                const visibleArea = Array.from(document.querySelectorAll('.qa-area')).find(a => a.style.display !== 'none');
                const cards = (visibleArea || document).querySelectorAll('.qa-card');
                cards.forEach(card => {
                    const text = card.textContent.toLowerCase();
                    card.parentElement.style.display = text.indexOf(term) !== -1 || term === '' ? '' : 'none';
                });
            });
        }

        if (clearBtn) {
            clearBtn.addEventListener('click', function () {
                const s = document.getElementById('qa-search'); if (s) s.value = '';
                document.querySelectorAll('.qa-card').forEach(card => card.parentElement.style.display = '');
            });
        }

        // ensure default view shows All
        document.querySelectorAll('.qa-area').forEach(a => a.style.display = 'none');
        const all = document.getElementById('all'); if (all) all.style.display = '';
    }

    initQA();

});