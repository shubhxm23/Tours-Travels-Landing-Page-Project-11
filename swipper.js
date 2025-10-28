const swiper = new Swiper(".swiper", {
    slidesPerView: 1, // corrected here
    effect: "creative",
    creativeEffect: {
        prev: {
            translate: [0, 0, -400],
        },
        next: {
            translate: ["100%", 0, 0],
        },
    },
    
    loop: true,
    direction: "horizontal",

    autoplay: {
        delay: 3500,
    },

    speed: 400,
    spaceBetween: 100,
});



const swiper2 = new Swiper(".swiper2", {
    slidesPerView: 3, // corrected here
    spaceBetween: 35,
    slidePerGroup:1,
    loop: true,
    fade: true,
    centerSlide : true,
    grabCursor:true,
    loopfillGroupwithBlank: true,

        autoplay: {
        delay: 3500,
    },

    speed: 400,
    breakpoints:{
        320:{
            slidesPerView: 1, 
        },
        480:{
            slidesPerView: 2,
        },
        640:{
            slidesPerView: 3, 
        },
    },
});



const swiper3 = new Swiper(".swiper3", {
    slidesPerView: 2, // corrected here
    spaceBetween: 35,
    slidePerGroup:1,
    loop: true,
    fade: true,
    centerSlide : true,
    grabCursor:true,
    loopfillGroupwithBlank: true,

        autoplay: {
        delay: 3500,
    },

    speed: 400,
    breakpoints:{
        320:{
            slidesPerView: 1, 
        },
        480:{
            slidesPerView: 2,
        },
        640:{
            slidesPerView: 2, 
        },
    },
});





const swiper4 = new Swiper(".swiper4", {
    slidesPerView: 1, // corrected here
    spaceBetween: 95,
    slidePerGroup:1,
    loop: true,
    fade: true,
    centerSlide : true,
    grabCursor:true,
    loopfillGroupwithBlank: true,

        autoplay: {
        delay: 4500,
    },

    speed: 400,
    breakpoints:{
        320:{
            slidesPerView: 1, 
        },
        768:{
            slidesPerView: 1,
        },
        968:{
            slidesPerView: 1, 
        },
    },
});