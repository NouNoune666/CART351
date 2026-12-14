/* PLEASE DO NOT CHANGE THIS FRAMEWORK ....
the get requests are all implemented and working ... 
so there is no need to alter ANY of the existing code: 
rather you just ADD your own ... */

window.onload = function () {
  document.querySelector("#queryChoice").selectedIndex = 0;
  //create once :)
  let description = document.querySelector("#Ex4_title");
  //array to hold the dataPoints
  let dataPoints = [];

  // /**** GeT THE DATA initially :: default view *******/
  // /*** no need to change this one  **/
  runQueryDefault("onload");

  /***** Get the data from drop down selection ****/
  let querySelectDropDown = document.querySelector("#queryChoice");

  querySelectDropDown.onchange = function () {
    console.log(this.value);
    let copyVal = this.value;
    console.log(copyVal);
    runQuery(copyVal);
  };

  /******************* RUN QUERY***************************  */
  async function runQuery(queryPath) {
    // // //build the url -end point
    const url = `/${queryPath}`;
    try {
      let res = await fetch(url);
      let resJSON = await res.json();
      console.log(resJSON);

      //reset the
      document.querySelector("#childOne").innerHTML = "";
      description.textContent = "";
      document.querySelector("#parent-wrapper").style.background =
        "rgba(51,102,255,.2)";

      switch (queryPath) {
        case "default": {
          displayAsDefault(resJSON);
          break;
        }
        case "one": {
          //sabine done
          displayInCirclularPattern(resJSON);
          break;
        }
        case "two": {
          //sabine done
          displayByGroups(resJSON, "weather", "eventName");
          break;
        }
        /***** TO DO FOR EXERCISE 4 *************************
         ** 1: Once you have implemented the mongodb query in server.py,
         ** you will receive it from the get request (THE FETCH HAS ALREADY BEEN IMPLEMENTED:: SEE ABOVE) 
         ** and will automatically will enter into the correct select case
         **  - based on the value that the user chose from the drop down list...)
         ** You need to design and call a custom display function FOR EACH query that you construct ...
         ** 4 queries - I want 4 UNIQUE display functions - you can use the ones I created
         ** as inspiration ONLY - DO NOT just copy and change colors ... experiment, explore, change ...
         ** you can create your own custom objects - but NO images, video or sound... (will get 0).
         ** bonus: if your visualizations(s) are interactive or animate.
         ****/
        case "three": {
          console.log("three")
          displayAsDefaultThree(resJSON);
          // TODO
          break;
        }
        case "four": {
          console.log("four")
          displayFour(resJSON);
          // TODO
          break;
        }

        case "five": {
          console.log("five")
          displayFive(resJSON)
          // TODO
          break;
        }
        case "six": {
          displaySix(resJSON)
          console.log("six")
          // TODO
          break;
        }
        default: {
          console.log("default case");
          break;
        }
      } //switch
    } catch (err) {
      console.log(err);
    }
  }
  //will make a get request for the data ...

  /******************* RUN DEFAULT QUERY***************************  */
  async function runQueryDefault(queryPath) {
    // // //build the url -end point
    const url = `/${queryPath}`;
    try {
      let res = await fetch(url);
      let resJSON = await res.json();
      console.log(resJSON);
      displayAsDefault(resJSON);
    } catch (err) {
      console.log(err);
    }
  }
  /*******************DISPLAY AS GROUP****************************/

  function displayByGroups(resultObj, propOne, propTwo) {
    dataPoints = [];

    let finalHeight = 0;
    //order by WEATHER and Have the event names as the color  ....

    //set background of parent ... for fun ..
    document.querySelector("#parent-wrapper").style.background =
      "rgba(51, 153, 102,1)";
    description.textContent = "BY WEATHER AND ALSO HAVE EVENT NAMES {COLOR}";
    description.style.color = "rgb(179, 230, 204)";

    let coloredEvents = {};
    let resultSet = resultObj.results;

    //reget
    let possibleEvents = resultObj.events;
    let possibleColors = [
      "rgb(198, 236, 217)",
      "rgb(179, 230, 204)",
      "rgb(159, 223, 190)",
      "rgb(140, 217, 177)",
      "rgb(121, 210, 164)",
      "rgb(102, 204, 151)",
      "rgb(83, 198, 138)",
      "rgb(64, 191, 125)",
      "rgb(255, 204, 179)",
      "rgb(255, 170, 128)",
      "rgb(255, 153, 102)",
      "rgb(255, 136, 77)",
      "rgb(255, 119, 51)",
      "rgb(255, 102, 26)",
      "rgb(255, 85, 0)",
      "rgb(230, 77, 0)",
      "rgb(204, 68, 0)",
    ];

    for (let i = 0; i < possibleColors.length; i++) {
      coloredEvents[possibleEvents[i]] = possibleColors[i];
    }

    let offsetX = 20;
    let offsetY = 150;
    // find the weather of the first one ...
    let currentGroup = resultSet[0][propOne];
    console.log(currentGroup);
    let xPos = offsetX;
    let yPos = offsetY;

    for (let i = 0; i < resultSet.length - 1; i++) {
      dataPoints.push(
        new myDataPoint(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].event_name,
          //map to the EVENT ...
          coloredEvents[resultSet[i].event_name],
          //last parameter is where should this go...
          document.querySelector("#childOne"),
          //which css style///
          "point_two"
        )
      );

      /** check if we have changed group ***/
      if (resultSet[i][propOne] !== currentGroup) {
        //update
        currentGroup = resultSet[i][propOne];
        offsetX += 150;
        offsetY = 150;
        xPos = offsetX;
        yPos = offsetY;
      }
      // if not just keep on....
      else {
        if (i % 10 === 0 && i !== 0) {
          xPos = offsetX;
          yPos = yPos + 15;
        } else {
          xPos = xPos + 15;
        }
      } //end outer else

      dataPoints[i].update(xPos, yPos);
      finalHeight = yPos;
    } //for

    document.querySelector("#childOne").style.height = `${finalHeight + 20}px`;
  } //function

  /*****************DISPLAY IN CIRCUlAR PATTERN:: <ONE>******************************/
  function displayInCirclularPattern(resultOBj) {
    //reset
    dataPoints = [];
    let xPos = 0;
    let yPos = 0;
    //for circle drawing
    let angle = 0;
    let centerX = window.innerWidth / 2;
    let centerY = 350;

    let scalar = 300;
    let yHeight = Math.cos(angle) * scalar + centerY;

    let resultSet = resultOBj.results;
    let coloredMoods = {};

    let possibleMoods = resultOBj.moods;
    let possibleColors = [
      "rgba(0, 64, 255,.5)",
      "rgba(26, 83, 255,.5)",
      "rgba(51, 102, 255,.7)",
      "rgba(51, 102, 255,.4)",
      "rgba(77, 121,255,.6)",
      "rgba(102, 140, 255,.6)",
      "rgba(128, 159, 255,.4)",
      "rgba(153, 179, 255,.3)",
      "rgba(179, 198, 255,.6)",
      "rgba(204, 217, 255,.4)",
    ];

    for (let i = 0; i < possibleMoods.length; i++) {
      coloredMoods[possibleMoods[i]] = possibleColors[i];
    }

    //set background of parent ... for fun ..
    document.querySelector("#parent-wrapper").style.background =
      "rgba(0, 26, 102,1)";
    description.textContent = "BY AFTER MOOD";
    description.style.color = "rgba(0, 64, 255,.5)";

    for (let i = 0; i < resultSet.length - 1; i++) {
      dataPoints.push(
        new myDataPoint(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].event_name,
          //map to the day ...
          coloredMoods[resultSet[i].after_mood],
          //last parameter is where should this go...
          document.querySelector("#childOne"),
          //which css style///
          "point_two"
        )
      );
      /*** circle drawing ***/
      xPos = Math.sin(angle) * scalar + centerX;
      yPos = Math.cos(angle) * scalar + centerY;
      angle += 0.13;

      if (angle > 2 * Math.PI) {
        angle = 0;
        scalar -= 20;
      }
      dataPoints[i].update(xPos, yPos);
    } //for

    document.querySelector("#childOne").style.height = `${yHeight}px`;
  } //function


  /*****************DISPLAY AS DEFAULT GRID :: AT ONLOAD ******************************/
  function displayAsDefault(resultOBj) {
    //dataPoints: will be the number of elements in the resultOBj.results array
    dataPoints = [];

    let xPos = 0;//starting xPos of grid
    let yPos = 0;//starting yPos of grid
    const NUM_COLS = 50;//number of columns in the grid
    const CELL_SIZE = 20; // size of each cell in the grid

    let coloredDays = {};
    let resultSet = resultOBj.results;
    let possibleDays = resultOBj.days;
    /*
    1: get the array of days (the second entry in the resultOBj -returned from the python function (def default()) in server.py
    2: for each possible day (7)  - create a key value pair -> day: color and put in the
    coloredDays object
    */
    console.log(possibleDays);
    //7 days == 7 possible colors
    let possibleColors = [
      "rgb(255, 102, 153)",
      "rgb(255, 77, 136)",
      "rgb(255, 51, 119)",
      "rgb(255, 26, 102)",
      "rgb(255, 0, 85)",
      "rgb(255, 0, 85)",
      "rgb(255, 0, 85)",
    ];

    // go through the array of possibleDays and use the 
    //possibleDays[i] -- key
    //possibleColors[i]-- value

    //ESSENTIALLY:
    /*coloredDays = {
    "Monday":possibleColors[0],
    "Tuesday":possibleColors[1],
    "Wednesday":possibleColors[2],
    "Thursday":possibleColors[3],
    "Friday":possibleColors[4],
    "Saturday":possibleColors[5],
    "Sunday":possibleColors[6]
    }*/
    for (let i = 0; i < possibleDays.length; i++) {
      coloredDays[possibleDays[i]] = possibleColors[i];
    }
    /* for through each result
    1: create a new MyDataPoint object and pass the properties from the db result entry to the object constructor
    2: set the color using the coloredDays object associated with the resultSet[i].day
    3:  put into the dataPoints array.
    **/
    //set background of parent ... for fun ..
    document.querySelector("#parent-wrapper").style.background =
      "rgba(255,0,0,.4)";
    description.textContent = "DEFAULT";
    description.style.color = "rgb(255, 0, 85)";

    //last  element is the helper array...
    for (let i = 0; i < resultSet.length - 1; i++) {
      dataPoints.push(
        new myDataPoint(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].event_name,
          //map to the day ... // so the color here is according to which day the result object contains:
          //i.e. if resultSet[i].day == "Tuesday" then coloredDays["Tuesday"]== possibleColors[1] ==rgb(255, 77, 136)
          coloredDays[resultSet[i].day],
          //last parameter is where should this go...
          document.querySelector("#childOne"),
          //which css style/// -- see the datastuff.css (there are different styles for different shapes)
          "point"
        )
      );

      /*ONCE A data point has been generated for each result element (will be an HTML div set up in myDataPoint.js )
      / but each one will not have a position ... so here we set its position) */
      /** this code is rather brittle - but does the job for now .. draw a grid of data points ..
      //*** drawing a grid ****/
      if (i % NUM_COLS === 0) {
        //reset x and inc y (go to next row)
        xPos = 0;
        yPos += CELL_SIZE;
      } else {
        //just move along in the column
        xPos += CELL_SIZE;
      }
      //update the position of the data point...
      dataPoints[i].update(xPos, yPos);
    } //for
    document.querySelector("#childOne").style.height = `${yPos + CELL_SIZE}px`;
  } //function
  /***********************************************/


  /*****************DISPLAY AS THIRD VIEW ******************************/
  function displayAsDefaultThree(resultOBj) {
    //dataPoints: will be the number of elements in the resultOBj.results array
    dataPoints = [];
    console.log(dataPoints)


    let xPos = 0;//starting xPos of grid
    let yPos = 0;//starting yPos of grid
    const NUM_COLS = 40;//number of columns in the grid
    const CELL_SIZE = 20; // size of each cell in the grid

    let coloredDays = {};
    let opacityDays = {};
    let resultSet = resultOBj.results;
    let possibleDays = resultOBj.days;
    let possibleWeather = resultOBj.weather

    console.log(possibleWeather.length); // 8
    // console.log(resultSet)
    console.log(possibleDays.length); // 7 duh

    /*
    1: get the array of days (the second entry in the resultOBj -returned from the python function (def default()) in server.py
    2: for each possible day (7)  - create a key value pair -> day: color and put in the
    coloredDays object
    */

    //7 days == 7 possible colors
    let possibleColors = [
      "rgb(255, 102, 153)",
      "rgb(255, 77, 136)",
      "rgb(255, 51, 119)",
      "rgb(255, 26, 102)",
      "rgb(255, 0, 85)",
      "rgb(255, 0, 85)",
      "rgb(0, 47, 255)",
    ];

    // i'll put 7 opacity types for now to test it out
    let possibleOpacity = [
      0.3,
      0.4,
      0.5,
      0.6,
      0.7,
      0.8,
      0.9,
    ]


    // go through the array of possibleDays and use the 
    //possibleDays[i] -- key
    //possibleColors[i]-- value

    //ESSENTIALLY:
    /*coloredDays = {
    "Monday":possibleColors[0],
    "Tuesday":possibleColors[1],
    "Wednesday":possibleColors[2],
    "Thursday":possibleColors[3],
    "Friday":possibleColors[4],
    "Saturday":possibleColors[5],
    "Sunday":possibleColors[6]
    }*/
    for (let i = 0; i < possibleDays.length; i++) {
      coloredDays[possibleDays[i]] = possibleColors[i];
    }

    for (let i = 0; i < possibleDays.length; i++) {
      opacityDays[possibleDays[i]] = possibleOpacity[i];
    }



    /* for through each result
    1: create a new MyDataPoint object and pass the properties from the db result entry to the object constructor
    2: set the color using the coloredDays object associated with the resultSet[i].day
    3:  put into the dataPoints array.
    **/
    //set background of parent ... for fun ..
    document.querySelector("#parent-wrapper").style.background =
      "rgba(140, 233, 245, 0.4)";
    description.textContent = "CASE THREE = DEFAULT REMIX";
    description.style.color = "rgb(255, 255, 255)";

    //last  element is the helper array...
    console.log(resultSet.length)
    for (let i = 0; i < resultSet.length - 1; i++) {
      dataPoints.push(
        new myDataPoint(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].event_name,
          //map to the day ... // so the color here is according to which day the result object contains:
          //i.e. if resultSet[i].day == "Tuesday" then coloredDays["Tuesday"]== possibleColors[1] ==rgb(255, 77, 136)
          coloredDays[resultSet[i].day],
          //last parameter is where should this go...
          document.querySelector("#childOne"),
          //which css style/// -- see the datastuff.css (there are different styles for different shapes)
          "point",
          opacityDays[resultSet[i].day]
        )
      );

      /*ONCE A data point has been generated for each result element (will be an HTML div set up in myDataPoint.js )
      / but each one will not have a position ... so here we set its position) */
      /** this code is rather brittle - but does the job for now .. draw a grid of data points ..
      //*** drawing a grid ****/
      if (i % NUM_COLS === 0) {
        //reset x and inc y (go to next row)
        xPos = 0;
        yPos += CELL_SIZE;
      } else {
        //just move along in the column
        xPos += CELL_SIZE;
      }
      //update the position of the data point...
      dataPoints[i].update(xPos, yPos);
    } //for
    document.querySelector("#childOne").style.height = `${yPos + CELL_SIZE}px`;
  }



  /*****************DISPLAY AS FOURTH VIEW ******************************/
  function displayFour(resultOBj) {
    //dataPoints: will be the number of elements in the resultOBj.results array
    dataPoints = [];
    console.log(dataPoints)


    let xPos = 0;//starting xPos of grid
    let yPos = 0;//starting yPos of grid
    const NUM_COLS = 40;//number of columns in the grid
    const CELL_SIZE = 30; // size of each cell in the grid

    let coloredDays = {};
    let opacityDays = {};
    let resultSet = resultOBj.results;
    let possibleDays = resultOBj.days;
    let possibleWeather = resultOBj.weather

    console.log(possibleWeather.length); // 8
    // console.log(resultSet)
    console.log(possibleDays.length); // 7 duh

    /*
    1: get the array of days (the second entry in the resultOBj -returned from the python function (def default()) in server.py
    2: for each possible day (7)  - create a key value pair -> day: color and put in the
    coloredDays object
    */

    //7 days == 7 possible colors
    let possibleColors = [
      "rgb(255, 102, 153)",
      "rgb(255, 77, 136)",
      "rgb(255, 51, 119)",
      "rgb(255, 26, 102)",
      "rgb(255, 0, 85)",
      "rgb(255, 0, 85)",
      "rgb(0, 47, 255)",
    ];

    // i'll put 7 opacity types for now to test it out
    let possibleOpacity = [
      0.3,
      0.4,
      0.5,
      0.6,
      0.7,
      0.8,
      0.9,
    ]


    // go through the array of possibleDays and use the 
    //possibleDays[i] -- key
    //possibleColors[i]-- value

    //ESSENTIALLY:
    /*coloredDays = {
    "Monday":possibleColors[0],
    "Tuesday":possibleColors[1],
    "Wednesday":possibleColors[2],
    "Thursday":possibleColors[3],
    "Friday":possibleColors[4],
    "Saturday":possibleColors[5],
    "Sunday":possibleColors[6]
    }*/
    for (let i = 0; i < possibleDays.length; i++) {
      coloredDays[possibleDays[i]] = possibleColors[i];
    }

    for (let i = 0; i < possibleDays.length; i++) {
      opacityDays[possibleDays[i]] = possibleOpacity[i];
    }



    /* for through each result
    1: create a new MyDataPoint object and pass the properties from the db result entry to the object constructor
    2: set the color using the coloredDays object associated with the resultSet[i].day
    3:  put into the dataPoints array.
    **/
    //set background of parent ... for fun ..
    document.querySelector("#parent-wrapper").style.background =
      "rgba(140, 233, 245, 0.4)";
    description.textContent = "CASE FOUR // SIZE = EVENT INTENSITY";
    description.style.color = "rgb(255, 255, 255)";

    //last  element is the helper array...
    console.log(resultSet.length)
    for (let i = 0; i < resultSet.length - 1; i++) {
      dataPoints.push(
        new myDataPoint(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].event_name,
          //map to the day ... // so the color here is according to which day the result object contains:
          //i.e. if resultSet[i].day == "Tuesday" then coloredDays["Tuesday"]== possibleColors[1] ==rgb(255, 77, 136)
          coloredDays[resultSet[i].day],
          //last parameter is where should this go...
          document.querySelector("#childOne"),
          //which css style/// -- see the datastuff.css (there are different styles for different shapes)
          "point",
          opacityDays[resultSet[i].day]
        )
      );

      /*ONCE A data point has been generated for each result element (will be an HTML div set up in myDataPoint.js )
      / but each one will not have a position ... so here we set its position) */
      /** this code is rather brittle - but does the job for now .. draw a grid of data points ..
      //*** drawing a grid ****/
      if (i % NUM_COLS === 0) {
        //reset x and inc y (go to next row)
        xPos = 0;
        yPos += CELL_SIZE;
      } else {
        //just move along in the column
        xPos += CELL_SIZE;
      }
      //update the position of the data point...
      dataPoints[i].update(xPos, yPos);

      let strength = dataPoints[i].event_affect_strength
      let size = strength * 3

      dataPoints[i].container.style.width = size + "px"
      dataPoints[i].container.style.height = size + "px"

      /*A border radius of 50% in css = circle*/
      dataPoints[i].container.style.borderRadius = "50%"
    } //for
    document.querySelector("#childOne").style.height = `${yPos + CELL_SIZE}px`;
  }


  /*****************DISPLAY AS fifth VIEW ******************************/
  function displayFive(resultOBj) {
    //dataPoints: will be the number of elements in the resultOBj.results array
    dataPoints = [];
    console.log(dataPoints)

    let resultSet = resultOBj.results;

    const COLS = 15;
    const CELL = 22;
    /*Where is starts on the left*/
    let startX = {
      "Monday": 0,
      "Tuesday": 450,
    }
    /*for final height*/
    let maxY = 0;
    /*how many shapes the blocks have at first*/
    let counts = {
      "Monday": 0,
      "Tuesday": 0,
    }

    let weatherColors = {
      "stormy": "#a3c6e0",
      "raining": "#7aa6c1",
      "sunny": "#4f8abb",
      "cloudy": "#2d6f9c",
      "clear": "#1b4f7a",
      "snowing": "#0f3a5e",
      "grey": "#0f3a5e",
      "fog": "#081e3a"

    }

    document.querySelector("#parent-wrapper").style.background =
      "rgb(231, 244, 49)";
    description.textContent = "CASE FIVE // MONDAY VS TUESDAY // SHAPE = EVENT STRENGTH";
    description.style.color = "rgb(255, 255, 255)";

    for (let i = 0; i < resultSet.length - 1; i++) {
      dataPoints.push(
        new myDataPoint(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].event_name,

          weatherColors[resultSet[i].weather],
          document.querySelector("#childOne"),
          "point",
        )
      );

      let day = resultSet[i].day;
      let n = counts[day];
      /*Modulo*/
      let col = n % COLS;
      /*how many full rows came before*/
      let row = Math.floor(n / COLS)
      let x = startX[day] + col * CELL;
      let y = row * CELL

      dataPoints[i].update(x, y);

      counts[day]++;

      let radius = dataPoints[i].event_affect_strength * 5;
      dataPoints[i].container.style.borderRadius = radius + "%"
      if (y > maxY) {
        maxY = y
      }
    }


    document.querySelector("#childOne").style.height = (maxY + CELL) + "px";
  }

  function displaySix(resultOBj) {
    dataPoints = [];
    let resultSet = resultOBj.results;

    let weatherRow = {
      "stormy": 0,
      "raining": 1,
      "sunny": 2,
      "cloudy": 3,
      "clear": 4,
      "snowing": 5,
      "grey": 6,
      "fog": 7
    };

    let counts = {
      "stormy": 0,
      "raining": 0,
      "sunny": 0,
      "cloudy": 0,
      "clear": 0,
      "snowing": 0,
      "grey": 0,
      "fog": 0
    }

    let moodColors = {
      "sad": "rgb(80, 120, 255)",
      "angry": "rgb(255, 50, 50)",
      "neutral": "rgb(200, 200, 200)",
      "calm": "rgb(120, 220, 200)",
      "anxious": "rgb(255, 200, 0)",
      "moody": "rgb(160, 80, 220)",
      "hurt": "rgb(255, 120, 180)"
    };


    document.querySelector("#parent-wrapper").style.background = "rgb(45, 45, 82)";
    description.textContent = "CASE SIX // ONE WAVE PER WEATHER // COLOUR = AFTER MOOD";
    description.style.color = "white";

    for (let i = 0; i < resultSet.length - 1; i++) {
      dataPoints.push(
        new myDataPoint(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].event_name,

          moodColors[resultSet[i].after_mood],
          document.querySelector("#childOne"),
          "point_two", // small 10px dot
        )
      );

      let w = resultSet[i].weather;
      let n = counts[w];

      let x = n * 10;
      let y = weatherRow[w] * 80 + 40 + Math.sin(n * 0.3) * 25

      dataPoints[i].update(x, y);
      counts[w]++;
    }
    // 8 rows × 80px
    document.querySelector("#childOne").style.height = "660px";
  }
};


