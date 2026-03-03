#!/usr/bin/env node

import chalk from "chalk";
import { exec } from "child_process";
import dayjs from "dayjs";

process.chdir("/www/lookout");

const args = process.argv;
const commands = ["update", "restart", "stop", "start", "backup", "help"];

function usage() {
	const usageText = `frcsvc is a management toolkit for lookout

usage:
  frcsvc <command>

  commands can be:

  update:   updates running version
  restart:  restarts system
  stop:     stops system
  start:    starts system
  backup:   creates a database backup
  help:     used to print the usage guide
  `;
	// restore:  restores a database backup

	console.log(usageText);
}

function errorLog(error) {
	const eLog = chalk.red(error);
	console.log(eLog);
}

if (commands.indexOf(args[2]) == -1) {
	errorLog("invalid command passed");
	usage();
}

switch (args[2]) {
	case "help":
		usage();
		break;
	case "update":
		await update();
		break;
	case "restart":
		await restart();
		break;
	case "stop":
		await stop();
		break;
	case "start":
		await start();
		break;
	case "backup":
		await backup();
		break;
	// case "restore":
	// 	console.log("restore");
	// 	break;
	default:
		if (commands.indexOf(args[2]) != -1) {
			errorLog("invalid command passed");
			usage();
		}
}

async function update() {
	await backup();

	const child = exec("git pull --rebase && npm i && npm run build && rm -rf build && mv -f .output build");

	child.stdout.on("data", (data) => {
		process.stdout.write(data);
	});

	child.on("exit", async (code) => {
		if (code == 0) {
			console.log(`successfully updated`);
			await restart();
		} else errorLog(`process exited with code ${code}`);
	});

	child.on("error", (error) => {
		process.stdout.write(error.stack);
		errorLog(`update error: ${error.message}`);
	});
}

async function restart() {
	const child = exec("pm2 update");

	child.stdout.on("data", (data) => {
		process.stdout.write(data);
	});

	child.on("exit", async (code) => {
		if (code == 0) {
			console.log(`successfully restarted`);
		} else errorLog(`process exited with code ${code}`);
	});

	child.on("error", (error) => {
		process.stdout.write(error.stack);
		errorLog(`restart error: ${error.message}`);
	});
}

async function stop() {
	const child = exec("pm2 stop lookout");

	child.stdout.on("data", (data) => {
		process.stdout.write(data);
	});

	child.on("exit", async (code) => {
		if (code == 0) {
			console.log(`successfully stopped`);
		} else errorLog(`process exited with code ${code}`);
	});

	child.on("error", (error) => {
		process.stdout.write(error.stack);
		errorLog(`stop error: ${error.message}`);
	});
}

async function start() {
	const child = exec("pm2 start lookout");

	child.stdout.on("data", (data) => {
		process.stdout.write(data);
	});

	child.on("exit", async (code) => {
		if (code == 0) {
			console.log(`successfully started`);
		} else errorLog(`process exited with code ${code}`);
	});

	child.on("error", (error) => {
		process.stdout.write(error.stack);
		errorLog(`start error: ${error.message}`);
	});
}

async function backup() {
	const child = exec(`mongodump --db lookout --out /mnt/backups/lookout_${dayjs().format("YYYY-MM-DD_HH-mm-ss")}`);

	child.stdout.on("data", (data) => {
		process.stdout.write(data);
	});

	child.on("exit", async (code) => {
		if (code == 0) {
			console.log(`successfully backed up`);
		} else errorLog(`process exited with code ${code}`);
	});

	child.on("error", (error) => {
		process.stdout.write(error.stack);
		errorLog(`backup error: ${error.message}`);
	});
}
