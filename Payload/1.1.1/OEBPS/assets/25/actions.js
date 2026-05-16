pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 3288;
pubcoder.page.title = pubcoder.page.title || "25";
pubcoder.page.number = pubcoder.page.number || 25;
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
var obj3506_onTap_activeActionGroupIndex = -1;
var obj3506_onTap_runningActionsCount = 0;
var obj3506_onTap_loopCount = 0;
var obj3293_onTap_activeActionGroupIndex = -1;
var obj3293_onTap_runningActionsCount = 0;
var obj3293_onTap_loopCount = 0;
var obj3296_onTap_activeActionGroupIndex = -1;
var obj3296_onTap_runningActionsCount = 0;
var obj3296_onTap_loopCount = 0;
var obj3302_onTap_activeActionGroupIndex = -1;
var obj3302_onTap_runningActionsCount = 0;
var obj3302_onTap_loopCount = 0;
var obj3312_onTap_activeActionGroupIndex = -1;
var obj3312_onTap_runningActionsCount = 0;
var obj3312_onTap_loopCount = 0;
var obj3309_onTap_activeActionGroupIndex = -1;
var obj3309_onTap_runningActionsCount = 0;
var obj3309_onTap_loopCount = 0;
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
		
obj3506_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3506_onTap_activeActionGroupIndex = -1;
		$("#obj3506").trigger("obj3506_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3506) {
				console.warn("de-queueing event obj3506." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3506").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3506_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3526();
function goToPage_3526() {
	window.obj3506_onTap_runningActionsCount = obj3506_onTap_runningActionsCount + 1;
	$("#anchor178")[0].click();
	window.obj3506_onTap_runningActionsCount = window.obj3506_onTap_runningActionsCount - 1;
if (window.obj3506_onTap_runningActionsCount < 0) {
	window.obj3506_onTap_runningActionsCount = 0;
} else if (window.obj3506_onTap_runningActionsCount == 0) {
	obj3506_onTap_actionGroup1();
}
}






















};
obj3506_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3506_onTap_activeActionGroupIndex = -1;
		$("#obj3506").trigger("obj3506_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3506) {
				console.warn("de-queueing event obj3506." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3506").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3506_onTap_activeActionGroupIndex = 1;
	























};
obj3293_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3293_onTap_activeActionGroupIndex = -1;
		$("#obj3293").trigger("obj3293_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3293) {
				console.warn("de-queueing event obj3293." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3293").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3293_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3295();
function goToPage_3295() {
	window.obj3293_onTap_runningActionsCount = obj3293_onTap_runningActionsCount + 1;
	$("#anchor180")[0].click();
	window.obj3293_onTap_runningActionsCount = window.obj3293_onTap_runningActionsCount - 1;
if (window.obj3293_onTap_runningActionsCount < 0) {
	window.obj3293_onTap_runningActionsCount = 0;
} else if (window.obj3293_onTap_runningActionsCount == 0) {
	obj3293_onTap_actionGroup1();
}
}






















};
obj3293_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3293_onTap_activeActionGroupIndex = -1;
		$("#obj3293").trigger("obj3293_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3293) {
				console.warn("de-queueing event obj3293." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3293").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3293_onTap_activeActionGroupIndex = 1;
	























};
obj3296_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3296_onTap_activeActionGroupIndex = -1;
		$("#obj3296").trigger("obj3296_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3296) {
				console.warn("de-queueing event obj3296." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3296").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3296_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3298();
function goToPage_3298() {
	window.obj3296_onTap_runningActionsCount = obj3296_onTap_runningActionsCount + 1;
	$("#anchor181")[0].click();
	window.obj3296_onTap_runningActionsCount = window.obj3296_onTap_runningActionsCount - 1;
if (window.obj3296_onTap_runningActionsCount < 0) {
	window.obj3296_onTap_runningActionsCount = 0;
} else if (window.obj3296_onTap_runningActionsCount == 0) {
	obj3296_onTap_actionGroup1();
}
}






















};
obj3296_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3296_onTap_activeActionGroupIndex = -1;
		$("#obj3296").trigger("obj3296_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3296) {
				console.warn("de-queueing event obj3296." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3296").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3296_onTap_activeActionGroupIndex = 1;
	























};
obj3302_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3302_onTap_activeActionGroupIndex = -1;
		$("#obj3302").trigger("obj3302_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3302) {
				console.warn("de-queueing event obj3302." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3302").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3302_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3476 
hide_3305();
function hide_3305() {
	var selector = "#obj3476";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3302_onTap_runningActionsCount = obj3302_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3302_onTap_runningActionsCount = window.obj3302_onTap_runningActionsCount - 1;
if (window.obj3302_onTap_runningActionsCount < 0) {
	window.obj3302_onTap_runningActionsCount = 0;
} else if (window.obj3302_onTap_runningActionsCount == 0) {
	obj3302_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3305(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3302_onTap_runningActionsCount = window.obj3302_onTap_runningActionsCount - 1;
if (window.obj3302_onTap_runningActionsCount < 0) {
	window.obj3302_onTap_runningActionsCount = 0;
} else if (window.obj3302_onTap_runningActionsCount == 0) {
	obj3302_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj3302 
hide_3306();
function hide_3306() {
	var selector = "#obj3302";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3302_onTap_runningActionsCount = obj3302_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3302_onTap_runningActionsCount = window.obj3302_onTap_runningActionsCount - 1;
if (window.obj3302_onTap_runningActionsCount < 0) {
	window.obj3302_onTap_runningActionsCount = 0;
} else if (window.obj3302_onTap_runningActionsCount == 0) {
	obj3302_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3306(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3302_onTap_runningActionsCount = window.obj3302_onTap_runningActionsCount - 1;
if (window.obj3302_onTap_runningActionsCount < 0) {
	window.obj3302_onTap_runningActionsCount = 0;
} else if (window.obj3302_onTap_runningActionsCount == 0) {
	obj3302_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj3312
(function(){
	window.obj3302_onTap_runningActionsCount = obj3302_onTap_runningActionsCount + 1;

	var selector = "#obj3312";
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
					window.obj3302_onTap_runningActionsCount = window.obj3302_onTap_runningActionsCount - 1;
if (window.obj3302_onTap_runningActionsCount < 0) {
	window.obj3302_onTap_runningActionsCount = 0;
} else if (window.obj3302_onTap_runningActionsCount == 0) {
	obj3302_onTap_actionGroup1();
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
				window.obj3302_onTap_runningActionsCount = window.obj3302_onTap_runningActionsCount - 1;
if (window.obj3302_onTap_runningActionsCount < 0) {
	window.obj3302_onTap_runningActionsCount = 0;
} else if (window.obj3302_onTap_runningActionsCount == 0) {
	obj3302_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj3476 
stopMovie_3304();
function stopMovie_3304() {
	window.obj3302_onTap_runningActionsCount = obj3302_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3476")[0];
	myVideo.pause();
	window.obj3302_onTap_runningActionsCount = window.obj3302_onTap_runningActionsCount - 1;
if (window.obj3302_onTap_runningActionsCount < 0) {
	window.obj3302_onTap_runningActionsCount = 0;
} else if (window.obj3302_onTap_runningActionsCount == 0) {
	obj3302_onTap_actionGroup1();
}
}


















};
obj3302_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3302_onTap_activeActionGroupIndex = -1;
		$("#obj3302").trigger("obj3302_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3302) {
				console.warn("de-queueing event obj3302." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3302").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3302_onTap_activeActionGroupIndex = 1;
	























};
obj3312_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3312_onTap_activeActionGroupIndex = -1;
		$("#obj3312").trigger("obj3312_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3312) {
				console.warn("de-queueing event obj3312." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3312").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3312_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj3476
(function(){
	window.obj3312_onTap_runningActionsCount = obj3312_onTap_runningActionsCount + 1;

	var selector = "#obj3476";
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
					window.obj3312_onTap_runningActionsCount = window.obj3312_onTap_runningActionsCount - 1;
if (window.obj3312_onTap_runningActionsCount < 0) {
	window.obj3312_onTap_runningActionsCount = 0;
} else if (window.obj3312_onTap_runningActionsCount == 0) {
	obj3312_onTap_actionGroup1();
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
				window.obj3312_onTap_runningActionsCount = window.obj3312_onTap_runningActionsCount - 1;
if (window.obj3312_onTap_runningActionsCount < 0) {
	window.obj3312_onTap_runningActionsCount = 0;
} else if (window.obj3312_onTap_runningActionsCount == 0) {
	obj3312_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3312_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3312_onTap_activeActionGroupIndex = -1;
		$("#obj3312").trigger("obj3312_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3312) {
				console.warn("de-queueing event obj3312." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3312").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3312_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj3476 
playMovie_3315();
function playMovie_3315() {
	window.obj3312_onTap_runningActionsCount = obj3312_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3476")[0];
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
		    window.obj3312_onTap_runningActionsCount = window.obj3312_onTap_runningActionsCount - 1;
if (window.obj3312_onTap_runningActionsCount < 0) {
	window.obj3312_onTap_runningActionsCount = 0;
} else if (window.obj3312_onTap_runningActionsCount == 0) {
	obj3312_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3312_onTap_runningActionsCount = window.obj3312_onTap_runningActionsCount - 1;
if (window.obj3312_onTap_runningActionsCount < 0) {
	window.obj3312_onTap_runningActionsCount = 0;
} else if (window.obj3312_onTap_runningActionsCount == 0) {
	obj3312_onTap_actionGroup2();
}
	}
}



















};
obj3312_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3312_onTap_activeActionGroupIndex = -1;
		$("#obj3312").trigger("obj3312_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3312) {
				console.warn("de-queueing event obj3312." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3312").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3312_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3312 
hide_3316();
function hide_3316() {
	var selector = "#obj3312";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3312_onTap_runningActionsCount = obj3312_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3312_onTap_runningActionsCount = window.obj3312_onTap_runningActionsCount - 1;
if (window.obj3312_onTap_runningActionsCount < 0) {
	window.obj3312_onTap_runningActionsCount = 0;
} else if (window.obj3312_onTap_runningActionsCount == 0) {
	obj3312_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3316(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3312_onTap_runningActionsCount = window.obj3312_onTap_runningActionsCount - 1;
if (window.obj3312_onTap_runningActionsCount < 0) {
	window.obj3312_onTap_runningActionsCount = 0;
} else if (window.obj3312_onTap_runningActionsCount == 0) {
	obj3312_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj3312_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3312_onTap_activeActionGroupIndex = -1;
		$("#obj3312").trigger("obj3312_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3312) {
				console.warn("de-queueing event obj3312." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3312").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3312_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj3302
(function(){
	window.obj3312_onTap_runningActionsCount = obj3312_onTap_runningActionsCount + 1;

	var selector = "#obj3302";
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
					window.obj3312_onTap_runningActionsCount = window.obj3312_onTap_runningActionsCount - 1;
if (window.obj3312_onTap_runningActionsCount < 0) {
	window.obj3312_onTap_runningActionsCount = 0;
} else if (window.obj3312_onTap_runningActionsCount == 0) {
	obj3312_onTap_actionGroup4();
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
				window.obj3312_onTap_runningActionsCount = window.obj3312_onTap_runningActionsCount - 1;
if (window.obj3312_onTap_runningActionsCount < 0) {
	window.obj3312_onTap_runningActionsCount = 0;
} else if (window.obj3312_onTap_runningActionsCount == 0) {
	obj3312_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3312_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3312_onTap_activeActionGroupIndex = -1;
		$("#obj3312").trigger("obj3312_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3312) {
				console.warn("de-queueing event obj3312." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3312").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3312_onTap_activeActionGroupIndex = 4;
	























};
obj3309_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3309_onTap_activeActionGroupIndex = -1;
		$("#obj3309").trigger("obj3309_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3309) {
				console.warn("de-queueing event obj3309." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3309").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3309_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3311();
function goToPage_3311() {
	window.obj3309_onTap_runningActionsCount = obj3309_onTap_runningActionsCount + 1;
	$("#anchor182")[0].click();
	window.obj3309_onTap_runningActionsCount = window.obj3309_onTap_runningActionsCount - 1;
if (window.obj3309_onTap_runningActionsCount < 0) {
	window.obj3309_onTap_runningActionsCount = 0;
} else if (window.obj3309_onTap_runningActionsCount == 0) {
	obj3309_onTap_actionGroup1();
}
}






















};
obj3309_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3309_onTap_activeActionGroupIndex = -1;
		$("#obj3309").trigger("obj3309_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3309) {
				console.warn("de-queueing event obj3309." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3309").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3309_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		



/*
 *
 *   obj3506: Event Touch Down
 *
 */
$("#obj3506").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3506_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3506_onTap is still running");
	return;
}
var obj3506_onTap_runningActionsCount = 0;
var obj3506_onTap_loopCount = 0;
obj3506_onTap_actionGroup0();
});


















































/*
 *
 *   obj3293: Event Touch Down
 *
 */
$("#obj3293").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3293_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3293_onTap is still running");
	return;
}
var obj3293_onTap_runningActionsCount = 0;
var obj3293_onTap_loopCount = 0;
obj3293_onTap_actionGroup0();
});










/*
 *
 *   obj3296: Event Touch Down
 *
 */
$("#obj3296").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3296_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3296_onTap is still running");
	return;
}
var obj3296_onTap_runningActionsCount = 0;
var obj3296_onTap_loopCount = 0;
obj3296_onTap_actionGroup0();
});




















/*
 *
 *   obj3302: Event Touch Down
 *
 */
$("#obj3302").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3302_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3302_onTap is still running");
	return;
}
var obj3302_onTap_runningActionsCount = 0;
var obj3302_onTap_loopCount = 0;
obj3302_onTap_actionGroup0();
});










/*
 *
 *   obj3312: Event Touch Down
 *
 */
$("#obj3312").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3312_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3312_onTap is still running");
	return;
}
var obj3312_onTap_runningActionsCount = 0;
var obj3312_onTap_loopCount = 0;
obj3312_onTap_actionGroup0();
});










/*
 *
 *   obj3309: Event Touch Down
 *
 */
$("#obj3309").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3309_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3309_onTap is still running");
	return;
}
var obj3309_onTap_runningActionsCount = 0;
var obj3309_onTap_loopCount = 0;
obj3309_onTap_actionGroup0();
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
	
$("#obj3506").trigger('SCEventShow');
$("#obj3320").trigger('SCEventShow');
$("#obj3449").trigger('SCEventShow');
$("#obj3291").trigger('SCEventShow');
$("#obj3293").trigger('SCEventShow');
$("#obj3296").trigger('SCEventShow');
$("#obj3299").trigger('SCEventShow');
$("#obj3312").trigger('SCEventShow');
$("#obj3309").trigger('SCEventShow');
	
});