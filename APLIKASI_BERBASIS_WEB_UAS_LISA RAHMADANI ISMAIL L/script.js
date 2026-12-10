/* ===== MODE GELAP / TERANG ===== */
function toggleTheme() {
    document.body.classList.toggle("dark");
    var gelap = document.body.classList.contains("dark");
    updateTombolTema(gelap);
    try { localStorage.setItem("tema", gelap ? "dark" : "light"); } catch (e) {}
}

function updateTombolTema(gelap) {
    var btn = document.getElementById("themeBtn");
    if (btn) btn.innerText = gelap ? "☀️ Mode Terang" : "🌙 Mode Gelap";
}

/* Ingat pilihan tema terakhir */
(function () {
    try {
        if (localStorage.getItem("tema") === "dark") {
            document.body.classList.add("dark");
            updateTombolTema(true);
        }
    } catch (e) {}
})();

/* ===== MENU HP ===== */
function toggleMenu() {
    var links = document.getElementById("navLinks");
    var btn = document.getElementById("menuBtn");
    var terbuka = links.classList.toggle("open");
    btn.setAttribute("aria-expanded", terbuka);
}

document.querySelectorAll("#navLinks a").forEach(function (a) {
    a.addEventListener("click", function () {
        document.getElementById("navLinks").classList.remove("open");
        document.getElementById("menuBtn").setAttribute("aria-expanded", false);
    });
});

/* ===== FORM KONTAK ===== */
function kirimPesan(event) {
    event.preventDefault();

    var nama = document.getElementById("nama").value;
    var email = document.getElementById("email").value;
    var pesan = document.getElementById("pesan").value;

    document.getElementById("hasil").innerText =
        "Terima kasih " + nama + ", aplikasi email kamu akan terbuka untuk mengirim pesan.";
    document.getElementById("hasil").classList.add("tampil");

    /* Buka aplikasi email dengan isi pesan yang sudah terisi */
    var subjek = encodeURIComponent("Pesan dari " + nama + " (via My Digital CV)");
    var isi = encodeURIComponent(pesan + "\n\nDari: " + nama + " <" + email + ">");
    window.location.href = "mailto:lisalubis93@gmail.com?subject=" + subjek + "&body=" + isi;

    document.querySelector("form").reset();
}

/* ===================================================
   DATA SERTIFIKAT & PENGHARGAAN
   Mau menambah sertifikat baru? Cukup salin satu blok { ... }
   di bawah ini, lalu isi datanya.
   - gambar : taruh file di folder images/sertifikat/ lalu tulis
              path-nya, contoh "images/sertifikat/iflc.jpg".
              Kalau dikosongkan, kartu menampilkan ikon.
   - kategori : "Penghargaan", "Sertifikasi", atau "Kegiatan"
   - link : (opsional) tautan verifikasi kredensial
   =================================================== */
var SERTIFIKAT = [
    {
        judul: "Silver Medal, 2nd IFLC",
        kategori: "Penghargaan",
        ikon: "🥈",
        penerbit: "2nd International Future Leaders Competition",
        tahun: "2026",
        lokasi: "Malaysia",
        deskripsi: "Meraih medali perak pada 2nd International Future Leaders Competition (2nd IFLC) di Malaysia.",
        gambar: "images/sertifikat/Silver Medal, 2nd IFLC.jpeg",
        link: ""
    },
    {
        judul: "kaggle ",
        kategori: "Kegiatan",
        ikon: "🌏",
        penerbit: "colin moris",
        tahun: "2024",
        lokasi: "",
        deskripsi: "completed the course.",
        gambar: "images/sertifikat/Kaggle.jpeg",
        link: ""
    },
    {
        judul: "Finalist 2nd IFLC  ",
        kategori: "Penghargaan",
        ikon: "🌏",
        penerbit: "Sentosa Foundation",
        tahun: "2026",
        lokasi: "Malaysia",
        deskripsi: "completed the course.",
        gambar: "images/sertifikat/Finalist 2nd IFLC.jpeg",
        link: ""
    }

];

