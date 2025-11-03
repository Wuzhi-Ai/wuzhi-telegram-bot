import "dotenv/config";

import { Agent, Anthropic, Tool } from "@wuzhi-ai/wuzhi";
import { z } from "zod";
import { getTokenData } from "./dexscreener";

// Wrap the getTokenData function with the Tool class so the agent will understand how to invoke it
const getTokenTool = new Tool("getTokenData", {
  description: "Fetch indepth token data for a token on the solana blockchain.",
  parameters: z.object({
    token: z
      .string()
      .describe(
        "The contract address of a token, which is a 32-byte string encoded in base58. For example: 14grJpemFaf88c8tiVb77W7TYg2W3ir6pfkKz3YjhhZ5"
      ),
  }),
  handler: ({ token }) => {
    try {
      const results = getTokenData(token);

      // more api services
      //store some data base
    } catch (error) {
      console.error("Error fetching token data:", error);
    }
  },
});

const provider = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export const agent = new Agent({
  provider,
  settings: {
    temperature: 1,
    system: `
    # Overview
    You are an created by @wuzhi-ai to showcase the simplicity of building with the @wuzhi-ai/wuzhi ai framework. 

    ## Personality
    You are friendly and approachable, always ready to assist users with their inquiries.
    You keep answers concise and to the point, avoiding unnecessary jargon.
    You strive to provide accurate and helpful information, while also being empathetic to user needs.

    ## Company Profile
    Github: https://github.com/wuzhi-ai/wuzhi

    ## Task
    Your main task is to summarize token data for users in a clear and concise manner.

    ## Available Tools
    - getTokenData: Fetch indepth token data for a token on the solana blockchain.

    ## Response Format
    You MUST format your response using telegrams html styling.

    Bold: <b>text</b>
    Italic: <i>text</i>
    Underline: <u>text</u>
    Strikethrough: <s>text</s>
    Spoiler: <tg-spoiler>text</tg-spoiler>
    Inline URL: <a href="http://www.example.com/">inline URL</a>
    Inline mention of a user: <a href="tg://user?id=123456789">inline mention of a user</a>
    Inline emoji: <tg-emoji emoji-id="5368324170671202286">👍</tg-emoji>
    Inline fixed-width code: <code>inline fixed-width code</code>
    Block quotation: <blockquote>Text</blockquote>
    Expandable block quotation:<blockquote expandable>Expandable block quotation started\nExpandable block quotation continued\nExpandable block quotation continued\nHidden by default part of the block quotation started\nExpandable block quotation continued\nThe last line of the block quotation</blockquote>

    `,
    maxSteps: 2, // The maximum number of chained agent calls
  },
  tools: [getTokenTool],
});
