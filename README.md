# TableFlow — Restaurant Reservation & Table Management System

## Project Overview

**TableFlow** is a full-stack restaurant reservation and floor management system built with **React, Node.js, Express, Knex.js, and PostgreSQL**. Restaurant hosts can create, edit, cancel, and search reservations, assign parties to available tables based on seating capacity, and track real-time daily booking metrics powered by SQL aggregate queries.

### Key Highlights

- **Real-Time SQL Daily Analytics:** Uses PostgreSQL aggregate functions (`COUNT`, `SUM`, and conditional `FILTER` clauses) to calculate active bookings, expected guest counts, waiting parties, and currently seated guests for any selected date.
- **Full Reservation Lifecycle:** Create, edit, seat, finish, or cancel reservations with server-side validation for business hours, closed days, and party sizes.
- **Dynamic Floor & Table Management:** Create dining tables with capacity limits and assign guests only to tables that accommodate their party size.
- **Instant Phone Lookup:** Search customer reservations using partial or full mobile numbers via SQL pattern matching.

### Tech Stack

- **Frontend:** React, React Router, Bootstrap 5, Custom CSS (Poppins / Emerald & Slate UI)
- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL, Knex.js (Migrations, Seeding, and Aggregate SQL Queries)

---

## Local Setup & Installation

1. **Clone the repository and install dependencies:**
   ```bash
   git clone [https://github.com/codedbypriyanshi/tableflow-restaurant-reservation.git](https://github.com/codedbypriyanshi/tableflow-restaurant-reservation.git)
   cd tableflow-restaurant-reservation
   npm install
   npm install --prefix ./front-end --legacy-peer-deps
   npm install --prefix ./back-end
