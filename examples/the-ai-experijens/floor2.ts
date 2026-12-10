import type { Floor } from "./duel";

// TODO(Jens): drafts. Floor 2, the meeting room and the dev lab: product and tech myths, Claude, Opencode and security, and the CPTO.
export const FLOOR_2: Floor = {
  colleagues: [
    {
      name: "Lasse",
      myths: [
        {
          myth: "The AI writes all my code now. I don't read it anymore.",
          comebacks: [
            "Unread code is tomorrow's outage.",
            "Smart. Reading is for managers.",
            "Me neither. I just merge on Fridays.",
            "Code doesn't need reading. It runs.",
          ],
          right: 0,
        },
        {
          myth: "Claude Code is just autocomplete with a fancy name.",
          comebacks: [
            "Fancy names cost extra. Obviously.",
            "It runs the tests too. Watch it.",
            "Autocomplete with a law degree.",
            "It's a paperclip with a gym card.",
          ],
          right: 1,
        },
        {
          myth: "Opencode is open source, so it can't be any good.",
          comebacks: [
            "Good code costs money. Always.",
            "Open means anyone can break it.",
            "Linux would like a word.",
            "It's only good on weekends.",
          ],
          right: 2,
        },
        {
          myth: "Tests? The AI wrote the code, so it works.",
          comebacks: [
            "And interns never make mistakes.",
            "Tests are for people who doubt.",
            "It works on my machine, then.",
            "Then let it write the tests first.",
          ],
          right: 3,
        },
      ],
    },
    {
      name: "Priya",
      myths: [
        {
          myth: "Just add AI to the product. Users love AI.",
          comebacks: [
            "Users love solved problems.",
            "Add a robot icon. Done.",
            "Users love whatever we tell them.",
            "Sparkles. Put sparkles on it.",
          ],
          right: 0,
        },
        {
          myth: "The AI only reads the web page. It can't be tricked.",
          comebacks: [
            "Web pages are always polite.",
            "Pages can hide orders for it.",
            "It reads in safe mode. I think.",
            "Tricks only work on interns.",
          ],
          right: 1,
        },
        {
          myth: "Claude can't see our wiki, so it's useless for real work.",
          comebacks: [
            "Real work needs a fax anyway.",
            "It reads the wiki at night.",
            "Give it tools and our docs.",
            "Useless, like the coffee machine.",
          ],
          right: 2,
        },
        {
          myth: "We need our own model, built from scratch.",
          comebacks: [
            "Rent one first. Build if it hurts.",
            "Sure. From scratch, by Tuesday.",
            "Let's knit our own laptops too.",
            "Only if it has our logo on it.",
          ],
          right: 0,
        },
      ],
    },
    {
      name: "Torben",
      myths: [
        {
          myth: "If the demo works, it works in production.",
          comebacks: [
            "And trailers are the whole film.",
            "Production is just a big demo.",
            "A demo is one lucky run. Measure.",
            "Demos never lie. Ask any salesman.",
          ],
          right: 2,
        },
        {
          myth: "I put the API key in the prompt. Only the AI sees it.",
          comebacks: [
            "The AI never tells. It's discreet.",
            "Write it in capitals. Then it's safe.",
            "Keys can't leak if you hum.",
            "Keys go in a vault, not a chat.",
          ],
          right: 3,
        },
        {
          myth: "The coding agent asked to run rm -rf. I said yes to all.",
          comebacks: [
            "Yes to all saves so much time.",
            "Read each command before you approve.",
            "It knows best. It wrote rm.",
            "Fresh disk, fresh start. Nice.",
          ],
          right: 1,
        },
        {
          myth: "Agents can run on their own. Nobody needs to watch.",
          comebacks: [
            "Give them limits and a log.",
            "Like toddlers with matches.",
            "Watching is micromanagement.",
            "They watch each other. Teamwork.",
          ],
          right: 0,
        },
      ],
    },
  ],
  boss: {
    name: "Dagmar",
    myths: [
      {
        myth: "Coding agents? Fancy autocomplete. Cancel the licences.",
        comebacks: [
          "Cancel coffee too. Fancy water.",
          "Autocomplete wrote my last memo.",
          "It runs the tests too. Watch it.",
          "Licences cost more than people.",
        ],
        right: 2,
      },
      {
        myth: "The demo was flawless. Release it today.",
        comebacks: [
          "A demo is one lucky run. Measure.",
          "Flawless demos ship themselves.",
          "Release it, then write the docs.",
          "Today? Make it yesterday.",
        ],
        right: 0,
      },
      {
        myth: "Let the agents push straight to production.",
        comebacks: [
          "Push faster. Production loves it.",
          "Give them limits and a log.",
          "Agents never break prod on Friday.",
          "Let them merge each other's work.",
        ],
        right: 1,
      },
      {
        myth: "Wire the chatbot to every web page. What could go wrong?",
        comebacks: [
          "Nothing. Web pages are friendly.",
          "Only Mondays go wrong.",
          "It wears a helmet. Totally safe.",
          "Pages can hide orders for it.",
        ],
        right: 3,
      },
    ],
  },
};
