var questions = [];
var i = 0;
var count = 0;
var score = 0;
var Ansgiven = []; // Store answers given by the user
var previousQuestionIndex = null; // Track the previously displayed question
var topicName = ''; // Variable to store the topic name
const submitSound =document.getElementById("submit-sound");

const uniqueKey = "Determine The Theme of A Short Story";

// Helper function to save data in local storage under the unique key
function saveToLocalStorage(key, value) {
  let storageData = JSON.parse(localStorage.getItem(uniqueKey)) || {};
  storageData[key] = value;
  localStorage.setItem(uniqueKey, JSON.stringify(storageData));
}

// Helper function to get data from local storage under the unique key
function getFromLocalStorage(key) {
  let storageData = JSON.parse(localStorage.getItem(uniqueKey)) || {};
  return storageData[key];
}


// Fetch the questions from the JSON file
fetch('questions.json')
  .then(response => response.json())
  .then(data => {
    // Get the selected topic from the URL
    const urlParams = new URLSearchParams(window.location.search);
    topicName = urlParams.get('topic'); // Store topic name for later use

    // Find the questions for the selected topic
    const selectedTopic = data.topics.find(t => t.heading === topicName);

    if (selectedTopic) {
      questions = selectedTopic.questions; // Access the questions array for the selected topic
      count = questions.length;

      // // Store total number of questions in localStorage
      // localStorage.setItem(topicName + '_totalQuestions', count);

      // Store total number of questions in localStorage
      saveToLocalStorage(topicName + '_totalQuestions', count);

      // Load the heading from the selected topic
      document.getElementById('heading').innerText = topicName || 'PS'; // Set default heading if not provided
      loadButtons();
      loadQuestion(i);

      // Store topics in local storage for the results page
      const topics = JSON.parse(localStorage.getItem('topics')) || [];
      if (!topics.find(t => t.heading === topicName)) {
        topics.push(selectedTopic);
        // localStorage.setItem('topics', JSON.stringify(topics));
        saveToLocalStorage('topics', topics);

      }
    } else {
      document.getElementById('heading').innerText = 'Topic not found';
      document.getElementById('buttonContainer').innerHTML = 'No questions available for this topic.';
    }
  });

function loadButtons() {
  var buttonContainer = document.getElementById("buttonContainer");
  buttonContainer.innerHTML = ""; // Clear previous buttons
  for (var j = 0; j < questions.length; j++) {
    var btn = document.createElement("button");
    btn.className = "btn btn-default smallbtn";
    btn.innerHTML = "Q" + (j + 1);
    btn.setAttribute("onclick", "abc(" + (j + 1) + ")");

    // // Check if the topic has been completed and disable the button if necessary
    // if (localStorage.getItem(topicName + '_completed')) {
    //   btn.classList.add("disabled-btn");
    //   btn.disabled = true;
    // }

       // Check if the topic has been completed and disable the button if necessary
       if (getFromLocalStorage(topicName + '_completed')) {
        btn.classList.add("disabled-btn");
        btn.disabled = true;
      }

    buttonContainer.appendChild(btn);
  }
  // Highlight the button for the current question
  highlightButton(i);
  // Update button styles based on answered questions
  updateButtonStyles();
}


function playOptionSound(option) {
  // Create a new Audio object with the sound file URL
  var sound = new Audio(option);
  
  // Play the sound
  sound.play();
}


