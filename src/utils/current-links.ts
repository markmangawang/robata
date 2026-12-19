/** Marks links to the current page, so menus can show where the visitor is. */
export const markCurrentLinks = (html: string, path: string): string =>
	html.replaceAll(`href="${path}"`, `href="${path}" aria-current="page"`);
