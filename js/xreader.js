function replaceBody(baseUrl) {
var scriptTag = document.body.lastElementChild;
while (document.body.firstChild && document.body.firstChild !== scriptTag) {
    document.body.removeChild(document.body.firstChild);
}
scriptTag.insertAdjacentHTML('beforebegin', `
<!-- content injected by app.js -->
<div id="spread" style="display: none;">
  <div id="container">

    <div id="ReaderLeftThumbnailOneColumn" class="ReaderColumn">
      <div id="ReaderLeftThumbnailOne" class="ReaderPageWrapper"></div>
    </div>
    <div id="ReaderLeftThumbnailTwoColumn" class="ReaderColumn">
      <div id="ReaderLeftThumbnailTwo" class="ReaderPageWrapper"></div>
    </div>

    <div id="ReaderPageOneColumn" class="ReaderColumn">
      <div id="ReaderPageOneWrapper" class="ReaderPageWrapper">
        <div class="SCLoader" style="display: none;"><div class="clear-loading loading-effect-1"><span></span><span></span><span></span></div></div>
        <iframe id="ReaderPageOne" src="" class="ReaderPage" allow="autoplay; fullscreen"></iframe>
      </div>
    </div>
    <div id="ReaderPageTwoColumn" class="ReaderColumn">
      <div id="ReaderPageTwoWrapper" class="ReaderPageWrapper">
        <div class="SCLoader" style="display: none;"><div class="clear-loading loading-effect-1"><span></span><span></span><span></span></div></div>
        <iframe id="ReaderPageTwo" src="" class="ReaderPage" allow="autoplay; fullscreen"></iframe>
      </div>
    </div>

    <div id="ReaderRightThumbnailOneColumn" class="ReaderColumn">
      <div id="ReaderRightThumbnailOne" class="ReaderPageWrapper"></div>
    </div>
    <div id="ReaderRightThumbnailTwoColumn" class="ReaderColumn">
      <div id="ReaderRightThumbnailTwo" class="ReaderPageWrapper"></div>
    </div>

  </div>

</div>

<div id="overlay"></div>
<nav id="navigation" aria-label="Navigation Arrows">
  <div id="previousPageBtn" class="navArrow" style="display: none;" role="button" aria-label="Previous Page">
    <div class="icon"></div>
  </div>
  <div id="nextPageBtn" class="navArrow" style="display: none;" role="button" aria-label="Next Page">
    <div class="icon"></div>
  </div>
</nav>

<div id="xreaderUI" style="display: none;">
  <div id="xreaderTopMenuView" role="region" aria-label="Menu">
    <audio id="soundtrackAudioPlayer" style="display: none;" controls loop></audio>
    <audio id="readaloudAudioPlayer" style="display: none;" controls></audio>
    <ul class="xr-controls">
			<li id="closeMenuBtnContainer"><button id="closeMenuBtn" class="xr-btn"><img src="${baseUrl}images/xr_X.png" srcset="${baseUrl}images/xr_X.png 1x, ${baseUrl}images/xr_X@2x.png 2x" alt="" aria-hidden="true"><span class="sr-only">Close Menu</span></button></li>
			<li><button id="tocBtn" class="xr-btn" data-toggle="modal" data-target="#tocModal"><img src="${baseUrl}images/xr_List.png" srcset="${baseUrl}images/xr_List.png 1x, ${baseUrl}images/xr_List@2x.png 2x" alt="" aria-hidden="true"><span class="sr-only">Table of Contents</span></button></li>
			<li><button id="audioControlsBtn" class="xr-btn" data-toggle="modal" data-target="#audioControlsModal"><img src="${baseUrl}images/xr_Volume_2.png" srcset="${baseUrl}images/xr_Volume_2.png 1x, ${baseUrl}images/xr_Volume_2@2x.png 2x" alt="" aria-hidden="true"><span class="sr-only">Audio Controls</span></button></li>
			<li><button id="languageBtn" class="xr-btn" data-toggle="modal" data-target="#languageControlsModal"><img src="${baseUrl}images/xr_Flag.png" srcset="${baseUrl}images/xr_Flag.png 1x, ${baseUrl}images/xr_Flag@2x.png 2x" alt="" aria-hidden="true"><span class="sr-only">Language</span></button></li>
			<li><button id="zoomControlsBtn" class="xr-btn" data-toggle="modal" data-target="#zoomControlsModal"><img src="${baseUrl}images/xr_zoom.png" srcset="${baseUrl}images/xr_zoom.png 1x, ${baseUrl}images/xr_zoom@2x.png 2x" alt="" aria-hidden="true"><span class="sr-only">Zoom</span></button></li>
			<li><button id="searchControlsBtn" class="xr-btn" data-toggle="modal" data-target="#searchControlsModal"><img src="${baseUrl}images/xr_Search.png" srcset="${baseUrl}images/xr_Search.png 1x, ${baseUrl}images/xr_Search@2x.png 2x" alt="" aria-hidden="true"><span class="sr-only">Search</span></button></li>
		</ul>
  </div>
  <nav id="xreaderBottomMenuView" class="pagesThumbnailsContainer" aria-label="Pages List">
  </nav>
</div>


<!-- TOC -->
<div class="modal fade" id="tocModal" tabindex="-1" role="dialog" aria-label="Table of Contents"
  aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <p class="modal-title">Table of Contents</p>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <div id="chapterSelector" class="list-group list-group-flush"></div>
      </div>
    </div>
  </div>
</div>


<!-- Language Controls -->
<div class="modal fade" id="languageControlsModal" tabindex="-1" role="dialog" aria-label="Language"
  aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <p class="modal-title">Language</p>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <div id="languageSelector" class="list-group list-group-flush"></div>
      </div>
    </div>
  </div>
</div>


<!-- Audio Controls -->
<div class="modal fade" id="audioControlsModal" tabindex="-1" role="dialog" aria-label="Audio Controls"
  aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <p class="modal-title">Audio</p>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">

        <fieldset id="readaloudSettingsContainer" class="container">
          <legend>Read Aloud</legend>
          <div class="row row-cols-12 xr-group">
            <div class="col">

              <div class="row row-cols-12">
                <div class="col">
                  <div class="audio-slider">
                    <img alt="" width="22" height="22" srcset="${baseUrl}images/xr_Volume.png 1x, ${baseUrl}images/xr_Volume@2x.png 2x" src="${baseUrl}images/xr_Volume.png">
                    <input type="range" class="custom-range" id="readaloudVolumeSlider"
                           oninput="app.readaloudVolume = this.value"
                           min="0" max="100" value="100"
                    >
                    <img alt="" width="22" height="22" srcset="${baseUrl}images/xr_Volume_2.png 1x, ${baseUrl}images/xr_Volume_2@2x.png 2x" src="${baseUrl}images/xr_Volume_2.png">
                  </div>
                </div>
              </div>

              <div class="row row-cols-12">
                <div class="col">
                  <div class="custom-control custom-checkbox">
                    <input id="readaloudTurnPagesCheckbox" type="checkbox" class="custom-control-input xr-control"
                           onchange="app.readaloudTurnsPagesAutomatically = this.checked;">
                    <label class="custom-control-label" for="readaloudTurnPagesCheckbox">Turn Pages Automatically</label>
                  </div>
                </div>
              </div>

              <div class="row row-cols-12">
                <div class="col">
                  <button id="readaloudToggleBtn" type="button" class="btn btn-block btn-primary xr-control"
                    onclick="app.toggleReadaloud();">Start Read Aloud</button>
                </div>
              </div>

            </div>
          </div>
        </fieldset>

        <fieldset id="soundtrackSettingsContainer" class="container">
          <legend>Soundtrack</legend>
          <div class="row row-cols-12 xr-group">
            <div class="col">

              <div class="row row-cols-12">
                <div class="col">
                  <div class="audio-slider">
                    <img alt="" width="22" height="22" srcset="${baseUrl}images/xr_Volume.png 1x, ${baseUrl}images/xr_Volume@2x.png 2x" src="${baseUrl}images/xr_Volume.png">
                    <input type="range" class="custom-range" id="soundtrackVolumeSlider"
                           oninput="app.soundtrackVolume = this.value"
                           min="0" max="100" value="100"
                    >
                    <img alt="" width="22" height="22" srcset="${baseUrl}images/xr_Volume_2.png 1x, ${baseUrl}images/xr_Volume_2@2x.png 2x" src="${baseUrl}images/xr_Volume_2.png">
                  </div>
                </div>
              </div>

              <div class="row row-cols-12">
                <div class="col">
                  <button id="soundtrackToggleBtn" type="button" class="btn btn-block btn-primary xr-control"
                    onclick="app.toggleSoundtrack();">Start Soundtrack</button>
                </div>
              </div>

            </div>
          </div>
        </fieldset>
      </div>
    </div>
  </div>
</div>

<!-- Search Controls -->
<div class="modal fade" id="searchControlsModal" tabindex="-1" role="dialog" aria-label="Search"
  aria-hidden="true">
  <div class="modal-dialog xr-right-panel modal-dialog-scrollable" role="document">
    <div class="modal-content">
      <div class="modal-body">
        <form onsubmit="app.searchInPage(); event.preventDefault(); return false;">
          <div class="form-group">
            <div class="input-group mb-2">
              <div class="input-group-prepend">
                <div class="input-group-text"><img alt="" srcset="${baseUrl}images/xr_Search.png 1x, ${baseUrl}images/xr_Search@2x.png 2x" src="${baseUrl}images/xr_Search.png"></div>
              </div>
              <input type="text" class="form-control" id="searchField" aria-label="Search Field" placeholder="Search" oninput="app.searchInProject()" autocomplete="off">
              <div class="input-group-append">
                <button type="button" class="input-group-text" onclick="app.clearSearch()"><img class="btn m-0 p-0" srcset="${baseUrl}images/xr_back.png 1x, ${baseUrl}images/xr_back@2x.png 2x" src="${baseUrl}images/xr_back.png" alt=""><span class="sr-only">Clear Search</span></button>
                <button type="button" class="input-group-text" data-dismiss="modal"><img class="btn m-0 p-0" srcset="${baseUrl}images/xr_X.png 1x, ${baseUrl}images/xr_X@2x.png 2x" src="${baseUrl}images/xr_X.png" alt=""><span class="sr-only">Close Search Dialog</span></button>
              </div>
            </div>
          </div>
        </form>

        <div class="searchResultsContainer"></div>
      </div>
    </div>
  </div>
</div>

<!-- Zoom Controls -->
<div class="modal fade" id="zoomControlsModal" tabindex="-1" role="dialog" aria-label="Zoom"
  aria-hidden="true" data-backdrop="false">
  <div class="modal-dialog xr-top-right-panel" role="document">
    <div class="modal-content">
      <div class="modal-body">
        <div class="d-flex align-items-center" style="gap: 6px;">
          <span>Zoom:</span>
          <button type="button" id="zoomOutBtn" class="btn btn-sm btn-outline-secondary xr-zoom-circle-btn" aria-label="Zoom out">&#x2212;</button>
          <div class="xr-zoom-field-wrapper">
            <input type="number" id="zoomField" class="form-control form-control-sm"
              min="50" max="300" step="10" value="100"
              aria-label="Zoom percentage" aria-valuemin="50" aria-valuemax="300" aria-valuenow="100">
            <span class="xr-zoom-unit" aria-hidden="true">%</span>
          </div>
          <button type="button" id="zoomInBtn" class="btn btn-sm btn-outline-secondary xr-zoom-circle-btn" aria-label="Zoom in">+</button>
          <button type="button" class="xr-btn" style="margin-left: 6px; width: 22px; height: 22px; background-size: 14px 14px;" data-dismiss="modal" aria-label="Close"><img src="${baseUrl}images/xr_X.png" srcset="${baseUrl}images/xr_X.png 1x, ${baseUrl}images/xr_X@2x.png 2x" alt="" aria-hidden="true" width="14" height="14"></button>
        </div>
      </div>
    </div>
  </div>
</div>

<div id="playScreen" style="display: none;">
  <img src="images/reader_play.svg" alt="" width="150" height="150">
</div>
`);
}


