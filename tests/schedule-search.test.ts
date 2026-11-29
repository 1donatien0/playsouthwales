import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
	filterPatch,
	selectDayPatch,
	selectedDayKey,
	validateScheduleSearch,
} from "#/features/schedule/search";

describe("selectedDayKey", () => {
	const today = "2026-03-02";

	it("selects today when neither day nor month is in the URL", () => {
		assert.equal(selectedDayKey({}, today), today);
	});

	it("keeps a day from the URL over today", () => {
		assert.equal(selectedDayKey({ day: "2026-03-10" }, today), "2026-03-10");
	});

	it("selects nothing when only a month is in the URL", () => {
		assert.equal(selectedDayKey({ month: "2026-04" }, today), undefined);
	});
});

describe("selectDayPatch", () => {
	it("selects a day that is not selected", () => {
		assert.deepEqual(selectDayPatch({}, "2026-03", "2026-03-10"), {
			day: "2026-03-10",
		});
	});

	it("deselects the selected day and pins the month so today does not re-select", () => {
		const search = { day: "2026-03-10" };
		assert.deepEqual(selectDayPatch(search, "2026-03", "2026-03-10"), {
			day: undefined,
			month: "2026-03",
		});
	});
});

describe("validateScheduleSearch", () => {
	it("keeps valid params and drops invalid ones", () => {
		assert.deepEqual(
			validateScheduleSearch({
				month: "2026-13",
				view: "grid",
				day: "",
				league: "7",
				type: "CUP",
				game: "TCG",
			}),
			{
				month: undefined,
				view: undefined,
				day: undefined,
				league: 7,
				type: "CUP",
				game: "TCG",
			},
		);
	});
});

describe("filterPatch", () => {
	it("maps filter controls to search keys, clearing on empty", () => {
		assert.deepEqual(filterPatch("league", "3"), { league: 3 });
		assert.deepEqual(filterPatch("eventType", ""), { type: undefined });
		assert.deepEqual(filterPatch("game", "VGC"), { game: "VGC" });
	});
});
