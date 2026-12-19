/** Everything design:push sends, in order: a page points at the parts by id, so parts come first. */
import { about } from "./pages/about.mjs";
import { azuela, gensan, kidapawan, tulip } from "./pages/branches.mjs";
import { home } from "./pages/home.mjs";
import { menu } from "./pages/menu.mjs";
import { platters } from "./pages/platters.mjs";
import { styleGuide } from "./pages/style-guide.mjs";
import { branchesSection, notFound } from "./theme/branches.mjs";
import { footer } from "./theme/footer.mjs";
import { header, mobileMenu } from "./theme/header.mjs";

export const PARTS = [branchesSection, header, mobileMenu, footer, notFound];
export const PAGES = [home, menu, platters, about, kidapawan, azuela, tulip, gensan, styleGuide];
