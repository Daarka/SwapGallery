// include.js — fetches [data-include] files and injects their contents.
document.addEventListener('DOMContentLoaded', function () {
    var slots = document.querySelectorAll('[data-include]');
    if (!slots.length) return;

    var pending = slots.length;

    slots.forEach(function (el) {
        var file = el.getAttribute('data-include');
        fetch(file, { cache: 'no-cache' })
            .then(function (r) {
                if (!r.ok) throw new Error('HTTP ' + r.status + ' for ' + file);
                return r.text();
            })
            .then(function (html) {
                el.innerHTML = html;
                if (--pending === 0) {
                    var current = document.body.getAttribute('data-page');
                    var btn = document.querySelector('.cs-sidebar-col .nav-link[data-page="' + current + '"]');
                    if (btn) btn.classList.add('active');
                }
            })
            .catch(function (err) {
                console.error('Include failed:', file, err);
                el.innerHTML = '<!-- failed to load ' + file + ' -->';
                if (--pending === 0) {
                    var current = document.body.getAttribute('data-page');
                    var btn = document.querySelector('.cs-sidebar-col .nav-link[data-page="' + current + '"]');
                    if (btn) btn.classList.add('active');
                }
            });
    });
});