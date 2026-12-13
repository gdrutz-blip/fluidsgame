# Deep Dive

A review game for Grade 8 Science, Unit 4: Fluids (2022 Ontario curriculum, Strand C).
Students pilot a small submarine down through the water, stop by stop: particles, fluids, viscosity, density,
buoyancy, compressibility, pressure and Pascal’s law, pneumatics and hydraulics, fluids in living things,
spills, and the skills for the Pneumatic Challenge. A wrong answer knocks the sub off course, with a hint.

Live site (once GitHub Pages is on, from **main / root**): **https://gdrutz-blip.github.io/fluidsgame/**
Teacher page: **https://gdrutz-blip.github.io/fluidsgame/teacher/**

## Works at any point in the unit

- **We’ve learned up to** on the home screen opens only the stops taught so far.
- A lesson link sets it for the student’s device, for example `?upto=12` after Lesson 12.
  The teacher page lists the link for every lesson.
- Each stop can be played on its own (5 questions), or students take **the full dive** through every open stop.
  After Lesson 24 the full dive is a whole-unit review.
- **Classroom board** gives big text. **Two teams take turns** plays Team A against Team B.

| Lesson | Stop |
|---|---|
| 1 | Particle Check (the particle theory of matter) |
| 2 | Fluid or Not? |
| 3 | Thick and Thin (viscosity and flow rate) |
| 4 | Pack It In (mass, volume and density) |
| 5 | Density Math |
| 6 | The Density Lab (mass-to-volume lab) |
| 7 | Sink or Float? (buoyancy) |
| 8 | Escape Hatch (checkpoint: one question from each of Stops 1 to 7, before the Mid-Unit Quiz) |
| 10 | Squeeze Test (compressibility) |
| 11 | Heat and Squeeze (pressure, volume and temperature) |
| 12 | Pressure Point (pressure and Pascal’s law) |
| 13 | Air or Oil? (pneumatics and hydraulics at work) |
| 14 | Body and Machine (fluids in living things and machines) |
| 15 | Spill Response (fluid technology and spills) |
| 17 | Syringe Skills (Pneumatic Challenge: skills and safety) |
| 24 | Fair Ready (read the data with new numbers, pitch science words and the whole unit) |

### Lessons with no stop

Some lessons have no stop because there is nothing new to review in a game:

- **Lesson 9** is the Mid-Unit Quiz.
- **Lesson 16** launches the Pneumatic Challenge.
- **Lessons 18 to 23** are planning and build days.
- **Lesson 25** is the Pneumatic Fair.

Choosing one of these lessons (or posting its link) opens the same stops as the stop just before it:
Lesson 9 opens up to Escape Hatch, Lesson 16 up to Spill Response, Lessons 18 to 23 up to Syringe Skills,
and Lesson 25 opens everything, the same as Lesson 24.

Questions from the Mid-Unit Quiz are not copied into the game, and the calculations use different numbers
from the quiz and the worksheets.

## Turn on GitHub Pages (one time)

1. Make a repository named **fluidsgame** and put these files at its top level (keep the `.nojekyll` file).
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Pick **main** and **/ (root)**, then **Save**.
5. After a minute or two the site is at https://gdrutz-blip.github.io/fluidsgame/
   and the teacher page is at https://gdrutz-blip.github.io/fluidsgame/teacher/

## Changing questions

All questions are in `assets/js/questions.js`, grouped by stop. Each one names the lesson file it came from (`src`).
The stops, their lessons and the off-course messages (detours) are in `assets/js/stops.js`.

Check the questions after an edit:

```
node tests/check-questions.js
```

To try the site on your own computer, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Privacy

Plain HTML, CSS and JavaScript. No accounts, no tracking, nothing sent anywhere: stars and settings stay in the browser on that device.
