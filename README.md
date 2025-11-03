# WUZHI Telegram bot

This repository demonstrates how to build an AI-powered Telegram bot that provides accurate information about Solana tokens using an external API service.

![WUZHI Banner](/public/wuzhibanner.png)

The agent is built using [`@wuzhi-ai/wuzhi`](https://github.com/wuzhi-ai/wuzhi)

## Getting Started

1. **Clone the repository:**

   ```bash
   git clone https://github.com/wuzhi-ai/wuzhi-telegram-bot.git
   cd wuzhi-telegram-bot
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure environment variables:**

   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Fill in your API keys in `.env`:
     - `ANTHROPIC_API_KEY`: Your Anthropic API key for the AI agent.
     - `TELEGRAM_BOT_TOKEN`: Your Telegram bot token.

4. **Run the bot:**
   ```bash
   npm start
   ```

## Overview

This project is organized as follows:

- **src/agent.ts**: Sets up the AI agent, including its system prompt, personality traits, and response formatting.
- **src/dexscreener.ts**: Contains functions for interacting with the Dexscreener API to fetch Solana token data using contract addresses.
- **src/index.ts**: Initializes the Telegram bot, mounts message handlers, and connects the agent and API functions to user interactions.
- **src/constants.ts**: Stores shared constants used throughout the project.
