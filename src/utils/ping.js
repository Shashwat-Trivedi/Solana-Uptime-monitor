import axios from "axios";
import { logDowntimeMemo } from "./utils/solanaLogger.js";

async function checkWebsite(url) {
  try {
    await axios.get(url, { timeout: 5000 });
    console.log(`${url} is UP`);
  } catch (error) {
    console.log(`${url} is DOWN`, error.message);

    const message = `[${url}] DOWN | ${new Date().toISOString()}`;
    await logDowntimeMemo(message);

    // You can also update DB here to mark downtime status
  }
}
    