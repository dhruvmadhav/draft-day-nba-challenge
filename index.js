
let timeRem = 90;
let timerInterval;

/*Timer starts at 90 seconds, everything is reset to their default state, calls the new round function, connects the countdown function using setInterval*/

function startTimer()
{
    
/*Uses clear Interval in order to stop the time, Found from - https://www.w3schools.com/jsref/met_win_clearinterval.asp*/
    
    clearInterval(timerInterval);
    timeRem = 90;
    
    questionCount = 0;
    getRightPlayers = [];
    document.getElementById("draftedList").innerHTML = "";
    UpdateScore();
    UsedAthletes = []; 
    
    CanDraft = false;
    GameOver = false;
    
    document.getElementById("timer").innerHTML = 'Time left: <span id = "numtime">90</span>s';

    newRound();

/*Uses set Interval in order to run the timer every one second using the countdown function, Found from - https://www.w3schools.com/jsref/met_win_setinterval.asp*/
    
    timerInterval = setInterval(countdown, 1000);

}

/*subtract 1 from timeRem variable every 1000 milliseconds set by the setInterval in startTimer*/

function countdown()
{
    timeRem = timeRem -1;
    document.getElementById("numtime").innerHTML = timeRem;

    if(timeRem <= 0)
    {
        clearInterval(timerInterval);
        document.getElementById("timer").innerHTML = "The time has ended!";
        EndGame();
    }
}

/*uses an array of objects, each with its own properties, such as name and score, while Stats is a nested element that contains the clues for the game. This is a key element for our game since it stores each athlete's information that is required for many aspects of the game. From - https://www.w3schools.com/js/js_arrays.asp*, For the actual stats, pulled from here - https://www.espn.com/nba/stats and for the scores, pulled from here - https://nba.2k.com/2k27/top-100-ratings//*/

