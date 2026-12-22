(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var targets = document.querySelectorAll(
    ".section-heading, .hour-card, .schedule-heading, .schedule-table-wrap, .product-card, .product-aside, .visit-copy, .map-card, .reviews-intro, .comments-panel, .contact-inner"
  );

  if (reduceMotion || !("IntersectionObserver" in window)) {
    return;
  }

  document.documentElement.classList.add("motion-ready");

  Array.prototype.forEach.call(targets, function (element) {
    element.classList.add("reveal-on-scroll");

    var siblings = Array.prototype.filter.call(element.parentElement.children, function (sibling) {
      return sibling.classList.contains("hour-card")
        || sibling.classList.contains("product-card")
        || sibling.classList.contains("product-aside");
    });
    var siblingIndex = Array.prototype.indexOf.call(siblings, element);
    if (siblingIndex > 0) {
      element.style.setProperty("--reveal-delay", (siblingIndex * 100) + "ms");
    }
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -35px 0px"
  });

  Array.prototype.forEach.call(targets, function (element) {
    observer.observe(element);
  });
}());

document.querySelectorAll(".has-video").forEach(function (card) {
  var video = card.querySelector(".coach-video");
  if (!video) return;

  var poster = card.querySelector(".coach-poster");
  if (poster) {
    video.addEventListener("loadeddata", function () {
      var canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      var context = canvas.getContext("2d");
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      poster.src = canvas.toDataURL("image/jpeg", .88);
    }, { once: true });
  }

  card.addEventListener("mouseenter", function () {
    video.play().catch(function () {});
  });
  card.addEventListener("mouseleave", function () {
    video.pause();
    video.currentTime = 0;
  });
  card.addEventListener("click", function () {
    var playing = card.classList.toggle("is-playing");
    if (playing) {
      video.play().catch(function () {});
    } else {
      video.pause();
      video.currentTime = 0;
    }
  });
});