function loadQuestion(index) {
  var randomQuestion = questions[index];

  // Set image source to either the provided image or the default image
  // var imageElement = document.getElementById("math_ques");
  // imageElement.src = randomQuestion.image || "./assests/images/dummy-img.png";

  // document.getElementById("numdiv").innerHTML = randomQuestion.questionNo;
  document.getElementById("question").innerHTML = randomQuestion.question;
  document.getElementById("options").innerHTML = "";

  // Check if there is a sound associated with the question
  if (randomQuestion.questionSound) {
    var soundButton = document.createElement("button");
    soundButton.className = "btn btn-sound";
    soundButton.innerText = "Play Sound";
    soundButton.onclick = function () {
      var sound = new Audio(randomQuestion.questionSound);
      sound.play();
    };
    document.getElementById("question").appendChild(soundButton);
  }

  randomQuestion.options.forEach(function (option, idx) {
    var li = document.createElement("li");

    // Check if the option is a sound file (.mp3)
    if (option.endsWith('.mp3')) {
      // Get the label for the option
      var optionLabel = getOptionLabel(option);

      li.innerHTML = '<input type="radio" name="answer" value="' + idx + '" onchange="handleAnswerChange()"> ' +
                     '<button class="btn btn-sound" onclick="playOptionSound(\'' + option + '\')"> ' + optionLabel + '</button>';
    } else {
      li.innerHTML = '<input type="radio" name="answer" value="' + idx + '" onchange="handleAnswerChange()"> ' + option;
    }

    document.getElementById("options").appendChild(li);
  });

  // Load the previously selected answer if available
  var previouslySelected = Ansgiven[index];
  if (previouslySelected !== null && previouslySelected !== undefined) {
    document.querySelector('input[name="answer"][value="' + previouslySelected + '"]').checked = true;
  }

  // Remove highlight from the previously displayed question
  if (previousQuestionIndex !== null) {
    document.getElementById("question").classList.remove("highlight");
  }

  // Highlight the current question
  document.getElementById("question").classList.add("highlight");

  // Save the current question index
  previousQuestionIndex = index;

  // Update button visibility based on whether an answer is selected
  updateButtonVisibility();
  // Highlight the button for the current question
  highlightButton(index);
  // Update button styles
  updateButtonStyles();

  // Update the Next button or Submit Answers button
  updateButtonText();

  // Dynamically load the appropriate story in the modal
  loadStoryForQuestion(randomQuestion.questionNo);
}

// Function to load story for the current question number
function loadStoryForQuestion(questionNo) {
  const modalBody = document.querySelector(".modal-body p");
  const modalTitle = document.querySelector(".modal-title");

  
     modalTitle.textContent = "The Open Boat - by Stephen Crane";
     modalBody.innerHTML = `
       <p>None of them could look far across the sea. The horizon was hidden by great gray waves, lifting themselves with slow strength, each rising like a wall before crashing into valleys that seemed bottomless. The men in the boat knew little of where they were; their world narrowed to the frail craft, the hostile water, and the low sky.

<br><br>The dinghy itself was scarcely large enough to hold them. It rocked uneasily, each shift threatening to spill them into the ocean. The oarsman, at the oars, pulled with a tireless rhythm. His strokes were even, deliberate, though his arms ached. Beside him sat the correspondent, who sometimes took his turn at rowing, sharing in the silent labour. The captain, injured and weak, lay in the stern, his voice low yet steady, guiding their efforts. The cook bailed water with an iron pot, working steadily so the boat would not sink beneath them.

<br><br>No man spoke of it, but each understood that their chances were slim. The shore was somewhere beyond the endless waves, but how distant, none could say. They rowed because to stop would be to surrender, and no man was yet willing to yield to the sea.

<br><br>Hour followed hour. The light shifted, casting silver along the crests and then fading to a dusky gloom. At times, the men exchanged brief remarks—words about food, rescue, or the look of the coastline glimpsed in the distance—but these words were more to keep courage alive than to pass knowledge. In truth, they knew little, and the sea mocked them with its shifting face.

<br><br>They discovered a current pulling them southward, and though land appeared at moments, the breakers near the coast were furious. To attempt landing there would mean certain destruction, for the dinghy would be hurled against the rocks. So they waited, hungry and weary, trusting that their endurance might grant them another chance.

<br><br>During the long night the correspondent and the oarsman rowed in turns, their arms moving as though mechanical. The stars wheeled overhead, cold and indifferent. The captain, propped in the stern, kept his eyes fixed on the dark horizon, his quiet presence giving the men direction though his body failed him. The cook slumped in exhaustion yet kept his pot ready, always vigilant against the leaking water.

<br><br>At dawn, the men saw the land again. A lighthouse stood on the coast, distant yet visible, and with it came a surge of hope. But as the day lengthened, no help arrived. The figures on the shore were too far to understand the peril; they might have taken the boat for a mere fishing craft. The men cursed quietly, though not with anger at the watchers. It was the sea itself they despised, the vast force that mocked their efforts and their weakness.

<br><br>As the second night approached, fatigue weighed heavily upon them. Yet in their weariness, the men discovered a strange companionship. Each knew the thoughts of the others without words: the nearness of death, the longing for rest, the stubborn refusal to abandon hope. In those hours, the correspondent felt the weight of a truth pressing upon him—that nature does not concern itself with the lives of men. It is vast, unconcerned, neither cruel nor kind, and man must face it with his own strength alone.

<br><br>When morning came again, the men realised they could endure no longer. The breakers near shore, though terrifying, offered the only path to land. They agreed to risk it. The captain gave quiet instructions; the oarsman and correspondent rowed with every last reserve of power; the cook clutched the boat’s side, his eyes wide with fear.

<br><br>The dinghy struck the surf and capsized. The men were thrown into the cold, violent water. Each struggled desperately, fighting the waves. The correspondent, battered and choking, caught sight of the oarsman swimming strongly ahead. He envied that strength even as he battled toward the beach.

<br><br>At last, with lungs burning and limbs heavy, the correspondent felt the sand beneath him. He crawled forward, gasping, until strong hands from the shore pulled him to safety. The cook and the captain were rescued as well, half-drowned but alive. But the oarsman, who had rowed the hardest, who had been most steadfast in labour, was found face down upon the sand, dead.

<br><br>When night fell, the survivors lay upon the shore, listening to the roar of the waves. The sea still thundered, indifferent to their struggle. They had fought, suffered, and endured, and though they lived, they understood its lesson: that nature is vast and unconcerned, and that in its presence man’s only dignity is courage and fellowship.
</p>
     `;
  } 


 // Helper function to capitalize the first letter of a string
 function capitalizeFirstLetter(string) {
   return string.charAt(0).toUpperCase() + string.slice(1);
 }
