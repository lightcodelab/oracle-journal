import { landingPageSchema } from './revelationsPageBuilder';

// Supplied v8 copy; all unavailable media and destinations remain explicit placeholders.
export const revelationsDraft = landingPageSchema.parse({
  "version": 1,
  "designVersion": 8,
  "palette": {
    "light": "#F3EBDD",
    "dark": "#3B2A20",
    "soft": "#EADFCB",
    "ink": "#3B2A20",
    "paper": "#FAF6EE",
    "accent": "#ad8330",
    "accentText": "#ffffff",
    "border": "#ad8330"
  },
  "rows": [
    {
      "id": "v8-section-1",
      "name": "01. Hero",
      "columns": 2,
      "cells": [
        [
          {
            "id": "v8-block-1",
            "type": "text",
            "html": "<h2>REVELATIONS</h2>",
            "size": "brand"
          },
          {
            "id": "v8-block-2",
            "type": "text",
            "html": "<h2><strong>Why did I buy another messaging course or GPT at 11pm \"for the business\" when the sales page from the last course is still sitting in drafts?</strong></h2>",
            "size": "display"
          },
          {
            "id": "v8-block-3",
            "type": "text",
            "html": "<p>REVELATIONS is a $37 AUD prsonalised card reading for women whose business keeps stalling right before anyone can properly see them. You draw one card from The Sacred Rewrite deck and name the pattern behind the courses and the endless planning, then you clear the charge your card's pattern has been holding in your body.</p>",
            "size": "body"
          },
          {
            "id": "v8-block-4",
            "type": "button",
            "html": "<p>Draw My Card, $37 AUD</p>",
            "size": "body",
            "href": ""
          },
          {
            "id": "v8-block-5",
            "type": "text",
            "html": "<p><em>A single reading, saved privately to your account. About 10 minutes of audio, and a guided reading that moves at your pace.</em></p>",
            "size": "note"
          },
          {
            "id": "v8-block-6",
            "type": "placeholder",
            "html": "<p>{{CHECKOUT URL}}</p>",
            "size": "body",
            "alt": "{{CHECKOUT URL}}",
            "src": ""
          }
        ],
        [
          {
            "id": "v8-block-7",
            "type": "image",
            "html": "<p>{{PHOTO: Tash and Julie by the column, warm stone, crown, red lipstick, both looking inward towards the text}}</p>",
            "size": "body",
            "alt": "{{PHOTO: Tash and Julie by the column, warm stone, crown, red lipstick, both looking inward towards the text}}",
            "src": ""
          }
        ]
      ],
      "padding": 96,
      "layout": "hero"
    },
    {
      "id": "v8-section-2",
      "name": "02. Trust strip",
      "columns": 1,
      "cells": [
        [
          {
            "id": "v8-block-8",
            "type": "text",
            "html": "<p>FROM JULIE LEWIN, SEEN ON THE TV SHOW \"THE EXTRAORDINARY\" AND HEARD MORE THAN A MILLION TIMES ON INSIGHT TIMER, AND HER DAUGHTER TASH, WHO IS CARRYING ON THE LEGACY.</p>",
            "size": "eyebrow"
          }
        ]
      ],
      "padding": 28,
      "layout": "compact",
      "align": "center"
    },
    {
      "id": "v8-section-3",
      "name": "03. The call-out",
      "columns": 1,
      "cells": [
        [
          {
            "id": "v8-block-9",
            "type": "text",
            "html": "<h2><strong>You've learned more about running a business in the last two years than most people learn in ten, and you still haven't let anyone watch you run one.</strong></h2>",
            "size": "quote"
          },
          {
            "id": "v8-block-10",
            "type": "text",
            "html": "<p>Here's what you did with all of it this week.</p>",
            "size": "body"
          }
        ]
      ],
      "padding": 96,
      "layout": "letter"
    },
    {
      "id": "v8-section-4",
      "name": "04. Your Tuesday, entered into evidence",
      "columns": 4,
      "cells": [
        [
          {
            "id": "v8-block-11",
            "type": "text",
            "html": "<p>EXHIBIT No. 01</p>",
            "size": "eyebrow"
          },
          {
            "id": "v8-block-12",
            "type": "text",
            "html": "<p>\"Why did I spend Tuesday redesigning the branding for my website and all social media content for the third time after I saw another coach that I loved share her latest offer - when I still haven't told anybody about what I am doing.\"</p>",
            "size": "body"
          }
        ],
        [
          {
            "id": "v8-block-13",
            "type": "text",
            "html": "<p>EXHIBIT No. 02</p>",
            "size": "eyebrow"
          },
          {
            "id": "v8-block-14",
            "type": "text",
            "html": "<p>\"Why does my side hustle have a name, a logo, a ChatGPT dashboard, and 12 months worth of Instagram posts written, and still not one person who's paid me?\"</p>",
            "size": "body"
          }
        ],
        [
          {
            "id": "v8-block-15",
            "type": "text",
            "html": "<p>EXHIBIT No. 03</p>",
            "size": "eyebrow"
          },
          {
            "id": "v8-block-16",
            "type": "text",
            "html": "<p>\"Why have I been 'refining the new direction' since February while I keep answering emails for the business I can't stand anymore?\"</p>",
            "size": "body"
          }
        ],
        [
          {
            "id": "v8-block-17",
            "type": "text",
            "html": "<p>EXHIBIT No. 04</p>",
            "size": "eyebrow"
          },
          {
            "id": "v8-block-18",
            "type": "text",
            "html": "<p>\"Why did I save eleven other women's launch posts into a folder called 'inspo' when I haven't announced my own?\"</p>",
            "size": "body"
          }
        ],
        [
          {
            "id": "v8-block-19",
            "type": "text",
            "html": "<p>EXHIBIT No. 05</p>",
            "size": "eyebrow"
          },
          {
            "id": "v8-block-20",
            "type": "text",
            "html": "<p>\"Why did I tell my sister's new boyfriend all about my business at Christmas, then change the subject the second he asked for the website?\"</p>",
            "size": "body"
          }
        ],
        [
          {
            "id": "v8-block-21",
            "type": "text",
            "html": "<p>EXHIBIT No. 06</p>",
            "size": "eyebrow"
          },
          {
            "id": "v8-block-22",
            "type": "text",
            "html": "<p>\"Why does my stomach drop when a girl I went to school with views my Story, when she's never said a single word to me?\"</p>",
            "size": "body"
          }
        ],
        [
          {
            "id": "v8-block-23",
            "type": "text",
            "html": "<p>EXHIBIT No. 07</p>",
            "size": "eyebrow"
          },
          {
            "id": "v8-block-24",
            "type": "text",
            "html": "<p>\"Why did I have a whole opinion at dinner, feel it rise in my throat, and hear myself say 'yeah, totally' instead?\"</p>",
            "size": "body"
          }
        ],
        [
          {
            "id": "v8-block-25",
            "type": "text",
            "html": "<p>EXHIBIT No. 08</p>",
            "size": "eyebrow"
          },
          {
            "id": "v8-block-26",
            "type": "text",
            "html": "<p>\"Why did I wait until he was asleep to cry about it, then tell him at breakfast I was 'just tired'?\"</p>",
            "size": "body"
          }
        ]
      ],
      "padding": 96,
      "layout": "exhibits",
      "before": [
        {
          "id": "v8-block-27",
          "type": "text",
          "html": "<p>YOUR TUESDAY, ENTERED INTO EVIDENCE</p>",
          "size": "eyebrow"
        }
      ],
      "between": [
        {
          "id": "v8-block-28",
          "type": "text",
          "html": "<p>EXHIBITS FROM HOME</p>",
          "size": "eyebrow"
        }
      ],
      "splitAfter": 4,
      "after": [
        {
          "id": "v8-block-29",
          "type": "text",
          "html": "<p><em>case still open</em></p>",
          "size": "script"
        }
      ]
    },
    {
      "id": "v8-section-5",
      "name": "05. The guards",
      "columns": 1,
      "cells": [
        [
          {
            "id": "v8-block-30",
            "type": "text",
            "html": "<p>Every one of those felt responsible at the time. Each one was a guard on duty, keeping you busy enough that nobody could see you try.</p>",
            "size": "body"
          },
          {
            "id": "v8-block-31",
            "type": "text",
            "html": "<p>We call them guards because that's exactly how they behave. They're protection patterns your nervous system put on duty years ago, and they're very good at the job.</p>",
            "size": "body"
          },
          {
            "id": "v8-block-32",
            "type": "text",
            "html": "<p>Underneath all of it sits one sentence: <em>what if they're right about me? What if I'm the woman who talks about it and never actually does it?</em> Every new course buys you another month of not finding out.</p>",
            "size": "body"
          },
          {
            "id": "v8-block-33",
            "type": "text",
            "html": "<p>Somewhere under all that busyness is a woman with something to say, and she's been waiting very politely for the room to feel safe enough.</p>",
            "size": "poetic"
          }
        ]
      ],
      "padding": 96,
      "layout": "letter"
    },
    {
      "id": "v8-section-6",
      "name": "06. The next course won't reach it",
      "columns": 1,
      "cells": [
        [
          {
            "id": "v8-block-45",
            "type": "text",
            "html": "<h2><strong>The next course won't reach this, and some part of you already suspects that.</strong></h2>",
            "size": "heading"
          },
          {
            "id": "v8-block-35",
            "type": "text",
            "html": "<p>Maybe you've done the therapy, and you've definitely done the courses. You can describe what you do in detail. You call it procrastination or perfectionism, or \"I'm just not ready yet\", and why it keeps happening is still a blank.</p>",
            "size": "body"
          },
          {
            "id": "v8-block-36",
            "type": "text",
            "html": "<p>A protection pattern is running on evidence it collected years ago, the first time you said what you really thought or let someone see you want something, and the reaction you got told your body that being seen costs you. A lot of that evidence reached you in someone else's voice. Your nervous system has read from that file ever since, and by its own logic it's being completely rational, protecting you with the only data it has.</p>",
            "size": "body"
          },
          {
            "id": "v8-block-37",
            "type": "text",
            "html": "<p>Meanwhile you know exactly who started after you, wrote worse copy than yours, and is already on her second launch.</p>",
            "size": "body"
          },
          {
            "id": "v8-block-38",
            "type": "text",
            "html": "<p>So every time being seen gets real, the guards hand you something sensible to do instead. That's how your downward spiral works, and from the outside it just looks like being very busy.</p>",
            "size": "body"
          },
          {
            "id": "v8-block-39",
            "type": "text",
            "html": "<p>Skills can't get into that file. You could learn every AI tool on the market and the pattern would happily let you, as long as you never publish anything.</p>",
            "size": "body"
          },
          {
            "id": "v8-block-46",
            "type": "text",
            "html": "<h2>What it can't survive is one new piece of proof that it got the prediction wrong.</h2>",
            "size": "quote",
            "appearance": "callout"
          },
          {
            "id": "v8-block-41",
            "type": "text",
            "html": "<p>REVELATIONS is where you start collecting that proof.</p>",
            "size": "body"
          },
          {
            "id": "v8-block-42",
            "type": "text",
            "html": "<p>Count what the hiding has already cost you: the courses you finished and never used, and the launch you planned for a year and never announced. We spent over $100,000 on mentors before we looked at this ourselves. You can start for $37, the cheapest experiment you'll ever run on it.</p>",
            "size": "body"
          },
          {
            "id": "v8-block-43",
            "type": "text",
            "html": "<p>We call the method the Evidence Collector System, and REVELATIONS is your first pass through it.</p>",
            "size": "body"
          },
          {
            "id": "v8-block-44",
            "type": "text",
            "html": "<p>New evidence usually turns up small, a post left up while your stomach turns or a price said out loud once, and the old watcher barely looks up while the ground under you shifts anyway.</p>",
            "size": "poetic"
          }
        ]
      ],
      "padding": 96,
      "layout": "letter"
    },
    {
      "id": "v8-section-7",
      "name": "07. Introducing Revelations",
      "columns": 1,
      "cells": [
        [
          {
            "id": "v8-block-47",
            "type": "text",
            "html": "<p>SO LET US INTRODUCE</p>",
            "size": "eyebrow"
          },
          {
            "id": "v8-block-48",
            "type": "image",
            "html": "<p>{{PHOTO: Revelations title image}}</p>",
            "size": "body",
            "alt": "{{PHOTO: Revelations title image}}",
            "src": ""
          },
          {
            "id": "v8-block-49",
            "type": "text",
            "html": "<p>One card from The Sacred Rewrite deck, drawn about the last time you picked something safe over something seen. The Revealer guides you as you name the pattern behind it and open your first case file on the evidence it's been using. Then you listen to the clearing that belongs to your card and feel the charge drop. It's $37 AUD, once, and it's yours to keep.</p>",
            "size": "body"
          },
          {
            "id": "v8-block-50",
            "type": "button",
            "html": "<p>Draw My Card, $37 AUD</p>",
            "size": "body",
            "href": ""
          },
          {
            "id": "v8-block-51",
            "type": "text",
            "html": "<p><em>A single reading, saved privately to your account. About 10 minutes of audio, and a guided reading that moves at your pace.</em></p>",
            "size": "note"
          },
          {
            "id": "v8-block-52",
            "type": "placeholder",
            "html": "<p>{{CHECKOUT URL}}</p>",
            "size": "body",
            "alt": "{{CHECKOUT URL}}",
            "src": ""
          }
        ]
      ],
      "padding": 96,
      "align": "center",
      "layout": "letter"
    },
    {
      "id": "v8-section-8",
      "name": "08. You'd have bought the course",
      "columns": 2,
      "cells": [
        [
          {
            "id": "v8-block-53",
            "type": "text",
            "html": "<p>You'd have watched module one at double speed, downloaded the workbook and felt productive for about a week, then found something else that needed doing before you could possibly go live.</p>",
            "size": "body"
          },
          {
            "id": "v8-block-54",
            "type": "text",
            "html": "<p>Every kind of help you've ever chosen was chosen by the part of you protecting the pattern, so of course it picked something that kept you busy and out of sight. A card takes that choice away. It goes straight to the thing you've been very elegantly avoiding, and it doesn't wait until you feel ready.</p>",
            "size": "body"
          },
          {
            "id": "v8-block-55",
            "type": "text",
            "html": "<p>It arrives the way candlelight finds a corner you've only ever glanced at from the hallway, lighting just enough to show you what's been sitting there the whole time.</p>",
            "size": "poetic"
          },
          {
            "id": "v8-block-56",
            "type": "text",
            "html": "<p>You get one card and one case file, opened on the evidence that's been keeping you hidden. Feeling it is enough for today.</p>",
            "size": "body"
          }
        ],
        [
          {
            "id": "v8-block-57",
            "type": "image",
            "html": "<p>{{PHOTO: close-up of a hand drawing one card from The Sacred Rewrite deck, face down or half turned, warm low candlelight. If unavailable, the card back artwork on stone or linen}}</p>",
            "size": "body",
            "alt": "{{PHOTO: close-up of a hand drawing one card from The Sacred Rewrite deck, face down or half turned, warm low candlelight. If unavailable, the card back artwork on stone or linen}}",
            "src": ""
          }
        ]
      ],
      "padding": 96,
      "before": [
        {
          "id": "v8-block-58",
          "type": "text",
          "html": "<h2><strong>You'd have bought the course. That's the problem.</strong></h2>",
          "size": "heading"
        }
      ],
      "after": [
        {
          "id": "v8-block-59",
          "type": "button",
          "html": "<p>Draw My Card, $37 AUD</p>",
          "size": "body",
          "href": ""
        },
        {
          "id": "v8-block-60",
          "type": "text",
          "html": "<p><em>A single reading, saved privately to your account. About 10 minutes of audio, and a guided reading that moves at your pace.</em></p>",
          "size": "note"
        },
        {
          "id": "v8-block-61",
          "type": "placeholder",
          "html": "<p>{{CHECKOUT URL}}</p>",
          "size": "body",
          "alt": "{{CHECKOUT URL}}",
          "src": ""
        }
      ],
      "layout": "results"
    },
    {
      "id": "v8-section-9",
      "name": "09. The four steps",
      "columns": 4,
      "cells": [
        [
          {
            "id": "v8-block-62",
            "type": "text",
            "html": "<p>1</p>",
            "size": "stat",
            "icon": "eye"
          },
          {
            "id": "v8-block-63",
            "type": "text",
            "html": "<h2>Reveal</h2>",
            "size": "heading"
          },
          {
            "id": "v8-block-64",
            "type": "text",
            "html": "<p>WITH THE REVEALER</p>",
            "size": "eyebrow"
          },
          {
            "id": "v8-block-65",
            "type": "text",
            "html": "<p>You draw your card and read it with your moment in mind. Before you analyse a word, The Revealer asks you to notice where it lands in your body. Your mind will want to argue first, and your body usually gets there faster.</p>",
            "size": "body"
          }
        ],
        [
          {
            "id": "v8-block-66",
            "type": "text",
            "html": "<p>2</p>",
            "size": "stat",
            "icon": "folder"
          },
          {
            "id": "v8-block-67",
            "type": "text",
            "html": "<h2>Open the File</h2>",
            "size": "heading"
          },
          {
            "id": "v8-block-68",
            "type": "text",
            "html": "<p>While the feeling is still there, The Revealer takes you back to where the pattern first collected its proof that being seen was dangerous. You stay with one memory, notice whose voice is in it and how old you were when you first heard it, and give the feeling a number out of 10.</p>",
            "size": "body"
          }
        ],
        [
          {
            "id": "v8-block-69",
            "type": "text",
            "html": "<p>3</p>",
            "size": "stat",
            "icon": "flame"
          },
          {
            "id": "v8-block-70",
            "type": "text",
            "html": "<h2>Clear the Charge</h2>",
            "size": "heading"
          },
          {
            "id": "v8-block-71",
            "type": "text",
            "html": "<p>ABOUT 10 MINUTES OF AUDIO</p>",
            "size": "eyebrow"
          },
          {
            "id": "v8-block-72",
            "type": "text",
            "html": "<p>Every card in The Sacred Rewrite deck has its own clearing, and yours is waiting for the card you drew. A short opening prayer brings you in, the clearing does its work, and a closing prayer seals it. Then you rate the feeling again. The clearing is built to bring a charge sitting at 8 or 9 down to a 1 or 2, and the gap between your two numbers becomes the first entry in your Evidence Locker.</p>",
            "size": "body"
          }
        ],
        [
          {
            "id": "v8-block-73",
            "type": "text",
            "html": "<p>4</p>",
            "size": "stat",
            "icon": "lantern"
          },
          {
            "id": "v8-block-74",
            "type": "text",
            "html": "<h2>Set the Watch</h2>",
            "size": "heading"
          },
          {
            "id": "v8-block-75",
            "type": "text",
            "html": "<p>ONE PROMPT TO TAKE WITH YOU</p>",
            "size": "eyebrow"
          },
          {
            "id": "v8-block-76",
            "type": "text",
            "html": "<p>From that steadier place, one last prompt asks you to choose a moment of being seen to look out for this week, the moment that would prove the old file wrong. It goes into your case file as an open entry. When it turns up, The Reshaper is waiting inside The Spiral Staircase to file it with you.</p>",
            "size": "body"
          }
        ]
      ],
      "padding": 96,
      "layout": "steps",
      "tone": "soft",
      "before": [
        {
          "id": "v8-block-77",
          "type": "text",
          "html": "<h2><strong>Four steps, and the pattern doesn't get a say in any of them.</strong></h2>",
          "size": "heading"
        },
        {
          "id": "v8-block-78",
          "type": "text",
          "html": "<p>Bring a moment, and leave the question at home. Think of the last time you reached for something \"responsible\" or \"reasonable\" when something visible was due: the course you bought, the post you deleted, the redesign nobody asked for. The card opens the file on that moment, and you look inside while you can still feel it.</p>",
          "size": "body"
        },
        {
          "id": "v8-block-79",
          "type": "text",
          "html": "<p><em>\"The last time I was about to be seen, what did my body do before I found something safer to work on?\"</em></p>",
          "size": "body",
          "appearance": "callout"
        },
        {
          "id": "v8-block-80",
          "type": "text",
          "html": "<p><strong>Whenever you need it.</strong> If anything you meet feels like too much, a 7 to 10 minute calming visualisation is one tap away on every screen. Use it as often as you need, and come back to your reading when your body is ready.</p>",
          "size": "body",
          "icon": "waves"
        }
      ],
      "after": [
        {
          "id": "v8-block-81",
          "type": "text",
          "html": "<p>You won't be the first woman to sit with this card while a half-finished sales page sits open in the next tab.</p>",
          "size": "body"
        },
        {
          "id": "v8-block-82",
          "type": "text",
          "html": "<p>Most women find the prediction was far louder than what actually happened, like a storm that sounds enormous against the window and turns out to be a gentle spring rain.</p>",
          "size": "poetic"
        }
      ]
    },
    {
      "id": "v8-section-10",
      "name": "10. What you'll walk away with",
      "columns": 2,
      "cells": [
        [
          {
            "id": "v8-block-89",
            "type": "text",
            "html": "<p><strong>01</strong> One card from The Sacred Rewrite deck, with its Distortion, its Higher Truth and a personalised reading written around the moment you bring</p>",
            "size": "body",
            "appearance": "plain"
          },
          {
            "id": "v8-block-90",
            "type": "text",
            "html": "<p><strong>02</strong> The Revealer, guiding you from where the card lands in your body back to the memory your pattern has been working from</p>",
            "size": "body",
            "appearance": "plain"
          },
          {
            "id": "v8-block-91",
            "type": "text",
            "html": "<p><strong>03</strong> The Sacred Rewrite energy clearing that belongs to your card, opened and closed with a prayer, with a before and after rating you can see on the page</p>",
            "size": "body",
            "appearance": "plain"
          },
          {
            "id": "v8-block-92",
            "type": "text",
            "html": "<p><strong>04</strong> A 7 to 10 minute calming visualisation, one tap away whenever it gets heavy. A calm, regulated nervous system is essential to rewriting old evidence.</p>",
            "size": "body",
            "appearance": "plain"
          },
          {
            "id": "v8-block-93",
            "type": "text",
            "html": "<p><strong>05</strong> Your first case file in the Evidence Locker, with the gap between your two numbers as its first entry</p>",
            "size": "body",
            "appearance": "plain"
          },
          {
            "id": "v8-block-94",
            "type": "text",
            "html": "<p><strong>06</strong> One daily-life prompt naming the moment to watch for this week, as you begin collecting new evidence receipts that prove the old pattern wrong</p>",
            "size": "body",
            "appearance": "plain"
          }
        ],
        [
          {
            "id": "v8-block-95",
            "type": "image",
            "html": "<p>{{MOCKUP: phone showing the real YOUR READING screen, slightly overlapping a laptop showing the Evidence Locker}}</p>",
            "size": "body",
            "alt": "{{MOCKUP: phone showing the real YOUR READING screen, slightly overlapping a laptop showing the Evidence Locker}}",
            "src": ""
          }
        ]
      ],
      "padding": 96,
      "layout": "results",
      "before": [
        {
          "id": "v8-block-96",
          "type": "text",
          "html": "<h2><strong>What you'll walk away with today</strong></h2>",
          "size": "heading"
        }
      ],
      "after": [
        {
          "id": "v8-block-97",
          "type": "text",
          "html": "<p>Your reading and your notes are saved privately to your account, and they'll still be here the next time the pattern knocks.</p>",
          "size": "poetic"
        }
      ]
    },
    {
      "id": "v8-section-11",
      "name": "11. The next time",
      "columns": 1,
      "cells": [
        [
          {
            "id": "v8-block-98",
            "type": "text",
            "html": "<h2><strong>Picture the next time your thumb is hovering over publish.</strong></h2>",
            "size": "quote",
            "appearance": "callout"
          },
          {
            "id": "v8-block-99",
            "type": "text",
            "html": "<p>You press it. Your stomach drops, and the guards start hunting for a good reason to take it down: a typo, a better time, a course you should probably do first to make sure the messaging is right. You leave it up anyway. A few people see it, one of them replies with \"needed this today,\" and nothing terrible happens. Nobody leaves, and nobody who matters makes fun of you. It feels almost boring, and that boring afternoon is the first entry in a file that disagrees with everything the pattern has ever told you.</p>",
            "size": "body"
          },
          {
            "id": "v8-block-100",
            "type": "text",
            "html": "<p>One card won't rewrite years of evidence on its own. A pattern that's been proven wrong once has a much harder time sounding certain the next time.</p>",
            "size": "body"
          },
          {
            "id": "v8-block-101",
            "type": "text",
            "html": "<p>When you're ready to keep going, The Spiral Staircase is where your case continues. The Regulator and The Reshaper join The Revealer there, and each time the pattern comes round you meet it from a higher step, with more new evidence filed and the old file carrying a little less weight.</p>",
            "size": "body"
          }
        ]
      ],
      "padding": 96,
      "layout": "letter"
    },
    {
      "id": "v8-section-12",
      "name": "12. Proof strip",
      "columns": 5,
      "cells": [
        [
          {
            "id": "v8-block-102",
            "type": "text",
            "html": "<p><strong>42</strong></p>",
            "size": "stat"
          },
          {
            "id": "v8-block-103",
            "type": "text",
            "html": "<p>years Julie has spent sitting with women and their patterns</p>",
            "size": "body"
          }
        ],
        [
          {
            "id": "v8-block-104",
            "type": "text",
            "html": "<p><strong>1,000,000+</strong></p>",
            "size": "stat"
          },
          {
            "id": "v8-block-105",
            "type": "text",
            "html": "<p>listens to Julie on Insight Timer</p>",
            "size": "body"
          }
        ],
        [
          {
            "id": "v8-block-106",
            "type": "text",
            "html": "<p><strong>300</strong></p>",
            "size": "stat"
          },
          {
            "id": "v8-block-107",
            "type": "text",
            "html": "<p>people in Waratah, the town we moved to on purpose</p>",
            "size": "body"
          }
        ],
        [
          {
            "id": "v8-block-108",
            "type": "text",
            "html": "<p><strong>20+</strong></p>",
            "size": "stat"
          },
          {
            "id": "v8-block-109",
            "type": "text",
            "html": "<p>messaging courses Tash bought while tweaking the same offer for over a year</p>",
            "size": "body"
          }
        ],
        [
          {
            "id": "v8-block-110",
            "type": "text",
            "html": "<p><strong>$100,000+</strong></p>",
            "size": "stat"
          },
          {
            "id": "v8-block-111",
            "type": "text",
            "html": "<p>spent on mentors we thought knew something we didn't, instead of looking at why we weren't just doing it</p>",
            "size": "body"
          }
        ]
      ],
      "padding": 48,
      "layout": "proof"
    },
    {
      "id": "v8-section-13",
      "name": "13. From The Oracle & The Architect",
      "columns": 2,
      "cells": [
        [
          {
            "id": "v8-block-112",
            "type": "image",
            "html": "<p>{{PHOTO: Julie, softly lit, expansive}}</p>",
            "size": "body",
            "alt": "{{PHOTO: Julie, softly lit, expansive}}",
            "src": ""
          },
          {
            "id": "v8-block-113",
            "type": "text",
            "html": "<h2>Julie, The Oracle</h2>",
            "size": "heading"
          },
          {
            "id": "v8-block-114",
            "type": "text",
            "html": "<p>SEEN ON THE EXTRAORDINARY, WITH OVER A MILLION LISTENS ON INSIGHT TIMER</p>",
            "size": "eyebrow"
          },
          {
            "id": "v8-block-115",
            "type": "text",
            "html": "<p><em>\"For forty-two years I've sat with women who could tell me exactly what they kept doing and had no idea why. I used to think they needed one more insight. What I've learned since is that change tends to arrive far more quietly. A woman lets herself be seen in one small way, and it goes differently from how she'd braced for, so she writes it down even though part of her wants to call it luck. Everything after that is the pattern slowly learning it was wrong.</em></p>",
            "size": "body"
          },
          {
            "id": "v8-block-116",
            "type": "text",
            "html": "<p><em>I've watched it happen more times than I can count, and it still moves me. The old fear is loud. The truth comes in like morning, without announcing itself, until one day you notice you can see all the way to the horizon.\"</em></p>",
            "size": "body"
          }
        ],
        [
          {
            "id": "v8-block-117",
            "type": "image",
            "html": "<p>{{PHOTO: Tash, editorial, stronger contrast, warmer darker tones}}</p>",
            "size": "body",
            "alt": "{{PHOTO: Tash, editorial, stronger contrast, warmer darker tones}}",
            "src": ""
          },
          {
            "id": "v8-block-118",
            "type": "text",
            "html": "<h2><strong>Tash, The Architect</strong></h2>",
            "size": "heading"
          },
          {
            "id": "v8-block-119",
            "type": "placeholder",
            "html": "<p>{{TASH CREDENTIAL LINE}}</p>",
            "size": "body",
            "alt": "{{TASH CREDENTIAL LINE}}",
            "src": ""
          },
          {
            "id": "v8-block-120",
            "type": "text",
            "html": "<p>\"For years, every time my work was about to be seen, I found a very good reason to learn something first. I spent over a year tweaking the offer on this exact page, and bought more than 20 messaging courses while I did it. I called it preparation. It was a guard on duty, working from old evidence that being seen meant being found not worth keeping. I built the Evidence Locker to file proof against that evidence, and I'm still filing. Mum brings the stillness that makes looking feel possible, and I'm the one with the clipboard and very little patience for staying stuck.\"</p>",
            "size": "body"
          }
        ]
      ],
      "padding": 96,
      "layout": "bios",
      "before": [
        {
          "id": "v8-block-121",
          "type": "image",
          "html": "<p>{{PHOTO: Waratah or surrounding Tasmanian wilderness, wide horizon, soft morning light, water or sky}}</p>",
          "size": "body",
          "alt": "{{PHOTO: Waratah or surrounding Tasmanian wilderness, wide horizon, soft morning light, water or sky}}",
          "src": ""
        },
        {
          "id": "v8-block-122",
          "type": "text",
          "html": "<h2>From The Oracle &amp; The Architect</h2>",
          "size": "heading"
        },
        {
          "id": "v8-block-123",
          "type": "text",
          "html": "<p>We're Julie and Tash Lewin, mother and daughter, and we live in Waratah, a town of 300 people on the edge of the Tasmanian wilderness. We built REVELATIONS on the same method we've built our own life on, slowly and on purpose.</p>",
          "size": "body"
        }
      ],
      "after": [
        {
          "id": "v8-block-124",
          "type": "text",
          "html": "<p><em>with love from Waratah</em></p>",
          "size": "script"
        }
      ]
    },
    {
      "id": "v8-section-14",
      "name": "14. Testimonials",
      "columns": 2,
      "cells": [
        [
          {
            "id": "v8-block-125",
            "type": "placeholder",
            "html": "<p>{{TESTIMONIAL 1: the reading named what was really behind her stalling or course-buying}}</p>",
            "size": "body",
            "alt": "{{TESTIMONIAL 1: the reading named what was really behind her stalling or course-buying}}",
            "src": ""
          }
        ],
        [
          {
            "id": "v8-block-126",
            "type": "placeholder",
            "html": "<p>{{TESTIMONIAL 2: her before and after numbers from the clearing, or the moment of being seen she watched for and what actually happened}}</p>",
            "size": "body",
            "alt": "{{TESTIMONIAL 2: her before and after numbers from the clearing, or the moment of being seen she watched for and what actually happened}}",
            "src": ""
          }
        ]
      ],
      "padding": 96,
      "before": [
        {
          "id": "v8-block-127",
          "type": "text",
          "html": "<h2>What women found when they looked</h2>",
          "size": "heading"
        }
      ],
      "hidden": true
    },
    {
      "id": "v8-section-15",
      "name": "15. Who it's for",
      "columns": 1,
      "cells": [
        [
          {
            "id": "v8-block-128",
            "type": "text",
            "html": "<h2><strong>You'll know within a line or two whether this is yours.</strong></h2>",
            "size": "heading"
          },
          {
            "id": "v8-block-129",
            "type": "text",
            "html": "<ul><li>You're running a business that hasn't taken off yet, or planning one that hasn't left the planning stage, and it keeps stalling right before anyone can see it</li><li>You're pivoting out of a business that stopped feeling like yours, and you feel sick every time you picture announcing the new one</li><li>You've bought another course or another tool when the real next step was hitting publish</li><li>You can name what you keep doing, and nobody has ever shown you why</li><li>Somewhere quiet, you suspect people are waiting to see whether you'll actually do it</li></ul>",
            "size": "body"
          },
          {
            "id": "v8-block-130",
            "type": "text",
            "html": "<h2><strong>If that last line made your shoulders lift, you have your answer.</strong></h2>",
            "size": "quote"
          },
          {
            "id": "v8-block-131",
            "type": "text",
            "html": "<p>That flicker already counts as evidence, and you didn't even need a card for it.</p>",
            "size": "poetic"
          },
          {
            "id": "v8-block-132",
            "type": "text",
            "html": "<p><em>It's probably not for you if...</em></p>",
            "size": "body"
          },
          {
            "id": "v8-block-133",
            "type": "text",
            "html": "<ul><li>You want a card to predict your future. This one reads the past your pattern is still working from.</li><li>You're after a new marketing tactic. You already have plenty of those.</li><li>You'd rather keep the file closed for now. That's allowed, and the card will wait.</li><li>You're in crisis right now. Please reach out to your practitioner first, or in Australia call Lifeline on 13 11 14.</li></ul>",
            "size": "body"
          },
          {
            "id": "v8-block-134",
            "type": "button",
            "html": "<p>Draw My Card, $37 AUD</p>",
            "size": "body",
            "href": ""
          },
          {
            "id": "v8-block-135",
            "type": "text",
            "html": "<p><em>A single reading, saved privately to your account. About 10 minutes of audio, and a guided reading that moves at your pace.</em></p>",
            "size": "note"
          },
          {
            "id": "v8-block-136",
            "type": "placeholder",
            "html": "<p>{{CHECKOUT URL}}</p>",
            "size": "body",
            "alt": "{{CHECKOUT URL}}",
            "src": ""
          }
        ]
      ],
      "padding": 96,
      "tone": "dark",
      "layout": "letter"
    },
    {
      "id": "v8-section-16",
      "name": "16. Price card + The Second Look Promise",
      "columns": 2,
      "cells": [
        [
          {
            "id": "v8-block-137",
            "type": "text",
            "html": "<h2>REVELATIONS</h2>",
            "size": "heading"
          },
          {
            "id": "v8-block-138",
            "type": "text",
            "html": "<h2><strong>$37 AUD</strong>, one time</h2>",
            "size": "display"
          },
          {
            "id": "v8-block-139",
            "type": "text",
            "html": "<ul><li>One card from The Sacred Rewrite deck and a reading written around your moment</li><li>The Revealer guiding you through your first case file</li><li>The clearing that belongs to your card, with its opening and closing prayers</li><li>A calming visualisation, one tap away whenever you need it</li><li>One daily-life prompt to carry into your week</li></ul>",
            "size": "body"
          },
          {
            "id": "v8-block-140",
            "type": "button",
            "html": "<p>Draw My Card, $37 AUD</p>",
            "size": "body",
            "href": ""
          },
          {
            "id": "v8-block-141",
            "type": "text",
            "html": "<p><em>No subscription. Nothing renews.</em></p>",
            "size": "note"
          },
          {
            "id": "v8-block-142",
            "type": "placeholder",
            "html": "<p>{{CHECKOUT URL}}</p>",
            "size": "body",
            "alt": "{{CHECKOUT URL}}",
            "src": ""
          }
        ],
        [
          {
            "id": "v8-block-143",
            "type": "text",
            "html": "<p>THE SECOND LOOK PROMISE</p>",
            "size": "body",
            "appearance": "seal"
          },
          {
            "id": "v8-block-144",
            "type": "text",
            "html": "<p>If your card still doesn't land after you've properly sat with it, email us at julie@julielewin.com within 7 days and we'll reset your reading so you can draw again.</p>",
            "size": "body"
          }
        ]
      ],
      "padding": 96,
      "layout": "price"
    },
    {
      "id": "v8-section-17",
      "name": "17. FAQ",
      "columns": 1,
      "cells": [
        [
          {
            "id": "v8-block-145",
            "type": "faq",
            "html": "<p>That's the most common thing the guards say, and it's usually the most convincing one. If something has been quietly stopping you from using the skills you already have, finding it is the fastest way to get the business moving.</p>",
            "size": "body",
            "title": "<strong>I don't have time for inner work right now. I need to get my business moving.</strong>"
          },
          {
            "id": "v8-block-146",
            "type": "faq",
            "html": "<p>No. You already have plenty of business skills. REVELATIONS works on whatever keeps pulling you away from using them where people can see.</p>",
            "size": "body",
            "title": "<strong>Is this a business course?</strong>"
          },
          {
            "id": "v8-block-147",
            "type": "faq",
            "html": "<p>It opens one. Your reading is the first page of an investigation. It points you at the evidence your pattern has been running on, lets you feel it, and then gives you one specific moment to watch for, a hypothesis that could prove your old evidence wrong. The answers tend to arrive as small things going differently, and you'll notice them even when part of you wants to call it luck, a coincidence or a fluke.</p>",
            "size": "body",
            "title": "<strong>Will the card answer my question?</strong>"
          },
          {
            "id": "v8-block-148",
            "type": "faq",
            "html": "<p>Notice how fast you decided that. Sometimes the part of you that most needs to be seen moves first, by making the mirror look like it belongs to someone else. The reading page has a question waiting for exactly that moment, and it turns your resistance into an entry in your case file, so even the \"no\" gets to tell you something.</p>",
            "size": "body",
            "title": "<strong>What if the card doesn't feel like it's for me?</strong>"
          },
          {
            "id": "v8-block-149",
            "type": "faq",
            "html": "<p>Email us at julie@julielewin.com within 7 days and we'll reset your reading so you can draw a new card.</p>",
            "size": "body",
            "title": "<strong>What if I've really sat with it and it still doesn't fit?</strong>"
          },
          {
            "id": "v8-block-150",
            "type": "faq",
            "html": "<p>Every card in The Sacred Rewrite deck has its own audio clearing, and you receive the one that belongs to the card you draw. It opens with a short prayer and closes with one, and it takes about 10 minutes. The clearing is designed to clear the energetic charge connected to the moment you bring and the theme of your card. You don't have to do anything while it plays, though you can hold the intention that whatever The Revealer brought up is being cleared and reintegrated with your soul. Notice anything your body does while you listen. Some women get goosebumps, some cry, and if you have your own intuitive sign, it often shows up here. Just let it happen. You rate the feeling before and after, so you can see on the page how much charge has left your body.</p>",
            "size": "body",
            "title": "<strong>What is the clearing?</strong>"
          },
          {
            "id": "v8-block-151",
            "type": "faq",
            "html": "<p>A 7 to 10 minute calming visualisation is one tap away on every screen of your reading. Use it whenever you feel overwhelmed, as often as you need, and come back when your body is ready. Your case file saves as you go.</p>",
            "size": "body",
            "title": "<strong>What if it gets too much?</strong>"
          },
          {
            "id": "v8-block-152",
            "type": "faq",
            "html": "<p>Your reading and The Revealer, the guide who walks you through it, are AI we've built from everything we've gathered over the years, including Julie's forty-two years of medical intuition and energy healing work and the pattern-busting methods we use on ourselves every day and with our 1:1 clients. It reads your card against the moment you bring, so your reading speaks to your situation, in our language and with our way of seeing.</p>",
            "size": "body",
            "title": "<strong>Who guides my reading?</strong>"
          },
          {
            "id": "v8-block-153",
            "type": "faq",
            "html": "<p>You've spent plenty of time thinking about this pattern. The number shows whether you're actually feeling what you're looking at, and it gives you a before and after you can see on the page.</p>",
            "size": "body",
            "title": "<strong>Why do you ask me to rate the feeling?</strong>"
          },
          {
            "id": "v8-block-154",
            "type": "faq",
            "html": "<p>The energy clearing, with its opening and closing prayers, takes about 10 minutes. If you use the calming visualisation, add another 7 to 10. Your time with The Revealer and your reading goes as slowly as you need. Nobody's timing you, and you can stop and come back whenever you like.</p>",
            "size": "body",
            "title": "<strong>How long does it take?</strong>"
          },
          {
            "id": "v8-block-155",
            "type": "faq",
            "html": "<p>No. Your reading is written in plain language around the card you draw and the moment you bring.</p>",
            "size": "body",
            "title": "<strong>Do I need to know anything about oracle cards?</strong>"
          },
          {
            "id": "v8-block-156",
            "type": "faq",
            "html": "<p>No. REVELATIONS is a single $37 AUD reading, and it's yours to keep.</p>",
            "size": "body",
            "title": "<strong>Is this a subscription?</strong>"
          },
          {
            "id": "v8-block-157",
            "type": "faq",
            "html": "<p>Your reading and case file stay saved, so you can reread them whenever you like. Filing new evidence with The Reshaper, and watching the old file lose weight each time, happens inside The Spiral Staircase.</p>",
            "size": "body",
            "title": "<strong>Can I come back to file what happens?</strong>"
          },
          {
            "id": "v8-block-158",
            "type": "faq",
            "html": "<p>You'll see an invitation into The Spiral Staircase, our membership inside The Temple, at $97 AUD a month or $997 AUD a year. That's where The Regulator and The Reshaper join The Revealer and your case keeps going. Nothing renews unless you choose to join.</p>",
            "size": "body",
            "title": "<strong>What happens after my reading?</strong>"
          },
          {
            "id": "v8-block-159",
            "type": "faq",
            "html": "<p>Yes. Your reading and your case file are saved privately to your account, and you can come back to them any time through My Saved Revelations.</p>",
            "size": "body",
            "title": "<strong>Will my reading be saved?</strong>"
          },
          {
            "id": "v8-block-160",
            "type": "faq",
            "html": "<p>No. REVELATIONS is a reflective practice that sits alongside whatever support you already have. If you're in crisis right now, please reach out to your practitioner, or in Australia call Lifeline on 13 11 14.</p>",
            "size": "body",
            "title": "<strong>Is this a replacement for therapy?</strong>"
          }
        ]
      ],
      "padding": 96,
      "before": [
        {
          "id": "v8-block-161",
          "type": "text",
          "html": "<h2>Before you draw</h2>",
          "size": "heading"
        }
      ],
      "layout": "faq"
    },
    {
      "id": "v8-section-18",
      "name": "18. Final call",
      "columns": 1,
      "cells": [
        [
          {
            "id": "v8-block-162",
            "type": "text",
            "html": "<h2><strong>Your sales page has waited in drafts long enough.</strong></h2>",
            "size": "display"
          },
          {
            "id": "v8-block-163",
            "type": "text",
            "html": "<p><em>Another year of tweaking costs far more than $37, and you've already done the maths.</em></p>",
            "size": "body"
          },
          {
            "id": "v8-block-164",
            "type": "text",
            "html": "<p><em>Your pattern already has its next appointment booked, probably the next time something of yours is ready to go live. Let it walk in on something new.</em></p>",
            "size": "body"
          },
          {
            "id": "v8-block-165",
            "type": "button",
            "html": "<p>Draw My Card, $37 AUD</p>",
            "size": "body",
            "href": ""
          },
          {
            "id": "v8-block-166",
            "type": "text",
            "html": "<p><em>A single reading, saved privately to your account.</em></p>",
            "size": "note"
          },
          {
            "id": "v8-block-167",
            "type": "text",
            "html": "<p>The Second Look Promise. If your card still doesn't land after you've properly sat with it, email us at julie@julielewin.com within 7 days and we'll reset your reading so you can draw again.</p>",
            "size": "note"
          },
          {
            "id": "v8-block-168",
            "type": "placeholder",
            "html": "<p>{{CHECKOUT URL}}</p>",
            "size": "body",
            "alt": "{{CHECKOUT URL}}",
            "src": ""
          }
        ]
      ],
      "padding": 96,
      "tone": "dark",
      "layout": "banner",
      "align": "center",
      "overlay": 0.6,
      "before": [
        {
          "id": "v8-block-169",
          "type": "image",
          "html": "<p>{{PHOTO: Tasmanian landscape at first light, dawn over water, mist, or light coming over a ridge}}</p>",
          "size": "body",
          "alt": "{{PHOTO: Tasmanian landscape at first light, dawn over water, mist, or light coming over a ridge}}",
          "src": ""
        }
      ]
    },
    {
      "id": "v8-section-19",
      "name": "19. Footer",
      "columns": 1,
      "cells": [
        [
          {
            "id": "v8-block-170",
            "type": "text",
            "html": "<h2>The Temple of Sustainment</h2>",
            "size": "heading"
          },
          {
            "id": "v8-block-171",
            "type": "placeholder",
            "html": "<p>{{LOGO FILE}}</p>",
            "size": "body",
            "alt": "{{LOGO FILE}}",
            "src": ""
          },
          {
            "id": "v8-block-172",
            "type": "placeholder",
            "html": "<p>{{Privacy policy URL}}</p>",
            "size": "body",
            "alt": "{{Privacy policy URL}}",
            "src": ""
          },
          {
            "id": "v8-block-173",
            "type": "placeholder",
            "html": "<p>{{Terms URL}}</p>",
            "size": "body",
            "alt": "{{Terms URL}}",
            "src": ""
          },
          {
            "id": "v8-block-174",
            "type": "placeholder",
            "html": "<p>{{Contact URL}}</p>",
            "size": "body",
            "alt": "{{Contact URL}}",
            "src": ""
          },
          {
            "id": "v8-block-175",
            "type": "text",
            "html": "<p>© 2026 The Temple of Sustainment, Julie &amp; Tash Lewin</p>",
            "size": "note"
          },
          {
            "id": "v8-block-176",
            "type": "placeholder",
            "html": "<p>{{BRAND SERIF}}</p>",
            "size": "body",
            "alt": "{{BRAND SERIF}}",
            "src": ""
          },
          {
            "id": "v8-block-177",
            "type": "placeholder",
            "html": "<p>{{BODY FONT}}</p>",
            "size": "body",
            "alt": "{{BODY FONT}}",
            "src": ""
          },
          {
            "id": "v8-block-178",
            "type": "placeholder",
            "html": "<p>{{SCRIPT FONT}}</p>",
            "size": "body",
            "alt": "{{SCRIPT FONT}}",
            "src": ""
          },
          {
            "id": "v8-block-179",
            "type": "placeholder",
            "html": "<p>{{BRAND SYMBOL}}</p>",
            "size": "body",
            "alt": "{{BRAND SYMBOL}}",
            "src": ""
          }
        ]
      ],
      "padding": 48,
      "align": "center",
      "layout": "compact"
    }
  ]
});
