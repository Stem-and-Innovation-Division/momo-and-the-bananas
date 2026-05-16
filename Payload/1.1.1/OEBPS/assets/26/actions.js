pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 3391;
pubcoder.page.title = pubcoder.page.title || "26";
pubcoder.page.number = pubcoder.page.number || 26;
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
var obj3504_onTap_activeActionGroupIndex = -1;
var obj3504_onTap_runningActionsCount = 0;
var obj3504_onTap_loopCount = 0;
var obj3396_onTap_activeActionGroupIndex = -1;
var obj3396_onTap_runningActionsCount = 0;
var obj3396_onTap_loopCount = 0;
var obj3399_onTap_activeActionGroupIndex = -1;
var obj3399_onTap_runningActionsCount = 0;
var obj3399_onTap_loopCount = 0;
var obj3405_onTap_activeActionGroupIndex = -1;
var obj3405_onTap_runningActionsCount = 0;
var obj3405_onTap_loopCount = 0;
var obj3415_onTap_activeActionGroupIndex = -1;
var obj3415_onTap_runningActionsCount = 0;
var obj3415_onTap_loopCount = 0;
var obj3412_onTap_activeActionGroupIndex = -1;
var obj3412_onTap_runningActionsCount = 0;
var obj3412_onTap_loopCount = 0;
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
		