function capitalizeFirstLetter(string) {
  return string.charAt(0) + string.slice(1);
}


function getOptionLabel(option) {
  if (option.endsWith('.mp3')) {
    var label = option.split('/').pop().replace('.mp3', '');
    return capitalizeFirstLetter(label);
  }
  return option;
}


function handleAnswerChange() {
  // Show the Submit Answer button and hide the Next button when an answer is selected
  document.getElementById("subbtn").style.display = "inline-block";
  document.getElementById("nextbtn").style.display = "none";
}

function newques() {
  // Save the answer for the current question
  saveCurrentAnswer();

  if (i === count - 1) {
    document.getElementById("questiondiv").style.textAlign = "center";
    
    // Display results
    displayResults();    
  
    // Hide buttonContainer
    document.getElementById("buttonContainer").style.display = "none";

// // window.location.href = "./graph.html";

  } else {
    // Move to the next question
    i++;
    loadQuestion(i);
    document.getElementById("result").innerHTML = "";
    document.getElementById("subbtn").style.display = "inline-block";
    document.getElementById("nextbtn").style.display = "none";
    
    // Update button visibility and styles
    updateButtonVisibility();
    updateButtonStyles();
  }
}


// Save the answer for the current question
function saveCurrentAnswer() {
  var selectedAnswer = document.querySelector('input[name="answer"]:checked');
  if (selectedAnswer) {
    Ansgiven[i] = parseInt(selectedAnswer.value); // Store answer as an index
  } else {
    Ansgiven[i] = null; // Mark as not answered
  }
  console.log("score", score);
  saveToLocalStorage('Ansgiven', Ansgiven); // Save the updated answers array to local storage

}
function getOptionLabel(option) {
  if (option.endsWith('.mp3')) {
    var label = option.split('/').pop().replace('.mp3', '');
    document.querySelectorAll('.menu li').forEach(function(item) {
      item.style.marginBottom = '0';
    });
    return capitalizeFirstLetter(label);
  }
  return option;
}

// function displayResults() {
//   window.location.href = "./graph.html";

//   score = Ansgiven.reduce((total, answer, index) => {
//     return answer === questions[index].answer ? total + 1 : total;
//   }, 0);