const Athletes = 
[
    {
        name:"Steph Curry", 
        Stats:["Year drafted: 2009", "Three point percentage: 42.2%", "Team drafted to: Warriors", "Career PTS: 24.8 ppg", "Career Assists: 6.3 apg", "Career blocks: 0.3 bpg", "height of player: 6 ft 2 in"],
        Score: 95
    },
    {
        name:"Lebron James", 
        Stats:["Year drafted: 2003", "Three point percentage: 34.8%", "Team drafted to: Cavaliers", "Career PTS: 26.7 ppg", "Career Assists: 7.4 apg", "Career blocks: 0.7 bpg", "height of player: 6 ft 9 in"],
        Score: 90
    },
    {
        name:"Victor Wembanyama", 
        Stats:["Year drafted: 2023", "Three point percentage: 33.9%", "Team drafted to: Spurs", "Career PTS: 24.2 ppg", "Career Assists: 3.5 apg", "Career blocks: 3.5 bpg", "height of player: 7 ft 4 in"],
        Score: 98
    },
    {
        name:"Kevin Durant", 
        Stats:["Year drafted: 2007", "Three point percentage: 39.2%", "Team drafted to: Seattle Supersonics", "Career PTS: 27.0 ppg", "Career Assists: 4.4 apg", "Career blocks: 1.1 bpg", "height of player: 6 ft 11 in"],
        Score: 92
    },
    {
        name:"Shai Gilgeous Alexander", 
        Stats:["Year drafted: 2018", "Three point percentage: 36.0%", "Team drafted to: LA Clippers", "Career PTS: 25.5 ppg", "Career Assists: 5.3 apg", "Career blocks: 0.8 bpg", "height of player: 6 ft 6 in"],
        Score: 97
    },
    {
        name:"Luka Doncic", 
        Stats:["Year drafted: 2018", "Three point percentage: 35.3%", "Team drafted to: Atlanta Hawks", "Career PTS: 29.5 ppg", "Career Assists: 8.2 apg", "Career blocks: 0.5 bpg", "height of player: 6 ft 8 in"],
        Score: 97
    },
    {
        name:"Tyrese Haliburton", 
        Stats:["Year drafted: 2020", "Three point percentage: 39.2%", "Team drafted to: Sacremento Kings", "Career PTS: 17.6 ppg", "Career Assists: 8.9 apg", "Career blocks: 0.6 bpg", "height of player: 6 ft 5 in"],
        Score: 90
    },
    {
        name:"Trae Young", 
        Stats:["Year drafted: 2018", "Three point percentage: 35.2%", "Team drafted to: Dallas Mavericks", "Career PTS: 24.8 ppg", "Career Assists: 9.7 apg", "Career blocks: 0.2 bpg", "height of player: 6 ft 2 in"],
        Score: 85
    },
    {
        name:"Donovan Mitchell", 
        Stats:["Year drafted: 2017", "Three point percentage: 36.5%", "Team drafted to: Denver Nuggets", "Career PTS: 25.1 ppg", "Career Assists: 4.8 apg", "Career blocks: 0.3 bpg", "height of player: 6 ft 2 in"],
        Score: 92
    },
    {
        name:"Karl-Anthony Towns", 
        Stats:["Year drafted: 2015", "Three point percentage: 39.7%", "Team drafted to: Minnesota Timberwolves", "Career PTS: 22.7 ppg", "Career Assists: 3.2 apg", "Career blocks: 1.1 bpg", "height of player: 7 ft 0 in"],
        Score: 93
    },
    {
        name:"Anthony Edwards", 
        Stats:["Year drafted: 2020", "Three point percentage: 37.0%", "Team drafted to: Minnesota Timberwolves", "Career PTS: 24.6 ppg", "Career Assists: 4.1 apg", "Career blocks: 0.6 bpg", "height of player: 6 ft 4 in"],
        Score: 95
    },
    {
        name:"Jalen Brunson", 
        Stats:["Year drafted: 2018", "Three point percentage: 38.5%", "Team drafted to: Dallas Mavericks", "Career PTS: 19.4 ppg", "Career Assists: 5.3 apg", "Career blocks: 0.1 bpg", "height of player: 6 ft 2 in"],
        Score: 95
    },
    {
        name:"Cade Cunningham", 
        Stats:["Year drafted: 2021", "Three point percentage: 28.4%", "Team drafted to: Detroit Pistons", "Career PTS: 22.6 ppg", "Career Assists: 8.0 apg", "Career blocks: 0.7 bpg", "height of player: 6 ft 6 in"],
        Score: 95
        
    },
    {
        name:"Giannis Antetokounmpo", 
        Stats:["Year drafted: 2013", "Three point percentage: 35.3%", "Team drafted to: Milwakee Bucks", "Career PTS: 24.1 ppg", "Career Assists: 5.0 apg", "Career blocks: 1.2 bpg", "height of player: 6 ft 11 in"],
        Score: 97

    },
    {
        name:"Jayson Tatum", 
        Stats:["Year drafted: 2017", "Three point percentage: 36.7%", "Team drafted to: Boston Celtics", "Career PTS: 23.6 ppg", "Career Assists: 4.0 apg", "Career blocks: 0.6 bpg", "height of player: 6 ft 8 in"],
        Score: 94
    },
    {
        name:"Nikola Jokic", 
        Stats:["Year drafted: 2014", "Three point percentage: 36.1%", "Team drafted to: Denver Nuggets", "Career PTS: 22.3", "Career Assists: 7.5 apg", "Career blocks: 0.7 bpg", "height of player: 6 ft 11 in"],
        Score: 95
    },
    {
        name:"Scottie Barnes", 
        Stats:["Year drafted: 2021", "Three point percentage: 30.1%", "Team drafted to: Toronto Raptors", "Career PTS: 17.8 ppg", "Career Assists: 5.2 apg", "Career blocks: 1.1 bpg", "height of player: 6 ft 8 in"],
        Score: 88
    }, 
    {
        name:"Tyrese Maxey", 
        Stats:["Year drafted: 2020", "Three point percentage: 37.6%", "Team drafted to: Philadelphia 76ers", "Career PTS: 22.3 ppg", "Career Assists: 4.9 apg", "Career blocks: 0.4 bpg", "height of player: 6 ft 2 in"],
        Score: 92
    },
    {
        name:"Anthony Davis", 
        Stats:["Year drafted: 2012", "Three point percentage: 29.6 %", "Team drafted to: New Orleans Pelicans", "Career PTS: 24.0 ppg", "Career Assists: 2.6 apg", "Career blocks: 2.3 bpg", "height of player: 6 ft 10 in"],
        Score: 90
    },
    {
        name:"Franz Wagner", 
        Stats:["Year drafted: 2021", "Three point percentage: 32.0%", "Team drafted to: Orlando Magic", "Career PTS: 19.5 ppg", "Career Assists: 3.9 apg", "Career blocks: 0.3 bpg", "height of player: 6 ft 10 in"],
        Score: 89
    },
    {
        name:"Jaylen Brown", 
        Stats:["Year drafted: 2016", "Three point percentage: 35.8%", "Team drafted to: Boston Celtics", "Career PTS: 20.0 ppg", "Career Assists: 2.9 apg", "Career blocks: 0.4 bpg", "height of player: 6 ft 6 in"],
        Score: 91
    },
    {
        name:"Devin Booker", 
        Stats:["Year drafted: 2015", "Three point percentage: 35.2%", "Team drafted to: Pheonix Suns", "Career PTS: 24.6 ppg", "Career Assists: 5.3 apg", "Career blocks: 0.3 bpg", "height of player: 6 ft 5 in"],
        Score: 91
    },
    {
        name:"Jamal Murray", 
        Stats:["Year drafted: 2016", "Three point percentage: 39.3%", "Team drafted to: Denver Nuggets", "Career PTS: 19.1 ppg", "Career Assists: 5.0 apg", "Career blocks: 0.4 bpg", "height of player: 6 ft 4 in"],
        Score: 89
    },
    {
        name:"Cooper Flagg", 
        Stats:["Year drafted: 2025", "Three point percentage: 30.1%", "Team drafted to: Dallas Mavericks", "Career PTS: 21.8 ppg", "Career Assists: 5.0 apg", "Career blocks: 0.9 bpg", "height of player: 6 ft 9 in"],
        Score: 91
    },
    {
        name:"Deni Avdija", 
        Stats:["Year drafted: 2020", "Three point percentage: 33.6%", "Team drafted to: Washington Wizards", "Career PTS: 13.8 ppg", "Career Assists: 3.5 apg", "Career blocks: 0.5 bpg", "height of player: 6 ft 8 in"],
        Score: 89
    },
    {
        name:"Alperen Sengun", 
        Stats:["Year drafted: 2021", "Three point percentage: 29.5%", "Team drafted to:  Oklahoma City Thunder", "Career PTS: 17.2 ppg", "Career Assists: 4.6 apg", "Career blocks: 0.9 bpg", "height of player: 6 ft 11 in"],
        Score: 91
    },  
]

