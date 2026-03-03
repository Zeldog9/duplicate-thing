import { execSync } from "child_process";

// https://nuxt.com/docs/api/configuration/nuxt-config
// @ts-ignore
export default defineNuxtConfig({
	devtools: {
		enabled: true,
		timeline: {
			enabled: true,
		},
	},
	css: ["vuetify/styles"],
	modules: [
		"nuxt-server-utils",
		"nuxt-scheduler",
		"vuetify-nuxt-module",
	],
	ssr: true,
	components: [
		{ path: "~/components/wizards", prefix: "" },
		{ path: "~/components/headers", prefix: "" },
		"~/components",
	],
	imports: {
		dirs: ["models", "controllers", "maps"],
	},
	runtimeConfig: {
		jwt: "U443PdkJoLxo7pgjl6QbpRfDgm4pz5bgiI1Es7keUSy0Sb0IfK78hC5afa6kGdKAaDSO9CDn4O2PwSZet8IRMYdLQID1X2pg4PO",
		tbatokens: [
			"T3JHCFeyTA88hZpHuLY3fW6J8a88EUXVDBHaNqzACYK33YeOcR91THfuO15DjVCG",
			"C2xDEfOAPD4MPnYQAtFH7W2HwIvqYuMGUwfPsYUurvMwg2dDakibV4kGA5wPyRb9",
			"9qQR8gqMc19YaHb8jL4yhsFvqS7gSODf6qcrsoCq6TcrhIYNWlQ4RBib7zEMY7he",
			"p63Bzp0o5ZgNrlQKphoOR2QqAEnPVDDJHSK93016XeR2y5EiPMsEraetP31uyONd",
			"hLgtE1PXBo8xkw9BvuI3QEk8dJnUzOhpkC0hssYuoiexAhJZ67kUswNwi3LmeFy8",
			"HUfOQZpeTxJ2WZeCKBcZnlFn48s2AjQbbQ5yomOZYg9JfPMjVSXmxYHqszbcbLQB",
			"H6PsDTQpkkVvRxTS5axQI8stYGa7WFB9SyxcRjscdaqZmIjCfqEfCfYDjoo4PBVH",
			"fRh9xRft5OVu47vKTUjgJaY0ebhDWDU018gXVJLf9Ktm06W7KGUdC7tfUIb7Ve5F",
			"paDSmZhM9Jx4ow5MQOHFvfMNnu2MVHhWeLMflYvNSpoIhpWm54Sml4qOuLimypYY",
			"zLUwL9fVlmUvx1bMPIlPTS5ubGZFC7Iy5AB1kc22eeaiD6tOy6pePFsNNuO0Mwuk",
			"HRQen6dCh30xygYF5lyFnJoaCZZlpzX5g9YgFaYgujctKkw7jlKM4F0s5MYUVxpo",
			"jPbo10qSa3MtpYXSFpKWLE6Cf9BIQIZATNOPJR9zTvVsXE2vZtHKDXKvRom3rOEb",
			"ZtiHLIGP0lPHutMN2AHQbdXqCjL6ZUFlQwilTLyIwkEHGK1NAomMG6hbViJ6tCS4",
			"6XHyJ6C93J8dXxTrMk8K5fDgNl3oEfsrY3wj2HHjUpMqaPGt2xfM08eNwxrEcqhG",
			"Tt68XUvJ91neGzvj8vYhkcDvB0reS8rm8e3lY8rIWammZqOOOur5Qe75IKjZTIyq",
			"4GIfN1R8TUsR7BmgYqAmTtGoMFwEzbLmpb8OimuMog99mnvxRHkXb48VZYdG9iyc",
		],
		frctoken: "YWxpZGR5Ojk3OTM3OGNhLWI0ODUtNDE3YS1hYmRjLTg0NzczZTE4ZGViNA==",
		nexustoken: "mN3t6Sz7eBKemVoX7o1iXHbPNhE",
		public: {
			commitId: execSync("git rev-parse --short HEAD").toString().trim(),
		}
	},
	build: {
		transpile: ["vue-sonner", "vuetify"],
	},
	experimental: {
		asyncContext: true,
		normalizeComponentNames: true
	},
	nitro: {
		compressPublicAssets: {
			gzip: true,
			brotli: true,
		},
		preset: "node-cluster",
		prerender: {
			routes: ["/"],
		}
	},
	compatibilityDate: '2025-03-24',
	future: {
    compatibilityVersion: 4,
  },
	vuetify: {
		moduleOptions: {},
		vuetifyOptions: {}
	}
});