//   saveToLocalStorage(topicName + '_score', score);
//   saveToLocalStorage(topicName + '_completed', 'true'); // Mark topic as completed

//   var percentage = (score / count) * 100;
//   var progressBarColor = "";
//   var feedbackMessage = "";

//   var home = "<a href='./graph.html'><b class='btn btn-success next-btn-progress'>Click here to View Report</b></a><br>";
//   var content = home;
//   saveToLocalStorage(topicName + '_results_content', content);

//   var questionsPerPage = 8;
//   var numberOfPages = Math.ceil(questions.length / questionsPerPage);
//   var questionContent = "";
//   var paginationControls = "";

//   for (var page = 0; page < numberOfPages; page++) {
//     var start = page * questionsPerPage;
//     var end = Math.min(start + questionsPerPage, questions.length);
//     var pageDiv = "<div class='question-page' style='display: " + (page === 0 ? "block" : "none") + ";'><h2>Page " + (page + 1) + "</h2>";

//     for (var j = start; j < end; j++) {
//       var quesgroup = questions[j];
//       var ques = quesgroup.question;
//       var ans = getOptionLabel(quesgroup.options[quesgroup.answer]); // Convert the correct answer
//       var given = Ansgiven[j] !== undefined ? (Ansgiven[j] !== null ? getOptionLabel(quesgroup.options[Ansgiven[j]]) : "Not Answered") : "Not Answered"; // Convert the given answer

//       var num = j + 1;
//       pageDiv += "Q." + num + " " + ques + "<br>" + "Correct Answer: " + ans + "<br>" + "Answer Given: " + given + "<br><br>";
//     }

//     pageDiv += "</div>";
//     questionContent += pageDiv;
//   }

//   paginationControls = "<div class='pagination-controls' style='text-align: center; margin-top: 20px;'>";
//   for (var page = 0; page < numberOfPages; page++) {
//     paginationControls += "<button class='btn btn-default' onclick='showPage(" + page + ")'>" + (page + 1) + "</button> ";
//   }
//   paginationControls += "</div>";

//   saveToLocalStorage(topicName + '_question_content', questionContent);

//   document.getElementById("picdiv").innerHTML = "";
//   document.getElementById("picdiv").style.display = "none";
//   document.getElementById("questiondiv").style.display = "none";
//   document.getElementById("nextbtn").style.textAlign = "center";

//   confetti({
//     particleCount: 200,
//     spread: 70,
//     origin: { y: 0.6 }
//   });

//   var sound = new Audio('./assests/sounds/well-done.mp3'); // Update with the correct path to your sound file
//   sound.play();
// }