/* ===== RENDER SERTIFIKAT ===== */
(function () {
    var grid = document.getElementById("certGrid");
    var filter = document.getElementById("certFilter");
    var mini = document.getElementById("miniCerts");
    var modal = document.getElementById("certModal");
    if (!grid || !modal) return;

    var terakhirFokus = null;

    function el(tag, cls, text) {
        var e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text) e.textContent = text;
        return e;
    }

    function thumb(c) {
        var box = el("div", "cert-thumb");
        function placeholder() {
            box.textContent = "";
            var ph = el("div", "cert-ph");
            ph.appendChild(el("span", "big", c.ikon || "🏅"));
            ph.appendChild(el("span", "", c.penerbit));
            box.appendChild(ph);
        }
        if (c.gambar) {
            var img = document.createElement("img");
            img.src = c.gambar;
            img.alt = "Sertifikat " + c.judul;
            img.loading = "lazy";
            img.onerror = placeholder;
            box.appendChild(img);
        } else {
            placeholder();
        }
        return box;
    }

    function buka(c, pemicu) {
        terakhirFokus = pemicu || document.activeElement;
        var media = document.getElementById("certMedia");
        media.textContent = "";
        if (c.gambar) {
            var img = document.createElement("img");
            img.src = c.gambar;
            img.alt = "Sertifikat " + c.judul;
            img.onerror = function () { media.textContent = ""; media.appendChild(thumb(c).firstChild); };
            media.appendChild(img);
        } else {
            media.appendChild(thumb(c).firstChild);
        }
        document.getElementById("certMeta").textContent =
            c.kategori + (c.tahun ? " · " + c.tahun : "");
        document.getElementById("certTitle").textContent = c.judul;
        document.getElementById("certDesc").textContent = c.deskripsi || "";

        var dl = document.getElementById("certDetail");
        dl.textContent = "";
        [["Penerbit", c.penerbit], ["Tahun", c.tahun], ["Lokasi", c.lokasi]].forEach(function (p) {
            if (!p[1]) return;
            var d = document.createElement("div");
            d.appendChild(el("dt", "", p[0]));
            d.appendChild(el("dd", "", p[1]));
            dl.appendChild(d);
        });

        var a = document.getElementById("certLink");
        if (c.link) { a.href = c.link; a.hidden = false; } else { a.hidden = true; }

        modal.hidden = false;
        document.body.style.overflow = "hidden";
        modal.querySelector(".modal-close").focus();
    }

    function tutup() {
        modal.hidden = true;
        document.body.style.overflow = "";
        if (terakhirFokus && terakhirFokus.focus) terakhirFokus.focus();
    }

    modal.addEventListener("click", function (e) {
        if (e.target.hasAttribute("data-close")) tutup();
    });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !modal.hidden) tutup();
    });

    function render(kategori) {
        grid.textContent = "";
        SERTIFIKAT.forEach(function (c) {
            if (kategori !== "Semua" && c.kategori !== kategori) return;
            var card = el("article", "card cert-card");
            card.tabIndex = 0;
            card.setAttribute("role", "button");
            card.setAttribute("aria-label", "Lihat detail " + c.judul);
            card.appendChild(thumb(c));
            var body = el("div", "cert-body");
            body.appendChild(el("span", "cert-badge", c.kategori));
            body.appendChild(el("h3", "", c.judul));
            body.appendChild(el("p", "", c.penerbit + (c.tahun ? " · " + c.tahun : "")));
            body.appendChild(el("span", "cert-more", "Klik untuk detail →"));
            card.appendChild(body);
            card.addEventListener("click", function () { buka(c, card); });
            card.addEventListener("keydown", function (e) {
                if (e.key === "Enter" || e.key === " ") { e.preventDefault(); buka(c, card); }
            });
            grid.appendChild(card);
        });
    }

    /* Tombol filter dibuat otomatis dari kategori yang ada */
    var kategoriAda = ["Semua"];
    SERTIFIKAT.forEach(function (c) {
        if (kategoriAda.indexOf(c.kategori) === -1) kategoriAda.push(c.kategori);
    });
    kategoriAda.forEach(function (k, i) {
        var b = el("button", "chip-btn" + (i === 0 ? " active" : ""), k);
        b.type = "button";
        b.addEventListener("click", function () {
            filter.querySelectorAll(".chip-btn").forEach(function (x) { x.classList.remove("active"); });
            b.classList.add("active");
            render(k);
        });
        filter.appendChild(b);
    });
    render("Semua");

    /* Kartu kecil sertifikasi di bagian Skills */
    if (mini) {
        SERTIFIKAT.filter(function (c) { return c.kategori === "Sertifikasi"; }).forEach(function (c) {
            var b = el("button", "mini-cert");
            b.type = "button";
            b.appendChild(el("span", "skill-ico", c.ikon));
            var t = el("span");
            t.appendChild(el("b", "", c.judul));
            t.appendChild(el("small", "", "Sertifikasi " + c.penerbit + " · Klik untuk detail kredensial"));
            b.appendChild(t);
            b.addEventListener("click", function () { buka(c, b); });
            mini.appendChild(b);
        });
    }
})();

/* ===== TOMBOL KE ATAS ===== */
function keAtas() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

window.addEventListener("scroll", function () {
    document.getElementById("topBtn").classList.toggle("show", window.scrollY > 400);
    document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 30);
});

/* ===== MENU AKTIF SESUAI BAGIAN YANG DILIHAT ===== */
var sections = document.querySelectorAll("section[id]");
var navAnchors = document.querySelectorAll("#navLinks a");

if ("IntersectionObserver" in window) {
    var pengamat = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                navAnchors.forEach(function (a) {
                    a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
                });
            }
        });
    }, { rootMargin: "-45% 0px -50% 0px" });

    sections.forEach(function (s) { pengamat.observe(s); });
}

/* ===== EFEK MENGETIK DI HOME ===== */
(function () {
    var el = document.getElementById("typing");
    if (!el) return;
    var teks = ["Mahasiswi Teknologi Informasi", "Suka Mencoba Hal Baru", "Peraih Silver Medal IFLC 2026", "Kepala Divisi Humas HIMATIF"];
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    var i = 0, j = el.textContent.length, hapus = true;

    function ketik() {
        var kata = teks[i];
        if (hapus) {
            j--;
            if (j <= 0) { hapus = false; i = (i + 1) % teks.length; }
        } else {
            j++;
            if (j >= teks[i].length) { hapus = true; setTimeout(ketik, 1800); el.textContent = teks[i]; return; }
        }
        el.textContent = teks[i].substring(0, Math.max(j, 0));
        setTimeout(ketik, hapus ? 35 : 70);
    }
    setTimeout(ketik, 1800);
})();

/* ===== ANIMASI MUNCUL SAAT SCROLL + SKILL BAR ===== */
document.documentElement.classList.add("js");

function isiSkillBar(root) {
    root.querySelectorAll(".bar-item").forEach(function (item) {
        item.querySelector(".bar-fill").style.width = item.getAttribute("data-level") + "%";
    });
}

if ("IntersectionObserver" in window) {
    var muncul = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("in");
                isiSkillBar(entry.target);
                muncul.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    document.querySelectorAll(".reveal").forEach(function (el) { muncul.observe(el); });
} else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
    isiSkillBar(document);
}
