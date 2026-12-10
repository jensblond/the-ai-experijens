import type { Floor } from "./duel";

// TODO(Jens): drafts. Floor 1, the open space and the kitchen: everyday myths, AI slop, AI fatigue and Copilot, and the VP who repeats them.
export const FLOOR_1: Floor = {
  colleagues: [
    {
      name: "Birte",
      myths: [
        {
          myth: "The AI wrote my report in ten seconds. Nobody needs to read it.",
          comebacks: [
            "Speed reading is a lost art anyway.",
            "Print it. Nobody reads paper either.",
            "Ten seconds? Mine took nine.",
            "If you didn't read it, why should we?",
          ],
          right: 3,
        },
        {
          myth: "AI will take all our jobs by next year.",
          comebacks: [
            "Good. I wanted Fridays off anyway.",
            "It takes tasks, not whole jobs.",
            "Yours first, if you keep saying that.",
            "No, robots are far too lazy.",
          ],
          right: 1,
        },
        {
          myth: "You can't trust AI. It makes everything up.",
          comebacks: [
            "Then check it, like any colleague.",
            "It never lies. It read the internet.",
            "Same goes for the canteen menu.",
            "Only on Mondays, to be fair.",
          ],
          right: 0,
        },
        {
          myth: "I'm so tired of AI. Every tool grew a chatbot overnight.",
          comebacks: [
            "Get a chatbot for your fatigue.",
            "Move to a cave. The Wi-Fi is bad.",
            "Turn off what doesn't help you.",
            "Tired is the new productive.",
          ],
          right: 2,
        },
      ],
    },
    {
      name: "Okan",
      myths: [
        {
          myth: "I asked the chatbot about our clients. It knows them all.",
          comebacks: [
            "It knows the web, not our CRM.",
            "Great, then it can make your quota.",
            "Clients love being guessed at.",
            "It reads minds since the update.",
          ],
          right: 0,
        },
        {
          myth: "Copilot is in Outlook now, so my inbox answers itself.",
          comebacks: [
            "Great. Let it go to my meetings too.",
            "Inboxes died when Copilot came.",
            "It drafts. You still hit send.",
            "It replies in emoji. Very modern.",
          ],
          right: 2,
        },
        {
          myth: "Copilot read our whole SharePoint. Now it knows the truth.",
          comebacks: [
            "SharePoint is a myth, like Atlantis.",
            "Truth is a premium feature.",
            "It found my old diet plan. Rude.",
            "It knows the mess we filed there.",
          ],
          right: 3,
        },
        {
          myth: "One perfect prompt and the AI does the rest.",
          comebacks: [
            "Sure, and one email closes a deal.",
            "Prompts are drafts. Iterate.",
            "I sell that prompt. Ten euros.",
            "Type it in capitals for best results.",
          ],
          right: 1,
        },
      ],
    },
    {
      name: "Frauke",
      myths: [
        {
          myth: "Everything I type goes straight into the training data.",
          comebacks: [
            "Check the data settings first.",
            "Yes. Your lunch orders shaped it.",
            "Only your typos. They love those.",
            "It goes by fax to California.",
          ],
          right: 0,
        },
        {
          myth: "A video of our CEO dancing went viral. It must be real.",
          comebacks: [
            "He dances every Friday. Seen it.",
            "Check the source before you share.",
            "Viral means verified. Everyone knows.",
            "Only if he wore the red shoes.",
          ],
          right: 1,
        },
        {
          myth: "This AI browser add-on is free, so it must be safe.",
          comebacks: [
            "Free means it loves us.",
            "Add-ons are checked by the browser.",
            "Free tools pay with your data.",
            "Safe as a password on a sticky note.",
          ],
          right: 2,
        },
        {
          myth: "Using AI is cheating. Real work is done by hand.",
          comebacks: [
            "Then copy the spreadsheet by hand.",
            "Excel was cheating once, too.",
            "Only if you get caught.",
            "Real work is done by interns.",
          ],
          right: 1,
        },
      ],
    },
  ],
  boss: {
    name: "Ronja",
    myths: [
      {
        myth: "Our new AI is never wrong. I asked it myself.",
        comebacks: [
          "Never wrong, like your forecasts.",
          "Wrong is just a different right.",
          "Then check it, like any colleague.",
          "It apologises, so it's fine.",
        ],
        right: 2,
      },
      {
        myth: "Use AI for every memo. More memos, more impact!",
        comebacks: [
          "If you didn't read it, why should we?",
          "Quantity is quality. Ask any buffet.",
          "Memos are read by no one anyway.",
          "Ten memos a day keep audits away.",
        ],
        right: 0,
      },
      {
        myth: "Paste the whole client list in. It's private.",
        comebacks: [
          "Private, like a postcard.",
          "Clients want to be in AI anyway.",
          "Paste it twice. More context.",
          "Check the data settings first.",
        ],
        right: 3,
      },
      {
        myth: "Copilot answers my emails now. I've stopped reading them.",
        comebacks: [
          "Reading is for interns anyway.",
          "It drafts. You still hit send.",
          "Great. I'll stop writing mine.",
          "Your emails always were automated.",
        ],
        right: 1,
      },
    ],
  },
};