function displayResults() {
  // Navigate to the report page if needed
  window.location.href = "./graph.html";

  score = Ansgiven.reduce((total, answer, index) => {
    return answer === questions[index].answer ? total + 1 : total;
  }, 0);

  saveToLocalStorage(topicName + '_score', score);
  saveToLocalStorage(topicName + '_completed', 'true'); // Mark topic as completed

  var percentage = (score / count) * 100;

  var questionsPerPage = 3; // Number of questions per page
  var numberOfPages = Math.ceil(questions.length / questionsPerPage);
  var questionContent = "";

  // Generate question and answer content with styling
  for (var page = 0; page < numberOfPages; page++) {
    var start = page * questionsPerPage;
    var end = Math.min(start + questionsPerPage, questions.length);
    var pageDiv = "<div class='question-page' style='display: " + (page === 0 ? "block" : "none") + ";'><h2>Page " + (page + 1) + "</h2>";

    for (var j = start; j < end; j++) {
      var quesgroup = questions[j];
      var ques = quesgroup.question;
      var correctAnswer = getOptionLabel(quesgroup.options[quesgroup.answer]); // Convert the correct answer
      var givenAnswer =
        Ansgiven[j] !== undefined
          ? Ansgiven[j] !== null
            ? getOptionLabel(quesgroup.options[Ansgiven[j]])
            : "Not Answered"
          : "Not Answered";

      // Style the given answer based on its correctness
      var givenAnswerStyle =
        Ansgiven[j] === null || Ansgiven[j] !== quesgroup.answer
          ? "color: red;" // Incorrect or not answered
          : "color: green;"; // Correct

      var num = j + 1;
      pageDiv +=
        "Q." +
        num +
        " " +
        ques +
        "<br>" +
        "Correct Answer: " +
        correctAnswer +
        "<br>" +
        '<span style="' +
        givenAnswerStyle +
        '">Answer Given: ' +
        givenAnswer +
        "</span><br><br>";
    }

    pageDiv += "</div>";
    questionContent += pageDiv;
  }

  // Pagination controls
  var paginationControls = "<div class='pagination-controls' style='text-align: center; margin-top: 20px;'>";
  for (var page = 0; page < numberOfPages; page++) {
    paginationControls +=
      "<button class='btn btn-default' onclick='showPage(" +
      page +
      ")'>" +
      (page + 1) +
      "</button> ";
  }
  paginationControls += "</div>";

  saveToLocalStorage(topicName + '_question_content', questionContent);

  document.getElementById("picdiv").innerHTML = "";
  document.getElementById("picdiv").style.display = "none";
  document.getElementById("questiondiv").style.display = "none";
  document.getElementById("nextbtn").style.textAlign = "center";

  confetti({
    particleCount: 200,
    spread: 70,
    origin: { y: 0.6 },
  });

  var sound = new Audio("./assests/sounds/well-done.mp3"); // Update with the correct path to your sound file
  sound.play();
}




function showPage(page) {
  var pages = document.querySelectorAll('.question-page');
  pages.forEach((p, index) => {
    p.style.display = index === page ? 'block' : 'none';
  });
}

function checkAnswer() {
  submitSound.play();

  saveCurrentAnswer();
  document.getElementById("subbtn").style.display = "none";
  document.getElementById("nextbtn").style.display = "inline-block";
}

function abc(x) {
  // Save the current answer before changing questions
  saveCurrentAnswer();
  i = x - 1;
  loadQuestion(i);
  document.getElementById("result").innerHTML = "";
  document.getElementById("subbtn").style.display = "inline-block";
  document.getElementById("nextbtn").style.display = "none";

  // Update button styles and visibility
  highlightButton(i);
  updateButtonStyles();
}

function updateButtonVisibility() {
  var selectedAnswer = document.querySelector('input[name="answer"]:checked');
  if (selectedAnswer) {
    document.getElementById("subbtn").style.display = "inline-block";
    document.getElementById("nextbtn").style.display = "none";
  } else {
    document.getElementById("subbtn").style.display = "none";
    document.getElementById("nextbtn").style.display = "none";
  }
}

function highlightButton(index) {
  var buttonContainer = document.getElementById("buttonContainer");
  var buttons = buttonContainer.getElementsByTagName("button");

  // Remove highlight from all buttons
  for (var j = 0; j < buttons.length; j++) {
    buttons[j].classList.remove("highlighted-btn");
  }

  // Add highlight to the current button
  if (index >= 0 && index < buttons.length) {
    buttons[index].classList.add("highlighted-btn");
  }
}

function updateButtonStyles() {
  var buttonContainer = document.getElementById("buttonContainer");
  
  if (buttonContainer) {
    var buttons = buttonContainer.getElementsByTagName("button");

    // Remove "answered-btn" class from all buttons
    for (var j = 0; j < buttons.length; j++) {
      buttons[j].classList.remove("answered-btn");
    }

    // Add "answered-btn" class to the button for the answered questions
    Ansgiven.forEach((answer, index) => {
      if (answer !== null && index >= 0 && index < buttons.length) {
        buttons[index].classList.add("answered-btn");
      }
    });
  } else {
    console.error("Button container not found");
  }
}


function updateButtonText() {
  var nextButton = document.getElementById("nextbtn");
  if (i === count - 1) {
    nextButton.innerHTML = "FINISH TEST";
    nextButton.onclick = function() {
      newques(); // Calls newques which will hide buttonContainer
    };

  } else {
    nextButton.innerHTML = "Next";
   
  }
}


