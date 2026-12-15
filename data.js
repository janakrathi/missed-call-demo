// Every call, answer and time on the page. "t" is what the page shows; "say" is what the voice reads when it differs.
// After changing a line, run tools/make-audio.ps1 so the voice matches the text.
window.DEMO = {
  // Paste a booking link (Cal.com, Calendly, Google) here and the "Book a 15-minute call" button appears.
  bookingUrl: "",

  // Paste a form address here (FormSubmit, Formspree or similar) and the "Request a demo" form appears.
  // It must accept a JSON POST and answer with a success status.
  requestUrl: "",

  // Lines every agent shares.
  shared: {
    hello: { t: "Hi, you're through to the AI assistant. Ask me anything you'd ask the front desk." },
    robot: { t: "I'm an AI assistant, not a person. I can answer questions, book you in, or pass you to the team." },
    human: { t: "Of course. I'll send your message to the team now, and someone will call you back." },
    unsure: { t: "I don't want to guess at that one. I'll pass it to the team, and they'll call you back." },
    thanks: { t: "You're welcome. Call back any time." },
    bookName: { t: "Happy to book you in. What's your name?" },
    bookPhone: { t: "Thanks. What's the best number to reach you on?" },
    badPhone: { t: "I didn't get a full number there. Could you give it to me again?" },
    bookSlot: { t: "Got it. Which of these times works for you?" },
    bookDone: { t: "You're booked. I'll text you the details, and the team has everything you told me." }
  },

  niches: [
    {
      id: "plumbing", value: 350, label: "Plumbing", you: "Your plumbing company", job: "job", voice: "am_michael",
      when: "Sunday, 7:15 am", why: "Nobody is at the desk on a Sunday.",
      caller: "Marcus Bell", phone: "(512) 555-0178",
      need: "Water through kitchen ceiling, main valve now off", booked: "Today, 8 to 9 am",
      slots: ["Today, 2 to 3 pm", "Tomorrow, 8 to 9 am", "Tomorrow, 1 to 2 pm"],
      call: [
        ["a", "Hi, thanks for calling. I'm the AI assistant. What can I help you with?"],
        ["c", "Water's coming through my kitchen ceiling!"],
        ["a", "Okay, first, turn your main water valve clockwise until it stops. It's usually near the meter. Can you reach it?"],
        ["c", "Got it. It's slowing down.", "need"],
        ["a", "Nice work. I can have a plumber there between eight and nine this morning. Does that work?"],
        ["c", "Yes. It's Marcus Bell, 512 555 0178.", "caller,phone", "Yes. It's Marcus Bell. Five one two, five five five, oh one seven eight."],
        ["a", "Thanks, Marcus. You're booked, and the plumber has your notes. Keep that valve closed until they arrive.", "booked"]
      ],
      ask: [
        { q: "How much is a visit?", k: "cost,price,much,charge,fee,rate,estimate,quote", a: "The visit is $79. You get the full price before any work starts.", say: "The visit is seventy nine dollars. You get the full price before any work starts." },
        { q: "My drain is blocked", k: "drain,block,clog,sink,toilet,slow", a: "We can clear that. Please don't pour drain cleaner in, because it can hurt the plumber. Shall I book a visit?", need: "Blocked drain" },
        { q: "Do you fix water heaters?", k: "heater,hot water,boiler,tank", a: "Yes, repairs and replacements. Shall I book someone to take a look?", need: "Water heater" },
        { q: "Sewage is backing up", k: "sewage,sewer,flood,burst,emergency,urgent,ceiling,pouring", urgent: 1, a: "Please stop using water in the house, and keep everyone away from it. I'm marking this urgent and alerting the on-call plumber.", need: "Urgent: water or sewage in the house" }
      ]
    },
    {
      id: "electrical", value: 400, label: "Electrical", you: "Your electrical company", job: "job", voice: "af_jessica",
      when: "Friday, 6:25 pm", why: "You're up a ladder on another job.",
      caller: "Grace Kim", phone: "(512) 555-0151",
      need: "Half the house lost power, no sparks or burning smell", booked: "Today, 7 to 8 pm",
      slots: ["Tomorrow, 9 to 10 am", "Tomorrow, 2 to 3 pm", "Monday, 8 to 9 am"],
      call: [
        ["a", "Hi, thanks for calling. I'm the AI assistant. What's happening?"],
        ["c", "Half my house just lost power, and the breaker won't reset."],
        ["a", "Okay. Please leave that breaker off for now. Do you see any sparks, or smell anything burning?"],
        ["c", "No, nothing like that.", "need"],
        ["a", "Good. I can have an electrician there tonight, between seven and eight. Does that work?"],
        ["c", "Yes, please. Grace Kim, 512 555 0151.", "caller,phone", "Yes, please. Grace Kim. Five one two, five five five, oh one five one."],
        ["a", "Thanks, Grace. You're booked. Keep that breaker off, and the electrician will call on the way.", "booked"]
      ],
      ask: [
        { q: "How much is a visit?", k: "cost,price,much,charge,fee,rate,estimate,quote", a: "The visit is $95. You get a fixed price before any work starts.", say: "The visit is ninety five dollars. You get a fixed price before any work starts." },
        { q: "Can you install a car charger?", k: "charger,ev,tesla,install,car", a: "Yes. We check your electrical panel first, then give you a fixed price. Shall I book a visit?", need: "Car charger install" },
        { q: "My lights keep flickering", k: "flicker,flickering,light,outlet,socket,breaker,trip,tripping,power", a: "That can be a loose connection, so it's worth a look this week. Shall I book an electrician?", need: "Lights flickering" },
        { q: "I can see sparks", k: "spark,smoke,fire,burning,burn,shock,emergency", urgent: 1, a: "Stay away from it. If you see smoke or fire, get everyone out and call 911. I'm alerting the on-call electrician now.", say: "Stay away from it. If you see smoke or fire, get everyone out and call nine one one. I'm alerting the on-call electrician now.", need: "Urgent: sparks reported" }
      ]
    },
    {
      id: "hvac", value: 450, label: "Heating & air", you: "Your HVAC company", job: "job", voice: "af_sarah",
      when: "Saturday, 9:48 pm", why: "Your crew is off the clock.",
      caller: "Dana Whitfield", phone: "(630) 555-0142",
      need: "Furnace stopped, no heat, no gas smell", booked: "Sunday, 8:00 am",
      slots: ["Tomorrow, 8:00 am", "Tomorrow, 11:30 am", "Monday, 9:00 am"],
      call: [
        ["a", "Hi, thanks for calling. I'm the AI assistant, here when the office is closed. What's going on?"],
        ["c", "Our furnace just quit, and it's freezing in here."],
        ["a", "I'm sorry. Let's get you warm. Do you smell gas anywhere in the house?"],
        ["c", "No, nothing like that.", "need"],
        ["a", "Good. The first opening is tomorrow at eight in the morning. Should I book it?"],
        ["c", "Yes, please. It's Dana Whitfield.", "caller"],
        ["a", "Thanks, Dana. What's the best number for the technician?"],
        ["c", "630 555 0142.", "phone", "Six three oh, five five five, oh one four two."],
        ["a", "You're booked for eight tomorrow. I'll text you now, and the technician will call on the way.", "booked"]
      ],
      ask: [
        { q: "How much is a service call?", k: "cost,price,much,charge,fee,rate,estimate,quote", a: "A service call is $89, and it comes off the bill if you go ahead with the repair.", say: "A service call is eighty nine dollars, and it comes off the bill if you go ahead with the repair." },
        { q: "Do you work weekends?", k: "weekend,saturday,sunday,hours,open,close,late,night", a: "Yes. We book weekend visits, and homes with no heat go to the front of the line." },
        { q: "My AC is blowing warm air", k: "ac,a/c,air,cool,cold,warm,conditioner,furnace,heat,heating,thermostat", a: "Check that the filter isn't clogged, and turn the system off so it doesn't freeze up. Shall I book a technician?", need: "System not heating or cooling properly" },
        { q: "I smell gas", k: "gas,smell,carbon,monoxide,smoke,fire,emergency", urgent: 1, a: "Please leave the house now, and call your gas company from outside. Don't touch any switches. I'm alerting our on-call technician too.", need: "Urgent: gas smell reported" }
      ]
    },
    {
      id: "auto-repair", value: 380, label: "Auto repair", you: "Your repair shop", job: "job", voice: "am_liam",
      when: "Thursday, 8:10 am", why: "You're under a car.",
      caller: "Luis Romero", phone: "(480) 555-0162",
      need: "2019 Honda Civic, grinding when braking", booked: "Today, 10:30 am",
      slots: ["Today, 3:00 pm", "Tomorrow, 8:30 am", "Monday, 10:00 am"],
      call: [
        ["a", "Hi, thanks for calling. I'm the AI assistant. What's going on with your car?"],
        ["c", "It makes a grinding noise every time I brake."],
        ["a", "That's worth checking soon. What car is it?"],
        ["c", "It's a 2019 Honda Civic.", "need", "It's a twenty nineteen Honda Civic."],
        ["a", "Got it. Please drive it as little as you can until we've seen the brakes. Can you bring it in today at ten thirty?"],
        ["c", "Yeah, I can. Luis Romero, 480 555 0162.", "caller,phone", "Yeah, I can. Luis Romero. Four eight oh, five five five, oh one six two."],
        ["a", "Thanks, Luis. You're booked for ten thirty. The mechanic has the details, so they're ready for you.", "booked"]
      ],
      ask: [
        { q: "How much is an oil change?", k: "cost,price,much,charge,fee,oil,quote", a: "An oil change is $59 for most cars, and it takes about forty minutes.", say: "An oil change is fifty nine dollars for most cars, and it takes about forty minutes." },
        { q: "Is my car ready?", k: "ready,finished,done,status,pick up,collect", a: "I can't see the workshop from here, so I won't guess. I'll ask the team to text you as soon as they've checked.", need: "Wants an update on their car" },
        { q: "My check engine light is on", k: "engine,light,warning,noise,brake,grinding,squeal", a: "If it's steady, have it checked this week. If it's flashing, stop driving it. Shall I book you in?", need: "Warning light or noise" },
        { q: "I've broken down", k: "broken,broke,breakdown,stuck,tow,crash,accident,stranded,emergency", urgent: 1, a: "First, get somewhere safe, away from traffic. If you're in danger, call 911. I'm alerting the team to call you about a tow.", say: "First, get somewhere safe, away from traffic. If you're in danger, call nine one one. I'm alerting the team to call you about a tow.", need: "Urgent: broken down, may need a tow" }
      ]
    },
    {
      id: "cleaning", value: 180, label: "Cleaning", you: "Your cleaning company", job: "job", voice: "af_river",
      when: "Tuesday, 11:05 am", why: "You're in the middle of a clean.",
      caller: "Hannah Price", phone: "(630) 555-0188",
      need: "Move-out clean by Friday, 3 bed, 2 bath", booked: "Thursday, 9:00 am",
      slots: ["Wednesday, 1:00 pm", "Friday, 9:00 am", "Monday, 9:00 am"],
      call: [
        ["a", "Hi, thanks for calling. I'm the AI assistant. How can I help?"],
        ["c", "I'm moving out, and I need the whole place cleaned by Friday."],
        ["a", "We can help with that. How many bedrooms and bathrooms do you have?"],
        ["c", "Three bedrooms, two baths.", "need"],
        ["a", "Thanks. We have a team free on Thursday at nine. Would that give you enough time?"],
        ["c", "That's perfect. Hannah Price, 630 555 0188.", "caller,phone", "That's perfect. Hannah Price. Six three oh, five five five, oh one eight eight."],
        ["a", "You're booked for Thursday at nine, Hannah. I'll text you a short checklist, so nothing gets missed.", "booked"]
      ],
      ask: [
        { q: "How much does it cost?", k: "cost,price,much,charge,fee,rate,quote,estimate", a: "A regular clean starts at $140. Move-out cleans depend on the size, so you'll get an exact price before we come.", say: "A regular clean starts at one hundred forty dollars. Move-out cleans depend on the size, so you'll get an exact price before we come." },
        { q: "Do you bring supplies?", k: "supplies,products,vacuum,bring,equipment,allergy,allergic", a: "Yes, everything, including the vacuum. Tell us if you'd like fragrance-free products." },
        { q: "Can I change my booking?", k: "change,move,cancel,reschedule,postpone", a: "Of course. I'll pass that on, and the team will text you to agree a new time.", need: "Wants to change a booking" },
        { q: "Something got damaged", k: "damage,broke,broken,scratch,stolen,missing,complaint", urgent: 1, a: "I'm sorry about that. I'm marking this urgent, and the owner will call you today to put it right.", need: "Urgent: damage reported" }
      ]
    },
    {
      id: "real-estate", value: 9000, label: "Real estate", you: "Your real estate office", job: "viewing", voice: "am_puck",
      when: "Saturday, 1:30 pm", why: "You're showing another house.",
      caller: "Ben Carter", phone: "(972) 555-0133",
      need: "Three bedroom with the blue door, pre-approved", booked: "Tomorrow, 2:00 pm",
      slots: ["Tomorrow, 11:00 am", "Tomorrow, 4:00 pm", "Monday, 5:30 pm"],
      call: [
        ["a", "Hi, thanks for calling. I'm the AI assistant. Are you calling about a property?"],
        ["c", "Yes, the three bedroom with the blue door. Is it still for sale?"],
        ["a", "Yes, it is. Have you been pre-approved for a mortgage, or are you just starting to look?"],
        ["c", "I'm pre-approved, and I'd like to see it soon.", "need"],
        ["a", "Great. The agent can show you tomorrow at two. Would that suit you?"],
        ["c", "Tomorrow at two is good. Ben Carter, 972 555 0133.", "caller,phone", "Tomorrow at two is good. Ben Carter. Nine seven two, five five five, oh one three three."],
        ["a", "You're booked, Ben. I'll text you the address, and the agent will meet you at the door.", "booked"]
      ],
      ask: [
        { q: "What's the asking price?", k: "cost,price,much,asking,listed", a: "That one is listed at $465,000. Shall I book a viewing?", say: "That one is listed at four hundred sixty five thousand dollars. Shall I book a viewing?", need: "Asked about the price" },
        { q: "What is my home worth?", k: "worth,value,valuation,sell,selling,appraisal", a: "That depends on the home and the street, so I won't guess. The agent can visit and value it for free. Shall I book that?", need: "Wants a home valuation" },
        { q: "Is it a safe neighborhood?", k: "safe,neighborhood,neighbourhood,crime,schools,area", a: "Fair housing rules mean we can't advise on that. The city and police websites publish the facts." },
        { q: "I want to make an offer", k: "offer,buy,bid,contract,deadline,urgent", urgent: 1, a: "That's great news. I'm alerting the agent right now, so they can call you straight back.", need: "Urgent: ready to make an offer" }
      ]
    },
    {
      id: "salon", value: 120, label: "Hair salon", you: "Your salon", job: "client", voice: "af_alloy",
      when: "Saturday, 10:20 am", why: "Your hands are full of color.",
      caller: "Nicole Adams", phone: "(813) 555-0174",
      need: "Cut and color, shoulder length, first visit", booked: "Thursday, 4:00 pm",
      slots: ["Tuesday, 11:00 am", "Wednesday, 2:30 pm", "Friday, 9:30 am"],
      call: [
        ["a", "Hi, thanks for calling. I'm the AI assistant. Would you like to book in?"],
        ["c", "Yes, a cut and color, please. It's my first time with you."],
        ["a", "Lovely. How long is your hair, and has it been colored before?"],
        ["c", "It's shoulder length, and I've never colored it.", "need"],
        ["a", "Perfect, that helps us plan the time. Thursday at four is open, for about two and a half hours. Does that work?"],
        ["c", "Thursday's great. Nicole Adams, 813 555 0174.", "caller,phone", "Thursday's great. Nicole Adams. Eight one three, five five five, oh one seven four."],
        ["a", "You're booked for Thursday at four, Nicole. Please stop by two days before for a quick patch test. I'll text you the details.", "booked"]
      ],
      ask: [
        { q: "How much is a cut and color?", k: "cost,price,much,charge,fee,rate", a: "A cut and color starts at $160. Your stylist confirms the price before they begin.", say: "A cut and color starts at one hundred sixty dollars. Your stylist confirms the price before they begin." },
        { q: "Do you take walk-ins?", k: "walk,walk in,walkin,wait,today", a: "When there's a free chair, yes. Booking is safer on Fridays and Saturdays." },
        { q: "I need to cancel", k: "cancel,change,move,reschedule,late", a: "No problem. I'll let the salon know, and we'll text you to find a new time.", need: "Wants to cancel or move a booking" },
        { q: "My scalp is burning", k: "burn,burning,itch,itchy,reaction,allergic,swelling,swollen,breathe,emergency", urgent: 1, a: "Please rinse the color out now with plenty of cool water. If your face swells or it's hard to breathe, call 911. I'm alerting the salon.", say: "Please rinse the color out now with plenty of cool water. If your face swells or it's hard to breathe, call nine one one. I'm alerting the salon.", need: "Urgent: possible reaction to color" }
      ]
    },
    {
      id: "dental", value: 900, label: "Dental", you: "Your dental practice", job: "patient", voice: "af_bella",
      when: "Tuesday, 12:40 pm", why: "The front desk is at lunch.",
      caller: "Priya Nair", phone: "(480) 555-0116",
      need: "New patient, cracked tooth, no swelling", booked: "Today, 2:30 pm",
      slots: ["Today, 4:10 pm", "Tomorrow, 9:20 am", "Thursday, 1:00 pm"],
      call: [
        ["a", "Hi, thanks for calling. I'm the AI assistant, covering the phones over lunch. How can I help?"],
        ["c", "I think I cracked a tooth. It really hurts."],
        ["a", "I'm sorry. Is there any swelling, or any trouble breathing or swallowing?"],
        ["c", "No, just the pain.", "need"],
        ["a", "Okay. The dentist keeps time free for this. I have two thirty today. Can you make that?"],
        ["c", "Yes. I'm new there, by the way. Priya Nair.", "caller"],
        ["a", "Welcome, Priya. What's the best number to reach you on?"],
        ["c", "480 555 0116.", "phone", "Four eight oh, five five five, oh one one six."],
        ["a", "You're in at two thirty. I'll text you the new patient form, so it's quick when you arrive.", "booked"]
      ],
      ask: [
        { q: "Do you take my insurance?", k: "insurance,plan,cover,coverage,delta,aetna,cigna,ppo", a: "We work with most major plans. Tell me yours when we book, and the team will check it before your visit." },
        { q: "How much is a cleaning?", k: "cost,price,much,charge,fee,cleaning,clean,checkup,exam", a: "A new patient exam, X-rays and cleaning is $149 without insurance.", say: "A new patient exam, X-rays and cleaning is one hundred forty nine dollars without insurance." },
        { q: "My child is scared of dentists", k: "child,kid,son,daughter,scared,nervous,afraid,anxious", a: "That's very common. We can book a short first visit, just to say hello and sit in the chair.", need: "Nervous child, short first visit" },
        { q: "My face is swelling", k: "swell,swelling,swollen,breathe,breathing,bleeding,emergency", urgent: 1, a: "Swelling can be serious. If you have trouble breathing or swallowing, call 911 now. I'm alerting the dentist as well.", say: "Swelling can be serious. If you have trouble breathing or swallowing, call nine one one now. I'm alerting the dentist as well.", need: "Urgent: facial swelling" }
      ]
    },
    {
      id: "chiropractic", value: 400, label: "Chiropractic", you: "Your chiropractic clinic", job: "patient", voice: "am_fenrir",
      when: "Monday, 7:20 am", why: "You open at nine.",
      caller: "Tom Okafor", phone: "(480) 555-0139",
      need: "Back pain after lifting, no leg numbness", booked: "Today, 9:15 am",
      slots: ["Today, 11:45 am", "Today, 4:30 pm", "Tomorrow, 9:15 am"],
      call: [
        ["a", "Good morning, thanks for calling. I'm the AI assistant. How can I help?"],
        ["c", "I threw my back out lifting a box. I can barely stand up."],
        ["a", "That sounds rough. Do you have any numbness or weakness in your legs?"],
        ["c", "No, it's just really stiff.", "need"],
        ["a", "Okay. I can get you in at nine fifteen, right after we open. Would that help?"],
        ["c", "That'd be great. Tom Okafor, 480 555 0139.", "caller,phone", "That'd be great. Tom Okafor. Four eight oh, five five five, oh one three nine."],
        ["a", "Thanks, Tom. You're booked for nine fifteen. Wear something loose, and I'll text you directions.", "booked"]
      ],
      ask: [
        { q: "How much is the first visit?", k: "cost,price,much,charge,fee,insurance", a: "The first visit is $95. That covers the exam and your first adjustment.", say: "The first visit is ninety five dollars. That covers the exam and your first adjustment." },
        { q: "Is it going to hurt?", k: "hurt,pain,painful,crack,safe", a: "Most people feel pressure rather than pain. The chiropractor checks with you before each step." },
        { q: "Do I need a referral?", k: "referral,refer,doctor", a: "No, you can book straight in." },
        { q: "My legs feel numb", k: "numb,numbness,weak,tingling,bladder,emergency,accident", urgent: 1, a: "Please don't wait on that one. See a doctor today, at urgent care or the emergency room. I'll let our team know you called.", need: "Urgent: leg numbness, sent to a doctor" }
      ]
    },
    {
      id: "medspa", value: 600, label: "Med spa", you: "Your med spa", job: "client", voice: "af_nova",
      when: "Thursday, 8:05 pm", why: "The studio closed at seven.",
      caller: "Elena Cruz", phone: "(972) 555-0164",
      need: "First-time Botox, wedding in June", booked: "Saturday, 11:00 am",
      slots: ["Friday, 3:00 pm", "Saturday, 1:30 pm", "Monday, 10:00 am"],
      call: [
        ["a", "Hi, thanks for calling. I'm the AI assistant. What can I do for you this evening?"],
        ["c", "I've got a wedding in June, and I'm curious about Botox."],
        ["a", "Congratulations! Is this your first time, or have you had it before?"],
        ["c", "First time. I'm a little nervous.", "need"],
        ["a", "That's normal. The best first step is a free consultation with our nurse, with no treatment that day. Does Saturday at eleven work?"],
        ["c", "Saturday works. It's Elena Cruz.", "caller"],
        ["a", "Perfect, Elena. What number should we text?"],
        ["c", "972 555 0164.", "phone", "Nine seven two, five five five, oh one six four."],
        ["a", "You're booked for Saturday at eleven. I'll text you what to expect, so there are no surprises.", "booked"]
      ],
      ask: [
        { q: "How much is Botox?", k: "cost,price,much,charge,fee,unit", a: "It's $12 a unit. The nurse tells you how many units you need before you decide anything.", say: "It's twelve dollars a unit. The nurse tells you how many units you need before you decide anything." },
        { q: "Does it hurt?", k: "hurt,pain,painful,needle,numbing", a: "Most people say it's a quick pinch. We can use numbing cream if you'd like." },
        { q: "How long before an event?", k: "event,wedding,long,soon,before,party,settle", a: "Plan on at least two weeks, so it has time to settle." },
        { q: "I'm having a bad reaction", k: "reaction,allergic,swelling,droop,vision,breathe,breathing,emergency", urgent: 1, a: "If you have trouble breathing, swallowing or seeing, call 911 now. I'm alerting our nurse to ring you straight away.", say: "If you have trouble breathing, swallowing or seeing, call nine one one now. I'm alerting our nurse to ring you straight away.", need: "Urgent: possible reaction" }
      ]
    },
    {
      id: "family-law", value: 3500, label: "Family law", you: "Your family law firm", job: "client", voice: "af_kore",
      when: "Wednesday, 9:30 pm", why: "The office closed hours ago.",
      caller: "Karen Doyle", phone: "(813) 555-0127",
      need: "Separation, two children, says they are safe", booked: "Thursday, 10:00 am",
      slots: ["Tomorrow, 10:00 am", "Tomorrow, 3:30 pm", "Friday, 9:00 am"],
      call: [
        ["a", "Hi, you've reached the office after hours. I'm the AI assistant. How can I help tonight?"],
        ["c", "My husband moved out, and I don't know what happens with the two kids."],
        ["a", "I'm sorry, that's a lot to carry. First, are you and the children safe right now?"],
        ["c", "Yes, we're safe.", "need"],
        ["a", "Good. I can't give legal advice, but I can set up a private call with the attorney. How about tomorrow at ten?"],
        ["c", "Yes, please. Karen Doyle.", "caller"],
        ["a", "Thank you, Karen. Which number is private for you?"],
        ["c", "813 555 0127.", "phone", "Eight one three, five five five, oh one two seven."],
        ["a", "You're set for ten tomorrow. We'll only use that number, and we won't leave a voicemail.", "booked"]
      ],
      ask: [
        { q: "How much does a divorce cost?", k: "cost,price,much,charge,fee,retainer,afford", a: "It depends on the case, so I won't guess. The first consultation is free, and the attorney explains the fees on that call." },
        { q: "Will I get custody?", k: "custody,kids,children,child,visitation,support,divorce", a: "That's a question for the attorney, and I can't give legal advice. Shall I book you a private call this week?", need: "Custody question" },
        { q: "Who hears what I tell you?", k: "confidential,private,privacy,hears,record,secret", a: "What you tell me goes only to this office. The attorney can explain how confidentiality works on your call." },
        { q: "I don't feel safe", k: "safe,danger,hurt,hit,threat,threatened,violent,violence,abuse,scared,afraid,emergency", urgent: 1, a: "If you're in danger, call 911 now. The National Domestic Violence Hotline is open day and night, at 800 799 7233.", say: "If you're in danger, call nine one one now. The National Domestic Violence Hotline is open day and night, at eight hundred, seven nine nine, seven two three three.", need: "Urgent: caller doesn't feel safe" }
      ]
    },
    {
      id: "estate-law", value: 1500, label: "Estate law", you: "Your estate planning firm", job: "client", voice: "am_eric",
      when: "Friday, 4:50 pm", why: "Everyone is with a client.",
      caller: "Robert Lang", phone: "(214) 555-0183",
      need: "Father in hospital, no will, clear headed", booked: "Monday, 9:00 am",
      slots: ["Monday, 11:00 am", "Tuesday, 2:00 pm", "Wednesday, 9:30 am"],
      call: [
        ["a", "Hi, thanks for calling. I'm the AI assistant, since everyone's with a client. How can I help?"],
        ["c", "My dad just went into the hospital, and he doesn't have a will."],
        ["a", "I'm sorry to hear that. Is he able to talk, and make his own decisions at the moment?"],
        ["c", "Yes, he's clear headed.", "need"],
        ["a", "That helps. I can't give legal advice, but the attorney keeps time for urgent cases. Does Monday at nine work?"],
        ["c", "Yes. I'm Robert Lang, 214 555 0183.", "caller,phone", "Yes. I'm Robert Lang. Two one four, five five five, oh one eight three."],
        ["a", "Thank you, Robert. You're booked for Monday at nine. I'll text you a short list of papers to bring.", "booked"]
      ],
      ask: [
        { q: "How much is a will?", k: "cost,price,much,charge,fee", a: "A simple will starts at $450. The attorney confirms the price before any work begins.", say: "A simple will starts at four hundred fifty dollars. The attorney confirms the price before any work begins." },
        { q: "Do I need a will or a trust?", k: "trust,will,difference,need", a: "That depends on what you own and who you want to provide for. The attorney can walk you through both on a first call.", need: "Will or trust" },
        { q: "What should I bring?", k: "bring,papers,documents,paperwork,prepare", a: "A list of what you own, who's in the family, and any will you already have. Rough notes are fine." },
        { q: "Someone in my family has died", k: "died,dead,death,passed,probate,loss,funeral", urgent: 1, a: "I'm very sorry for your loss. I'll ask the attorney to call you personally, and you don't need to have any papers ready.", need: "Priority: family death, call back personally" }
      ]
    }
  ]
};
