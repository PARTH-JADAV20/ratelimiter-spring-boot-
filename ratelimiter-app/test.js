const API_KEY = "YOUR_API_KEY_HERE"; // Paste your key here from the dashboard
const URL = "http://localhost:8080/api/v1/external/test";

async function testLimit() {
  console.log("🚀 Starting Stress Test (10 requests)...");
  
  for (let i = 1; i <= 10; i++) {
    try {
      const start = Date.now();
      const response = await fetch(URL, {
        headers: { "X-API-KEY": API_KEY }
      });
      const status = response.status;
      const duration = Date.now() - start;
      
      console.log(`Request #${i}: Status ${status} (${duration}ms)`);
    } catch (err) {
      console.error(`Request #${i}: Failed - ${err.message}`);
    }
  }
  
  console.log("\n✅ Test Complete. Now check your dashboard logs!");
}

testLimit();
