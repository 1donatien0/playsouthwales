import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/events")({
	loader: () => {
		throw redirect({ to: "/" });
	},
});
