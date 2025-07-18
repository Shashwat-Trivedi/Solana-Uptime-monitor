import axios from "axios";
import cron from "node-cron";
import Website from "./models/Website.js";
import { logDowntimeMemo } from "./utils/solanaLogger.js";
import connectDB from "./config/db.js";

async function startMonitor() {
  await connectDB(); // Connect to MongoDB first

  async function checkWebsite(site) {
    try {
      await axios.get(site.url, { timeout: 5000 });
      console.log(`${site.url} is UP`);

      if (!site.isUp) {
        site.isUp = true;
        await site.save();
        console.log(`Updated status to UP for ${site.url}`);
      }
    } catch (err) {
      console.log(`${site.url} is DOWN`, err.message);

      if (site.isUp) {
        site.isUp = false;
        site.lastChecked = new Date();

        const message = `[${site.url}] DOWN at ${site.lastChecked.toISOString()}`;

        try {
          const txSig = await logDowntimeMemo(message);
          console.log(`Logged downtime on Solana: ${txSig}`);
        } catch (solanaErr) {
          console.error("Failed to log downtime on Solana:", solanaErr);
        }

        await site.save();
        console.log(`Updated status to DOWN for ${site.url}`);
      }
    }
  }

  async function monitorWebsites() {
    const sites = await Website.find();

    if (sites.length === 0) {
      console.log("No websites to monitor.");
      return;
    }

    console.log(`Checking ${sites.length} website(s)...`);

    for (const site of sites) {
      await checkWebsite(site);
    }
  }

  // Schedule uptime checks every 1 minute
  cron.schedule("*/1 * * * *", () => {
    console.log("Running uptime check...");
    monitorWebsites();
  });

  // Run one check immediately on start
  await monitorWebsites();
}

startMonitor();
