DRAFT DAY: THE NBA DAILY CHALLENGE

==================================



DESCRIPTION

-----------

Draft Day: The NBA Daily Challenge is an interactive, browser-based basketball trivia and roster-building game crafted with pure HTML, CSS, and JavaScript, with zero external frameworks required. Race a 90-second clock to identify mystery NBA players from three randomized statistical clues and draft your highest-rated three-player squad.



HOW TO PLAY

-----------

1. Open index.html in any modern web browser.

2. Click "Directions" on the home screen to review the rules, or click "Start Game" to enter the draft room.

3. Click "Start" in the top-right corner to begin the 90-second countdown timer and reveal your first mystery player.

4. Read the three randomized statistical clues (such as career PPG, blocks, draft team, or 3PT%) and select one of the four multiple-choice athletes, then click "Submit here!".

   - Correct Guess: Unlocks the "Draft" and "Skip" buttons. Choose "Draft" to add the athlete to your 3-player roster, or "Skip" to hold out for a higher-rated player.

   - Incorrect Guess: Deducts 5 seconds from your remaining time and advances to the next player.

5. The game ends once you draft 3 players, complete 6 rounds, or run out of time. Any empty roster slots remaining at the end count as 0 toward your final average score.



PROJECT STRUCTURE

-----------------

- index.html : Main HTML layout containing the start screen, gameplay arena, roster sidebar, and Game Over modal.

- index.css  : Custom styling, gradient background, responsive flexbox layouts, and modal overlay rules.

- index.js   : Core game logic, NBA athlete dataset, timer management, dynamic DOM updates, and custom scoring algorithm (calculateScore).

- hoop.jpg   : Basketball hoop graphic displayed in the header.

- player.png : Basketball shooter silhouette displayed above the roster sidebar.



FEATURES

--------

- Randomized clue generation and shuffled multiple-choice options each round.

- Live scoreboard tracking current question count, drafted players, and real-time average rating.

- Custom scoring function with division-by-zero protection and incomplete-roster penalty calculation.

- Full game state reset via Play Again, Quit, and Home Page controls.