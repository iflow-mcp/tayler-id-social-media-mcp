// Test script for Mastodon client with mock fallback
import fs from 'fs/promises';

// Function to write logs to a file
async function writeLog(message) {
  await fs.appendFile('mastodon-test-log.txt', message + '\n');
}

async function testMastodonClient() {
  await writeLog('Testing Mastodon client with mock fallback...');
  
  try {
    // Dynamically import the modules
    const { default: mastodonClient } = await import('./build/src/platforms/mastodon/client.js');
    const { SocialPlatform } = await import('./build/src/types/index.js');
    
    // Create test content
    const content = {
      text: `Test toot from Social Media MCP Server - ${new Date().toISOString()}`,
      platform: SocialPlatform.MASTODON
    };
    
    // Post to Mastodon
    await writeLog(`Posting to Mastodon... ${content.text}`);
    const postResult = await mastodonClient.postStatus(content);
    
    // Log result
    await writeLog(`Mastodon post result: ${JSON.stringify(postResult, null, 2)}`);
    
    // Get trending tags
    await writeLog('Getting trending tags from Mastodon...');
    const trendingTags = await mastodonClient.getTrendingTags(5);
    
    // Log trending tags
    await writeLog(`Mastodon trending tags: ${JSON.stringify(trendingTags, null, 2)}`);
    
    // If post was successful, get engagement metrics
    if (postResult.success && postResult.postId) {
      await writeLog(`Getting engagement metrics for post: ${postResult.postId}`);
      const metrics = await mastodonClient.getEngagementMetrics(postResult.postId);
      
      // Log metrics
      await writeLog(`Mastodon engagement metrics: ${JSON.stringify(metrics, null, 2)}`);
    }
    
    await writeLog('Test completed successfully!');
  } catch (error) {
    await writeLog(`Error testing Mastodon client: ${error.message}`);
  }
}

// Clear the log file first
await fs.writeFile('mastodon-test-log.txt', '');

// Run the test
try {
  await testMastodonClient();
} catch (error) {
  await writeLog(`Unhandled error: ${error.message}`);
}
