/**
 * @file gas.js
 * @description CLI tool that fetches current Ethereum gas prices using
 *              ethers.js and displays them in a formatted table.
 *              Supports continuous monitoring with a configurable interval.
 *
 * Usage:
 *   node src/gas.js              # Single fetch
 *   node src/gas.js --watch      # Continuous monitoring (every 15s)
 */

const { ethers } = require("ethers");
require("dotenv").config();

// --- Configuration ---

const RPC_URL = process.env.RPC_URL;
const POLL_INTERVAL = parseInt(process.env.POLL_INTERVAL_MS || "15000", 10);

if (!RPC_URL) {
  console.error("ERROR: RPC_URL is not defined in .env");
  process.exit(1);
}

// --- Main ---

async function main() {
  const provider = new ethers.JsonRpcProvider(RPC_URL);
  const network = await provider.getNetwork();

  console.log("=".repeat(50));
  console.log("  Gas Price CLI");
  console.log(`  Network: ${network.name} (chainId: ${network.chainId})`);
  console.log("=".repeat(50));

  const watchMode = process.argv.includes("--watch");

  if (watchMode) {
    console.log(`\n  Monitoring every ${POLL_INTERVAL / 1000}s (Ctrl+C to stop)\n`);
    await fetchAndDisplay(provider);
    setInterval(() => fetchAndDisplay(provider), POLL_INTERVAL);
  } else {
    console.log("");
    await fetchAndDisplay(provider);
  }
}

/**
 * Fetches the latest fee data and prints a formatted summary.
 * @param {ethers.JsonRpcProvider} provider
 */
async function fetchAndDisplay(provider) {
  try {
    const [feeData, block] = await Promise.all([
      provider.getFeeData(),
      provider.getBlock("latest"),
    ]);

    const timestamp = new Date().toLocaleTimeString();
    const blockNum = block.number;

    // Format values from wei to gwei for readability.
    const gasPrice = fmtGwei(feeData.gasPrice);
    const maxFee = fmtGwei(feeData.maxFeePerGas);
    const maxPriority = fmtGwei(feeData.maxPriorityFeePerGas);
    const baseFee = block.baseFeePerGas ? fmtGwei(block.baseFeePerGas) : "N/A";
    const gasUsedPct = block.gasUsed && block.gasLimit
      ? ((Number(block.gasUsed) / Number(block.gasLimit)) * 100).toFixed(1)
      : "N/A";

    console.log(`  [${timestamp}]  Block #${blockNum}`);
    console.log(`    Gas Price      : ${gasPrice} gwei`);
    console.log(`    Base Fee       : ${baseFee} gwei`);
    console.log(`    Max Fee        : ${maxFee} gwei`);
    console.log(`    Max Priority   : ${maxPriority} gwei`);
    console.log(`    Block Gas Used : ${gasUsedPct}%`);
    console.log("");
  } catch (err) {
    console.error(`  [error] ${err.message}\n`);
  }
}

// --- Helpers ---

/**
 * Converts a BigInt wei value to a human-readable gwei string.
 * @param {bigint|null} wei
 * @returns {string}
 */
function fmtGwei(wei) {
  if (wei == null) return "N/A";
  return parseFloat(ethers.formatUnits(wei, "gwei")).toFixed(2);
}

// --- Entry Point ---

main().catch((err) => {
  console.error("Fatal:", err.message);
  process.exit(1);
});
