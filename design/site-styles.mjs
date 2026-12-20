/**
 * Robata design system, published to EmVB's Site styles. DESIGN.md explains it.
 *
 * Red comes from Robata's logo, charcoal and ember from its grill.
 * Class names are Client-First.
 */
import { classId } from "./lib/nodes.mjs";

const DESIGN_SCHEMA_VERSION = 17;

// ---------- Variables ----------

const color = (id, name, value) => ({ id, name, value });
/** A fixed size, or a fluid one growing from `min` to `max` px with the window. */
const size = (id, name, min, max = min) => ({
	id,
	name,
	value: { value: max / 16, unit: "rem" },
	...(min === max ? {} : { fluid: { min, max } }),
});

export const COLORS = [
	color("background", "Background / Charcoal", "#181513"),
	color("surface", "Surface / Raised", "#26211E"),
	color("border", "Border", "#4A423C"),
	color("text-primary", "Text / Primary", "#F6F1EA"),
	color("text-secondary", "Text / Secondary", "#BDB3A8"),
	color("ember", "Brand / Ember", "#E0A063"),
	color("brand-red", "Brand / Red", "#D3161B"),
	color("brand-red-dark", "Brand / Red hover", "#A80F14"),
];

export const FONT_SIZES = [
	size("small", "Small", 14),
	size("body", "Body", 16, 17),
	size("lead", "Lead", 18, 21),
	size("heading-04", "Heading 04", 20, 24),
	size("heading-03", "Heading 03", 26, 34),
	size("heading-02", "Heading 02", 40, 68),
	size("heading-01", "Heading 01", 50, 108),
];

export const SPACINGS = [
	["01", 4], ["02", 8], ["03", 12], ["04", 16], ["05", 24], ["06", 32], ["07", 48],
].map(([step, value]) => size(`spacing-${step}`, `Spacing ${step}`, value)).concat([
	size("spacing-08", "Spacing 08", 48, 72),
	size("spacing-09", "Spacing 09", 72, 128),
]);

/** Downloaded by EmDash from Google Fonts and served from this site. */
export const FONTS = [
	{ id: "heading", name: "Antonio", family: "Antonio", fallback: "'Antonio Stand-in', 'Arial Narrow', sans-serif", faces: [700] },
	{ id: "body", name: "Archivo", family: "Archivo", fallback: "'Helvetica Neue', Arial, sans-serif", faces: [400, 700] },
];
/** Served from public/fonts, cut down to the characters in use (site.css). */
const JAPANESE = "'Shippori Mincho', 'Hiragino Mincho ProN', 'Yu Mincho', serif";

// ---------- References ----------

const c = (id) => ({ var: id });
const sp = (step) => ({ var: `spacing-${step}`, from: "spacing" });
const fs = (id) => ({ var: id, from: "fontSize" });
const ff = (id) => ({ var: id, from: "font" });
const px = (value) => ({ value, unit: "px" });
const pct = (value) => ({ value, unit: "%" });
const em = (value) => ({ value, unit: "em" });
const rem = (value) => ({ value, unit: "rem" });

const padY = (step) => ({ paddingTop: sp(step), paddingBottom: sp(step) });
const padX = (step) => ({ paddingLeft: sp(step), paddingRight: sp(step) });
const row = (gap, extra = {}) => ({ flexDirection: "row", alignItems: "center", gap: sp(gap), ...extra });
const stack = (gap, extra = {}) => ({ flexDirection: "column", gap: sp(gap), ...extra });
/** `border-style` applies to every side, so the others need an explicit zero. */
const line = (side, value = "border", width = 1) => ({
	borderTopWidth: px(0),
	borderRightWidth: px(0),
	borderBottomWidth: px(0),
	borderLeftWidth: px(0),
	[`border${side}Width`]: px(width),
	borderStyle: "solid",
	borderColor: c(value),
});
const ease = { motion: { transition: { duration: 150, easing: "ease-out", property: "colors" } } };

const display = (id, lineHeight) => ({
	fontFamily: ff("heading"),
	fontSize: fs(id),
	fontWeight: 700,
	lineHeight,
	letterSpacing: px(0),
	textTransform: "uppercase",
});
const TYPE = {
	h1: display("heading-01", 1.14),
	h2: display("heading-02", 1.08),
	h3: display("heading-03", 1.15),
	h4: { fontFamily: ff("body"), fontSize: fs("heading-04"), fontWeight: 700, lineHeight: 1.3, textTransform: "none" },
	body: { fontFamily: ff("body"), fontSize: fs("body"), fontWeight: 400, lineHeight: 1.6 },
};

