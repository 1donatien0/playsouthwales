import { createServerFn } from "@tanstack/react-start";
import { queryRankings } from "#/db/queries.server";
import { currentSeason } from "./season";

// The players table holds one live ranking, so only the current season exists
// and there is nothing to choose (#238).
export const getRankings = createServerFn({ method: "GET" }).handler(
	async () => ({
		seasons: [currentSeason()],
		players: await queryRankings(),
	}),
);
