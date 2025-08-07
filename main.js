//SOLUTION #1, array of arrays (NPM TEST - checks good 20250806)
/*
var planets = [ //array of arrays
        ['Pluto', 0.06], 
        ['Neptune', 1.148], 
        ['Uranus', 0.917], 
        ['Saturn', 1.139], 
        ['Jupiter', 2.640], 
        ['Mars', 0.3895], 
        ['Moon', 0.1655], 
        ['Earth', 1], 
        ['Venus', 0.9032], 
        ['Mercury', 0.377], 
        ['Sun', 27.9] 
    ];

var planetSelect = document.getElementById("planets"); //target element from HTML

planets.forEach((planet) => {                         //forEach adding option info
    var option = document.createElement("option");
    option.value = planet[0];                  //option value for calculation
    option.textContent = planet[0];               //option text for display
    planetSelect.appendChild(option);               //adds dropdown
}); 

function calculateWeight(userWeight, planetName) { //calc astroweight (parameters weight & planetName)
    for (var i = 0; i < planets.length; i++) { //for loop, iteration
        if (planetName == planets[i][0]) {    //if equal to first index
            var gravity = planets[i][1];      //gravity equals second index
            //var result = weight * gravity;    //final astroweight
            var result = userWeight * planets[i][1];
            return result;
        };
    };
};

function handleClickEvent(e) {
    var userWeight = document.getElementById("user-weight").value;
    var planetSelect = document.getElementById("planets").value;
    var output = document.getElementById("output");
    var result = calculateWeight(userWeight, planetSelect).toFixed(2);
    console.log(result);
    output.textContent = `If you were on ${planetSelect}, you would weigh ${result}lbs!`;
}
document.getElementById('calculate-button').onclick = handleClickEvent;
*/

//SOLUTION #2, object array (NPM TEST - checks good 20250807)
var planets = [
    { name: 'Pluto', gravity: 0.06 },
    { name: 'Neptune', gravity: 1.148 },
    { name: 'Uranus', gravity: 0.917 },
    { name: 'Saturn', gravity: 1.139 },
    { name: 'Jupiter', gravity: 2.640 },
    { name: 'Mars', gravity: 0.3895 },
    { name: 'Moon', gravity: 0.1655 },
    { name: 'Earth', gravity: 1 },
    { name: 'Venus', gravity: 0.9032 },
    { name: 'Mercury', gravity: 0.377 },
    { name: 'Sun', gravity: 27.9 }
];

var planetSelect = document.getElementById("planets");  //html planets

planets.forEach((planet) => {                           //creates <option> element, dropdown
    var option = document.createElement("option");
    option.value = planet.name;
    option.textContent = planet.name;
    planetSelect.appendChild(option);
});

function calculateWeight(userWeight, planetName) {      //userWeight=input & planetName=dropdown
    var planet = planets.find(p => p.name === planetName); //find/match names
    if (!planet || isNaN(userWeight)) {
        return '';
    }
    return (userWeight * planet.gravity).toFixed(2);    //error, set to 2 decimal places
}

function handleClickEvent(e) {
    var userWeight = parseFloat(document.getElementById("user-weight").value);  //html input
    var planetName = document.getElementById("planets").value;                  //dropdown selection
    var output = document.getElementById("output");                             //display <p> id=output

    var result = calculateWeight(userWeight, planetName);
    if (result === '') {
        output.textContent = 'Please enter a valid weight and select a planet.';
    } else {
        output.textContent = `If you were on ${planetName}, you would weigh ${result}lbs!`;
    }
}

document.getElementById('calculate-button').onclick = handleClickEvent;

