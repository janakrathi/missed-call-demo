// The UK version, shown when the link has &in=uk: pounds, 999, UK numbers and British voices.
// Same shape as data.js. After changing a line, delete its MP3 in audio/ and run tools/make-audio.ps1.
// Phone numbers are from the range Ofcom reserves for drama (07700 900000 to 900999).
window.DEMO_UK = {
  prefix: "uk-", agent: "bf_emma", money: "£", locale: "en-GB", ring: [400, 450], phoneHint: "Like 07700 900123", same: { hvac: "heating" },
  shared: {
    hello: { t: "Hi, you're through to the AI assistant. Ask me anything you'd ask the office." },
    robot: { t: "I'm an AI assistant, not a person. I can answer questions, book you in, or pass you to the team." },
    human: { t: "Of course. I'll send your message to the team now, and someone will ring you back." },
    unsure: { t: "I don't want to guess at that one. I'll pass it to the team, and they'll ring you back." },
    thanks: { t: "You're welcome. Ring back any time." },
    bookName: { t: "Happy to book you in. What's your name?" },
    bookPhone: { t: "Thanks. What's the best number to reach you on?" },
    badPhone: { t: "I didn't get a full number there. Could you give it to me again?" },
    bookSlot: { t: "Got it. Which of these times works for you?" },
    bookDone: { t: "You're booked in. I'll text you the details, and the team has everything you told me." }
  },

  niches: [
    {
      id: "plumbing", value: 250, label: "Plumbing", you: "Your plumbing company", job: "job", voice: "bm_george",
      when: "Sunday, 7:15am", why: "Nobody is in the office on a Sunday.",
      caller: "Mark Ellis", phone: "07700 900178",
      need: "Water through kitchen ceiling, stop tap now off", booked: "Today, 8 to 9am",
      slots: ["Today, 2 to 3pm", "Tomorrow, 8 to 9am", "Tomorrow, 1 to 2pm"],
      call: [
        ["a", "Hi, thanks for calling. I'm the AI assistant. What can I help you with?"],
        ["c", "There's water coming through my kitchen ceiling!"],
        ["a", "Okay, first, turn your stop tap clockwise until it stops. It's usually under the kitchen sink. Can you reach it?"],
        ["c", "Got it. It's slowing down.", "need"],
        ["a", "Well done. I can have a plumber with you between eight and nine this morning. Does that work?"],
        ["c", "Yes. It's Mark Ellis, 07700 900178.", "caller,phone", "Yes. It's Mark Ellis. Oh double seven, double oh, nine double oh, one seven eight."],
        ["a", "Thanks, Mark. You're booked in, and the plumber has your notes. Keep that tap closed until they arrive.", "booked"]
      ],
      ask: [
        { q: "How much is a call-out?", k: "cost,price,much,charge,fee,rate,estimate,quote,callout", a: "A call-out is £75. You get the full price before any work starts.", say: "A call-out is seventy five pounds. You get the full price before any work starts." },
        { q: "My drain is blocked", k: "drain,block,clog,sink,toilet,loo,slow", a: "We can clear that. Please don't pour drain cleaner in, because it can hurt the plumber. Shall I book a visit?", need: "Blocked drain" },
        { q: "Do you fix boilers?", k: "heater,hot water,boiler,radiator,heating,tank", a: "Yes, we do repairs and replacements. Shall I book someone to take a look?", need: "Boiler or hot water" },
        { q: "I've got a burst pipe", k: "sewage,sewer,flood,burst,emergency,urgent,ceiling,pouring", urgent: 1, a: "Turn your stop tap off now, and stay away from any wet electrics. I'm marking this urgent and alerting the on-call plumber.", need: "Urgent: burst pipe or flood" }
      ]
    },
    {
      id: "electrical", value: 300, label: "Electrical", you: "Your electrical company", job: "job", voice: "bf_isabella",
      when: "Friday, 6:25pm", why: "You're up a ladder on another job.",
      caller: "Grace Turner", phone: "07700 900151",
      need: "Half the house lost power, no sparks or burning smell", booked: "Today, 7 to 8pm",
      slots: ["Tomorrow, 9 to 10am", "Tomorrow, 2 to 3pm", "Monday, 8 to 9am"],
      call: [
        ["a", "Hi, thanks for calling. I'm the AI assistant. What's happening?"],
        ["c", "Half my house has lost power, and the switch in the fuse box won't stay on."],
        ["a", "Okay. Please leave that switch off for now. Can you see any sparks, or smell anything burning?"],
        ["c", "No, nothing like that.", "need"],
        ["a", "Good. I can have an electrician with you tonight, between seven and eight. Does that work?"],
        ["c", "Yes, please. Grace Turner, 07700 900151.", "caller,phone", "Yes, please. Grace Turner. Oh double seven, double oh, nine double oh, one five one."],
        ["a", "Thanks, Grace. You're booked in. Keep that switch off, and the electrician will ring on the way.", "booked"]
      ],
      ask: [
        { q: "How much is a call-out?", k: "cost,price,much,charge,fee,rate,estimate,quote,callout", a: "A call-out is £85. You get a fixed price before any work starts.", say: "A call-out is eighty five pounds. You get a fixed price before any work starts." },
        { q: "Can you fit a car charger?", k: "charger,ev,tesla,install,fit,car", a: "Yes. We check your fuse box first, then give you a fixed price. Shall I book a visit?", need: "Car charger" },
        { q: "My lights keep flickering", k: "flicker,flickering,light,socket,fuse,trip,tripping,power", a: "That can be a loose connection, so it's worth a look this week. Shall I book an electrician?", need: "Lights flickering" },
        { q: "I can see sparks", k: "spark,smoke,fire,burning,burn,shock,emergency", urgent: 1, a: "Stay away from it. If you see smoke or fire, get everyone out and call 999. I'm alerting the on-call electrician now.", say: "Stay away from it. If you see smoke or fire, get everyone out and call nine nine nine. I'm alerting the on-call electrician now.", need: "Urgent: sparks reported" }
      ]
    },
    {
      id: "heating", value: 350, label: "Heating & boilers", you: "Your heating company", job: "job", voice: "bf_alice",
      when: "Saturday, 9:48pm", why: "Your engineers have finished for the day.",
      caller: "Helen Shaw", phone: "07700 900142",
      need: "Boiler stopped, no heating, no gas smell", booked: "Sunday, 8:00am",
      slots: ["Tomorrow, 8:00am", "Tomorrow, 11:30am", "Monday, 9:00am"],
      call: [
        ["a", "Hi, thanks for calling. I'm the AI assistant, here when the office is closed. What's going on?"],
        ["c", "Our boiler has just stopped, and it's freezing in here."],
        ["a", "I'm sorry. Let's get you warm. Can you smell gas anywhere in the house?"],
        ["c", "No, nothing like that.", "need"],
        ["a", "Good. The first opening is tomorrow at eight in the morning. Shall I book it?"],
        ["c", "Yes, please. It's Helen Shaw.", "caller"],
        ["a", "Thanks, Helen. What's the best number for the engineer?"],
        ["c", "07700 900142.", "phone", "Oh seven seven, double oh, nine double oh, one four two."],
        ["a", "You're booked in for eight tomorrow. I'll text you now, and the engineer will ring on the way.", "booked"]
      ],
      ask: [
        { q: "How much is a boiler service?", k: "cost,price,much,charge,fee,rate,estimate,quote,callout,service", a: "A boiler service is £90. For a repair, you get the full price before any work starts.", say: "A boiler service is ninety pounds. For a repair, you get the full price before any work starts." },
        { q: "Do you work weekends?", k: "weekend,saturday,sunday,hours,open,close,late,night", a: "Yes. We book weekend visits, and homes with no heating go to the front of the queue." },
        { q: "My radiators are cold", k: "radiator,cold,boiler,heat,heating,hot water,pressure,thermostat,warm", a: "Check that the thermostat is turned up and the boiler is switched on. If they're still cold, we'll come and look. Shall I book an engineer?", need: "Radiators cold" },
        { q: "I can smell gas", k: "gas,smell,carbon,monoxide,smoke,fire,emergency", urgent: 1, a: "Don't touch any switches. Open the windows, go outside, and call the gas emergency line on 0800 111 999. I'm alerting our engineer too.", say: "Don't touch any switches. Open the windows, go outside, and call the gas emergency line on oh eight hundred, one one one, nine nine nine. I'm alerting our engineer too.", need: "Urgent: gas smell reported" }
      ]
    }
  ]
};
