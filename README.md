# Missed Call Agent demo

A static page where a business owner slides to their trade and hears an AI agent take a call they missed.

Live: https://janakrathi.github.io/missed-call-demo/

- `?niche=` opens a trade: `plumbing`, `hvac`, `dental`, `chiropractic`, `medspa`, `family-law`, `estate-law`
- `&name=` shows a business name, for example `?niche=plumbing&name=Your+Company`
- `data.js` holds every call, answer, price and time, plus `bookingUrl` for the call button

Callers, prices and times are made up. Answers are scripted, and voices are AI generated with Kokoro (Apache 2.0).