/*declares the variables and arrays required to check which athletes have been drafted, previously used, and their information, also to know whether the user has exceeded the question limit or the time has run out*/

let currentAthlete;
let ChosenName = "";
let questionCount = 0;
let getRightPlayers = [];
let UsedAthletes = [];
let CanDraft = false;
let GameOver = false;
let HasSubmitted = false;

/*the function newRound selects a random athlete from the array of objects in order to obtain their information to display their stats. The stats of the selected athlete is pushed into a new array and taken out of the old one in order to not have repitition*/

function newRound()
{
    ChosenName = "";
    HasSubmitted = false;
    document.getElementById("successful").innerText = "";
    document.getElementById("questionNum").innerText = questionCount + 1;
    CanDraft = false;
    
    let randomIndex = Math.floor(Math.random()* Athletes.length);
    
    while(UsedAthletes.includes(Athletes[randomIndex].name))
    {
        randomIndex = Math.floor(Math.random()* Athletes.length);
    }
    
    currentAthlete = Athletes[randomIndex];
    UsedAthletes.push(currentAthlete.name);

/*In order to copy all of the stats into another array to modify we used the spread operator for arrays. From - https://www.w3schools.com/jsref/jsref_array_spread.asp*/
    
    let theStats = [...currentAthlete.Stats];
    let ChosenStats = [];

    for(let i = 0; i < 3; i++)
    {
        let StatIndex = Math.floor(Math.random()* theStats.length);
        
/* In order to add an element from one array into another we used the push method, from - https://www.w3schools.com/js/js_array_methods.asp#mark_push and in order to pull out the selcted stat to not have duplicates, we used the splice method, from - https://www.w3schools.com/js/js_array_methods.asp#mark_slice*/
        
        ChosenStats.push(theStats[StatIndex]);
        theStats.splice(StatIndex, 1);
    }

    document.getElementById("clue1").innerText = "Clue 1: " + ChosenStats[0];
    document.getElementById("clue2").innerText = "Clue 2: " + ChosenStats[1];
    document.getElementById("clue3").innerText = "Clue 3: " + ChosenStats[2];
    
/*In order to obtain 3 incorrect options for our athlete choices, we randomly select another athlete from the array and check if that player is already within the options array*/
    
    let options = [currentAthlete.name];

    while(options.length < 4)
    {
        let WrongNumber = Math.floor(Math.random() * Athletes.length);
        let WrongName = Athletes[WrongNumber].name;

        if(!options.includes(WrongName))
        {
            options.push(WrongName);
        }
    }
    
/*In order to make sure that the correct option is random and not always in the same spot, we give a negative or positive integer which corresponds to the order of options, from - https://itnext.io/stop-shuffling-with-sort-math-random-0-5-d5e6293c1f0c */
    
    options.sort(function()
    { 
        return Math.random() - 0.5; 
    });
    
    for(let i = 0; i < 4; i++)
    {
        document.getElementById("choice" + i).innerText = options[i];
        document.getElementById("choice" + i).style.backgroundColor = "#D2691E";
    }
}

