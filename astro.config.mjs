// @ts-check
import { defineConfig } from "astro/config";
import { randomizeMarkRadius } from "./src/integrations/randomize-mark-radius";

// https://astro.build/config
export default defineConfig({
	integrations: [randomizeMarkRadius()],
});
