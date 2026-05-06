# DUBAI AIRPORT LIVE — Luxury Real-Time Flight Dashboard

![Status](https://img.shields.io/badge/Status-Production-brightgreen?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)
![Deployed](https://img.shields.io/badge/Deployed-Vercel-black?style=flat-square)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Live](https://img.shields.io/badge/Data-Live_Refresh-FFD700?style=flat-square)

### A Premium Flight Information Display System for Dubai International Airport — Luxury Edition.

**LIVE DEMO:** https://airport-dashboard-pi.vercel.app

 SCREENSHOTS
 <img width="1892" height="872" alt="Screenshot 2026-04-30 183508" src="https://github.com/user-attachments/assets/6c328265-09f0-48e0-a9ff-ecede72dfb4c" />
 <img width="1883" height="876" alt="Screenshot 2026-04-30 183518" src="https://github.com/user-attachments/assets/e739bceb-0aff-4fcc-86e4-5a736d9b4065" />
 <img width="1865" height="859" alt="Screenshot 2026-04-30 183541" src="https://github.com/user-attachments/assets/63683668-e64c-4aac-8f46-fe69130296cd" />
 <img width="1881" height="877" alt="Screenshot 2026-04-30 183551" src="https://github.com/user-attachments/assets/1fd8385a-e755-4278-969a-cc93a017879f" />





---

## ABOUT

Dubai Airport Live is a luxury-grade flight information dashboard modelled on Dubai International Airport (DXB). The application displays real-time departures, arrivals, flight statuses, live weather conditions, and terminal crowd levels — auto-refreshing every few seconds to simulate a production airport FIDS (Flight Information Display System).

Designed with the premium black and gold aesthetic of Dubai's aviation identity, this project demonstrates real-time data architecture, live UI refresh logic, and dashboard engineering at a professional standard.

---

## HOW IT WORKS

```
Auto-Refresh Timer (every 4 seconds)
        ↓
Weather API  +  Flight Data Engine
        ↓
Departures Board  |  Arrivals Board  |  Terminal Crowd Levels
        ↓
Live Status Tags: ON TIME / BOARDING / DELAYED (+Xm) / LANDED / DEPARTED
```

---

## FEATURES

**Live Weather Panel — Dubai Skyline**
- Current temperature, feels like, humidity, wind speed, UV index
- Condition badge (e.g. Hazy)
- Sunrise and sunset times
- Auto-refreshing display

**Departures Board**
- Flight number, airline, origin → destination
- Departure time, terminal, gate
- Live status: On Time, Boarding, Delayed (with delay duration), Landed

**Arrivals Board**
- Flight number, airline, origin → destination
- Arrival time, terminal, gate
- Live status: On Time, Boarding, Delayed (with delay duration), Departed

**Terminal Crowd Levels**
- Real-time crowd indicator per terminal (Terminal 1, 2, 3)
- Colour-coded severity: Very High (red), Medium (yellow), Low (green)
- Estimated wait time per terminal

**Airlines Covered**
- Emirates, Etihad, FlyDubai, Air Arabia, Qatar Airways, British Airways, Lufthansa

---

## TECH STACK

| Layer        | Technology              |
|--------------|-------------------------|
| Framework    | Next.js 15 (App Router) |
| Language     | TypeScript              |
| Styling      | Tailwind CSS            |
| Data Refresh | Auto-polling / setInterval |
| Weather      | Weather API integration |
| Deployment   | Vercel                  |

---

## INSTALLATION

**Prerequisites:** Node.js 18+

```bash
git clone https://github.com/YOUR_USERNAME/airport-dashboard.git
cd airport-dashboard
npm install
cp .env.example .env.local   # add weather API key if required
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## ROADMAP

- [ ] Live flight API integration (AviationStack / FlightAware)
- [ ] Flight search by number or destination
- [ ] Push notifications for flight status changes
- [ ] Arabic language support (RTL)
- [ ] Abu Dhabi International Airport (AUH) dashboard

---

## AUTHOR

**SHAHINA S** — Full Stack Developer & AI Engineer, UAE

- Portfolio: https://shahina-portfolio.vercel.app/
- LinkedIn: https://www.linkedin.com/in/shahina02
- Email: shahinasofficial4140@gmail.com

---

*MIT License. Open source. Data simulated for portfolio purposes — Luxury Edition.*

