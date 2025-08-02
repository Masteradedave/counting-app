const bodyElement = document.getElementById("body");
const displayCount = document.getElementById("display-counts");
const decreaseCount = document.getElementById("decrease-btn");
const increaseCount = document.getElementById("increase-btn");
const markpoint = document.getElementById("markpoint");
const resetCounter = document.getElementById("restart-btn");
const homeIconBtn = document.getElementById("info-home-btn");
const settingsIcon = document.getElementById("settings-icon-btn");
const settingsWraper = document.getElementById("settings-wrapper");

let showSettings = () => {
  settingsWraper.innerHTML = `
        <div class="settings-content" id="settings-content">
                        <h3 class="settings-text">Settings</h3>
                        <div class="input">
                            <label for="set-count">Set Count = </label>
                            <input type="number" id="settings-input" class="settings-input">
                        </div>
                        <div class="limit">
                            <div class="toggle-icon-container">
                                <p>Limit Off / On </p>
                                <i id="limit-toggle" class="fa-solid fa-toggle-on fa-2x"></i>
                            </div>
                            <div id="maxing" class="maxing maxed ">
                                <label for="max-limit">Maximum = </label>
                                <input type="number" id="max-limit" class="settings-input">
                            </div>
                        </div>
                        <div class="theme" id="theme-selector">
                            <div id="black"  class="black box "></div>
                            <div id="white"  class="white box "></div>
                            <div id="blue"   class="blue box"></div>
                            <div id="coral"  class="coral box"></div>
                            <div id="grey"   class="grey box"></div>
                            <div id="purple" class="purple box"></div>
                            <div id="cyan"   class="cyan box"></div>
                            <div id="gold"   class="gold box"></div>
                        </div>
                        <i class="fa-solid fa-xmark xmark" id="close-settings"></i>
                    </div>
  `;

  settingsWraper.style.display = "block";
  resetCounter.style.display = "none";

  const closeSettingsBtn = document.getElementById("close-settings");
  closeSettingsBtn.addEventListener("click", closeSettings);

  const blackColorBtn = document.getElementById("black");
  let blackChange = () => {
    bodyElement.classList.add("black-toggle");
    bodyElement.classList.remove("white-toggle");
    bodyElement.classList.remove("blue");
    bodyElement.classList.remove("coral");
    bodyElement.classList.remove("grey");
    bodyElement.classList.remove("purple");
    bodyElement.classList.remove("cyan");
    bodyElement.classList.remove("gold");
  };

  const whiteColorBtn = document.getElementById("white");
  let whiteChange = () => {
    bodyElement.classList.add("white-toggle");
    bodyElement.classList.remove("black-toggle");
    bodyElement.classList.remove("blue");
    bodyElement.classList.remove("coral");
    bodyElement.classList.remove("grey");
    bodyElement.classList.remove("purple");
    bodyElement.classList.remove("cyan");
    bodyElement.classList.remove("gold");
  };

  const coralColorBtn = document.getElementById("coral");
  let coralChange = () => {
    bodyElement.classList.add("coral");
    bodyElement.classList.remove("white-toggle");
    bodyElement.classList.remove("black-toggle");
    bodyElement.classList.remove("blue");
    bodyElement.classList.remove("grey");
    bodyElement.classList.remove("purple");
    bodyElement.classList.remove("cyan");
    bodyElement.classList.remove("gold");
  };

  const greyColorBtn = document.getElementById("grey");
  let greyChange = () => {
    bodyElement.classList.add("grey");
    bodyElement.classList.remove("white-toggle");
    bodyElement.classList.remove("black-toggle");
    bodyElement.classList.remove("coral");
    bodyElement.classList.remove("blue");
    bodyElement.classList.remove("purple");
    bodyElement.classList.remove("cyan");
    bodyElement.classList.remove("gold");
  };

  const purpleColorBtn = document.getElementById("purple");
  let purpleChange = () => {
    bodyElement.classList.add("purple");
    bodyElement.classList.remove("white-toggle");
    bodyElement.classList.remove("black-toggle");
    bodyElement.classList.remove("coral");
    bodyElement.classList.remove("grey");
    bodyElement.classList.remove("blue");
    bodyElement.classList.remove("cyan");
    bodyElement.classList.remove("gold");
  };

  const cyanColorBtn = document.getElementById("cyan");
  let cyanChange = () => {
    bodyElement.classList.add("cyan");
    bodyElement.classList.remove("white-toggle");
    bodyElement.classList.remove("black-toggle");
    bodyElement.classList.remove("coral");
    bodyElement.classList.remove("grey");
    bodyElement.classList.remove("purple");
    bodyElement.classList.remove("blue");
    bodyElement.classList.remove("gold");
  };

  const goldColorBtn = document.getElementById("gold");
  let goldChange = () => {
    bodyElement.classList.add("gold");
    bodyElement.classList.remove("white-toggle");
    bodyElement.classList.remove("black-toggle");
    bodyElement.classList.remove("coral");
    bodyElement.classList.remove("grey");
    bodyElement.classList.remove("purple");
    bodyElement.classList.remove("cyan");
    bodyElement.classList.remove("blue");
  };

  const blueColorBtn = document.getElementById("blue");
  let blueChange = () => {
    bodyElement.classList.add("blue");
    bodyElement.classList.remove("white-toggle");
    bodyElement.classList.remove("black-toggle");
    bodyElement.classList.remove("coral");
    bodyElement.classList.remove("grey");
    bodyElement.classList.remove("purple");
    bodyElement.classList.remove("cyan");
    bodyElement.classList.remove("gold");
  };

  blackColorBtn.addEventListener("click", blackChange);
  whiteColorBtn.addEventListener("click", whiteChange);
  blueColorBtn.addEventListener("click", blueChange);
  coralColorBtn.addEventListener("click", coralChange);
  greyColorBtn.addEventListener("click", greyChange);
  purpleColorBtn.addEventListener("click", purpleChange);
  cyanColorBtn.addEventListener("click", cyanChange);
  goldColorBtn.addEventListener("click", goldChange);

  let maxCount = null;
  let isLimitOn = false;
  const limitToggling = document.getElementById("limit-toggle");
  const maxing = document.getElementById("maxing");
  const maxLimitInput = document.getElementById("max-limit");

  limitToggling.addEventListener("click", () => {
    isLimitOn = !isLimitOn;

    if (isLimitOn) {
      limitToggling.classList.add("active-toggle");
      maxing.style.visibility = "visible";
    } else {
      limitToggling.classList.remove("active-toggle");
      maxing.style.visibility = "hidden";
      maxCount = null;
    }
  });

  maxLimitInput.addEventListener("input", () => {
    maxCount = Number(maxLimitInput.value) || null;
  });
};

let closeSettings = () => {
  settingsWraper.style.display = "none";
  resetCounter.style.display = "block";
  reset();
};

let returnHome = () => {
  if (showSettings) {
    closeSettings();
  }
};

let counter = 0;
let increase = () => {
  counter++;
  displayCount.innerHTML = counter;

  if (counter === 100) {
    markpoint.innerHTML += `
        <p>${counter}</p>
        <h6> MileStone Reached </h6>
        `;
  } else {
    return (markpoint.innerHTML = "");
  }
};

let decrease = () => {
  counter--;
  displayCount.innerText = counter;

  if (counter === 10) {
    markpoint.innerHTML += `
        <p >${counter}</p>
        <h6>Limit Reached</h6>
        `;
  } else {
    return (markpoint.innerHTML = "");
  }
};

let reset = () => {
  counter = 0;
  displayCount.innerText = counter;
  markpoint.innerHTML = "";
};

decreaseCount.addEventListener("click", decrease);
increaseCount.addEventListener("click", increase);
resetCounter.addEventListener("click", reset);
settingsIcon.addEventListener("click", showSettings);
homeIconBtn.addEventListener("click", returnHome);
