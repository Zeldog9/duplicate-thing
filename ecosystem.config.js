module.exports = {
	apps: [
		{
			name: "lookout",
			port: "3000",
			exec_mode: "cluster",
			interpreter: "bun",
			instances: 32,
			script: "./build/server/index.mjs",
			watch: false,
			node_args: "--max-old-space-size=16384 --max-heap-size=8192"
		},
	],
};
