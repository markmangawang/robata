/** Everything design:push sends, in order: a page points at the parts by id, so parts come first. */
import { about } from "./pages/about.mjs";
import { home } from "./pages/home.mjs";
import { menu } from "./pages/menu.mjs";
import { platters } from "./pages/platters.mjs";
import { styleGuide } from "./pages/style-guide.mjs";
import { visit } from "./pages/visit.mjs";
import { footer } from "./theme/footer.mjs";
import { header, mobileMenu } from "./theme/header.mjs";
import { notFound, visitSection } from "./theme/visit.mjs";

export const PARTS = [visitSection, header, mobileMenu, footer, notFound];
export const PAGES = [home, menu, platters, about, visit, styleGuide];