/** One class: a Client-First name, its style, and optional states / devices / hiddenOn. */
const cls = (name, style, rest = {}) => ({ id: classId(name), name, style, ...rest });

// ---------- Classes ----------

const utilities = [
	cls("padding-global", padX("07"), { devices: { tablet: padX("06"), mobile: padX("04") } }),
	cls("container-large", { width: pct(100), maxWidth: rem(84), marginLeft: "auto", marginRight: "auto" }),
	cls("container-small", { width: pct(100), maxWidth: rem(44) }),
	cls("padding-section-medium", padY("08")),
	cls("padding-section-large", padY("09")),
	cls("layout_grid", { gap: sp("07"), alignItems: "flex-start" }, { devices: { mobile: { gap: sp("06") } } }),
	cls("heading-style-h1", TYPE.h1),
	cls("heading-style-h2", TYPE.h2),
	cls("heading-style-h3", TYPE.h3),
	cls("heading-style-h4", TYPE.h4),
	cls("text-size-lead", { fontSize: fs("lead"), lineHeight: 1.5, maxWidth: em(26.4) }),
	cls("text-size-small", { fontSize: fs("small"), lineHeight: 1.5 }),
	cls("text-color-secondary", { color: c("text-secondary") }),
	cls("text-style-price", { fontWeight: 700, whiteSpace: "nowrap" }),
	cls("text-style-link", { color: c("text-primary"), fontWeight: 700, textDecoration: "underline", ...ease }, {
		states: { hover: { color: c("ember") } },
	}),
	cls("button", {
		...TYPE.body,
		fontWeight: 700,
		lineHeight: 1.25,
		...padX("05"),
		paddingTop: px(15),
		paddingBottom: px(15),
		justifyContent: "center",
		textAlign: "center",
		backgroundColor: c("brand-red"),
		color: c("text-primary"),
		borderWidth: px(2),
		borderStyle: "solid",
		borderColor: c("brand-red"),
		borderRadius: px(0),
		textDecoration: "none",
		cursor: "pointer",
		...ease,
	}, { states: { hover: { backgroundColor: c("brand-red-dark"), borderColor: c("brand-red-dark") } } }),
	cls("is-secondary", { backgroundColor: "#00000000", borderColor: c("text-primary"), color: c("text-primary") }, {
		states: { hover: { backgroundColor: c("text-primary"), borderColor: c("text-primary"), color: c("background") } },
	}),
	cls("button-group", row("04", { flexWrap: "wrap" })),
	cls("background-color-surface", { backgroundColor: c("surface") }),
	cls("background-color-red", { backgroundColor: c("brand-red") }),
	cls("image_wrapper", { position: "relative", overflow: "hidden", width: pct(100), aspectRatio: "4/5" }),
	cls("image_cover", { width: pct(100), height: pct(100), objectFit: "cover" }),
	cls("is-landscape", { aspectRatio: "4/3" }),
	cls("is-square", { aspectRatio: "1/1" }),
];

