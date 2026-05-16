pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 3152;
pubcoder.page.title = pubcoder.page.title || "22";
pubcoder.page.number = pubcoder.page.number || 22;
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
var obj3512_onTap_activeActionGroupIndex = -1;
var obj3512_onTap_runningActionsCount = 0;
var obj3512_onTap_loopCount = 0;
var obj3157_onTap_activeActionGroupIndex = -1;
var obj3157_onTap_runningActionsCount = 0;
var obj3157_onTap_loopCount = 0;
var obj3160_onTap_activeActionGroupIndex = -1;
var obj3160_onTap_runningActionsCount = 0;
var obj3160_onTap_loopCount = 0;
var obj3166_onTap_activeActionGroupIndex = -1;
var obj3166_onTap_runningActionsCount = 0;
var obj3166_onTap_loopCount = 0;
var obj3176_onTap_activeActionGroupIndex = -1;
var obj3176_onTap_runningActionsCount = 0;
var obj3176_onTap_loopCount = 0;
var obj3173_onTap_activeActionGroupIndex = -1;
var obj3173_onTap_runningActionsCount = 0;
var obj3173_onTap_loopCount = 0;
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
		
obj3512_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3512_onTap_activeActionGroupIndex = -1;
		$("#obj3512").trigger("obj3512_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3512) {
				console.warn("de-queueing event obj3512." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3512").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3512_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3523();
function goToPage_3523() {
	window.obj3512_onTap_runningActionsCount = obj3512_onTap_runningActionsCount + 1;
	$("#anchor157")[0].click();
	window.obj3512_onTap_runningActionsCount = window.obj3512_onTap_runningActionsCount - 1;
if (window.obj3512_onTap_runningActionsCount < 0) {
	window.obj3512_onTap_runningActionsCount = 0;
} else if (window.obj3512_onTap_runningActionsCount == 0) {
	obj3512_onTap_actionGroup1();
}
}






















};
obj3512_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3512_onTap_activeActionGroupIndex = -1;
		$("#obj3512").trigger("obj3512_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3512) {
				console.warn("de-queueing event obj3512." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3512").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3512_onTap_activeActionGroupIndex = 1;
	























};
obj3157_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3157_onTap_activeActionGroupIndex = -1;
		$("#obj3157").trigger("obj3157_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3157) {
				console.warn("de-queueing event obj3157." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3157").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3157_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3159();
function goToPage_3159() {
	window.obj3157_onTap_runningActionsCount = obj3157_onTap_runningActionsCount + 1;
	$("#anchor159")[0].click();
	window.obj3157_onTap_runningActionsCount = window.obj3157_onTap_runningActionsCount - 1;
if (window.obj3157_onTap_runningActionsCount < 0) {
	window.obj3157_onTap_runningActionsCount = 0;
} else if (window.obj3157_onTap_runningActionsCount == 0) {
	obj3157_onTap_actionGroup1();
}
}






















};
obj3157_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3157_onTap_activeActionGroupIndex = -1;
		$("#obj3157").trigger("obj3157_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3157) {
				console.warn("de-queueing event obj3157." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3157").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3157_onTap_activeActionGroupIndex = 1;
	























};
obj3160_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3160_onTap_activeActionGroupIndex = -1;
		$("#obj3160").trigger("obj3160_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3160) {
				console.warn("de-queueing event obj3160." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3160").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3160_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3162();
function goToPage_3162() {
	window.obj3160_onTap_runningActionsCount = obj3160_onTap_runningActionsCount + 1;
	$("#anchor160")[0].click();
	window.obj3160_onTap_runningActionsCount = window.obj3160_onTap_runningActionsCount - 1;
if (window.obj3160_onTap_runningActionsCount < 0) {
	window.obj3160_onTap_runningActionsCount = 0;
} else if (window.obj3160_onTap_runningActionsCount == 0) {
	obj3160_onTap_actionGroup1();
}
}






















};
obj3160_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3160_onTap_activeActionGroupIndex = -1;
		$("#obj3160").trigger("obj3160_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3160) {
				console.warn("de-queueing event obj3160." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3160").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3160_onTap_activeActionGroupIndex = 1;
	























};
obj3166_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3166_onTap_activeActionGroupIndex = -1;
		$("#obj3166").trigger("obj3166_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3166) {
				console.warn("de-queueing event obj3166." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3166").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3166_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3467 
hide_3169();
function hide_3169() {
	var selector = "#obj3467";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3166_onTap_runningActionsCount = obj3166_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3166_onTap_runningActionsCount = window.obj3166_onTap_runningActionsCount - 1;
if (window.obj3166_onTap_runningActionsCount < 0) {
	window.obj3166_onTap_runningActionsCount = 0;
} else if (window.obj3166_onTap_runningActionsCount == 0) {
	obj3166_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3169(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3166_onTap_runningActionsCount = window.obj3166_onTap_runningActionsCount - 1;
if (window.obj3166_onTap_runningActionsCount < 0) {
	window.obj3166_onTap_runningActionsCount = 0;
} else if (window.obj3166_onTap_runningActionsCount == 0) {
	obj3166_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj3166 
hide_3170();
function hide_3170() {
	var selector = "#obj3166";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3166_onTap_runningActionsCount = obj3166_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3166_onTap_runningActionsCount = window.obj3166_onTap_runningActionsCount - 1;
if (window.obj3166_onTap_runningActionsCount < 0) {
	window.obj3166_onTap_runningActionsCount = 0;
} else if (window.obj3166_onTap_runningActionsCount == 0) {
	obj3166_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3170(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3166_onTap_runningActionsCount = window.obj3166_onTap_runningActionsCount - 1;
if (window.obj3166_onTap_runningActionsCount < 0) {
	window.obj3166_onTap_runningActionsCount = 0;
} else if (window.obj3166_onTap_runningActionsCount == 0) {
	obj3166_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj3176
(function(){
	window.obj3166_onTap_runningActionsCount = obj3166_onTap_runningActionsCount + 1;

	var selector = "#obj3176";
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
					window.obj3166_onTap_runningActionsCount = window.obj3166_onTap_runningActionsCount - 1;
if (window.obj3166_onTap_runningActionsCount < 0) {
	window.obj3166_onTap_runningActionsCount = 0;
} else if (window.obj3166_onTap_runningActionsCount == 0) {
	obj3166_onTap_actionGroup1();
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
				window.obj3166_onTap_runningActionsCount = window.obj3166_onTap_runningActionsCount - 1;
if (window.obj3166_onTap_runningActionsCount < 0) {
	window.obj3166_onTap_runningActionsCount = 0;
} else if (window.obj3166_onTap_runningActionsCount == 0) {
	obj3166_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj3467 
stopMovie_3168();
function stopMovie_3168() {
	window.obj3166_onTap_runningActionsCount = obj3166_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3467")[0];
	myVideo.pause();
	window.obj3166_onTap_runningActionsCount = window.obj3166_onTap_runningActionsCount - 1;
if (window.obj3166_onTap_runningActionsCount < 0) {
	window.obj3166_onTap_runningActionsCount = 0;
} else if (window.obj3166_onTap_runningActionsCount == 0) {
	obj3166_onTap_actionGroup1();
}
}


















};
obj3166_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3166_onTap_activeActionGroupIndex = -1;
		$("#obj3166").trigger("obj3166_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3166) {
				console.warn("de-queueing event obj3166." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3166").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3166_onTap_activeActionGroupIndex = 1;
	























};
obj3176_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3176_onTap_activeActionGroupIndex = -1;
		$("#obj3176").trigger("obj3176_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3176) {
				console.warn("de-queueing event obj3176." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3176").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3176_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj3467
(function(){
	window.obj3176_onTap_runningActionsCount = obj3176_onTap_runningActionsCount + 1;

	var selector = "#obj3467";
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
					window.obj3176_onTap_runningActionsCount = window.obj3176_onTap_runningActionsCount - 1;
if (window.obj3176_onTap_runningActionsCount < 0) {
	window.obj3176_onTap_runningActionsCount = 0;
} else if (window.obj3176_onTap_runningActionsCount == 0) {
	obj3176_onTap_actionGroup1();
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
				window.obj3176_onTap_runningActionsCount = window.obj3176_onTap_runningActionsCount - 1;
if (window.obj3176_onTap_runningActionsCount < 0) {
	window.obj3176_onTap_runningActionsCount = 0;
} else if (window.obj3176_onTap_runningActionsCount == 0) {
	obj3176_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3176_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3176_onTap_activeActionGroupIndex = -1;
		$("#obj3176").trigger("obj3176_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3176) {
				console.warn("de-queueing event obj3176." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3176").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3176_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj3467 
playMovie_3179();
function playMovie_3179() {
	window.obj3176_onTap_runningActionsCount = obj3176_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3467")[0];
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
		    window.obj3176_onTap_runningActionsCount = window.obj3176_onTap_runningActionsCount - 1;
if (window.obj3176_onTap_runningActionsCount < 0) {
	window.obj3176_onTap_runningActionsCount = 0;
} else if (window.obj3176_onTap_runningActionsCount == 0) {
	obj3176_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3176_onTap_runningActionsCount = window.obj3176_onTap_runningActionsCount - 1;
if (window.obj3176_onTap_runningActionsCount < 0) {
	window.obj3176_onTap_runningActionsCount = 0;
} else if (window.obj3176_onTap_runningActionsCount == 0) {
	obj3176_onTap_actionGroup2();
}
	}
}



















};
obj3176_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3176_onTap_activeActionGroupIndex = -1;
		$("#obj3176").trigger("obj3176_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3176) {
				console.warn("de-queueing event obj3176." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3176").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3176_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3176 
hide_3180();
function hide_3180() {
	var selector = "#obj3176";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3176_onTap_runningActionsCount = obj3176_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3176_onTap_runningActionsCount = window.obj3176_onTap_runningActionsCount - 1;
if (window.obj3176_onTap_runningActionsCount < 0) {
	window.obj3176_onTap_runningActionsCount = 0;
} else if (window.obj3176_onTap_runningActionsCount == 0) {
	obj3176_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3180(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3176_onTap_runningActionsCount = window.obj3176_onTap_runningActionsCount - 1;
if (window.obj3176_onTap_runningActionsCount < 0) {
	window.obj3176_onTap_runningActionsCount = 0;
} else if (window.obj3176_onTap_runningActionsCount == 0) {
	obj3176_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj3176_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3176_onTap_activeActionGroupIndex = -1;
		$("#obj3176").trigger("obj3176_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3176) {
				console.warn("de-queueing event obj3176." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3176").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3176_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj3166
(function(){
	window.obj3176_onTap_runningActionsCount = obj3176_onTap_runningActionsCount + 1;

	var selector = "#obj3166";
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
					window.obj3176_onTap_runningActionsCount = window.obj3176_onTap_runningActionsCount - 1;
if (window.obj3176_onTap_runningActionsCount < 0) {
	window.obj3176_onTap_runningActionsCount = 0;
} else if (window.obj3176_onTap_runningActionsCount == 0) {
	obj3176_onTap_actionGroup4();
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
				window.obj3176_onTap_runningActionsCount = window.obj3176_onTap_runningActionsCount - 1;
if (window.obj3176_onTap_runningActionsCount < 0) {
	window.obj3176_onTap_runningActionsCount = 0;
} else if (window.obj3176_onTap_runningActionsCount == 0) {
	obj3176_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3176_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3176_onTap_activeActionGroupIndex = -1;
		$("#obj3176").trigger("obj3176_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3176) {
				console.warn("de-queueing event obj3176." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3176").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3176_onTap_activeActionGroupIndex = 4;
	























};
obj3173_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3173_onTap_activeActionGroupIndex = -1;
		$("#obj3173").trigger("obj3173_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3173) {
				console.warn("de-queueing event obj3173." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3173").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3173_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3175();
function goToPage_3175() {
	window.obj3173_onTap_runningActionsCount = obj3173_onTap_runningActionsCount + 1;
	$("#anchor161")[0].click();
	window.obj3173_onTap_runningActionsCount = window.obj3173_onTap_runningActionsCount - 1;
if (window.obj3173_onTap_runningActionsCount < 0) {
	window.obj3173_onTap_runningActionsCount = 0;
} else if (window.obj3173_onTap_runningActionsCount == 0) {
	obj3173_onTap_actionGroup1();
}
}






















};
obj3173_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3173_onTap_activeActionGroupIndex = -1;
		$("#obj3173").trigger("obj3173_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3173) {
				console.warn("de-queueing event obj3173." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3173").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3173_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		



/*
 *
 *   obj3512: Event Touch Down
 *
 */
$("#obj3512").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3512_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3512_onTap is still running");
	return;
}
var obj3512_onTap_runningActionsCount = 0;
var obj3512_onTap_loopCount = 0;
obj3512_onTap_actionGroup0();
});


















































/*
 *
 *   obj3157: Event Touch Down
 *
 */
$("#obj3157").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3157_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3157_onTap is still running");
	return;
}
var obj3157_onTap_runningActionsCount = 0;
var obj3157_onTap_loopCount = 0;
obj3157_onTap_actionGroup0();
});










/*
 *
 *   obj3160: Event Touch Down
 *
 */
$("#obj3160").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3160_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3160_onTap is still running");
	return;
}
var obj3160_onTap_runningActionsCount = 0;
var obj3160_onTap_loopCount = 0;
obj3160_onTap_actionGroup0();
});




















/*
 *
 *   obj3166: Event Touch Down
 *
 */
$("#obj3166").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3166_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3166_onTap is still running");
	return;
}
var obj3166_onTap_runningActionsCount = 0;
var obj3166_onTap_loopCount = 0;
obj3166_onTap_actionGroup0();
});










/*
 *
 *   obj3176: Event Touch Down
 *
 */
$("#obj3176").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3176_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3176_onTap is still running");
	return;
}
var obj3176_onTap_runningActionsCount = 0;
var obj3176_onTap_loopCount = 0;
obj3176_onTap_actionGroup0();
});










/*
 *
 *   obj3173: Event Touch Down
 *
 */
$("#obj3173").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3173_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3173_onTap is still running");
	return;
}
var obj3173_onTap_runningActionsCount = 0;
var obj3173_onTap_loopCount = 0;
obj3173_onTap_actionGroup0();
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
	
$("#obj3512").trigger('SCEventShow');
$("#obj3184").trigger('SCEventShow');
$("#obj3441").trigger('SCEventShow');
$("#obj3155").trigger('SCEventShow');
$("#obj3157").trigger('SCEventShow');
$("#obj3160").trigger('SCEventShow');
$("#obj3163").trigger('SCEventShow');
$("#obj3176").trigger('SCEventShow');
$("#obj3173").trigger('SCEventShow');
	
});