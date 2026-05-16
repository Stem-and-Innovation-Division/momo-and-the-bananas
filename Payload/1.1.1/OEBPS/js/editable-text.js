function SCEditableText(objectId, config) {
  var self = this;

  self.objectId = objectId;
  self.element = document.querySelector("#" + objectId);
  self.config = config;
  self.data = null;
  self.inited = false;

  let _localStorageKey = "";
  let _contentElement = null;
  let _debounceTimer = null;

  self.init = function () {
    console.warn("initing editable-text", self.element);

    _contentElement = self.element.querySelector(".SCEditableTextContainer");
    if (!_contentElement) {
      console.error("Editable text content element not found");
      return;
    }

    // Create storage key from project ID and assessment ID
    _localStorageKey = pubcoder.project.id + "-" + self.config.appdata.assessmentID;
    let theData;

    // Load or initialize data
    if (!self.config.options.autoSaveUserText || !localStorage || !localStorage.getItem(_localStorageKey) ||
        self.config.appdata.checksum !== JSON.parse(localStorage.getItem(_localStorageKey)).checksum) {

      // Initialize fresh data
      theData = {
        checksum: self.config.appdata.checksum,
        correct: 0,
        score: 0,
        checked: false,
        userText: "",
        timestamp: (new Date()).getTime()
      };

      // Set default text
      if (self.config.appdata.defaultText) {
        _contentElement.innerText = self.config.appdata.defaultText;
      }

      self.data = theData;
      saveData();

    } else {
      // Restore saved data
      self.data = JSON.parse(localStorage.getItem(_localStorageKey));

      // Restore user text or default text
      if (self.data.userText) {
        _contentElement.innerText = self.data.userText;
      } else if (self.config.appdata.defaultText) {
        _contentElement.innerText = self.config.appdata.defaultText;
      }
    }

    // Bind events
    bindEvents();

    self.inited = true;
  };

  self.reset = function() {
    if (localStorage) localStorage.removeItem(_localStorageKey);
    _contentElement.innerText = self.config.appdata.defaultText || "";
    self.init();

    // Trigger reset event
    $(self).trigger('SCEditableTextReset');
    $(self.element).trigger('SCEditableTextReset');
  };

  self.getText = function() {
    return _contentElement ? _contentElement.innerText : "";
  };

  self.setText = function(text) {
    if (_contentElement) {
      _contentElement.innerText = text;
      onTextChanged();
    }
  };

  // Save data to localStorage
  const saveData = function() {
    if (self.config.options.autoSaveUserText === true) {
      if (localStorage) {
        localStorage.setItem(_localStorageKey, JSON.stringify(self.data));
      }
    }
  };

  const bindEvents = function() {
    // Listen for input events on contenteditable
    _contentElement.addEventListener('input', onTextChanged);
    _contentElement.addEventListener('blur', onTextChanged);
  };

  const onTextChanged = function() {
    if (_contentElement.textContent == "") {
      _contentElement.textContent = ""; // removes browser artifacts like <br> when content is empty
    }

    // Debounce to avoid too many saves
    clearTimeout(_debounceTimer);
    _debounceTimer = setTimeout(function() {
      // Update data
      self.data.userText = _contentElement.innerText;
      self.data.correct = self.data.userText.length > 0 ? 1 : 0;
      self.data.score = self.data.userText.length > 0 ? 1 : 0;
      self.data.checked = self.data.userText.length > 0 ? 1 : 0;
      self.data.timestamp = (new Date()).getTime();

      saveData();

      // Trigger change event
      $(self).trigger('SCEditableTextChanged');
      $(self.element).trigger('SCEditableTextChanged');
    }, 300);
  };

  // Auto-initialize unless data-autoinit="false"
  if ($(self.element).attr("data-autoinit") !== "false") {
    self.init();
  }
}