# Binomial Distribution Grapher

Explore how the chance of success and the number of trials shape a probability distribution. Each bar gives the probability of exactly *k* successes in *n* independent trials with the same success probability *p*.

## Try it

Open [index.html](index.html) in a browser. Chart.js and Tailwind CSS load from CDNs, so use an internet connection.

- Start at **10 trials** and **0.50 probability**. The tallest bar is at 5 successes, with probability about 0.246.
- Keep 10 trials and move the probability to 0.20. The peak moves to 2 successes.
- Set the probability to 0 or 1 to see all the probability in a single bar.

## How it works

[script.js](script.js) computes the binomial coefficient by successive multiplication and evaluates $P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}$ for every integer from 0 through $n$. The **Number of Trials** slider spans 1–50 and **Probability of Success** moves in steps of 0.01. Both update the chart as you drag.