/*Whatever button is clicked, the text within is given to the variable chosen name, in order for it to be used later to check whether the user is correct*/

function selectChoice(clickedButton)
{
    ChosenName = clickedButton.innerText;

    for(let i = 0; i < 4; i++)
    {
        document.getElementById("choice" + i).style.backgroundColor = "#D2691E";
    }
    
    clickedButton.style.backgroundColor = "#5C2E0E";

}

/*We use if statements to check whether the chosen name has been picked, whether its correct, incorrect, or the question count is above or below 6 in order for the application to know whether the game should end or another round should occur*/

function checkAnswer()
{
    if(GameOver || HasSubmitted) return;
    
    if(ChosenName == "")
    {
        document.getElementById("successful").innerText = "Pick an option first!";
        return;
    }

    HasSubmitted = true;
    questionCount++;

    if(ChosenName == currentAthlete.name)
    {
        CanDraft = true;
        document.getElementById("successful").innerText = "That's Correct! Now Click Draft or Skip (" + getRightPlayers.length + " /3 drafted)"; 

    } else 
    {
        timeRem = timeRem - 5;
        if(timeRem < 0)
        {
            timeRem = 0;
        }
        
        document.getElementById("numtime").innerHTML = timeRem;
        document.getElementById("successful").innerText = "That's Incorrect (-5s)... it was " + currentAthlete.name + "(Question " + questionCount + " of  6)";
        if(timeRem <= 0)
        {
            clearInterval(timerInterval);
            document.getElementById("timer").innerHTML = "The time has ended!";
            EndGame();
            
            return;
        }
            
/*After an incorrect guess, it pauses for a duration for two seconds before loading the new round or ending the game. From - https://www.w3schools.com/jsref/met_win_settimeout.asp*/
        
        setTimeout(function() 
        {
            if(questionCount < 6)
            {
                newRound();
            } else 
            {
                EndGame();
            }
        },2000);
    }
}

/*Every time the draft button is clicked, we insert the score attribute of the athlete in a new array, and we insert their name in the drafted list for it to be displayed. We call another setTimeout function which checks if 3 players have been drafted or if the question count has exceeded 6 in order to know whether to end the game or start a new round*/

function draftPlayer()
{
    if(!CanDraft || GameOver) return;
    
    CanDraft = false;
    getRightPlayers.push(currentAthlete.Score);
    document.getElementById("draftedList").innerHTML += "<li>" + currentAthlete.name + "</li>";
    UpdateScore();
    document.getElementById("successful").innerText = "Drafted " + currentAthlete.name;

    setTimeout(function() 
    {
        if(getRightPlayers.length >= 3 || questionCount >= 6)
        {
            EndGame();
        } else
        {
            newRound();
        }
    }, 2000);
}

/*calls the same setTimeout function as draft player but doesnt check how many players has been drafted and displays the skipped player*/

