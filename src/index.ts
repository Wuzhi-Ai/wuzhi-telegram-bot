import "dotenv/config";

import { Telegraf } from "telegraf";
import { message } from "telegraf/filters";
import { agent } from "./agent";
import { TELEGRAM_BOT_TOKEN } from "./constants";

const bot = new Telegraf(TELEGRAM_BOT_TOKEN);

bot.on(message("text"), async (ctx) => {
  try {
    const { error, data } = await agent.generateText({
      prompt: ctx.message.text,
      maxSteps: 2, // Limit the number of steps to avoid long chains
    });

    if (error || !data) {
      throw new Error(error || "No response data");
    }

    for (const step of data.steps) {
      await ctx.reply(step.text, { parse_mode: "HTML" });
    }
  } catch (error) {
    console.error("Error generating text:", error);
    return await ctx.reply("Sorry, I couldn't process your request.");
  }
});

bot.launch(() => {
  console.log("Bot started");
});

// Enable graceful stop
process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
