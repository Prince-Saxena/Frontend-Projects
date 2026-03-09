let slides = document.querySelectorAll(".slides");
let rocket = document.querySelectorAll(".rocket-text");
gsap.registerPlugin(ScrollTrigger);

// Hero Animation
let tl1 = gsap.timeline({ repeat: -1 });
slides.forEach((slide, i) => {
	tl1.to(slide, { opacity: 1, duration: 0 }).to(slide, { opacity: 0, duration: 0, delay: 0.5 });
});

// Vid Animation

// let vid = document.querySelector("#anime");

// let tl = gsap.timeline({ repeat: -1 });

// tl.to(vid, {
// 	clipPath: "polygon(0 0,100% 0,100% 100%,0 100%)",
// 	duration: 2,
// 	ease: "power2.out",
// })

// 	.to(vid, {
// 		delay: 4,
// 	})

// 	.to(vid, {
// 		clipPath: "polygon(0 0,0 0,0 100%,0 100%)",
// 		duration: 2,
// 		ease: "power2.out",
// 	})

// 	.to(vid, {
// 		delay: 4,
// 	});

//////// Counter Animation //////////
// let ones = document.querySelector(".numbers1");
// let tens = document.querySelector(".numbers2");

// let tl = gsap.timeline({ repeat: -1 });

// // ones digit animation
// tl.to(ones, {
// 	y: "-00%",
// 	duration:2,
// 	ease:"power4.out"
// });

// // tens digit animation
// tl.to(
// 	tens,
// 	{
// 		y: "-900%",
// 		duration: 100,
// 		ease: "steps(9)",
// 	},
// 	0,
// );

// Rocket Text

gsap.from(rocket, {
	y: -50,
	opacity: 0,
	stagger: 0.2,
	scrollTrigger: {
		trigger: "#rocket",
		start: "top 55%",
		end: "top 20%",
		scroller: "body",
		// markers: true,
		scrub: true,
		toggleActions: "play reverse play reverse",
	},
});

let links = document.querySelectorAll(".link");
let cardImg = document.querySelector("#card-img");
links.forEach((link) => {
	let border = link.parentElement.querySelector(".link-border");

	gsap.set(border, {
		scaleX: 0,
		transformOrigin: "right",
	});

	link.addEventListener("mouseenter", () => {
		gsap.killTweensOf(border);
		gsap.killTweensOf(cardImg);

		gsap.to(border, {
			scaleX: 1,
			transformOrigin: "right",
			duration: 0.4,
			ease: "power2.out",
		});

		if (link.dataset.img) {
			let imgSrc = link.dataset.img;

			cardImg.onload = () => {
				gsap.to(cardImg, { opacity: 1 });
			};

			cardImg.src = imgSrc;
		}
	});

	link.addEventListener("mouseleave", () => {
		gsap.killTweensOf(border);
		gsap.killTweensOf(cardImg);

		gsap.to(border, {
			scaleX: 0,
			transformOrigin: "left",
			ease: "power2.out",
		});

		if (link.dataset.img) {
			gsap.to(cardImg, {
				opacity: 0,
				duration: 0.4,

				onComplete: () => {
					cardImg.src = "./public/iphone.png";
				},
			});
		}
	});
});

// Target the parent containers
const navItems = document.querySelectorAll(".page5-link");

// function changeImg(src){
// 	const page5Img = document.querySelector(".page5-img");
// 	page5Img.src = src
// }

navItems.forEach((item) => {
	item.addEventListener("click", () => {
		// Remove 'active' from everyone else
		navItems.forEach((nav) => nav.classList.remove("active"));

		// Add 'active' to the one we just clicked
		item.classList.add("active");
	});
});