/* NOTES
var planets = [ //array of objects
        { name: 'Pluto', gravity: 0.06}, 
        { name: 'Neptune', gravity: 1.148}, 
        { name: 'Uranus', gravity: 0.917}, 
        { name: 'Saturn', gravity: 1.139}, 
        { name: 'Jupiter', gravity: 2.640}, 
        { name: 'Mars', gravity: 0.3895}, 
        { name: 'Moon', gravity: 0.1655}, 
        { name: 'Earth', gravity: 1}, 
        { name: 'Venus', gravity: 0.9032}, 
        { name: 'Mercury', gravity: 0.377}, 
        { name: 'Sun', gravity: 27.9} 
    ];

var planetSelect = document.getElementById("planets"); // HTML select id planets, options planet names

planets.forEach((planet) => {                         //forEach adding option info
    var option = document.createElement("option");  //creates dropdown
    option.value = planet.name;                     //option value for calculation
    option.textContent = planet.name;               //option text for display or option.innerHTML
    planetSelect.appendChild(option);               //adds option dropdown
}); 

function calculateWeight(userWeight, planets) { //error returns OBJ OBJ...
    return planets.map(planet => { //new obj arr with name&gravity
        return {
            planetSelect: planet.name,
            newWeight: (userWeight * planet.gravity).toFixed(2)
        };
    });
}

//function calculateWeight(userWeight, gravity) { //returns NaN
//    return (userWeight * gravity).toFixed(2);
//}

function calculateWeight(userWeight, planetName) { //calc astroweight (parameters weight & planetName)
    for (var i = 0; i < planets.length; i++) { //for loop, iteration
        if (planetName == planets.name) {    //if equal to first index
            var gravity = planets.gravity;      //gravity equals second index
            //var result = weight * gravity;    //final astroweight
            var result = userWeight * planets.gravity;
            return result; //returns NaN
        };
    };
};

function calculateWeight(userWeight, planetName) {
    var planet = planets.find(p => p.name === planetName);
    if (!planet || isNaN(userWeight)) {
        return '';
    }
    return (userWeight * planet.gravity).toFixed(2);
}

function calculateWeight(userWeight, planetName) {
    var planets = planets.find(p => p.name === planetName); //error on find "var planets" minus "s"
//    var planetSelect = document.getElementById("planets").value;
//        if (planetName == planets.name) {
//            var gravity = planets.gravity;
    if (!planet || isNaN(userWeight)) {
        return '';
    }
    return (userWeight * planet.gravity).toFixed(2);
}

function handleClickEvent(e) {  //function onclick calculate with e=event object
    //var userWeight = document.getElementById("user-weight").value;
    var userWeight = parseFloat(document.getElementById("user-weight").value); //parseFloat suspect entered string NaN
    var planetName = document.getElementById("planets").value; //returns planet name from select&options
    var output = document.getElementById("output"); //output to <p> id=output
  
     var result = calculateWeight(userWeight, planetName);//NEW RESULT = NaN weight
    output.textContent = `If you were on ${planetSelect}, you would weigh ${result}lbs!`;
}

document.getElementById('calculate-button').onclick = handleClickEvent; //button event listener


/*
//PLANETS ARRAY, planet name and planet gravity
//nestedArray, Pluto weight reference is [0][1] array first index, second subindex, 0.06 element data
//declaration, var-const-let, var funct/glob scoped, const/let block scoped, var/let reassignment, const perm, var hoised, let/const hoisted/not initialized
//var select = documents.getElementById("planets");
//current nestedArray, too problematic, changed to easier reference array
var planets = [ //array of arrays
        ['Pluto', 0.06], 
        ['Neptune', 1.148], 
        ['Uranus', 0.917], 
        ['Saturn', 1.139], 
        ['Jupiter', 2.640], 
        ['Mars', 0.3895], 
        ['Moon', 0.1655], 
        ['Earth', 1], 
        ['Venus', 0.9032], 
        ['Mercury', 0.377], 
        ['Sun', 27.9] 
    ];
 
var planets = [ //array of objects
        { name: 'Pluto', gravity: 0.06}, 
        { name: 'Neptune', gravity: 1.148}, 
        { name: 'Uranus', gravity: 0.917}, 
        { name: 'Saturn', gravity: 1.139}, 
        { name: 'Jupiter', gravity: 2.640}, 
        { name: 'Mars', gravity: 0.3895}, 
        { name: 'Moon', gravity: 0.1655}, 
        { name: 'Earth', gravity: 1}, 
        { name: 'Venus', gravity: 0.9032}, 
        { name: 'Mercury', gravity: 0.377}, 
        { name: 'Sun', gravity: 27.9} 
    ];

//FOR EACH
var planetSelect = document.getElementById("planets"); //target element from HTML

planets.forEach((planet) => {                         //forEach adding option info
    var option = document.createElement("option");
    option.value = planet[0];                  //option value for calculation
    option.textContent = planet[0];               //option text for display
    planetSelect.appendChild(option);               //adds dropdown
});

for (var i = 0; i < planets.length; i++) {
    var option = document.createElement("option"); //options declared & created
    option.innerHTML = planets[i][0];              //planet is index i and subindex 0
    option.value = planets[i][0];                  //options to correct nextedArray
    select.appendChild(option);
};
planets.forEach(function(element) {
    var arrayElements = document.createElement('option'); //HTML options dropdown selection
    arrayElements.innerHTML = element[0]; //replace HTML content with element
    document.getElementByID("planets").appendChild(arrayElements); //find HTML content with id and add childNode as last child of element
}); 

//FUNCTION CALCULATE, determine astroweight formula
function calculateWeight(userWeight, planetName) { //HTML user weight & dropdown select value & text
    //var userWeight = parseFloat(document.getElementById("user-weight").value);
    //var gravity = parseFloat(planetSelect.value);
   var gravity = planet.planetName; 
    var result = userWeight * gravity;
    //document.getElementById("output").textContent = `If you were on ${planet.name}, you would weigh ${result}lbs!`;
};

function calculateWeight(userWeight, planetName) { //calc astroweight (parameters weight & planetName)
    for (var i = 0; i < planets.length; i++) { //for loop, iteration
        if (planetName == planets[i][0]) {    //if equal to first index
            var gravity = planets[i][1];      //gravity equals second index
            //var result = weight * gravity;    //final astroweight
            var result = userWeight * planets[i][1];
            return result;
        };
    };
};

//FUNCTION CLICK EVENT, declare variables, display results
function handleClickEvent(e) {
    var userWeight = document.getElementById("user-weight").value;
    var planetSelect = document.getElementById("planets").value;
    var output = document.getElementById("output");
    var result = calculateWeight(userWeight, planetSelect);
    console.log(result);
    output.textContent = `If you were on ${planetSelect}, you would weigh ${result}lbs!`;
}
document.getElementById('calculate-button').onclick = handleClickEvent;
//document.getElementById('calculate-button').addEventListener("click" handleClickEvent);
//document.querySelector('calculate-button').onclick = handleClickEvent;


    //var userWeight = document.getElementById('user-weight').value; //user input
    //var planetName = planets[select.selectedIndex][0];
    //var planetName = document.getElementById('planets').value; //selected dropdown
    //var result = calculateWeight(userWeight, planetName); //function calculate

    //var paragraphElement = document.getElementById("output");
    //paragraphElement.textContent = "If you were on " + planetName + ", you would weigh " + result + "lbs!"
    //paragraphElement.innerHTML = "If you were on " + planetName + ", you would weigh " + result + "lbs!"

    //var planetNameElement = document.createElement("planetName");
    //document.body.appendChild(planetNameElement);
    //var resultElement = document.createElement("result");
    //document.body.appendChild(resultElement);
    //var outputElement = document.createElement("output");
    //document.body.createElement('output').innerHTML = "If you were on " + planetName + ", you would weigh " + result + "lbs!"

    //document.createElement('output').innerHTML = "If you were on " + planetName + ", you would weigh " + result + "lbs!"
    //document.getElementById('output').innerHTML = "If you were on " + planetName + ", you would weigh " + result + "lbs!"
//}

//SET, #calculate-button element onclick method to function handleClickEvent
//document.getElementByID('calculate-button').onclick = handleClickEvent; 
//document.querySelector('#calculate-button').onclick = handleClickEvent;
*/

//END WEB102 ASTROWEIGHT CALCULATOR