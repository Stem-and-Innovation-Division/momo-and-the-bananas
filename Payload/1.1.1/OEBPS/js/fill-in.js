function SCFillInTheGaps(objectId, config) {
var self = this;

var modes = {
  place: "fillInModePlace",
  select: "fillInModeSelect",
  type: "fillInModeType"
}

self.objectId = objectId;
self.element = document.querySelector("#" + objectId);
self.config = config;
self.data = null;
self.mode = config.options.mode;
self.wrapperElement = self.element.querySelector(".wrapper");
self.toolbarAreaElement = self.element.querySelector(".toolbar");
self.dragAreaElement = self.element.querySelector(".drag-area");
self.dropAreaElement = self.element.querySelector(".drop-area");
self.resultAreaElement = self.element.querySelector(self.mode != modes.place ? ".result .result-inner-container" : ".result");
self.btnAreaElement = self.element.querySelector(".btn-area");
self.text = null;
self.missingWords = [];
self.selectableWords = [];
self.correctIconPath = "";
self.wrongIconPath = "";

let _localStorageKey = "";
let selectedWordElement;
$(self.resultAreaElement).hide();

self.init = function () {
  console.warn("initing fill-in-the-gaps", self.element);
  if (self.text == null) {
    self.text = self.dropAreaElement.innerHTML;
  } else {
    self.dropAreaElement.innerHTML = self.text;
  }
  _localStorageKey = pubcoder.project.id + "-" + self.config.appdata.assessmentID;
  const words = self.dropAreaElement.querySelectorAll(".SCFillInTheGapsMissing");
  self.missingWords = [];
  self.selectableWords = [];
  _(words).each(function(el, i) {
    self.missingWords.push(getElementTextOnly(el));
    let selectable = el.getAttribute("data-distractors") ? el.getAttribute("data-distractors").split(";;") : [];
    selectable.push(getElementTextOnly(el));
    _(selectable).sort(function() { return Math.random() - 0.5; });
    self.selectableWords.push(selectable);
  });
  self.correctIconPath = self.element.querySelector(".correct-icon").getAttribute("src");
  self.wrongIconPath = self.element.querySelector(".wrong-icon").getAttribute("src");

  let gameData;
  if (!localStorage || !localStorage.getItem(_localStorageKey) || self.config.appdata.checksum !== JSON.parse(localStorage.getItem(_localStorageKey)).checksum ) {
    // initialize game data
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = JSON.parse(JSON.stringify(self.text));
    // words = tempDiv.querySelectorAll(".SCFillInTheGapsMissing");
    gameData = {
      checksum: self.config.appdata.checksum,
      wordsCount: words.length,
      userWords: [],
      correct: 0,
      score: 0,
      checked: false,
      timestamp: (new Date()).getTime()
    };
    _(words).each(function(el, i) {
      gameData.userWords.push(null);
    });
    self.data = gameData;
    saveGameData();
  
  } else {
    // restore game data
    self.data = JSON.parse(localStorage.getItem(_localStorageKey));
  }

  setupDOM();
};

self.reset = function() {
  if (localStorage) localStorage.removeItem(_localStorageKey);
  self.init();
  $(self.element).trigger("SCFillInTheGapsReset");
}


const setupDOM = function() {
  $(self.wrapperElement).css("display","block");
  var data = self.data

  // populate dragArea with all words to hard set its height
  if (self.mode === modes.place) {
    $(self.dragAreaElement).html("");
    _(self.missingWords).each(function(el, i) {
      const dragAreaWord = generateClickableWord(el);
      self.dragAreaElement.appendChild(dragAreaWord);
    });
    $(self.toolbarAreaElement).css("minHeight", window.getComputedStyle(self.toolbarAreaElement).height);
  } else if (!self.config.options.displayCorrectAlongTheWay) {
    self.wrapperElement.appendChild(self.toolbarAreaElement);
    $(self.dragAreaElement).css("display", "none");
    $(self.toolbarAreaElement).css("margin-top", "1.5em");
    $(self.toolbarAreaElement).css("margin-bottom", "1.5em");
  } else {
    $(self.toolbarAreaElement).css("display", "none");
  }
  $(self.dragAreaElement).html("");

  // check/reset buttons
  $(".check-btn", self.btnAreaElement).off("click").on("click", function(e) {
    self.data.checked = true;
    self.data.timestamp = (new Date()).getTime();
    updateGameFromDOM(false);
    if (self.mode != modes.place) setTimeout(() => self.wrapperElement.scrollTo({ top: self.wrapperElement.scrollHeight, behavior: 'smooth' }), 100);
    $(self.element).trigger("SCFillInTheGapsCompleted");
  });

  $(".reset-btn", self.btnAreaElement).off("click").on("click", function(e) {
    self.reset();
  });

  // populate dropArea
  const dropAreaWords = $(".SCFillInTheGapsMissing", self.dropAreaElement).toArray();
  _(dropAreaWords).each(function(el, i) {
    const word = data.userWords[i];
    if (word == null || word.length == 0) {
      // missing answer
      $(el).replaceWith(generateClickableWord("", self.selectableWords[i]));
    } else {
      // correct or wrong answer
      $(el).replaceWith(generateClickableWord(word, self.selectableWords[i]));
    } 
  });

  // populate dragArea with remaining words 
  let draggableItems = _(self.missingWords).map(function(w) {return w;}).sort(function() { return Math.random() - 0.5; });
  _(draggableItems).each(function(word, i) {
    if (data.userWords.indexOf(word) < 0) {
      const dragAreaWord = generateClickableWord(word);
      self.dragAreaElement.appendChild(dragAreaWord);
    }
  });
  
  // removing items
  self.toolbarAreaElement.onclick = function(e) { onRemoveAreaClicked(e); };

  updateGameFromDOM(false);
};


const onWordClicked = function(e) {
  e.preventDefault();
  e.stopPropagation();

  if (selectedWordElement) { // place / replace word on destination
    var selectedWordElementClone = generateClickableWord(getElementTextOnly(selectedWordElement));
    var clickedWordElementClone = generateClickableWord(getElementTextOnly(e.target));

    if (e.target.classList.contains("correct")) return;

    // place source on destination
    $(e.target).replaceWith(selectedWordElementClone)

    if (e.target.classList.contains('droppable') && selectedWordElement.parentNode.classList.contains('drag-area')) { 
      // remove source from board
      $(selectedWordElement).remove()
    } else { 
      // replace source with destionation
      $(selectedWordElement).replaceWith(clickedWordElementClone)
    }

    selectedWordElement = null
    updateGameFromDOM();
    
  } else { // select word
    if (e.target.classList.contains('draggable')) {
        selectedWordElement = e.target;
        e.target.classList.add("selected");
    }
  }

  if (selectedWordElement) {
    self.wrapperElement.classList.add("has-selection");
  } else {
    self.wrapperElement.classList.remove("has-selection");
  }
}


const onRemoveAreaClicked = function(e) {
  e.preventDefault();
  e.stopPropagation();
  
  if (selectedWordElement && selectedWordElement.parentNode != self.dragAreaElement) {
    var selectedWordElementClone = generateClickableWord(getElementTextOnly(selectedWordElement));
    var newBlank = generateClickableWord("");
    self.dragAreaElement.appendChild(selectedWordElementClone)
    $(selectedWordElement).replaceWith(newBlank)
    selectedWordElement = null
    self.wrapperElement.classList.remove("has-selection");
    updateGameFromDOM();

  } else {
    if (selectedWordElement) {
      selectedWordElement.classList.remove("selected");
      selectedWordElement = null
    }
    self.wrapperElement.classList.remove("has-selection");
  }
};


const updateGameFromDOM = function(changed) {
  console.trace("updateGameFromDOM");
  if (typeof(changed) === "undefined") changed = true;
  
  const words = self.dropAreaElement.querySelectorAll(".SCFillInTheGapsWord");
  var userWords = _(self.data.userWords).map(function(w) {return w;});
  var correctAnswersCount = 0;

  // update user answers
  _(words).each(function(el, i) {
    if ($(el).hasClass("selectable")) {
      userWords[i] = el.querySelector("select").value.trim();
    } else {
      // userWords[i] = el.textContent;
      let text = '';
      for (let node of el.childNodes) {
        if (node.nodeType === Node.TEXT_NODE) {
          text += node.textContent;
        }
      }
      userWords[i] = text.trim();
    }
  });

  // get previously selected word index and selection to restore focus after reset
  var previousSelectedWordIndex = -1;
  var previousSelection = null;
  var previousActiveElement = document.activeElement;
  if (previousActiveElement && previousActiveElement.classList.contains("SCFillInTheGapsWord")) {
    previousSelectedWordIndex = _(words).indexOf(previousActiveElement);
    if (self.mode === modes.type) {
      var sel = window.getSelection();
      if (sel.rangeCount > 0) {
        var range = sel.getRangeAt(0);
        previousSelection = { startOffset: range.startOffset, endOffset: range.endOffset };
      }
    }
  }
  
  // update general game data
  var answersCount = _(userWords).filter(function(word) { return word != null && word.length > 0}).length;
  self.data.userWords = userWords;
  var wasChecked = self.data.checked;
  if (self.config.options.displayCorrectAlongTheWay) {
    self.data.checked = (answersCount == self.missingWords.length);
  } else if (changed) {
    self.data.checked = false;
  }
  if (changed) self.data.timestamp = (new Date()).getTime();

  // check answers
  _(words).each(function(el, i) {
    if (userWords[i] == self.missingWords[i]) {
      correctAnswersCount++;
      if (self.data.checked || self.config.options.displayCorrectAlongTheWay) { // optionally highlight and "lock" correct answers
        setTimeout(function() {
          if ($(el).hasClass("editable") && document.activeElement === el && i < words.length - 1) {
            // typed correct word
            // words[i+1].focus(); // focus next one
            self.element.querySelector(".wrapper").focus(); // focus scrollable wrapper so that next tab will focus next word
          } else if ($(el).hasClass("selectable") && document.activeElement === el.querySelector("select") && i < words.length - 1) {
            // selecting word
            // words[i+1].querySelector("select").focus(); // focus next one
            self.element.querySelector(".wrapper").focus(); // focus scrollable wrapper so that next tab will focus next word
          }
          setCorrect(el, true);
        }, 1);
        return;
      }
    }
    setCorrect(el, false);
  });

  // update saved game data
  self.data.correct = correctAnswersCount;
  self.data.score = correctAnswersCount / self.missingWords.length;
  saveGameData();
  if (changed) $(self.element).trigger("SCFillInTheGapsChanged");

  if (wasChecked && !self.data.checked) {
    // was checked but now not checked anymore (reset dom)
    if (self.mode !== modes.type) self.init();
  } else if (self.data.checked) {
    // checked, show results
    const totCorrectAnswers = self.element.querySelector(".totCorrectAnswers");
    const totWrongAnswers = self.element.querySelector(".totWrongAnswers");
    totCorrectAnswers.innerText = correctAnswersCount;
    totWrongAnswers.innerText = self.missingWords.length - correctAnswersCount;
    $(self.resultAreaElement).show();
    $(self.dragAreaElement).css("display", "none");
    if (changed) $(self.element).trigger("SCFillInTheGapsCompleted");
  } else {
    if (self.mode == modes.place) $(self.dragAreaElement).css("display", "block");
    $(self.resultAreaElement).hide();
  }
  if (!self.config.options.displayCorrectAlongTheWay) {
    if (self.mode != modes.place || answersCount == self.missingWords.length) {
      $(self.btnAreaElement).addClass("visible");
    } else {
      $(self.btnAreaElement).removeClass("visible");
    }
    if (!self.data.checked && previousSelectedWordIndex >= 0) {
      // this was done only after [checked but now not checked anymore (reset dom)] scenario to restore focus on the same word after reset, but
      // on ios with voiceover after closing inputs focus is reset (only sometimes, don't know why) so we need to restore it on every update 
      // if there was a selected word before, but sadly it doesn't work always...
      setTimeout(function() {
        var wordEl = self.dropAreaElement.querySelectorAll(".SCFillInTheGapsWord")[previousSelectedWordIndex];
        self._dontAutoSelectOnFocus = true; // to prevent focus event to select all text in contenteditable
        wordEl.focus();
        if (wasChecked && previousSelection && self.mode === modes.type) {
          try {
            var range = document.createRange();
            var textNode = wordEl.firstChild;
            if (textNode && textNode.nodeType === Node.TEXT_NODE) {
              var maxOffset = textNode.textContent.length;
              range.setStart(textNode, Math.min(previousSelection.startOffset, maxOffset));
              range.setEnd(textNode, Math.min(previousSelection.endOffset, maxOffset));
              var sel = window.getSelection();
              sel.removeAllRanges();
              sel.addRange(range);
              console.warn("restoring selection", previousSelection, textNode.textContent);
            }
          } catch(e) {}
        }
      }, 10);
    }
  }
};


const generateClickableWord = function(word, selectableWords) {
  if (word == null) word = "";

  const span = document.createElement("span");
  span.textContent = word;
  span.classList.add("SCFillInTheGapsWord");
  console.log("mode:", self.mode, modes.type);
  if (self.mode === modes.type) {
    span.classList.add("editable");

  } else if (self.mode === modes.select) {
    span.classList.add("selectable");
  } else if (word.length > 0) {
    span.classList.add("draggable");
  } else {
    span.classList.add("droppable");
  }

  if (self.mode === modes.place) {
    span.onclick = function(e) { onWordClicked(e); }
  } else if (self.mode === modes.select) {
    if (selectableWords && selectableWords.length > 0) {
      span.textContent = "";
      let select = document.createElement("select");
      select.setAttribute("aria-label", self.config.options.inputAriaLabel);
      selectableWords = _(selectableWords).map(function(w) {return w;})
      selectableWords.unshift(""); // add blank option at the beginning
      selectableWords.forEach(function(selectableWord) {
        const option = document.createElement("option");
        option.value = selectableWord;
        option.textContent = selectableWord;
        if (selectableWord === word) option.selected = true;
        select.appendChild(option);
      });
      span.appendChild(select);
      select.onchange = function(e) { updateGameFromDOM(); };
      select.addEventListener('keyup', function(e) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault(); // prevent reader page change on arrow keys
      }
    });
    }
  } else if (self.mode === modes.type) {
    span.setAttribute("contenteditable", "true");
    span.setAttribute("aria-label", self.config.options.inputAriaLabel);
    span.setAttribute("role", "textbox");
    span.setAttribute("autocorrect", "off");
    span.setAttribute("autocapitalize", "off");
    span.setAttribute("spellcheck", "false");
    span.setAttribute("autocomplete", "off");
    span.oninput = function(e) { updateGameFromDOM(); }
    span.onfocus = function(e) {
      if (self._dontAutoSelectOnFocus === true) {
        self._dontAutoSelectOnFocus = false;
        return;
      }
      // self.data.checked = false;
      // updateGameFromDOM();
      setTimeout(() => {
        const range = document.createRange();
        range.selectNodeContents(span);
        window.getSelection().removeAllRanges();
        window.getSelection().addRange(range);
      }, 0);
    };
    span.addEventListener('keydown', function(e) {
      if (e.key === "Return" || e.key === "Enter") {
        e.preventDefault(); // prevent multiple lines
      }
    });
    span.addEventListener('keyup', function(e) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault(); // prevent reader page change on arrow keys
      }
    });
  }
  return span;
};


