$(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Hero: rotating role text */
  var roles = ["responsive websites.", "clean, reliable code.", "database-driven apps.", "things that solve problems."];
  var r = 0, c = 0, del = false;
  function type() {
    var w = roles[r];
    c += del ? -1 : 1;
    $("#typed").text(w.slice(0, c));
    var t = del ? 35 : 75;
    if (!del && c === w.length) { del = true; t = 1500; }
    else if (del && c === 0) { del = false; r = (r + 1) % roles.length; t = 350; }
    setTimeout(type, t);
  }
  if (reduce) { $("#typed").text(roles[0]); } else { type(); }

  /* Hero: code card types itself out (the one orchestrated moment) */
  var code =
    '<span class="c">// developer.js</span>\n' +
    '<span class="k">const</span> developer = {\n' +
    '  name: <span class="s">"S Rohan Kumar"</span>,\n' +
    '  degree: <span class="s">"B.E. Computer Science"</span>,\n' +
    '  cgpa: <span class="s">9.4</span>,\n' +
    '  stack: [<span class="s">"HTML"</span>, <span class="s">"CSS"</span>, <span class="s">"JS"</span>,\n' +
    '          <span class="s">"PHP"</span>, <span class="s">"Python"</span>, <span class="s">"Java"</span>],\n' +
    '  openToWork: <span class="s">true</span>,\n' +
    '};\n\n' +
    '<span class="k">developer</span>.build(<span class="s">"something great"</span>);';
  if (reduce) { $("#code").html(code); }
  else {
    var i = 0, out = "", tag = false;
    (function step() {
      var ch = code.charAt(i++);
      out += ch;
      if (ch === "<") tag = true;
      if (ch === ">") tag = false;
      if (tag) { return step(); }
      $("#code").html(out);
      if (i < code.length) setTimeout(step, 22);
    })();
  }

  /* Scroll progress and sticky bar */
  $(window).on("scroll", function () {
    var st = $(window).scrollTop(), h = $(document).height() - $(window).height();
    $("#progress").css("width", (h > 0 ? st / h * 100 : 0) + "%");
    $("#topbar").toggleClass("scrolled", st > 20);
  }).trigger("scroll");

  /* Mobile menu */
  $("#menuBtn").on("click", function () {
    var open = $("#nav").toggleClass("open").hasClass("open");
    $(this).toggleClass("open", open).attr("aria-expanded", open);
  });
  $("#nav a").on("click", function () { $("#nav").removeClass("open"); $("#menuBtn").removeClass("open").attr("aria-expanded", false); });

  /* Reveal on scroll, skill bars, counters */
  function counter(el) {
    var $e = $(el), end = parseFloat($e.data("count")), dec = $e.data("dec") || 0, suf = $e.data("suffix") || "";
    if (reduce) { $e.text(end.toFixed(dec) + suf); return; }
    $({ n: 0 }).animate({ n: end }, { duration: 1400, easing: "swing", step: function (v) { $e.text(v.toFixed(dec) + suf); }, complete: function () { $e.text(end.toFixed(dec) + suf); } });
  }
  $(".bar").each(function () { this.style.setProperty("--w", $(this).data("v") + "%"); });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var $t = $(e.target);
      $t.addClass("in");
      $t.find(".bar").each(function (i) { var b = $(this); setTimeout(function () { b.addClass("on"); }, i * 120); });
      $t.find("[data-count]").each(function () { counter(this); });
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  $(".reveal").each(function (i) { this.style.transitionDelay = (i % 3) * 90 + "ms"; io.observe(this); });

  /* Project filter */
  $(".filters .chip").on("click", function () {
    var f = $(this).data("f");
    $(".filters .chip").removeClass("active"); $(this).addClass("active");
    $(".proj").each(function () {
      var show = f === "all" || $(this).data("t").split(" ").indexOf(f) > -1;
      $(this).stop(true, true)[show ? "fadeIn" : "fadeOut"](250).css("display", show ? "flex" : "");
    });
  });

  /* Print */
  $("[data-print]").on("click", function () { window.print(); });

  /* Contact form validation */
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    var n = $.trim($("#cName").val()), m = $.trim($("#cEmail").val()), g = $.trim($("#cMsg").val()), msg = "";
    $("input,textarea").removeClass("err");
    if (!n) { $("#cName").addClass("err"); msg = "Please enter your name."; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)) { $("#cEmail").addClass("err"); msg = "Please enter a valid email address."; }
    else if (g.length < 10) { $("#cMsg").addClass("err"); msg = "Message should be at least 10 characters."; }
    if (msg) { $("#formMsg").text(msg); return; }
    $("#formMsg").text("Thanks " + n + "! Your message is ready to send. Connect this form to a backend or Formspree to deliver it.");
    this.reset();
  });
});