const components = [
	// Japanese headings, brushed downwards. site.css turns the text vertical.
	cls("sign_component", {
		fontFamily: JAPANESE,
		fontSize: fs("heading-03"),
		fontWeight: 600,
		lineHeight: 1.1,
		letterSpacing: { value: 0.12, unit: "em" },
		flexShrink: 0,
		alignSelf: "flex-start",
		color: c("ember"),
	}),
	cls("is-large", { fontSize: fs("heading-01") }),
	cls("section-header_component", row("05", { alignItems: "flex-start", flexWrap: "nowrap", marginBottom: sp("07") })),
	cls("section-header_content", stack("05", { alignItems: "flex-start", minWidth: px(0) })),
	cls("content_component", stack("05", { alignItems: "flex-start", minWidth: px(0) })),

	// Navigation
	cls("nav_component", {}),
	cls("nav_layout", row("05", { minHeight: px(80), flexWrap: "nowrap" }), { devices: { mobile: { minHeight: px(68) } } }),
	cls("nav_brand", { flexShrink: 0 }),
	cls("nav_logo", { width: px(138), height: "auto" }, { devices: { mobile: { width: px(116) } } }),
	cls("nav_menu", { fontWeight: 700, gap: sp("05"), marginLeft: "auto" }, { hiddenOn: ["mobile"] }),
	cls("nav_branch", { paddingTop: px(9), paddingBottom: px(9), ...padX("04"), borderWidth: px(1) }, { hiddenOn: ["mobile"] }),
	cls("nav_menu-button", {
		marginLeft: "auto",
		paddingTop: px(10),
		paddingBottom: px(10),
		...padX("03"),
	}, { hiddenOn: ["desktop", "laptop", "tablet"] }),
	cls("nav_panel", stack("06")),
	cls("nav_panel-menu", { ...TYPE.h3, ...stack("04"), alignItems: "flex-start" }),

	// Home hero: ROBATA lights up in front of the beef and the flames (site.css, src/scripts/motion.ts).
	cls("hero_component", { position: "relative" }),
	cls("hero_word", { ...TYPE.h1, fontFamily: JAPANESE, fontWeight: 600, lineHeight: 1, whiteSpace: "nowrap" }),
	cls("hero_fire", {}),
	cls("hero_image", { width: pct(100), height: "auto" }),
	cls("hero_sign", {}),
	cls("hero_content", stack("05", { position: "relative", zIndex: 2, alignItems: "flex-start", minWidth: px(0) })),

	// What robata means: photos overlap each other and the next section.
	cls("fireside_component", { position: "relative" }),
	cls("fireside_content", stack("05", { alignItems: "flex-start", minWidth: px(0) })),
	cls("fireside_photo", {}),
	cls("fireside_photo-small", {}),

	// Dishes on the counter: they pass sideways while the page scrolls.
	cls("counter_component", stack("06", { justifyContent: "center" })),
	cls("counter_track", { ...row("08", { alignItems: "center", flexWrap: "nowrap" }) }, {
		devices: { tablet: stack("06", { alignItems: "stretch" }) },
	}),
	cls("counter_intro", stack("05", { alignItems: "flex-start", flexShrink: 0 })),
	cls("counter_list", row("08", { alignItems: "flex-start", flexWrap: "nowrap", flexShrink: 0 }), {
		devices: { tablet: { gap: sp("04") } },
	}),
	cls("counter_item", stack("03", { position: "relative", flexShrink: 0, color: c("text-primary"), textDecoration: "none" })),
	cls("counter_sign", { position: "absolute", top: px(0), left: pct(100), zIndex: 1, paddingLeft: sp("03") }, {
		devices: { tablet: { left: "auto", right: sp("03"), top: sp("03") } },
	}),
	cls("counter_cutout", { width: pct(100), height: pct(100), objectFit: "contain", objectPosition: "bottom" }),
	cls("counter_more", stack("03", { alignItems: "flex-start", flexShrink: 0 })),
	cls("counter_link", { ...TYPE.h2, color: c("text-primary"), textDecoration: "none", ...ease }, {
		states: { hover: { color: c("ember") } },
		devices: { tablet: { fontSize: fs("heading-03") } },
	}),
	cls("text-style-statement", { ...TYPE.h2, lineHeight: 1.16 }),
	cls("room_component", { position: "relative" }),
	cls("room_media", { position: "absolute", top: px(0), right: px(0), bottom: px(0), left: px(0) }),
	cls("room_content", stack("05", { position: "relative", zIndex: 1, alignItems: "flex-start", maxWidth: rem(34) })),
	cls("gallery_list", { gap: sp("05") }),

	// About: the kitchen seen through a doorway, under a red noren.
	cls("doorway_content", stack("05", { justifyContent: "center", alignItems: "flex-start", minWidth: px(0) })),
	cls("doorway_component", { overflow: "hidden" }),
	cls("doorway_image", { width: pct(100), height: pct(100), objectFit: "cover", objectPosition: "bottom" }),
	cls("noren_component", row("01", { alignItems: "stretch", flexWrap: "nowrap" })),
	cls("noren_panel", { fontFamily: JAPANESE, fontWeight: 600, lineHeight: 1, textAlign: "center", backgroundColor: c("brand-red"), color: c("text-primary") }),

	// Price lists
	cls("price-list_component", { gap: sp("04") }),
	cls("price-list_group", stack("05", { alignItems: "stretch", minWidth: px(0) })),

	// Menu page
	cls("menu-nav_component", { backgroundColor: c("background"), ...line("Bottom") }),
	cls("menu-nav_list", row("05", { flexWrap: "nowrap", overflowX: "auto" })),
	cls("menu-nav_link", { ...padY("04"), color: c("text-primary"), fontWeight: 700, whiteSpace: "nowrap", textDecoration: "none", ...ease }, {
		states: { hover: { color: c("ember") } },
	}),
	cls("menu_group", { ...padY("08"), ...line("Bottom") }),
	cls("menu_heading", stack("05", { alignItems: "stretch", minWidth: px(0) })),
	cls("menu_title", row("05", { alignItems: "flex-start", flexWrap: "nowrap" })),
	cls("menu_lists", { gap: sp("07"), alignItems: "flex-start" }),

	// Platters
	cls("platter_item", { gap: sp("05"), ...padY("06"), ...line("Bottom") }),

	// Antonio has no peso sign, so large prices are set in the body font.
	cls("platter_price", { ...TYPE.h4, textAlign: "right" }, { devices: { tablet: { textAlign: "left" } } }),

	// Branches
	cls("branch_item", stack("05", { position: "relative", alignItems: "stretch", minWidth: px(0), ...padY("06"), ...line("Top", "ember") })),
	cls("branch_heading", row("04", { alignItems: "flex-start", justifyContent: "space-between", flexWrap: "nowrap" })),
	cls("branch_row", stack("01", { ...padY("04"), ...line("Bottom"), alignItems: "flex-start", width: pct(100) })),
	cls("branch_hours", row("05", { justifyContent: "space-between", width: pct(100) })),

	// Footer
	cls("footer_component", { backgroundColor: "#0F0D0C" }, {
		// Room for the action bar.
		devices: { mobile: { paddingBottom: px(65) } },
	}),
	cls("footer_layout", { gap: sp("07") }),
	cls("footer_column", stack("03", { alignItems: "flex-start" })),
	cls("footer_link", { color: c("text-secondary"), textDecoration: "none", ...ease }, {
		states: { hover: { color: c("text-primary") } },
	}),
	cls("footer_bottom", { ...line("Top", "border"), ...padY("05") }),

	// Phone action bar
	cls("action-bar_component", {
		...row("01", { flexWrap: "nowrap", alignItems: "stretch" }),
		position: "fixed",
		bottom: px(0),
		left: px(0),
		right: px(0),
		zIndex: 40,
		backgroundColor: c("surface"),
		color: c("text-primary"),
		...line("Top"),
	}, { hiddenOn: ["desktop", "laptop", "tablet"] }),
	cls("action-bar_link", {
		...stack("01", { alignItems: "center", justifyContent: "center" }),
		flexGrow: 1,
		flexBasis: px(0),
		minHeight: px(48),
		paddingTop: px(8),
		paddingBottom: px(8),
		fontSize: fs("small"),
		fontWeight: 700,
		lineHeight: 1.2,
		paddingLeft: px(0),
		paddingRight: px(0),
		borderWidth: px(0),
		borderRadius: px(0),
		color: c("text-primary"),
		textDecoration: "none",
	}),

	// Style guide
	cls("swatch_item", stack("02", { minWidth: px(0) })),
	cls("swatch_color", { height: rem(6), width: pct(100), borderWidth: px(1), borderStyle: "solid", borderColor: c("border") }),
];

export const CLASS_NAMES = [...utilities, ...components].map(({ name }) => name);

/** The whole design system. `fonts` are the variables with the files EmDash imported. */
export const siteStyles = (fonts) => ({
	schemaVersion: DESIGN_SCHEMA_VERSION,
	variables: { colors: COLORS, fonts, fontSizes: FONT_SIZES, spacings: SPACINGS },
	classes: [...utilities, ...components],
	fluidRange: { minWidth: 375, maxWidth: 1440 },
	defaults: {
		h1: { ...TYPE.h1, marginTop: px(0), marginBottom: px(0) },
		h2: { ...TYPE.h2, marginTop: px(0), marginBottom: px(0) },
		h3: { ...TYPE.h3, marginTop: px(0), marginBottom: px(0) },
		h4: { ...TYPE.h4, marginTop: px(0), marginBottom: px(0) },
		p: { marginTop: px(0), marginBottom: px(0) },
	},
});