function skipPlayer()
{
    if(!CanDraft || GameOver) return;
    
    CanDraft = false;
    document.getElementById("successful").innerText = "Skipped " + currentAthlete.name;

    setTimeout(function() 
    {
        if(questionCount < 6)
        {
            newRound();
        } else
        {
            EndGame();
        }
    }, 2000);
}

/*Sets the GameOver boolean to true, stops the timer, and calls the calculateSCore function with a divisor of 3, in order to punish unfilled draft slots. It also opens the Game Over Modal.*/

function EndGame()
{
    GameOver = true;
    clearInterval(timerInterval);
    let FinalScore = calculateScore(getRightPlayers, 3);
    
    /*we use a modal pop up in order to display the users information about their gameplay after the game has ended*/
    
    document.getElementById("successful").innerText = "Game Over! You Drafted " + getRightPlayers.length + "/3 players. Score: " + FinalScore;
    document.getElementById("modalSummary").innerText = "You drafted " + getRightPlayers.length + "/3 players!";
    document.getElementById("modalFinalScore").innerText = FinalScore;
    document.getElementById("gameOverModal").style.display = "flex";
    
}

/*Updates the drafted count and calls calculateScore but with a divisor of the number of drafted players in order to show a live average for the user*/

function UpdateScore()
{
    document.getElementById("draftCount").innerText = getRightPlayers.length;
    let avg = calculateScore(getRightPlayers, getRightPlayers.length)
    document.getElementById("liveAVGscore").innerText = avg;
}

/*set in the modal pop up, when the user selects this button it resets all the values much like the function startTimer, since it is being called.*/

function playAgain() 
{
    document.getElementById("gameOverModal").style.display = "none";
    GameOver = false;
    UsedAthletes = [];
    getRightPlayers = [];
    questionCount = 0;
    document.getElementById("draftedList").innerHTML = "";
    UpdateScore();
    startTimer();
}

/*Resets all variables back to its default state and returns to the start screen.*/

function quitGame()
{
    document.getElementById("gameOverModal").style.display = "none";
    GameOver = false;
    UsedAthletes = [];
    getRightPlayers = [];
    questionCount = 0;
    document.getElementById("draftedList").innerHTML = "";
    document.getElementById("questionNum").innerText = "1";
    UpdateScore();
    
    
    document.getElementById("clue1").innerText = "Clue 1:";
    document.getElementById("clue2").innerText = "Clue 2:";
    document.getElementById("clue3").innerText = "Clue 3:";
    document.getElementById("successful").innerText = "";
    document.getElementById("intro").innerHTML = "";
    document.getElementById("timer").innerHTML = 'Time left: <span id = "numtime">90</span>s';

    for(let i = 0; i < 4; i++)
    {
        document.getElementById("choice" + i).innerText = "Option " + (i + 1);
        document.getElementById("choice" + i).style.backgroundColor = "#D2691E";
    }
    
    document.getElementById("actualGame").style.display = "none";
    document.getElementById("homeScreen").style.display = "block";
    
}

/*Takes an array of player scores and a divisor as parameters, loops through the array to total the scores, and uses an if-else statementto return the score or a zero.*/

function calculateScore(PlayerScores, divisor)
{
    let total = 0;
    
    for(let i = 0; i < PlayerScores.length; i++)
    {
        total += PlayerScores[i];
    }
    
    if(PlayerScores.length > 0)
    {
        
/*In order to round to the nearest decimal point, to not have large values for the answer, used the toFixed method to round to the first decimal point, from - https://www.w3schools.com/jsref/jsref_tofixed.asp */
        
        return (total / divisor).toFixed(1);
    } else
    {
        return 0;
    }
}

/*It toggles the game instructions on the start screen when the directions button is clicked.*/

function turnOnDirections()
{
    let IntroText = document.getElementById("intro");
    if(IntroText.innerHTML == "")
    { 
        IntroText.innerHTML = '1. Click the Start Timer button to begin the round.<br><br>2. Analyze the clues and decide which of the 4 choices the player is.<br><br>3. After clicking the submit button, if correct decide whether to add the player to your team of 3 using the draft button or skip them.<br><br>4. View your final score after the time runs out or you finish drafting.<br><br> Then play again and try to IMPROVE!'
    } else
    {
        IntroText.innerHTML = "";
    }
}
    
    
    
            
            
    
    
                
                
    
        
            