obj3504_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3504_onTap_activeActionGroupIndex = -1;
		$("#obj3504").trigger("obj3504_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3504) {
				console.warn("de-queueing event obj3504." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3504").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3504_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3527();
function goToPage_3527() {
	window.obj3504_onTap_runningActionsCount = obj3504_onTap_runningActionsCount + 1;
	$("#anchor185")[0].click();
	window.obj3504_onTap_runningActionsCount = window.obj3504_onTap_runningActionsCount - 1;
if (window.obj3504_onTap_runningActionsCount < 0) {
	window.obj3504_onTap_runningActionsCount = 0;
} else if (window.obj3504_onTap_runningActionsCount == 0) {
	obj3504_onTap_actionGroup1();
}
}






















};
obj3504_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3504_onTap_activeActionGroupIndex = -1;
		$("#obj3504").trigger("obj3504_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3504) {
				console.warn("de-queueing event obj3504." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3504").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3504_onTap_activeActionGroupIndex = 1;
	























};
obj3396_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3396_onTap_activeActionGroupIndex = -1;
		$("#obj3396").trigger("obj3396_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3396) {
				console.warn("de-queueing event obj3396." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3396").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3396_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3398();
function goToPage_3398() {
	window.obj3396_onTap_runningActionsCount = obj3396_onTap_runningActionsCount + 1;
	$("#anchor187")[0].click();
	window.obj3396_onTap_runningActionsCount = window.obj3396_onTap_runningActionsCount - 1;
if (window.obj3396_onTap_runningActionsCount < 0) {
	window.obj3396_onTap_runningActionsCount = 0;
} else if (window.obj3396_onTap_runningActionsCount == 0) {
	obj3396_onTap_actionGroup1();
}
}






















};
obj3396_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3396_onTap_activeActionGroupIndex = -1;
		$("#obj3396").trigger("obj3396_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3396) {
				console.warn("de-queueing event obj3396." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3396").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3396_onTap_activeActionGroupIndex = 1;
	























};
obj3399_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3399_onTap_activeActionGroupIndex = -1;
		$("#obj3399").trigger("obj3399_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3399) {
				console.warn("de-queueing event obj3399." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3399").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3399_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3401();
function goToPage_3401() {
	window.obj3399_onTap_runningActionsCount = obj3399_onTap_runningActionsCount + 1;
	$("#anchor188")[0].click();
	window.obj3399_onTap_runningActionsCount = window.obj3399_onTap_runningActionsCount - 1;
if (window.obj3399_onTap_runningActionsCount < 0) {
	window.obj3399_onTap_runningActionsCount = 0;
} else if (window.obj3399_onTap_runningActionsCount == 0) {
	obj3399_onTap_actionGroup1();
}
}






















};
obj3399_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3399_onTap_activeActionGroupIndex = -1;
		$("#obj3399").trigger("obj3399_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3399) {
				console.warn("de-queueing event obj3399." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3399").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3399_onTap_activeActionGroupIndex = 1;
	























};
obj3405_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3405_onTap_activeActionGroupIndex = -1;
		$("#obj3405").trigger("obj3405_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3405) {
				console.warn("de-queueing event obj3405." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3405").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3405_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3479 
hide_3408();
function hide_3408() {
	var selector = "#obj3479";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3405_onTap_runningActionsCount = obj3405_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3405_onTap_runningActionsCount = window.obj3405_onTap_runningActionsCount - 1;
if (window.obj3405_onTap_runningActionsCount < 0) {
	window.obj3405_onTap_runningActionsCount = 0;
} else if (window.obj3405_onTap_runningActionsCount == 0) {
	obj3405_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3408(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3405_onTap_runningActionsCount = window.obj3405_onTap_runningActionsCount - 1;
if (window.obj3405_onTap_runningActionsCount < 0) {
	window.obj3405_onTap_runningActionsCount = 0;
} else if (window.obj3405_onTap_runningActionsCount == 0) {
	obj3405_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj3405 
hide_3409();
function hide_3409() {
	var selector = "#obj3405";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3405_onTap_runningActionsCount = obj3405_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3405_onTap_runningActionsCount = window.obj3405_onTap_runningActionsCount - 1;
if (window.obj3405_onTap_runningActionsCount < 0) {
	window.obj3405_onTap_runningActionsCount = 0;
} else if (window.obj3405_onTap_runningActionsCount == 0) {
	obj3405_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3409(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3405_onTap_runningActionsCount = window.obj3405_onTap_runningActionsCount - 1;
if (window.obj3405_onTap_runningActionsCount < 0) {
	window.obj3405_onTap_runningActionsCount = 0;
} else if (window.obj3405_onTap_runningActionsCount == 0) {
	obj3405_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj3415
(function(){
	window.obj3405_onTap_runningActionsCount = obj3405_onTap_runningActionsCount + 1;

	var selector = "#obj3415";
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
					window.obj3405_onTap_runningActionsCount = window.obj3405_onTap_runningActionsCount - 1;
if (window.obj3405_onTap_runningActionsCount < 0) {
	window.obj3405_onTap_runningActionsCount = 0;
} else if (window.obj3405_onTap_runningActionsCount == 0) {
	obj3405_onTap_actionGroup1();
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
				window.obj3405_onTap_runningActionsCount = window.obj3405_onTap_runningActionsCount - 1;
if (window.obj3405_onTap_runningActionsCount < 0) {
	window.obj3405_onTap_runningActionsCount = 0;
} else if (window.obj3405_onTap_runningActionsCount == 0) {
	obj3405_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj3479 
stopMovie_3407();
function stopMovie_3407() {
	window.obj3405_onTap_runningActionsCount = obj3405_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3479")[0];
	myVideo.pause();
	window.obj3405_onTap_runningActionsCount = window.obj3405_onTap_runningActionsCount - 1;
if (window.obj3405_onTap_runningActionsCount < 0) {
	window.obj3405_onTap_runningActionsCount = 0;
} else if (window.obj3405_onTap_runningActionsCount == 0) {
	obj3405_onTap_actionGroup1();
}
}


















};
obj3405_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3405_onTap_activeActionGroupIndex = -1;
		$("#obj3405").trigger("obj3405_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3405) {
				console.warn("de-queueing event obj3405." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3405").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3405_onTap_activeActionGroupIndex = 1;
	























};
obj3415_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3415_onTap_activeActionGroupIndex = -1;
		$("#obj3415").trigger("obj3415_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3415) {
				console.warn("de-queueing event obj3415." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3415").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3415_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj3479
(function(){
	window.obj3415_onTap_runningActionsCount = obj3415_onTap_runningActionsCount + 1;

	var selector = "#obj3479";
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
					window.obj3415_onTap_runningActionsCount = window.obj3415_onTap_runningActionsCount - 1;
if (window.obj3415_onTap_runningActionsCount < 0) {
	window.obj3415_onTap_runningActionsCount = 0;
} else if (window.obj3415_onTap_runningActionsCount == 0) {
	obj3415_onTap_actionGroup1();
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
				window.obj3415_onTap_runningActionsCount = window.obj3415_onTap_runningActionsCount - 1;
if (window.obj3415_onTap_runningActionsCount < 0) {
	window.obj3415_onTap_runningActionsCount = 0;
} else if (window.obj3415_onTap_runningActionsCount == 0) {
	obj3415_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3415_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3415_onTap_activeActionGroupIndex = -1;
		$("#obj3415").trigger("obj3415_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3415) {
				console.warn("de-queueing event obj3415." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3415").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3415_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj3479 
playMovie_3418();
function playMovie_3418() {
	window.obj3415_onTap_runningActionsCount = obj3415_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3479")[0];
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
		    window.obj3415_onTap_runningActionsCount = window.obj3415_onTap_runningActionsCount - 1;
if (window.obj3415_onTap_runningActionsCount < 0) {
	window.obj3415_onTap_runningActionsCount = 0;
} else if (window.obj3415_onTap_runningActionsCount == 0) {
	obj3415_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3415_onTap_runningActionsCount = window.obj3415_onTap_runningActionsCount - 1;
if (window.obj3415_onTap_runningActionsCount < 0) {
	window.obj3415_onTap_runningActionsCount = 0;
} else if (window.obj3415_onTap_runningActionsCount == 0) {
	obj3415_onTap_actionGroup2();
}
	}
}



















};
obj3415_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3415_onTap_activeActionGroupIndex = -1;
		$("#obj3415").trigger("obj3415_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3415) {
				console.warn("de-queueing event obj3415." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3415").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3415_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3415 
hide_3419();
function hide_3419() {
	var selector = "#obj3415";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3415_onTap_runningActionsCount = obj3415_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3415_onTap_runningActionsCount = window.obj3415_onTap_runningActionsCount - 1;
if (window.obj3415_onTap_runningActionsCount < 0) {
	window.obj3415_onTap_runningActionsCount = 0;
} else if (window.obj3415_onTap_runningActionsCount == 0) {
	obj3415_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3419(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3415_onTap_runningActionsCount = window.obj3415_onTap_runningActionsCount - 1;
if (window.obj3415_onTap_runningActionsCount < 0) {
	window.obj3415_onTap_runningActionsCount = 0;
} else if (window.obj3415_onTap_runningActionsCount == 0) {
	obj3415_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj3415_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3415_onTap_activeActionGroupIndex = -1;
		$("#obj3415").trigger("obj3415_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3415) {
				console.warn("de-queueing event obj3415." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3415").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3415_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj3405
(function(){
	window.obj3415_onTap_runningActionsCount = obj3415_onTap_runningActionsCount + 1;

	var selector = "#obj3405";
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
					window.obj3415_onTap_runningActionsCount = window.obj3415_onTap_runningActionsCount - 1;
if (window.obj3415_onTap_runningActionsCount < 0) {
	window.obj3415_onTap_runningActionsCount = 0;
} else if (window.obj3415_onTap_runningActionsCount == 0) {
	obj3415_onTap_actionGroup4();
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
				window.obj3415_onTap_runningActionsCount = window.obj3415_onTap_runningActionsCount - 1;
if (window.obj3415_onTap_runningActionsCount < 0) {
	window.obj3415_onTap_runningActionsCount = 0;
} else if (window.obj3415_onTap_runningActionsCount == 0) {
	obj3415_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3415_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3415_onTap_activeActionGroupIndex = -1;
		$("#obj3415").trigger("obj3415_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3415) {
				console.warn("de-queueing event obj3415." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3415").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3415_onTap_activeActionGroupIndex = 4;
	























};
obj3412_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3412_onTap_activeActionGroupIndex = -1;
		$("#obj3412").trigger("obj3412_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3412) {
				console.warn("de-queueing event obj3412." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3412").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3412_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3414();
function goToPage_3414() {
	window.obj3412_onTap_runningActionsCount = obj3412_onTap_runningActionsCount + 1;
	$("#anchor189")[0].click();
	window.obj3412_onTap_runningActionsCount = window.obj3412_onTap_runningActionsCount - 1;
if (window.obj3412_onTap_runningActionsCount < 0) {
	window.obj3412_onTap_runningActionsCount = 0;
} else if (window.obj3412_onTap_runningActionsCount == 0) {
	obj3412_onTap_actionGroup1();
}
}






















};
obj3412_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3412_onTap_activeActionGroupIndex = -1;
		$("#obj3412").trigger("obj3412_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3412) {
				console.warn("de-queueing event obj3412." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3412").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3412_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		



/*
 *
 *   obj3504: Event Touch Down
 *
 */
$("#obj3504").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3504_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3504_onTap is still running");
	return;
}
var obj3504_onTap_runningActionsCount = 0;
var obj3504_onTap_loopCount = 0;
obj3504_onTap_actionGroup0();
});


















































/*
 *
 *   obj3396: Event Touch Down
 *
 */
$("#obj3396").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3396_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3396_onTap is still running");
	return;
}
var obj3396_onTap_runningActionsCount = 0;
var obj3396_onTap_loopCount = 0;
obj3396_onTap_actionGroup0();
});










/*
 *
 *   obj3399: Event Touch Down
 *
 */
$("#obj3399").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3399_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3399_onTap is still running");
	return;
}
var obj3399_onTap_runningActionsCount = 0;
var obj3399_onTap_loopCount = 0;
obj3399_onTap_actionGroup0();
});




















/*
 *
 *   obj3405: Event Touch Down
 *
 */
$("#obj3405").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3405_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3405_onTap is still running");
	return;
}
var obj3405_onTap_runningActionsCount = 0;
var obj3405_onTap_loopCount = 0;
obj3405_onTap_actionGroup0();
});










/*
 *
 *   obj3415: Event Touch Down
 *
 */
$("#obj3415").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3415_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3415_onTap is still running");
	return;
}
var obj3415_onTap_runningActionsCount = 0;
var obj3415_onTap_loopCount = 0;
obj3415_onTap_actionGroup0();
});










/*
 *
 *   obj3412: Event Touch Down
 *
 */
$("#obj3412").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3412_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3412_onTap is still running");
	return;
}
var obj3412_onTap_runningActionsCount = 0;
var obj3412_onTap_loopCount = 0;
obj3412_onTap_actionGroup0();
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
	
$("#obj3504").trigger('SCEventShow');
$("#obj3455").trigger('SCEventShow');
$("#obj3424").trigger('SCEventShow');
$("#obj3394").trigger('SCEventShow');
$("#obj3396").trigger('SCEventShow');
$("#obj3399").trigger('SCEventShow');
$("#obj3402").trigger('SCEventShow');
$("#obj3415").trigger('SCEventShow');
$("#obj3412").trigger('SCEventShow');
	
});