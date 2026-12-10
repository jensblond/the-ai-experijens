import type { Floor } from "./duel";

// TODO(Jens): drafts. Floor 3, the board room and the bar: money, law and strategy myths, tokenomics and open-weight models, and the CEO.
export const FLOOR_3: Floor = {
  colleagues: [
    {
      name: "Henrike",
      myths: [
        {
          myth: "AI is free. The chatbot costs us nothing.",
          comebacks: [
            "Free like the office coffee.",
            "Tokens are billed. Watch the meter.",
            "It runs on goodwill and sunshine.",
            "Yes. Bill it to Marketing.",
          ],
          right: 1,
        },
        {
          myth: "Longer prompts are better. Tokens are cheap anyway.",
          comebacks: [
            "Cheap times millions is a budget.",
            "Tokens grow on trees in Iowa.",
            "Write it in French. Fewer tokens.",
            "Long prompts show that we care.",
          ],
          right: 0,
        },
        {
          myth: "We bought licences, so now we're an AI company.",
          comebacks: [
            "And a gym card makes us athletes.",
            "Put it in the annual report.",
            "Unused licences are a donation.",
            "Licences are the new strategy.",
          ],
          right: 2,
        },
        {
          myth: "Use the biggest model for everything. Cost is cost.",
          comebacks: [
            "Big model, big bonus. Simple.",
            "Cost is just a feeling.",
            "Only the CEO gets the big one.",
            "Small jobs, small models. Big savings.",
          ],
          right: 3,
        },
      ],
    },
    {
      name: "Jannik",
      myths: [
        {
          myth: "Our AI tool is certified, so the data rules don't apply.",
          comebacks: [
            "Certified means above the law.",
            "Rules apply. Certificates help.",
            "Rules are for tools without stickers.",
            "Only if the auditor is human.",
          ],
          right: 1,
        },
        {
          myth: "When the AI decides, nobody is responsible.",
          comebacks: [
            "Someone signs. Usually you.",
            "Blame the server room.",
            "The AI goes to prison. Fair.",
            "Responsibility is outsourced now.",
          ],
          right: 0,
        },
        {
          myth: "Open-weight models are a security risk. Ban them.",
          comebacks: [
            "Weights are heavy. Bad for the floor.",
            "Ban maths too. It's open.",
            "Run them here. Data never leaves.",
            "Only closed doors are safe.",
          ],
          right: 2,
        },
        {
          myth: "If it's on the internet, the AI may use it. Done.",
          comebacks: [
            "Like your holiday photos. Sure.",
            "The internet is public domain.",
            "Only if it says please.",
            "Online isn't the same as licensed.",
          ],
          right: 3,
        },
      ],
    },
    {
      name: "Sven",
      myths: [
        {
          myth: "An AI strategy is one big announcement.",
          comebacks: [
            "Strategy is many small experiments.",
            "With fireworks, ideally.",
            "And a hashtag. Never forget it.",
            "Announce it twice for impact.",
          ],
          right: 0,
        },
        {
          myth: "Open-weight models are toys. Serious firms pay for closed ones.",
          comebacks: [
            "Paying more means we're serious.",
            "Many run fine at a tenth the cost.",
            "Toys are great for team building.",
            "Closed models come with a tie.",
          ],
          right: 1,
        },
        {
          myth: "We wait until AI is finished, then we start.",
          comebacks: [
            "Like waiting for the last bus.",
            "Smart. Let others make mistakes.",
            "It's never finished. Start small.",
            "It finishes in March. I heard.",
          ],
          right: 2,
        },
        {
          myth: "Token prices fall every year, so our AI bill will too.",
          comebacks: [
            "Prices fall, so we can wait. Smart.",
            "Bills are a state of mind.",
            "Pay in tokens. Very modern.",
            "Usage grows faster. Budget it.",
          ],
          right: 3,
        },
      ],
    },
  ],
  boss: {
    name: "Konrad",
    myths: [
      {
        myth: "The chatbot is free, so AI costs us nothing.",
        comebacks: [
          "Free means the board approved it.",
          "Tokens are billed. Watch the meter.",
          "Nothing is cheaper than nothing.",
          "It's paid in likes. Very social.",
        ],
        right: 1,
      },
      {
        myth: "Let the AI decide. Then nobody gets the blame.",
        comebacks: [
          "Blame works by email now.",
          "The AI signs with a smiley.",
          "Someone signs. Usually you.",
          "Nobody is to blame. Ever. Bliss.",
        ],
        right: 2,
      },
      {
        myth: "Our AI bill doubled? Just buy more tokens in bulk.",
        comebacks: [
          "Small jobs, small models. Big savings.",
          "Bulk tokens come with a free mug.",
          "Doubled is just twice as good.",
          "Send the bill to the board room.",
        ],
        right: 0,
      },
      {
        myth: "Closed models only. Open weights are for hobbyists.",
        comebacks: [
          "Hobbies are banned at this level.",
          "Weights belong in the gym.",
          "Closed is safer. It has a lid.",
          "Many run fine at a tenth the cost.",
        ],
        right: 3,
      },
    ],
  },
};
