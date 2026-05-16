pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 3186;
pubcoder.page.title = pubcoder.page.title || "23";
pubcoder.page.number = pubcoder.page.number || 23;
pubcoder.page.alias = pubcoder.page.alias || "";

var ua = navigator.userAgent.toLowerCase();
var touchDownEvent;
var touchUpEvent;
var isMobile;
var aigX = 0, aigY = 0;
var askAudioPermission = false;

/*
 * 
 * Init Action Lists
 *
 * 
 */
var obj3510_onTap_activeActionGroupIndex = -1;
var obj3510_onTap_runningActionsCount = 0;
var obj3510_onTap_loopCount = 0;
var obj3191_onTap_activeActionGroupIndex = -1;
var obj3191_onTap_runningActionsCount = 0;
var obj3191_onTap_loopCount = 0;
var obj3194_onTap_activeActionGroupIndex = -1;
var obj3194_onTap_runningActionsCount = 0;
var obj3194_onTap_loopCount = 0;
var obj3200_onTap_activeActionGroupIndex = -1;
var obj3200_onTap_runningActionsCount = 0;
var obj3200_onTap_loopCount = 0;
var obj3210_onTap_activeActionGroupIndex = -1;
var obj3210_onTap_runningActionsCount = 0;
var obj3210_onTap_loopCount = 0;
var obj3207_onTap_activeActionGroupIndex = -1;
var obj3207_onTap_runningActionsCount = 0;
var obj3207_onTap_loopCount = 0;
/*
 * 
 * Init SCCounter
 *
 * 
 */
 
 $(window).on(PubCoder.Events.PageLoad, function(){
	window.eventObj = {};
	/*
	 * 
	 * Init SCAnimation
	 * 
	 * 
	 */
	
	/*
	 *
	 *   Init Shake
	 *
	 */
	window.addEventListener('shake', function () {
		
	}, false);
	
	/*
	 *
	 *   Init Masked Images
	 *
	 */
	 
 	/*
	 * 
	 * Init SCPhotogallery
	 * 
	 * 
	 */
	
 	/*
	 * 
	 * Init SCQuizMulti
	 * 
	 * 
	 */
	
 	/*
	 * 
	 * Init SCDrawer
	 * 
	 * 
	 */
	
    
 	/*
	 * 
	 * Init SCWPanZoom
	 * 
	 * 
	 */
	
    
 	/*
	 * 
	 * Init SCWMemoryGame
	 * 
	 * 
	 */
	
	/*
	 * 
	 * Init SCCrosswords
	 * 
	 * 
	 */
	
	/*
	 * 
	 * Init SCFillInTheGaps
	 * 
	 * 
	 */
	
	/*
	 * 
	 * Init SCTrueFalse
	 * 
	 * 
	 */
	
	
	/*
	 *
	 * Init SCMatchWordWithPicture
	 *
	 *
	 */
	
	/*
	 *
	 * Init SCEditableText
	 *
	 *
	 */
	

	if(! navigator.userAgent.match(/PubCoderHelper/i)) {
		/*
		 *
	 	 *   Action Groups
	 	 *
	 	 */
		
obj3510_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3510_onTap_activeActionGroupIndex = -1;
		$("#obj3510").trigger("obj3510_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3510) {
				console.warn("de-queueing event obj3510." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3510").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3510_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3524();
function goToPage_3524() {
	window.obj3510_onTap_runningActionsCount = obj3510_onTap_runningActionsCount + 1;
	$("#anchor164")[0].click();
	window.obj3510_onTap_runningActionsCount = window.obj3510_onTap_runningActionsCount - 1;
if (window.obj3510_onTap_runningActionsCount < 0) {
	window.obj3510_onTap_runningActionsCount = 0;
} else if (window.obj3510_onTap_runningActionsCount == 0) {
	obj3510_onTap_actionGroup1();
}
}






















};
obj3510_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3510_onTap_activeActionGroupIndex = -1;
		$("#obj3510").trigger("obj3510_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3510) {
				console.warn("de-queueing event obj3510." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3510").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3510_onTap_activeActionGroupIndex = 1;
	























};
obj3191_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3191_onTap_activeActionGroupIndex = -1;
		$("#obj3191").trigger("obj3191_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3191) {
				console.warn("de-queueing event obj3191." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3191").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3191_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3193();
function goToPage_3193() {
	window.obj3191_onTap_runningActionsCount = obj3191_onTap_runningActionsCount + 1;
	$("#anchor166")[0].click();
	window.obj3191_onTap_runningActionsCount = window.obj3191_onTap_runningActionsCount - 1;
if (window.obj3191_onTap_runningActionsCount < 0) {
	window.obj3191_onTap_runningActionsCount = 0;
} else if (window.obj3191_onTap_runningActionsCount == 0) {
	obj3191_onTap_actionGroup1();
}
}






















};
obj3191_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3191_onTap_activeActionGroupIndex = -1;
		$("#obj3191").trigger("obj3191_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3191) {
				console.warn("de-queueing event obj3191." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3191").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3191_onTap_activeActionGroupIndex = 1;
	























};
obj3194_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3194_onTap_activeActionGroupIndex = -1;
		$("#obj3194").trigger("obj3194_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3194) {
				console.warn("de-queueing event obj3194." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3194").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3194_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3196();
function goToPage_3196() {
	window.obj3194_onTap_runningActionsCount = obj3194_onTap_runningActionsCount + 1;
	$("#anchor167")[0].click();
	window.obj3194_onTap_runningActionsCount = window.obj3194_onTap_runningActionsCount - 1;
if (window.obj3194_onTap_runningActionsCount < 0) {
	window.obj3194_onTap_runningActionsCount = 0;
} else if (window.obj3194_onTap_runningActionsCount == 0) {
	obj3194_onTap_actionGroup1();
}
}






















};
obj3194_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3194_onTap_activeActionGroupIndex = -1;
		$("#obj3194").trigger("obj3194_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3194) {
				console.warn("de-queueing event obj3194." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3194").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3194_onTap_activeActionGroupIndex = 1;
	























};
obj3200_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3200_onTap_activeActionGroupIndex = -1;
		$("#obj3200").trigger("obj3200_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3200) {
				console.warn("de-queueing event obj3200." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3200").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3200_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3470 
hide_3203();
function hide_3203() {
	var selector = "#obj3470";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3200_onTap_runningActionsCount = obj3200_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3200_onTap_runningActionsCount = window.obj3200_onTap_runningActionsCount - 1;
if (window.obj3200_onTap_runningActionsCount < 0) {
	window.obj3200_onTap_runningActionsCount = 0;
} else if (window.obj3200_onTap_runningActionsCount == 0) {
	obj3200_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3203(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3200_onTap_runningActionsCount = window.obj3200_onTap_runningActionsCount - 1;
if (window.obj3200_onTap_runningActionsCount < 0) {
	window.obj3200_onTap_runningActionsCount = 0;
} else if (window.obj3200_onTap_runningActionsCount == 0) {
	obj3200_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj3200 
hide_3204();
function hide_3204() {
	var selector = "#obj3200";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3200_onTap_runningActionsCount = obj3200_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3200_onTap_runningActionsCount = window.obj3200_onTap_runningActionsCount - 1;
if (window.obj3200_onTap_runningActionsCount < 0) {
	window.obj3200_onTap_runningActionsCount = 0;
} else if (window.obj3200_onTap_runningActionsCount == 0) {
	obj3200_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3204(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3200_onTap_runningActionsCount = window.obj3200_onTap_runningActionsCount - 1;
if (window.obj3200_onTap_runningActionsCount < 0) {
	window.obj3200_onTap_runningActionsCount = 0;
} else if (window.obj3200_onTap_runningActionsCount == 0) {
	obj3200_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj3210
(function(){
	window.obj3200_onTap_runningActionsCount = obj3200_onTap_runningActionsCount + 1;

	var selector = "#obj3210";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj3200_onTap_runningActionsCount = window.obj3200_onTap_runningActionsCount - 1;
if (window.obj3200_onTap_runningActionsCount < 0) {
	window.obj3200_onTap_runningActionsCount = 0;
} else if (window.obj3200_onTap_runningActionsCount == 0) {
	obj3200_onTap_actionGroup1();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj3200_onTap_runningActionsCount = window.obj3200_onTap_runningActionsCount - 1;
if (window.obj3200_onTap_runningActionsCount < 0) {
	window.obj3200_onTap_runningActionsCount = 0;
} else if (window.obj3200_onTap_runningActionsCount == 0) {
	obj3200_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj3470 
stopMovie_3202();
function stopMovie_3202() {
	window.obj3200_onTap_runningActionsCount = obj3200_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3470")[0];
	myVideo.pause();
	window.obj3200_onTap_runningActionsCount = window.obj3200_onTap_runningActionsCount - 1;
if (window.obj3200_onTap_runningActionsCount < 0) {
	window.obj3200_onTap_runningActionsCount = 0;
} else if (window.obj3200_onTap_runningActionsCount == 0) {
	obj3200_onTap_actionGroup1();
}
}


















};
obj3200_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3200_onTap_activeActionGroupIndex = -1;
		$("#obj3200").trigger("obj3200_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3200) {
				console.warn("de-queueing event obj3200." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3200").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3200_onTap_activeActionGroupIndex = 1;
	























};
obj3210_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3210_onTap_activeActionGroupIndex = -1;
		$("#obj3210").trigger("obj3210_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3210) {
				console.warn("de-queueing event obj3210." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3210").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3210_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj3470
(function(){
	window.obj3210_onTap_runningActionsCount = obj3210_onTap_runningActionsCount + 1;

	var selector = "#obj3470";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj3210_onTap_runningActionsCount = window.obj3210_onTap_runningActionsCount - 1;
if (window.obj3210_onTap_runningActionsCount < 0) {
	window.obj3210_onTap_runningActionsCount = 0;
} else if (window.obj3210_onTap_runningActionsCount == 0) {
	obj3210_onTap_actionGroup1();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj3210_onTap_runningActionsCount = window.obj3210_onTap_runningActionsCount - 1;
if (window.obj3210_onTap_runningActionsCount < 0) {
	window.obj3210_onTap_runningActionsCount = 0;
} else if (window.obj3210_onTap_runningActionsCount == 0) {
	obj3210_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3210_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3210_onTap_activeActionGroupIndex = -1;
		$("#obj3210").trigger("obj3210_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3210) {
				console.warn("de-queueing event obj3210." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3210").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3210_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj3470 
playMovie_3213();
function playMovie_3213() {
	window.obj3210_onTap_runningActionsCount = obj3210_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3470")[0];
	var playFromBeginning = true;
	var waitForCompletion = false;
	var doFullscreen = false;
	if (playFromBeginning) myVideo.currentTime = 0;
	myVideo.play();
	try {
		if (doFullscreen) {
			function scheduleFullscreen(msec, tries) {
				if (typeof(tries) === "undefined") {
					tries = 1;
				} else if (tries > 5) return;
				var fn;
				if (myVideo.requestFullscreen) {
					console.warn("requestFullscreen;");
					fn = myVideo.requestFullscreen;
				} else if (myVideo.mozRequestFullScreen) {
					console.warn("mozRequestFullScreen;");
					fn = myVideo.mozRequestFullScreen;
				} else if (myVideo.webkitRequestFullscreen) {
					console.warn("webkitRequestFullscreen;");
					fn = myVideo.webkitRequestFullscreen;
				} else if (myVideo.msRequestFullscreen) {
					console.warn("msRequestFullscreen;");
					fn = myVideo.msRequestFullscreen;
				} else if (myVideo.webkitEnterFullscreen) {
					console.warn("webkitEnterFullscreen");
					fn = myVideo.webkitEnterFullscreen
				} else {
					console.warn("no fullscreen support");
					return;
				}
				if (fn == myVideo.webkitEnterFullscreen) {
					try {
						fn.call(myVideo);
					} catch (error) {
						scheduleFullscreen(1000, tries++);
					}
				} else {
					fn.call(myVideo).catch(function (err) { scheduleFullscreen(1000, tries++); });
				}
			}
			scheduleFullscreen(0);
		}
	} catch (error) {
		// do nothing, just don't go fullscreen
	}
	if (waitForCompletion) {
		var actionEnded = function() {
			this.removeEventListener('pause',arguments.callee,false);
			this.removeEventListener('ended',arguments.callee,false);
		    window.obj3210_onTap_runningActionsCount = window.obj3210_onTap_runningActionsCount - 1;
if (window.obj3210_onTap_runningActionsCount < 0) {
	window.obj3210_onTap_runningActionsCount = 0;
} else if (window.obj3210_onTap_runningActionsCount == 0) {
	obj3210_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3210_onTap_runningActionsCount = window.obj3210_onTap_runningActionsCount - 1;
if (window.obj3210_onTap_runningActionsCount < 0) {
	window.obj3210_onTap_runningActionsCount = 0;
} else if (window.obj3210_onTap_runningActionsCount == 0) {
	obj3210_onTap_actionGroup2();
}
	}
}



















};
obj3210_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3210_onTap_activeActionGroupIndex = -1;
		$("#obj3210").trigger("obj3210_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3210) {
				console.warn("de-queueing event obj3210." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3210").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3210_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3210 
hide_3214();
function hide_3214() {
	var selector = "#obj3210";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3210_onTap_runningActionsCount = obj3210_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3210_onTap_runningActionsCount = window.obj3210_onTap_runningActionsCount - 1;
if (window.obj3210_onTap_runningActionsCount < 0) {
	window.obj3210_onTap_runningActionsCount = 0;
} else if (window.obj3210_onTap_runningActionsCount == 0) {
	obj3210_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3214(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3210_onTap_runningActionsCount = window.obj3210_onTap_runningActionsCount - 1;
if (window.obj3210_onTap_runningActionsCount < 0) {
	window.obj3210_onTap_runningActionsCount = 0;
} else if (window.obj3210_onTap_runningActionsCount == 0) {
	obj3210_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj3210_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3210_onTap_activeActionGroupIndex = -1;
		$("#obj3210").trigger("obj3210_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3210) {
				console.warn("de-queueing event obj3210." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3210").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3210_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj3200
(function(){
	window.obj3210_onTap_runningActionsCount = obj3210_onTap_runningActionsCount + 1;

	var selector = "#obj3200";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj3210_onTap_runningActionsCount = window.obj3210_onTap_runningActionsCount - 1;
if (window.obj3210_onTap_runningActionsCount < 0) {
	window.obj3210_onTap_runningActionsCount = 0;
} else if (window.obj3210_onTap_runningActionsCount == 0) {
	obj3210_onTap_actionGroup4();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj3210_onTap_runningActionsCount = window.obj3210_onTap_runningActionsCount - 1;
if (window.obj3210_onTap_runningActionsCount < 0) {
	window.obj3210_onTap_runningActionsCount = 0;
} else if (window.obj3210_onTap_runningActionsCount == 0) {
	obj3210_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3210_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3210_onTap_activeActionGroupIndex = -1;
		$("#obj3210").trigger("obj3210_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3210) {
				console.warn("de-queueing event obj3210." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3210").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3210_onTap_activeActionGroupIndex = 4;
	























};
obj3207_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3207_onTap_activeActionGroupIndex = -1;
		$("#obj3207").trigger("obj3207_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3207) {
				console.warn("de-queueing event obj3207." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3207").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3207_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3209();
function goToPage_3209() {
	window.obj3207_onTap_runningActionsCount = obj3207_onTap_runningActionsCount + 1;
	$("#anchor168")[0].click();
	window.obj3207_onTap_runningActionsCount = window.obj3207_onTap_runningActionsCount - 1;
if (window.obj3207_onTap_runningActionsCount < 0) {
	window.obj3207_onTap_runningActionsCount = 0;
} else if (window.obj3207_onTap_runningActionsCount == 0) {
	obj3207_onTap_actionGroup1();
}
}






















};
obj3207_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3207_onTap_activeActionGroupIndex = -1;
		$("#obj3207").trigger("obj3207_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3207) {
				console.warn("de-queueing event obj3207." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3207").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3207_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		



/*
 *
 *   obj3510: Event Touch Down
 *
 */
$("#obj3510").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3510_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3510_onTap is still running");
	return;
}
var obj3510_onTap_runningActionsCount = 0;
var obj3510_onTap_loopCount = 0;
obj3510_onTap_actionGroup0();
});


















































/*
 *
 *   obj3191: Event Touch Down
 *
 */
$("#obj3191").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3191_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3191_onTap is still running");
	return;
}
var obj3191_onTap_runningActionsCount = 0;
var obj3191_onTap_loopCount = 0;
obj3191_onTap_actionGroup0();
});










/*
 *
 *   obj3194: Event Touch Down
 *
 */
$("#obj3194").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3194_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3194_onTap is still running");
	return;
}
var obj3194_onTap_runningActionsCount = 0;
var obj3194_onTap_loopCount = 0;
obj3194_onTap_actionGroup0();
});




















/*
 *
 *   obj3200: Event Touch Down
 *
 */
$("#obj3200").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3200_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3200_onTap is still running");
	return;
}
var obj3200_onTap_runningActionsCount = 0;
var obj3200_onTap_loopCount = 0;
obj3200_onTap_actionGroup0();
});










/*
 *
 *   obj3210: Event Touch Down
 *
 */
$("#obj3210").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3210_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3210_onTap is still running");
	return;
}
var obj3210_onTap_runningActionsCount = 0;
var obj3210_onTap_loopCount = 0;
obj3210_onTap_actionGroup0();
});










/*
 *
 *   obj3207: Event Touch Down
 *
 */
$("#obj3207").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3207_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3207_onTap is still running");
	return;
}
var obj3207_onTap_runningActionsCount = 0;
var obj3207_onTap_loopCount = 0;
obj3207_onTap_actionGroup0();
});







		
		
		/*
		 *
	 	 *  Page is ready to be played
	 	 *
	 	 */
		XPUB.ready();
	 }
});
$(window).on(pubcoder.events.pagePlay, function() {
	$(window).trigger(pubcoder.events.pageReady);
	if (pubcoder.isInteractionObserverSupported) {
		var ob = new IntersectionObserver(function(entries) {
			$(entries).each(function (index, entry) {
				if (entry.isIntersecting) {
					$(entry.target).trigger(pubcoder.events.appear);
				} else {
					$(entry.target).trigger(pubcoder.events.disappear);
				}
			});
		}, {
			root: null,
			rootMargin: "0px",
			threshold: 0
		});
		$(".SCView").each(function (i, el) {
			ob.observe(el);
		});	
	}
	
$("#obj3510").trigger('SCEventShow');
$("#obj3218").trigger('SCEventShow');
$("#obj3443").trigger('SCEventShow');
$("#obj3189").trigger('SCEventShow');
$("#obj3191").trigger('SCEventShow');
$("#obj3194").trigger('SCEventShow');
$("#obj3197").trigger('SCEventShow');
$("#obj3210").trigger('SCEventShow');
$("#obj3207").trigger('SCEventShow');
	
});