# Amer Karim — Limits, Tolerances and Fits (التفاوتات والتوافق)

An Arabic page for engineering measurement: the two limits a size with deviations allows, the clearance or interference between a hole and a shaft, and what happens when tolerances stack along a chain of dimensions. It is the arithmetic behind a drawing's dimensions, and it sits beside the workshop page on cutting speeds.

Live page: https://amerkarim996.github.io/Amer-Karim-Limits-and-Fits/

## What it does

**Card 1 — the limits and the tolerance.** A nominal size with an upper and a lower deviation gives

    high limit = nominal + upper        low limit = nominal + lower
    tolerance = upper − lower

The page reports both limits and the tolerance in millimetres. It refuses a lower deviation larger than the upper one, which is a drawing error rather than a size.

**Card 2 — clearance or interference.** With the limits of the hole and the limits of the shaft,

    largest clearance = hole high − shaft low
    smallest clearance = hole low − shaft high

If the smallest clearance is zero or more the fit is a clearance fit; if the largest clearance is zero or less it is an interference fit, and the page reports the interference as a positive number; anything in between is a transition fit, and the page gives both the small clearance and the interference it can turn into.

**Card 3 — a stack of tolerances.** Each dimension in a chain adds its size and its tolerance:

    total = Σ sizes        total tolerance = Σ tolerances

The page reports the total size, the total tolerance, the upper and lower limits of the assembly and how many dimensions went in. This is the "worst case" rule a drawing uses.

## Refusals (all in Arabic)

- A nominal size of zero or less, or a lower deviation above the upper one.
- A hole or shaft whose lower limit is above its upper limit, or a size of zero or less.
- A stack with fewer than two dimensions, a line that is not two numbers, a size of zero or less, or a negative tolerance.
- Anything that is not a number.

## Limits

- Everything is in millimetres and straight arithmetic. The page does not know ISO fit letters, so you have to look up the deviations yourself and type them.
- The stack is the worst-case sum. It does not do a statistical (root-sum-square) tolerance analysis, and it assumes every dimension is independent and every sign adds.
- No allowance for measurement uncertainty, temperature, or the difference between a design size and a measured one.
- Card 2 classifies the fit from the limits you give. It does not check that the limits are physically sensible for the nominal size, and it does not compute a fit's percentage of contact.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.
