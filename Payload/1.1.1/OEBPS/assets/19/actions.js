pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 3039;
pubcoder.page.title = pubcoder.page.title || "19";
pubcoder.page.number = pubcoder.page.number || 19;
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
var obj3518_onTap_activeActionGroupIndex = -1;
var obj3518_onTap_runningActionsCount = 0;
var obj3518_onTap_loopCount = 0;
var obj3044_onTap_activeActionGroupIndex = -1;
var obj3044_onTap_runningActionsCount = 0;
var obj3044_onTap_loopCount = 0;
var obj3047_onTap_activeActionGroupIndex = -1;
var obj3047_onTap_runningActionsCount = 0;
var obj3047_onTap_loopCount = 0;
var obj3053_onTap_activeActionGroupIndex = -1;
var obj3053_onTap_runningActionsCount = 0;
var obj3053_onTap_loopCount = 0;
var obj3063_onTap_activeActionGroupIndex = -1;
var obj3063_onTap_runningActionsCount = 0;
var obj3063_onTap_loopCount = 0;
var obj3060_onTap_activeActionGroupIndex = -1;
var obj3060_onTap_runningActionsCount = 0;
var obj3060_onTap_loopCount = 0;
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
		
obj3518_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3518_onTap_activeActionGroupIndex = -1;
		$("#obj3518").trigger("obj3518_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3518) {
				console.warn("de-queueing event obj3518." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3518").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3518_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3520();
function goToPage_3520() {
	window.obj3518_onTap_runningActionsCount = obj3518_onTap_runningActionsCount + 1;
	$("#anchor136")[0].click();
	window.obj3518_onTap_runningActionsCount = window.obj3518_onTap_runningActionsCount - 1;
if (window.obj3518_onTap_runningActionsCount < 0) {
	window.obj3518_onTap_runningActionsCount = 0;
} else if (window.obj3518_onTap_runningActionsCount == 0) {
	obj3518_onTap_actionGroup1();
}
}






















};
obj3518_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3518_onTap_activeActionGroupIndex = -1;
		$("#obj3518").trigger("obj3518_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3518) {
				console.warn("de-queueing event obj3518." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3518").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3518_onTap_activeActionGroupIndex = 1;
	























};
obj3044_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3044_onTap_activeActionGroupIndex = -1;
		$("#obj3044").trigger("obj3044_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3044) {
				console.warn("de-queueing event obj3044." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3044").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3044_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3046();
function goToPage_3046() {
	window.obj3044_onTap_runningActionsCount = obj3044_onTap_runningActionsCount + 1;
	$("#anchor138")[0].click();
	window.obj3044_onTap_runningActionsCount = window.obj3044_onTap_runningActionsCount - 1;
if (window.obj3044_onTap_runningActionsCount < 0) {
	window.obj3044_onTap_runningActionsCount = 0;
} else if (window.obj3044_onTap_runningActionsCount == 0) {
	obj3044_onTap_actionGroup1();
}
}






















};
obj3044_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3044_onTap_activeActionGroupIndex = -1;
		$("#obj3044").trigger("obj3044_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3044) {
				console.warn("de-queueing event obj3044." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3044").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3044_onTap_activeActionGroupIndex = 1;
	























};
obj3047_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3047_onTap_activeActionGroupIndex = -1;
		$("#obj3047").trigger("obj3047_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3047) {
				console.warn("de-queueing event obj3047." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3047").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3047_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3049();
function goToPage_3049() {
	window.obj3047_onTap_runningActionsCount = obj3047_onTap_runningActionsCount + 1;
	$("#anchor139")[0].click();
	window.obj3047_onTap_runningActionsCount = window.obj3047_onTap_runningActionsCount - 1;
if (window.obj3047_onTap_runningActionsCount < 0) {
	window.obj3047_onTap_runningActionsCount = 0;
} else if (window.obj3047_onTap_runningActionsCount == 0) {
	obj3047_onTap_actionGroup1();
}
}






















};
obj3047_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3047_onTap_activeActionGroupIndex = -1;
		$("#obj3047").trigger("obj3047_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3047) {
				console.warn("de-queueing event obj3047." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3047").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3047_onTap_activeActionGroupIndex = 1;
	























};
obj3053_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3053_onTap_activeActionGroupIndex = -1;
		$("#obj3053").trigger("obj3053_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3053) {
				console.warn("de-queueing event obj3053." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3053").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3053_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3458 
hide_3056();
function hide_3056() {
	var selector = "#obj3458";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3053_onTap_runningActionsCount = obj3053_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3053_onTap_runningActionsCount = window.obj3053_onTap_runningActionsCount - 1;
if (window.obj3053_onTap_runningActionsCount < 0) {
	window.obj3053_onTap_runningActionsCount = 0;
} else if (window.obj3053_onTap_runningActionsCount == 0) {
	obj3053_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3056(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3053_onTap_runningActionsCount = window.obj3053_onTap_runningActionsCount - 1;
if (window.obj3053_onTap_runningActionsCount < 0) {
	window.obj3053_onTap_runningActionsCount = 0;
} else if (window.obj3053_onTap_runningActionsCount == 0) {
	obj3053_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj3053 
hide_3057();
function hide_3057() {
	var selector = "#obj3053";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3053_onTap_runningActionsCount = obj3053_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3053_onTap_runningActionsCount = window.obj3053_onTap_runningActionsCount - 1;
if (window.obj3053_onTap_runningActionsCount < 0) {
	window.obj3053_onTap_runningActionsCount = 0;
} else if (window.obj3053_onTap_runningActionsCount == 0) {
	obj3053_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3057(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3053_onTap_runningActionsCount = window.obj3053_onTap_runningActionsCount - 1;
if (window.obj3053_onTap_runningActionsCount < 0) {
	window.obj3053_onTap_runningActionsCount = 0;
} else if (window.obj3053_onTap_runningActionsCount == 0) {
	obj3053_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj3063
(function(){
	window.obj3053_onTap_runningActionsCount = obj3053_onTap_runningActionsCount + 1;

	var selector = "#obj3063";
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
					window.obj3053_onTap_runningActionsCount = window.obj3053_onTap_runningActionsCount - 1;
if (window.obj3053_onTap_runningActionsCount < 0) {
	window.obj3053_onTap_runningActionsCount = 0;
} else if (window.obj3053_onTap_runningActionsCount == 0) {
	obj3053_onTap_actionGroup1();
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
				window.obj3053_onTap_runningActionsCount = window.obj3053_onTap_runningActionsCount - 1;
if (window.obj3053_onTap_runningActionsCount < 0) {
	window.obj3053_onTap_runningActionsCount = 0;
} else if (window.obj3053_onTap_runningActionsCount == 0) {
	obj3053_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj3458 
stopMovie_3055();
function stopMovie_3055() {
	window.obj3053_onTap_runningActionsCount = obj3053_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3458")[0];
	myVideo.pause();
	window.obj3053_onTap_runningActionsCount = window.obj3053_onTap_runningActionsCount - 1;
if (window.obj3053_onTap_runningActionsCount < 0) {
	window.obj3053_onTap_runningActionsCount = 0;
} else if (window.obj3053_onTap_runningActionsCount == 0) {
	obj3053_onTap_actionGroup1();
}
}


















};
obj3053_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3053_onTap_activeActionGroupIndex = -1;
		$("#obj3053").trigger("obj3053_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3053) {
				console.warn("de-queueing event obj3053." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3053").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3053_onTap_activeActionGroupIndex = 1;
	























};
obj3063_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3063_onTap_activeActionGroupIndex = -1;
		$("#obj3063").trigger("obj3063_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3063) {
				console.warn("de-queueing event obj3063." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3063").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3063_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj3458
(function(){
	window.obj3063_onTap_runningActionsCount = obj3063_onTap_runningActionsCount + 1;

	var selector = "#obj3458";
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
					window.obj3063_onTap_runningActionsCount = window.obj3063_onTap_runningActionsCount - 1;
if (window.obj3063_onTap_runningActionsCount < 0) {
	window.obj3063_onTap_runningActionsCount = 0;
} else if (window.obj3063_onTap_runningActionsCount == 0) {
	obj3063_onTap_actionGroup1();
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
				window.obj3063_onTap_runningActionsCount = window.obj3063_onTap_runningActionsCount - 1;
if (window.obj3063_onTap_runningActionsCount < 0) {
	window.obj3063_onTap_runningActionsCount = 0;
} else if (window.obj3063_onTap_runningActionsCount == 0) {
	obj3063_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3063_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3063_onTap_activeActionGroupIndex = -1;
		$("#obj3063").trigger("obj3063_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3063) {
				console.warn("de-queueing event obj3063." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3063").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3063_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj3458 
playMovie_3066();
function playMovie_3066() {
	window.obj3063_onTap_runningActionsCount = obj3063_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3458")[0];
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
		    window.obj3063_onTap_runningActionsCount = window.obj3063_onTap_runningActionsCount - 1;
if (window.obj3063_onTap_runningActionsCount < 0) {
	window.obj3063_onTap_runningActionsCount = 0;
} else if (window.obj3063_onTap_runningActionsCount == 0) {
	obj3063_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3063_onTap_runningActionsCount = window.obj3063_onTap_runningActionsCount - 1;
if (window.obj3063_onTap_runningActionsCount < 0) {
	window.obj3063_onTap_runningActionsCount = 0;
} else if (window.obj3063_onTap_runningActionsCount == 0) {
	obj3063_onTap_actionGroup2();
}
	}
}



















};
obj3063_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3063_onTap_activeActionGroupIndex = -1;
		$("#obj3063").trigger("obj3063_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3063) {
				console.warn("de-queueing event obj3063." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3063").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3063_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3063 
hide_3067();
function hide_3067() {
	var selector = "#obj3063";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3063_onTap_runningActionsCount = obj3063_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3063_onTap_runningActionsCount = window.obj3063_onTap_runningActionsCount - 1;
if (window.obj3063_onTap_runningActionsCount < 0) {
	window.obj3063_onTap_runningActionsCount = 0;
} else if (window.obj3063_onTap_runningActionsCount == 0) {
	obj3063_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3067(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3063_onTap_runningActionsCount = window.obj3063_onTap_runningActionsCount - 1;
if (window.obj3063_onTap_runningActionsCount < 0) {
	window.obj3063_onTap_runningActionsCount = 0;
} else if (window.obj3063_onTap_runningActionsCount == 0) {
	obj3063_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj3063_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3063_onTap_activeActionGroupIndex = -1;
		$("#obj3063").trigger("obj3063_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3063) {
				console.warn("de-queueing event obj3063." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3063").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3063_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj3053
(function(){
	window.obj3063_onTap_runningActionsCount = obj3063_onTap_runningActionsCount + 1;

	var selector = "#obj3053";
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
					window.obj3063_onTap_runningActionsCount = window.obj3063_onTap_runningActionsCount - 1;
if (window.obj3063_onTap_runningActionsCount < 0) {
	window.obj3063_onTap_runningActionsCount = 0;
} else if (window.obj3063_onTap_runningActionsCount == 0) {
	obj3063_onTap_actionGroup4();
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
				window.obj3063_onTap_runningActionsCount = window.obj3063_onTap_runningActionsCount - 1;
if (window.obj3063_onTap_runningActionsCount < 0) {
	window.obj3063_onTap_runningActionsCount = 0;
} else if (window.obj3063_onTap_runningActionsCount == 0) {
	obj3063_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3063_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3063_onTap_activeActionGroupIndex = -1;
		$("#obj3063").trigger("obj3063_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3063) {
				console.warn("de-queueing event obj3063." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3063").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3063_onTap_activeActionGroupIndex = 4;
	























};
obj3060_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3060_onTap_activeActionGroupIndex = -1;
		$("#obj3060").trigger("obj3060_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3060) {
				console.warn("de-queueing event obj3060." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3060").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3060_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3062();
function goToPage_3062() {
	window.obj3060_onTap_runningActionsCount = obj3060_onTap_runningActionsCount + 1;
	$("#anchor140")[0].click();
	window.obj3060_onTap_runningActionsCount = window.obj3060_onTap_runningActionsCount - 1;
if (window.obj3060_onTap_runningActionsCount < 0) {
	window.obj3060_onTap_runningActionsCount = 0;
} else if (window.obj3060_onTap_runningActionsCount == 0) {
	obj3060_onTap_actionGroup1();
}
}






















};
obj3060_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3060_onTap_activeActionGroupIndex = -1;
		$("#obj3060").trigger("obj3060_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3060) {
				console.warn("de-queueing event obj3060." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3060").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3060_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		



/*
 *
 *   obj3518: Event Touch Down
 *
 */
$("#obj3518").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3518_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3518_onTap is still running");
	return;
}
var obj3518_onTap_runningActionsCount = 0;
var obj3518_onTap_loopCount = 0;
obj3518_onTap_actionGroup0();
});


















































/*
 *
 *   obj3044: Event Touch Down
 *
 */
$("#obj3044").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3044_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3044_onTap is still running");
	return;
}
var obj3044_onTap_runningActionsCount = 0;
var obj3044_onTap_loopCount = 0;
obj3044_onTap_actionGroup0();
});










/*
 *
 *   obj3047: Event Touch Down
 *
 */
$("#obj3047").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3047_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3047_onTap is still running");
	return;
}
var obj3047_onTap_runningActionsCount = 0;
var obj3047_onTap_loopCount = 0;
obj3047_onTap_actionGroup0();
});




















/*
 *
 *   obj3053: Event Touch Down
 *
 */
$("#obj3053").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3053_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3053_onTap is still running");
	return;
}
var obj3053_onTap_runningActionsCount = 0;
var obj3053_onTap_loopCount = 0;
obj3053_onTap_actionGroup0();
});










/*
 *
 *   obj3063: Event Touch Down
 *
 */
$("#obj3063").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3063_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3063_onTap is still running");
	return;
}
var obj3063_onTap_runningActionsCount = 0;
var obj3063_onTap_loopCount = 0;
obj3063_onTap_actionGroup0();
});










/*
 *
 *   obj3060: Event Touch Down
 *
 */
$("#obj3060").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3060_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3060_onTap is still running");
	return;
}
var obj3060_onTap_runningActionsCount = 0;
var obj3060_onTap_loopCount = 0;
obj3060_onTap_actionGroup0();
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
	
$("#obj3518").trigger('SCEventShow');
$("#obj3072").trigger('SCEventShow');
$("#obj3433").trigger('SCEventShow');
$("#obj3042").trigger('SCEventShow');
$("#obj3044").trigger('SCEventShow');
$("#obj3047").trigger('SCEventShow');
$("#obj3050").trigger('SCEventShow');
$("#obj3063").trigger('SCEventShow');
$("#obj3060").trigger('SCEventShow');
	
});