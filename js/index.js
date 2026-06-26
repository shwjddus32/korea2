$(function () {
  let total = $(".bg li").length;
  let i = 0;
  let stop;

  change();
  start();

  function change() {
    $(".bg li").stop().fadeOut(1500);
    $(".bg li").eq(i).stop().fadeIn(500);

    $(".visual-menu li").removeClass("on");
    $(".visual-menu li").eq(i).addClass("on");

    $(".sub-menu ul").removeClass("on");
    $(".sub-menu ul").eq(i).addClass("on");

    $("#visual .line")
      .stop()
      .css("width", "0%")
      .animate({ width: "100%" }, 3000);
  }

  function start() {
    stop = setInterval(function () {
      if (i == total - 1) {
        i = 0;
      } else {
        i++;
      }
      change();
    }, 3000);
  }

  $(".visual-menu li").on("click", function () {
    clearInterval(stop);

    i = $(this).index();
    change();
    start();
  });

  // nav
  $("nav > ul > li ").on("mouseenter", function () {
    $(".mega-menu").stop().hide();
    $(this).find(".mega-menu").stop().fadeIn();
    $("header .bottom").addClass("on");
  });

  $("nav").on("mouseleave", function () {
    $(".mega-menu").stop().fadeOut();
    $("header .bottom").removeClass("on");
  });

  //gsap
  gsap
    .timeline({
      scrollTrigger: {
        trigger: "#visual",
        start: "top top",
        end: "top center",
        pin: true,
        // markers: true,
      },
    })
    .fromTo("#visual .bg", { scale: 1.4 }, { scale: 1, duration: 0.5 })
    .fromTo(
      "#visual .txt01-1",
      {
        opacity: 0,
        y: -50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
      },
    )
    .fromTo(
      "#visual .visual-menu",
      { opacity: 0, y: +50 },
      { opacity: 1, y: 0, duration: 1, delay: 1 },
      0,
    )
    .fromTo(
      "#visual .sub-menu",
      { opacity: 0, y: +50 },
      { opacity: 1, y: 0, duration: 1, delay: 1 },
      0,
    );
  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".con1",
        start: "top 50%",
        // markers: true,
      },
    })
    .fromTo(
      ".con1 .left",
      { opacity: 0, y: +50 },
      { opacity: 1, y: 0, duration: 1 },
    )
    .fromTo(
      ".con1 .right",
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1 },
      0,
    );
  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".con2",
        start: "top 50%",
        // markers: true,
      },
    })
    .fromTo(
      ".con2 > div",
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1 },
    )
    .fromTo(
      ".con2 > ul",
      { opacity: 0, y: +50 },
      { opacity: 1, y: 0, duration: 1 },
      0,
    );
  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".con3",
        start: "top 50%",
        // markers: true,
      },
    })
    .fromTo(
      ".con3 .left",
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1 },
    )
    .fromTo(
      ".con3 .right",
      { opacity: 0, y: +50 },
      { opacity: 1, y: 0, duration: 1 },
      0,
    );
});