function getCookie(name) {
	const ca = document.cookie.split(';');
	const caLen = ca.length;
	const cookieName = `${name}=`;
	let c;
	for (let i = 0; i < caLen; i += 1) {
		c = ca[i].replace(/^\s+/g, '');
		if (c.indexOf(cookieName) === 0) {
			return c.substring(cookieName.length, c.length);
		}
	}
	return '';
}

function injectElement(elementType, attributes, dest) {
	var doc = window.document;
	var myElement = doc.createElement(elementType);
	if (Array.isArray(attributes)) {
		attributes.forEach(attr => {
			myElement.setAttribute(attr.name, attr.value);
		});
	} else {
		var keys = Object.keys(attributes);
		keys.forEach(key => {
			myElement.setAttribute(key, attributes[key]);
		});
	}

	const myPromise = new Promise((resolve, reject) => {
		myElement.addEventListener("load", function(){
			resolve('loaded');
		});
	});

	if (dest == "head") {
		doc.head.appendChild(myElement);
	} else {
		doc.body.appendChild(myElement);
	}

	return myPromise;
}

window.addEventListener('load', (event) => {
	const xreaderJsUrl = decodeURIComponent(getCookie("xreaderjs_url"));

	console.warn("loading xreader from " + xreaderJsUrl);

	var urlComponents = xreaderJsUrl.split("/");
	urlComponents.pop();
	urlComponents.pop();
	const baseUrl = urlComponents.join("/") + "/";

	replaceBody(baseUrl);

	injectElement("script", { src: baseUrl + "js/jquery.min.js" }, "head")
	.then((value) => { return injectElement("script", { src: baseUrl + "js/jquery.transit.min.js" }, "head"); })
	.then((value) => { return injectElement("script", { src: baseUrl + "js/core.js" }, "head"); })
	.then((value) => { return injectElement("script", { src: baseUrl + "js/underscore-min.js" }, "head"); })
	.then((value) => { return injectElement("script", { src: baseUrl + "js/blazy.min.js" }, "head"); })
	.then((value) => { return injectElement("script", { src: "./Payload/settings.js" }, "head"); })
	.then((value) => { return injectElement("script", { src: "./Payload/renditions-mobile.js" }, "head"); })
	.then((value) => { return injectElement("script", { src: "./Payload/renditions-desktop.js" }, "head");; })
	
	.then((value) => { return injectElement("link", { rel: "stylesheet", href:"https://stackpath.bootstrapcdn.com/bootstrap/4.1.3/css/bootstrap.min.css", integrity:"sha384-MCw98/SFnGE8fJT3GXwEOngsV7Zt27NXFoaoApmYm81iuXoPkFOJwJ8ERdknLPMO", crossorigin:"anonymous" }, "head"); })
	.then((value) => { return injectElement("script", { src:"https://stackpath.bootstrapcdn.com/bootstrap/4.1.3/js/bootstrap.min.js", integrity:"sha384-ChfqqxuZUCnJSK3+MXmPNIyE6ZbWh2IMqE241rYiqJxyMiZ6OW/JmZQ5stwEULTy", crossorigin:"anonymous" }, "head"); })
	
	.then((value) => { return injectElement("script", { src: baseUrl + "js/app.js" }, "head"); })

	.then((value) => { return injectElement("link", { rel: "stylesheet", href: baseUrl + "css/styles.css" }, "head"); })
	.then((value) => { return injectElement("link", { rel: "stylesheet", href: baseUrl + "css/custom.css" }, "head"); })
	.then((value) => { return injectElement("script", { src: baseUrl + "js/custom.js" }, "head"); })

	.then((value) => {
		setTimeout(function () { 
			app.windowLoaded = true;
			document.body.style.opacity = 1;
		}, 100);
		injectElement("link", { rel: "icon", type: "image/png", href: baseUrl + "images/favicon.png" }, "head");
	});

});