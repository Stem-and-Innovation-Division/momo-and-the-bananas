pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 3254;
pubcoder.page.title = pubcoder.page.title || "24";
pubcoder.page.number = pubcoder.page.number || 24;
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
var obj3508_onTap_activeActionGroupIndex = -1;
var obj3508_onTap_runningActionsCount = 0;
var obj3508_onTap_loopCount = 0;
var obj3259_onTap_activeActionGroupIndex = -1;
var obj3259_onTap_runningActionsCount = 0;
var obj3259_onTap_loopCount = 0;
var obj3262_onTap_activeActionGroupIndex = -1;
var obj3262_onTap_runningActionsCount = 0;
var obj3262_onTap_loopCount = 0;
var obj3268_onTap_activeActionGroupIndex = -1;
var obj3268_onTap_runningActionsCount = 0;
var obj3268_onTap_loopCount = 0;
var obj3278_onTap_activeActionGroupIndex = -1;
var obj3278_onTap_runningActionsCount = 0;
var obj3278_onTap_loopCount = 0;
var obj3275_onTap_activeActionGroupIndex = -1;
var obj3275_onTap_runningActionsCount = 0;
var obj3275_onTap_loopCount = 0;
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
		
obj3508_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3508_onTap_activeActionGroupIndex = -1;
		$("#obj3508").trigger("obj3508_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3508) {
				console.warn("de-queueing event obj3508." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3508").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3508_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3525();
function goToPage_3525() {
	window.obj3508_onTap_runningActionsCount = obj3508_onTap_runningActionsCount + 1;
	$("#anchor171")[0].click();
	window.obj3508_onTap_runningActionsCount = window.obj3508_onTap_runningActionsCount - 1;
if (window.obj3508_onTap_runningActionsCount < 0) {
	window.obj3508_onTap_runningActionsCount = 0;
} else if (window.obj3508_onTap_runningActionsCount == 0) {
	obj3508_onTap_actionGroup1();
}
}






















};
obj3508_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3508_onTap_activeActionGroupIndex = -1;
		$("#obj3508").trigger("obj3508_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3508) {
				console.warn("de-queueing event obj3508." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3508").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3508_onTap_activeActionGroupIndex = 1;
	























};
obj3259_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3259_onTap_activeActionGroupIndex = -1;
		$("#obj3259").trigger("obj3259_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3259) {
				console.warn("de-queueing event obj3259." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3259").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3259_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3261();
function goToPage_3261() {
	window.obj3259_onTap_runningActionsCount = obj3259_onTap_runningActionsCount + 1;
	$("#anchor173")[0].click();
	window.obj3259_onTap_runningActionsCount = window.obj3259_onTap_runningActionsCount - 1;
if (window.obj3259_onTap_runningActionsCount < 0) {
	window.obj3259_onTap_runningActionsCount = 0;
} else if (window.obj3259_onTap_runningActionsCount == 0) {
	obj3259_onTap_actionGroup1();
}
}






















};
obj3259_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3259_onTap_activeActionGroupIndex = -1;
		$("#obj3259").trigger("obj3259_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3259) {
				console.warn("de-queueing event obj3259." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3259").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3259_onTap_activeActionGroupIndex = 1;
	























};
obj3262_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3262_onTap_activeActionGroupIndex = -1;
		$("#obj3262").trigger("obj3262_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3262) {
				console.warn("de-queueing event obj3262." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3262").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3262_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3264();
function goToPage_3264() {
	window.obj3262_onTap_runningActionsCount = obj3262_onTap_runningActionsCount + 1;
	$("#anchor174")[0].click();
	window.obj3262_onTap_runningActionsCount = window.obj3262_onTap_runningActionsCount - 1;
if (window.obj3262_onTap_runningActionsCount < 0) {
	window.obj3262_onTap_runningActionsCount = 0;
} else if (window.obj3262_onTap_runningActionsCount == 0) {
	obj3262_onTap_actionGroup1();
}
}






















};
obj3262_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3262_onTap_activeActionGroupIndex = -1;
		$("#obj3262").trigger("obj3262_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3262) {
				console.warn("de-queueing event obj3262." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3262").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3262_onTap_activeActionGroupIndex = 1;
	























};
obj3268_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3268_onTap_activeActionGroupIndex = -1;
		$("#obj3268").trigger("obj3268_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3268) {
				console.warn("de-queueing event obj3268." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3268").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3268_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3473 
hide_3271();
function hide_3271() {
	var selector = "#obj3473";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3268_onTap_runningActionsCount = obj3268_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3268_onTap_runningActionsCount = window.obj3268_onTap_runningActionsCount - 1;
if (window.obj3268_onTap_runningActionsCount < 0) {
	window.obj3268_onTap_runningActionsCount = 0;
} else if (window.obj3268_onTap_runningActionsCount == 0) {
	obj3268_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3271(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3268_onTap_runningActionsCount = window.obj3268_onTap_runningActionsCount - 1;
if (window.obj3268_onTap_runningActionsCount < 0) {
	window.obj3268_onTap_runningActionsCount = 0;
} else if (window.obj3268_onTap_runningActionsCount == 0) {
	obj3268_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj3268 
hide_3272();
function hide_3272() {
	var selector = "#obj3268";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3268_onTap_runningActionsCount = obj3268_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3268_onTap_runningActionsCount = window.obj3268_onTap_runningActionsCount - 1;
if (window.obj3268_onTap_runningActionsCount < 0) {
	window.obj3268_onTap_runningActionsCount = 0;
} else if (window.obj3268_onTap_runningActionsCount == 0) {
	obj3268_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3272(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3268_onTap_runningActionsCount = window.obj3268_onTap_runningActionsCount - 1;
if (window.obj3268_onTap_runningActionsCount < 0) {
	window.obj3268_onTap_runningActionsCount = 0;
} else if (window.obj3268_onTap_runningActionsCount == 0) {
	obj3268_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj3278
(function(){
	window.obj3268_onTap_runningActionsCount = obj3268_onTap_runningActionsCount + 1;

	var selector = "#obj3278";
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
					window.obj3268_onTap_runningActionsCount = window.obj3268_onTap_runningActionsCount - 1;
if (window.obj3268_onTap_runningActionsCount < 0) {
	window.obj3268_onTap_runningActionsCount = 0;
} else if (window.obj3268_onTap_runningActionsCount == 0) {
	obj3268_onTap_actionGroup1();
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
				window.obj3268_onTap_runningActionsCount = window.obj3268_onTap_runningActionsCount - 1;
if (window.obj3268_onTap_runningActionsCount < 0) {
	window.obj3268_onTap_runningActionsCount = 0;
} else if (window.obj3268_onTap_runningActionsCount == 0) {
	obj3268_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj3473 
stopMovie_3270();
function stopMovie_3270() {
	window.obj3268_onTap_runningActionsCount = obj3268_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3473")[0];
	myVideo.pause();
	window.obj3268_onTap_runningActionsCount = window.obj3268_onTap_runningActionsCount - 1;
if (window.obj3268_onTap_runningActionsCount < 0) {
	window.obj3268_onTap_runningActionsCount = 0;
} else if (window.obj3268_onTap_runningActionsCount == 0) {
	obj3268_onTap_actionGroup1();
}
}


















};
obj3268_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3268_onTap_activeActionGroupIndex = -1;
		$("#obj3268").trigger("obj3268_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3268) {
				console.warn("de-queueing event obj3268." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3268").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3268_onTap_activeActionGroupIndex = 1;
	























};
obj3278_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3278_onTap_activeActionGroupIndex = -1;
		$("#obj3278").trigger("obj3278_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3278) {
				console.warn("de-queueing event obj3278." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3278").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3278_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj3473
(function(){
	window.obj3278_onTap_runningActionsCount = obj3278_onTap_runningActionsCount + 1;

	var selector = "#obj3473";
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
					window.obj3278_onTap_runningActionsCount = window.obj3278_onTap_runningActionsCount - 1;
if (window.obj3278_onTap_runningActionsCount < 0) {
	window.obj3278_onTap_runningActionsCount = 0;
} else if (window.obj3278_onTap_runningActionsCount == 0) {
	obj3278_onTap_actionGroup1();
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
				window.obj3278_onTap_runningActionsCount = window.obj3278_onTap_runningActionsCount - 1;
if (window.obj3278_onTap_runningActionsCount < 0) {
	window.obj3278_onTap_runningActionsCount = 0;
} else if (window.obj3278_onTap_runningActionsCount == 0) {
	obj3278_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3278_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3278_onTap_activeActionGroupIndex = -1;
		$("#obj3278").trigger("obj3278_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3278) {
				console.warn("de-queueing event obj3278." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3278").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3278_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj3473 
playMovie_3281();
function playMovie_3281() {
	window.obj3278_onTap_runningActionsCount = obj3278_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3473")[0];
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
		    window.obj3278_onTap_runningActionsCount = window.obj3278_onTap_runningActionsCount - 1;
if (window.obj3278_onTap_runningActionsCount < 0) {
	window.obj3278_onTap_runningActionsCount = 0;
} else if (window.obj3278_onTap_runningActionsCount == 0) {
	obj3278_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3278_onTap_runningActionsCount = window.obj3278_onTap_runningActionsCount - 1;
if (window.obj3278_onTap_runningActionsCount < 0) {
	window.obj3278_onTap_runningActionsCount = 0;
} else if (window.obj3278_onTap_runningActionsCount == 0) {
	obj3278_onTap_actionGroup2();
}
	}
}



















};
obj3278_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3278_onTap_activeActionGroupIndex = -1;
		$("#obj3278").trigger("obj3278_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3278) {
				console.warn("de-queueing event obj3278." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3278").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3278_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3278 
hide_3282();
function hide_3282() {
	var selector = "#obj3278";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3278_onTap_runningActionsCount = obj3278_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3278_onTap_runningActionsCount = window.obj3278_onTap_runningActionsCount - 1;
if (window.obj3278_onTap_runningActionsCount < 0) {
	window.obj3278_onTap_runningActionsCount = 0;
} else if (window.obj3278_onTap_runningActionsCount == 0) {
	obj3278_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3282(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3278_onTap_runningActionsCount = window.obj3278_onTap_runningActionsCount - 1;
if (window.obj3278_onTap_runningActionsCount < 0) {
	window.obj3278_onTap_runningActionsCount = 0;
} else if (window.obj3278_onTap_runningActionsCount == 0) {
	obj3278_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj3278_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3278_onTap_activeActionGroupIndex = -1;
		$("#obj3278").trigger("obj3278_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3278) {
				console.warn("de-queueing event obj3278." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3278").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3278_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj3268
(function(){
	window.obj3278_onTap_runningActionsCount = obj3278_onTap_runningActionsCount + 1;

	var selector = "#obj3268";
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
					window.obj3278_onTap_runningActionsCount = window.obj3278_onTap_runningActionsCount - 1;
if (window.obj3278_onTap_runningActionsCount < 0) {
	window.obj3278_onTap_runningActionsCount = 0;
} else if (window.obj3278_onTap_runningActionsCount == 0) {
	obj3278_onTap_actionGroup4();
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
				window.obj3278_onTap_runningActionsCount = window.obj3278_onTap_runningActionsCount - 1;
if (window.obj3278_onTap_runningActionsCount < 0) {
	window.obj3278_onTap_runningActionsCount = 0;
} else if (window.obj3278_onTap_runningActionsCount == 0) {
	obj3278_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3278_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3278_onTap_activeActionGroupIndex = -1;
		$("#obj3278").trigger("obj3278_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3278) {
				console.warn("de-queueing event obj3278." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3278").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3278_onTap_activeActionGroupIndex = 4;
	























};
obj3275_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3275_onTap_activeActionGroupIndex = -1;
		$("#obj3275").trigger("obj3275_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3275) {
				console.warn("de-queueing event obj3275." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3275").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3275_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3277();
function goToPage_3277() {
	window.obj3275_onTap_runningActionsCount = obj3275_onTap_runningActionsCount + 1;
	$("#anchor175")[0].click();
	window.obj3275_onTap_runningActionsCount = window.obj3275_onTap_runningActionsCount - 1;
if (window.obj3275_onTap_runningActionsCount < 0) {
	window.obj3275_onTap_runningActionsCount = 0;
} else if (window.obj3275_onTap_runningActionsCount == 0) {
	obj3275_onTap_actionGroup1();
}
}






















};
obj3275_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3275_onTap_activeActionGroupIndex = -1;
		$("#obj3275").trigger("obj3275_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3275) {
				console.warn("de-queueing event obj3275." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3275").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3275_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		



/*
 *
 *   obj3508: Event Touch Down
 *
 */
$("#obj3508").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3508_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3508_onTap is still running");
	return;
}
var obj3508_onTap_runningActionsCount = 0;
var obj3508_onTap_loopCount = 0;
obj3508_onTap_actionGroup0();
});


















































/*
 *
 *   obj3259: Event Touch Down
 *
 */
$("#obj3259").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3259_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3259_onTap is still running");
	return;
}
var obj3259_onTap_runningActionsCount = 0;
var obj3259_onTap_loopCount = 0;
obj3259_onTap_actionGroup0();
});










/*
 *
 *   obj3262: Event Touch Down
 *
 */
$("#obj3262").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3262_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3262_onTap is still running");
	return;
}
var obj3262_onTap_runningActionsCount = 0;
var obj3262_onTap_loopCount = 0;
obj3262_onTap_actionGroup0();
});




















/*
 *
 *   obj3268: Event Touch Down
 *
 */
$("#obj3268").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3268_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3268_onTap is still running");
	return;
}
var obj3268_onTap_runningActionsCount = 0;
var obj3268_onTap_loopCount = 0;
obj3268_onTap_actionGroup0();
});










/*
 *
 *   obj3278: Event Touch Down
 *
 */
$("#obj3278").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3278_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3278_onTap is still running");
	return;
}
var obj3278_onTap_runningActionsCount = 0;
var obj3278_onTap_loopCount = 0;
obj3278_onTap_actionGroup0();
});










/*
 *
 *   obj3275: Event Touch Down
 *
 */
$("#obj3275").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3275_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3275_onTap is still running");
	return;
}
var obj3275_onTap_runningActionsCount = 0;
var obj3275_onTap_loopCount = 0;
obj3275_onTap_actionGroup0();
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
	
$("#obj3508").trigger('SCEventShow');
$("#obj3447").trigger('SCEventShow');
$("#obj3257").trigger('SCEventShow');
$("#obj3286").trigger('SCEventShow');
$("#obj3259").trigger('SCEventShow');
$("#obj3262").trigger('SCEventShow');
$("#obj3265").trigger('SCEventShow');
$("#obj3278").trigger('SCEventShow');
$("#obj3275").trigger('SCEventShow');
	
});