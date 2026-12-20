/**
 * Scroll motion. Loaded after the page, and only for visitors who accept motion (Base.astro).
 * GSAP moves scrollLeft, transforms and a few CSS variables; site.css holds what they look like,
 * and the finished state, so the page is complete without this file.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ ease: "none" });

const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);
const scrub = (trigger: Element, start: string, end: string) => ({ trigger, start, end, scrub: 0.4 });

/** Sparks rise from the grill while the hero is on screen. */
function sparks(hero: HTMLElement) {
	const canvas = Object.assign(document.createElement("canvas"), { className: "hero-sparks", ariaHidden: "true" });
	const pen = canvas.getContext("2d")!;
	hero.append(canvas);
	const fit = () => Object.assign(canvas, { width: hero.clientWidth, height: hero.clientHeight });
	const random = gsap.utils.random;
	const light = (spark: Record<string, number> = {}) =>
		Object.assign(spark, { x: random(0.45, 1), y: random(0.6, 0.95), up: random(0.0012, 0.004), size: random(0.6, 2.4), life: 1, fade: random(0.004, 0.012), phase: random(0, 6) });
	const flying = Array.from({ length: 46 }, () => Object.assign(light(), { life: random(0, 1) }));
	const draw = (time: number) => {
		pen.clearRect(0, 0, canvas.width, canvas.height);
		for (const spark of flying) {
			spark.y -= spark.up;
			spark.life -= spark.fade;
			if (spark.life <= 0) light(spark);
			pen.fillStyle = `rgb(255 ${120 + 100 * spark.life} 60 / ${spark.life})`;
			pen.fillRect((spark.x + Math.sin(time * 1.5 + spark.phase) * 0.012) * canvas.width, spark.y * canvas.height, spark.size, spark.size * 1.6);
		}
	};
	fit();
	addEventListener("resize", fit);
	ScrollTrigger.create({ trigger: hero, start: "top bottom", end: "bottom top", onToggle: ({ isActive }) => (isActive ? gsap.ticker.add(draw) : gsap.ticker.remove(draw)) });
}
all(".emvb-k-hero-component").forEach(sparks);

// A faint copy of the photo over ROBATA: the letters turn see-through only where the photo is.
for (const fire of all(".emvb-k-hero-fire")) {
	const veil = fire.cloneNode(true) as HTMLElement;
	veil.classList.add("is-veil");
	veil.ariaHidden = "true";
	fire.after(veil);
}

gsap.matchMedia().add({ wide: "(min-width: 1025px)", any: "all" }, ({ conditions }) => {
	const wide = conditions?.wide;

	// ROBATA shrinks into the logo while the fire takes the screen.
	for (const hero of all(".emvb-k-section-hero")) {
		const [word, fire, sign, content] = ["word", "fire", "sign", "content"].map((name) => hero.querySelector<HTMLElement>(`.emvb-k-hero-${name}`)!);
		const nav = document.querySelector<HTMLElement>(".emvb-k-nav-component");
		const logo = nav?.querySelector(".emvb-k-nav-logo");
		if (!wide || !logo) {
			gsap.to(word, { yPercent: 18, scrollTrigger: scrub(hero, "top top", "bottom top") });
			continue;
		}
		const to = () => logo.getBoundingClientRect();
		const size = () => parseFloat(getComputedStyle(word).fontSize);
		gsap.timeline({ scrollTrigger: { ...scrub(hero, "top top", "bottom bottom"), invalidateOnRefresh: true } })
			.to(content, { yPercent: -30, autoAlpha: 0, duration: 0.3 })
			.to(word, {
				// The logo's letters are 0.72 of its height; Antonio's capitals are 0.93 of the font size.
				scale: () => (to().height * 0.72) / (size() * 0.93),
				x: () => to().left + to().width / 2 - word.offsetLeft - word.offsetWidth / 2,
				y: () => to().top + to().height / 2 - word.offsetTop - word.offsetHeight / 2,
				duration: 0.8,
				ease: "power2.inOut",
			}, 0)
			// From its own corner, where the photo ends.
			.to([fire, ...hero.querySelectorAll(".is-veil")], { scale: 1.42, transformOrigin: "100% 78%", duration: 0.9 }, 0.05)
			.to(sign, { opacity: 1, duration: 0.2 }, 0.2)
			.to(sign, { x: () => innerWidth * 0.09 - sign.offsetLeft, y: () => -innerHeight * 0.08, scale: 3.2, transformOrigin: "0 100%", duration: 0.7, ease: "power1.inOut" }, 0.2)
			.to(word, { autoAlpha: 0, duration: 0.08 }, 0.76)
			.to(nav, { "--logo": 1, "--nav": 1, duration: 0.08 }, 0.76)
			.to({}, { duration: 0.05 });
	}

	// Scrolling walks in under the noren: the cloth swings away and the kitchen comes closer.
	for (const door of all(".emvb-k-doorway-component"))
		gsap.timeline({ scrollTrigger: scrub(door, "top 81px", "bottom top") })
			.to(door.querySelectorAll(".emvb-k-noren-panel"), { rotationX: -80, stagger: 0.06 })
			.to(door.querySelector(".emvb-k-doorway-image"), { scale: 1.15, transformOrigin: "35% 60%", duration: 0.62 }, 0);

	// Dishes pass along the counter. scrollLeft, so keyboard focus still brings a dish into view.
	if (wide) for (const section of all(".emvb-k-section-counter")) {
		const track = section.querySelector(".emvb-k-counter-track")!;
		gsap.to(track, { scrollLeft: () => track.scrollWidth - track.clientWidth, scrollTrigger: { ...scrub(section, "top 80px", "bottom bottom"), invalidateOnRefresh: true } });
	}

	// aria "none": the words stay readable text, as a paragraph may not carry the label SplitText adds.
	for (const text of all(".emvb-k-text-style-statement"))
		gsap.from(SplitText.create(text, { type: "words", aria: "none" }).words, { opacity: 0.5, stagger: 0.1, scrollTrigger: scrub(text, "top 85%", "bottom 45%") });

	for (const room of all(".emvb-k-room-media"))
		gsap.fromTo(room, { "--light": 0 }, { "--light": 1, scrollTrigger: scrub(room, "top 70%", "top 5%") });

	// Photos drift inside their frames.
	for (const photo of all("main .emvb-k-image-wrapper:not(a *) > img"))
		gsap.fromTo(photo, { scale: 1.14, yPercent: -6 }, { yPercent: 6, scrollTrigger: scrub(photo.parentElement!, "top bottom", "bottom top") });

	// Japanese headings are written from top to bottom.
	for (const sign of all(".emvb-k-sign-component:not(.emvb-k-hero-sign, .emvb-k-counter-sign *)"))
		gsap.from(sign, { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "power2.inOut", clearProps: "clipPath", scrollTrigger: { trigger: sign, start: "top 80%" } });

	for (const footer of all(".emvb-k-footer-component"))
		gsap.to(footer, { "--wave": 1, scrollTrigger: scrub(footer, "top bottom", "bottom bottom") });
});