const setCorrect = function(el, isCorrect) {
  var existingOutcome = el.querySelector(".entry-outcome");
  if (existingOutcome) existingOutcome.remove();
  if (isCorrect) {
    $(el).addClass("correct");
    $(el).removeClass("wrong");
    $(el).removeClass("draggable");
    $("select", el).attr("disabled", "true");
    if (self.mode === modes.type) {
      $(el).attr("contenteditable", "false");
      $(el).attr("aria-invalid", "false");
    }
    el.insertAdjacentHTML('beforeend', '<span class="entry-outcome"><img src="' + self.correctIconPath + '" alt="" /> <span class="sr-only">' + self.config.options.correctAnswerAccessibilityLabel + '</span></span>');
  } else {
    // console.warn(self.data.checked);
    $(el).removeClass("correct");
    if (self.data.checked) {
      $(el).addClass("wrong");
      if (self.mode === modes.type) {
        $(el).attr("aria-invalid", "true");
        $(el).attr("contenteditable", "true");
      }
      el.insertAdjacentHTML('beforeend', '<span class="entry-outcome"><img src="' + self.wrongIconPath + '" alt="" /> <span class="sr-only">' + self.config.options.wrongAnswerAccessibilityLabel + '</span></span>');
    } else {
      if (self.mode === modes.type) {
        $(el).attr("aria-invalid", "false");
        $(el).attr("contenteditable", "true");
      }
      $(el).removeClass("wrong");
    }
  }
}

const getElementTextOnly = function(el) {
  let text = '';
  for (let node of el.childNodes) {
    if (node.nodeType === Node.TEXT_NODE) {
      text += node.textContent;
    }
  }
  return text.trim();
}


const saveGameData = function() {
  if (localStorage) localStorage.setItem(_localStorageKey, JSON.stringify(self.data));
};



if ($(self.element).attr("data-autoinit") !== "false") {
  self.init();
} else {
  console.log("fill-in-the-gaps autoinit:", false);
}

}