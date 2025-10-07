# Line Counter Agent

A simple TypeScript example agent using the `@anthropic-ai/claude-agent-sdk` package to count the total number of lines in the current directory.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Set your Anthropic API key:

```bash
export ANTHROPIC_API_KEY=your_api_key_here
```

## Usage

Run the agent:

```bash
npm run dev
```

Or build and run:

```bash
npm run build
npm start
```

## How it works

The agent uses Claude's capabilities to:

1. Find all files in the current directory recursively
2. Read each file and count the lines
3. Sum up the total number of lines
4. Report the final count

The example demonstrates:

- Using the `query()` function from the Claude Agent SDK
- Configuring allowed tools (Bash, Glob, Read, Grep)
- Setting up hooks to monitor agent progress
- Streaming results from the agent
