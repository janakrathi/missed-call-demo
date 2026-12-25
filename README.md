# Missed Call Agent demo

A static page that asks what a business owner does, then shows their AI receptionist taking a call they missed.

Live: https://janakrathi.github.io/missed-call-demo/

- `?niche=` opens a trade: `plumbing`, `electrical`, `hvac`, `auto-repair`, `cleaning`, `real-estate`, `salon`, `dental`, `chiropractic`, `medspa`, `family-law`, `estate-law`
- `&name=` shows a business name, for example `?niche=plumbing&name=Your+Company`
- `&in=uk` shows the UK version: pounds, 999 and British voices, for `plumbing`, `electrical` and `heating` (`hvac` opens `heating` too)
- `data.js` holds every call, answer, price and time, and `data-uk.js` holds the UK ones

Callers, prices and times are made up. Answers are scripted, and voices are AI generated with Kokoro (Apache 2.0).
