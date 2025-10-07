import { query } from "@anthropic-ai/claude-agent-sdk";

async function main() {
  console.log("Starting line counter agent...\n");

  // Use the Claude Agent SDK to count lines in the current directory
  const result = query({
    prompt: `Count the total number of lines across all files in the current directory.
    Find all files recursively, read them, and report the total line count.`,
    options: {
      // Use sonnet model
      model: "sonnet",

      // Allow the agent to use file system tools
      allowedTools: ["Bash", "Glob", "Read"],

      // Set permission mode to bypass permissions
      permissionMode: "bypassPermissions",
    },
  });

  // Stream and collect results
  for await (const message of result) {
    console.log("Message type:", message.type);

    if (message.type === "assistant") {
      console.log("[Agent]:", JSON.stringify(message.message.content, null, 2));
    } else if (message.type === "result") {
      console.log("\n=== Final Result ===");
      console.log("Result:", message.result);
      console.log("Duration:", message.duration_ms, "ms");
      console.log("Turns:", message.num_turns);
      console.log("Cost:", message.total_cost_usd, "USD");
    } else if (message.type === "stream_event") {
      // Handle streaming events
      if (
        message.event.type === "content_block_delta" &&
        "delta" in message.event
      ) {
        if ("text" in message.event.delta) {
          process.stdout.write(message.event.delta.text);
        }
      }
    }
  }
}

// Run the agent
main().catch((error) => {
  console.error("Error running agent:", error);
  console.error("Stack:", error.stack);
  process.exit(1);
});
