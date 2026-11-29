export const SETTINGS_COOKIE_NAME = "playwales-settings";

/**
 * Reads the saved theme from a raw `Cookie` header (server) or `document.cookie` (client).
 * Dark is the default: a missing or unreadable cookie means dark mode.
 */
export function isDarkModeCookie(
	cookieHeader: string | null | undefined,
): boolean {
	try {
		const entry = (cookieHeader ?? "")
			.split(";")
			.map((c) => c.trim())
			.find((c) => c.startsWith(`${SETTINGS_COOKIE_NAME}=`));
		if (!entry) return true;
		const parsed = JSON.parse(
			decodeURIComponent(entry.slice(SETTINGS_COOKIE_NAME.length + 1)),
		);
		return parsed.darkMode !== false;
	} catch {
		return true;
	}
}

/** The `class` attribute for `<html>` on the server: "dark" unless the saved theme is light. */
export function htmlClassName(
	cookieHeader: string | null | undefined,
): "dark" | undefined {
	return isDarkModeCookie(cookieHeader) ? "dark" : undefined;
}
