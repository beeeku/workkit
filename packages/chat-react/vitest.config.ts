import { defineWorkkitVitest } from "@workkit/vitest-config";

export default defineWorkkitVitest({
	include: ["tests/**/*.test.ts"],
	environment: "happy-dom",
});
