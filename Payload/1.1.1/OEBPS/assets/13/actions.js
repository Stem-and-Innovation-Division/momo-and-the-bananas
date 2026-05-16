pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 1400;
pubcoder.page.title = pubcoder.page.title || "13";
pubcoder.page.number = pubcoder.page.number || 13;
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
var obj1406_onTap_activeActionGroupIndex = -1;
var obj1406_onTap_runningActionsCount = 0;
var obj1406_onTap_loopCount = 0;
var obj1409_onTap_activeActionGroupIndex = -1;
var obj1409_onTap_runningActionsCount = 0;
var obj1409_onTap_loopCount = 0;
var obj1415_onTap_activeActionGroupIndex = -1;
var obj1415_onTap_runningActionsCount = 0;
var obj1415_onTap_loopCount = 0;
var obj1439_onTap_activeActionGroupIndex = -1;
var obj1439_onTap_runningActionsCount = 0;
var obj1439_onTap_loopCount = 0;
var obj1421_onTap_activeActionGroupIndex = -1;
var obj1421_onTap_runningActionsCount = 0;
var obj1421_onTap_loopCount = 0;
var obj1433_onTap_activeActionGroupIndex = -1;
var obj1433_onTap_runningActionsCount = 0;
var obj1433_onTap_loopCount = 0;
var obj1430_onTap_activeActionGroupIndex = -1;
var obj1430_onTap_runningActionsCount = 0;
var obj1430_onTap_loopCount = 0;
var obj1427_onTap_activeActionGroupIndex = -1;
var obj1427_onTap_runningActionsCount = 0;
var obj1427_onTap_loopCount = 0;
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
		
obj1406_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1406_onTap_activeActionGroupIndex = -1;
		$("#obj1406").trigger("obj1406_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1406) {
				console.warn("de-queueing event obj1406." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1406").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1406_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1408();
function goToPage_1408() {
	window.obj1406_onTap_runningActionsCount = obj1406_onTap_runningActionsCount + 1;
	$("#anchor98")[0].click();
	window.obj1406_onTap_runningActionsCount = window.obj1406_onTap_runningActionsCount - 1;
if (window.obj1406_onTap_runningActionsCount < 0) {
	window.obj1406_onTap_runningActionsCount = 0;
} else if (window.obj1406_onTap_runningActionsCount == 0) {
	obj1406_onTap_actionGroup1();
}
}






















};
obj1406_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1406_onTap_activeActionGroupIndex = -1;
		$("#obj1406").trigger("obj1406_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1406) {
				console.warn("de-queueing event obj1406." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1406").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1406_onTap_activeActionGroupIndex = 1;
	























};
obj1409_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1409_onTap_activeActionGroupIndex = -1;
		$("#obj1409").trigger("obj1409_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1409) {
				console.warn("de-queueing event obj1409." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1409").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1409_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1411();
function goToPage_1411() {
	window.obj1409_onTap_runningActionsCount = obj1409_onTap_runningActionsCount + 1;
	$("#anchor99")[0].click();
	window.obj1409_onTap_runningActionsCount = window.obj1409_onTap_runningActionsCount - 1;
if (window.obj1409_onTap_runningActionsCount < 0) {
	window.obj1409_onTap_runningActionsCount = 0;
} else if (window.obj1409_onTap_runningActionsCount == 0) {
	obj1409_onTap_actionGroup1();
}
}






















};
obj1409_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1409_onTap_activeActionGroupIndex = -1;
		$("#obj1409").trigger("obj1409_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1409) {
				console.warn("de-queueing event obj1409." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1409").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1409_onTap_activeActionGroupIndex = 1;
	























};
obj1415_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1415_onTap_activeActionGroupIndex = -1;
		$("#obj1415").trigger("obj1415_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1415) {
				console.warn("de-queueing event obj1415." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1415").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1415_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2085
(function(){
	window.obj1415_onTap_runningActionsCount = obj1415_onTap_runningActionsCount + 1;

	var selector = "#obj2085";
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
					window.obj1415_onTap_runningActionsCount = window.obj1415_onTap_runningActionsCount - 1;
if (window.obj1415_onTap_runningActionsCount < 0) {
	window.obj1415_onTap_runningActionsCount = 0;
} else if (window.obj1415_onTap_runningActionsCount == 0) {
	obj1415_onTap_actionGroup1();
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
				window.obj1415_onTap_runningActionsCount = window.obj1415_onTap_runningActionsCount - 1;
if (window.obj1415_onTap_runningActionsCount < 0) {
	window.obj1415_onTap_runningActionsCount = 0;
} else if (window.obj1415_onTap_runningActionsCount == 0) {
	obj1415_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1415_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1415_onTap_activeActionGroupIndex = -1;
		$("#obj1415").trigger("obj1415_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1415) {
				console.warn("de-queueing event obj1415." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1415").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1415_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2085 
playMovie_1418();
function playMovie_1418() {
	window.obj1415_onTap_runningActionsCount = obj1415_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2085")[0];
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
		    window.obj1415_onTap_runningActionsCount = window.obj1415_onTap_runningActionsCount - 1;
if (window.obj1415_onTap_runningActionsCount < 0) {
	window.obj1415_onTap_runningActionsCount = 0;
} else if (window.obj1415_onTap_runningActionsCount == 0) {
	obj1415_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1415_onTap_runningActionsCount = window.obj1415_onTap_runningActionsCount - 1;
if (window.obj1415_onTap_runningActionsCount < 0) {
	window.obj1415_onTap_runningActionsCount = 0;
} else if (window.obj1415_onTap_runningActionsCount == 0) {
	obj1415_onTap_actionGroup2();
}
	}
}



















};
obj1415_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1415_onTap_activeActionGroupIndex = -1;
		$("#obj1415").trigger("obj1415_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1415) {
				console.warn("de-queueing event obj1415." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1415").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1415_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1415 
hide_1419();
function hide_1419() {
	var selector = "#obj1415";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1415_onTap_runningActionsCount = obj1415_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1415_onTap_runningActionsCount = window.obj1415_onTap_runningActionsCount - 1;
if (window.obj1415_onTap_runningActionsCount < 0) {
	window.obj1415_onTap_runningActionsCount = 0;
} else if (window.obj1415_onTap_runningActionsCount == 0) {
	obj1415_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1419(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1415_onTap_runningActionsCount = window.obj1415_onTap_runningActionsCount - 1;
if (window.obj1415_onTap_runningActionsCount < 0) {
	window.obj1415_onTap_runningActionsCount = 0;
} else if (window.obj1415_onTap_runningActionsCount == 0) {
	obj1415_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1415_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1415_onTap_activeActionGroupIndex = -1;
		$("#obj1415").trigger("obj1415_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1415) {
				console.warn("de-queueing event obj1415." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1415").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1415_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1439
(function(){
	window.obj1415_onTap_runningActionsCount = obj1415_onTap_runningActionsCount + 1;

	var selector = "#obj1439";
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
					window.obj1415_onTap_runningActionsCount = window.obj1415_onTap_runningActionsCount - 1;
if (window.obj1415_onTap_runningActionsCount < 0) {
	window.obj1415_onTap_runningActionsCount = 0;
} else if (window.obj1415_onTap_runningActionsCount == 0) {
	obj1415_onTap_actionGroup4();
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
				window.obj1415_onTap_runningActionsCount = window.obj1415_onTap_runningActionsCount - 1;
if (window.obj1415_onTap_runningActionsCount < 0) {
	window.obj1415_onTap_runningActionsCount = 0;
} else if (window.obj1415_onTap_runningActionsCount == 0) {
	obj1415_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1415_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1415_onTap_activeActionGroupIndex = -1;
		$("#obj1415").trigger("obj1415_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1415) {
				console.warn("de-queueing event obj1415." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1415").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1415_onTap_activeActionGroupIndex = 4;
	























};
obj1439_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1439_onTap_activeActionGroupIndex = -1;
		$("#obj1439").trigger("obj1439_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1439) {
				console.warn("de-queueing event obj1439." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1439").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1439_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2085 
hide_1442();
function hide_1442() {
	var selector = "#obj2085";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1439_onTap_runningActionsCount = obj1439_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1439_onTap_runningActionsCount = window.obj1439_onTap_runningActionsCount - 1;
if (window.obj1439_onTap_runningActionsCount < 0) {
	window.obj1439_onTap_runningActionsCount = 0;
} else if (window.obj1439_onTap_runningActionsCount == 0) {
	obj1439_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1442(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1439_onTap_runningActionsCount = window.obj1439_onTap_runningActionsCount - 1;
if (window.obj1439_onTap_runningActionsCount < 0) {
	window.obj1439_onTap_runningActionsCount = 0;
} else if (window.obj1439_onTap_runningActionsCount == 0) {
	obj1439_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1439 
hide_1443();
function hide_1443() {
	var selector = "#obj1439";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1439_onTap_runningActionsCount = obj1439_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1439_onTap_runningActionsCount = window.obj1439_onTap_runningActionsCount - 1;
if (window.obj1439_onTap_runningActionsCount < 0) {
	window.obj1439_onTap_runningActionsCount = 0;
} else if (window.obj1439_onTap_runningActionsCount == 0) {
	obj1439_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1443(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1439_onTap_runningActionsCount = window.obj1439_onTap_runningActionsCount - 1;
if (window.obj1439_onTap_runningActionsCount < 0) {
	window.obj1439_onTap_runningActionsCount = 0;
} else if (window.obj1439_onTap_runningActionsCount == 0) {
	obj1439_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1415
(function(){
	window.obj1439_onTap_runningActionsCount = obj1439_onTap_runningActionsCount + 1;

	var selector = "#obj1415";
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
					window.obj1439_onTap_runningActionsCount = window.obj1439_onTap_runningActionsCount - 1;
if (window.obj1439_onTap_runningActionsCount < 0) {
	window.obj1439_onTap_runningActionsCount = 0;
} else if (window.obj1439_onTap_runningActionsCount == 0) {
	obj1439_onTap_actionGroup1();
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
				window.obj1439_onTap_runningActionsCount = window.obj1439_onTap_runningActionsCount - 1;
if (window.obj1439_onTap_runningActionsCount < 0) {
	window.obj1439_onTap_runningActionsCount = 0;
} else if (window.obj1439_onTap_runningActionsCount == 0) {
	obj1439_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2085 
stopMovie_1441();
function stopMovie_1441() {
	window.obj1439_onTap_runningActionsCount = obj1439_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2085")[0];
	myVideo.pause();
	window.obj1439_onTap_runningActionsCount = window.obj1439_onTap_runningActionsCount - 1;
if (window.obj1439_onTap_runningActionsCount < 0) {
	window.obj1439_onTap_runningActionsCount = 0;
} else if (window.obj1439_onTap_runningActionsCount == 0) {
	obj1439_onTap_actionGroup1();
}
}


















};
obj1439_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1439_onTap_activeActionGroupIndex = -1;
		$("#obj1439").trigger("obj1439_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1439) {
				console.warn("de-queueing event obj1439." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1439").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1439_onTap_activeActionGroupIndex = 1;
	























};
obj1421_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1421_onTap_activeActionGroupIndex = -1;
		$("#obj1421").trigger("obj1421_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1421) {
				console.warn("de-queueing event obj1421." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1421").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1421_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1446 
hide_1423();
function hide_1423() {
	var selector = "#obj1446";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1421_onTap_runningActionsCount = obj1421_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1421_onTap_runningActionsCount = window.obj1421_onTap_runningActionsCount - 1;
if (window.obj1421_onTap_runningActionsCount < 0) {
	window.obj1421_onTap_runningActionsCount = 0;
} else if (window.obj1421_onTap_runningActionsCount == 0) {
	obj1421_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1423(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1421_onTap_runningActionsCount = window.obj1421_onTap_runningActionsCount - 1;
if (window.obj1421_onTap_runningActionsCount < 0) {
	window.obj1421_onTap_runningActionsCount = 0;
} else if (window.obj1421_onTap_runningActionsCount == 0) {
	obj1421_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1421_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1421_onTap_activeActionGroupIndex = -1;
		$("#obj1421").trigger("obj1421_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1421) {
				console.warn("de-queueing event obj1421." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1421").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1421_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj1446
(function(){
	window.obj1421_onTap_runningActionsCount = obj1421_onTap_runningActionsCount + 1;

	var selector = "#obj1446";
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
					window.obj1421_onTap_runningActionsCount = window.obj1421_onTap_runningActionsCount - 1;
if (window.obj1421_onTap_runningActionsCount < 0) {
	window.obj1421_onTap_runningActionsCount = 0;
} else if (window.obj1421_onTap_runningActionsCount == 0) {
	obj1421_onTap_actionGroup2();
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
				window.obj1421_onTap_runningActionsCount = window.obj1421_onTap_runningActionsCount - 1;
if (window.obj1421_onTap_runningActionsCount < 0) {
	window.obj1421_onTap_runningActionsCount = 0;
} else if (window.obj1421_onTap_runningActionsCount == 0) {
	obj1421_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1421_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1421_onTap_activeActionGroupIndex = -1;
		$("#obj1421").trigger("obj1421_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1421) {
				console.warn("de-queueing event obj1421." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1421").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1421_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj1433
(function(){
	window.obj1421_onTap_runningActionsCount = obj1421_onTap_runningActionsCount + 1;

	var selector = "#obj1433";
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
					window.obj1421_onTap_runningActionsCount = window.obj1421_onTap_runningActionsCount - 1;
if (window.obj1421_onTap_runningActionsCount < 0) {
	window.obj1421_onTap_runningActionsCount = 0;
} else if (window.obj1421_onTap_runningActionsCount == 0) {
	obj1421_onTap_actionGroup3();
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
				window.obj1421_onTap_runningActionsCount = window.obj1421_onTap_runningActionsCount - 1;
if (window.obj1421_onTap_runningActionsCount < 0) {
	window.obj1421_onTap_runningActionsCount = 0;
} else if (window.obj1421_onTap_runningActionsCount == 0) {
	obj1421_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1421_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1421_onTap_activeActionGroupIndex = -1;
		$("#obj1421").trigger("obj1421_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1421) {
				console.warn("de-queueing event obj1421." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1421").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1421_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj1421 
hide_1426();
function hide_1426() {
	var selector = "#obj1421";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1421_onTap_runningActionsCount = obj1421_onTap_runningActionsCount + 1;
	
	var animationType = "fadeOut";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1421_onTap_runningActionsCount = window.obj1421_onTap_runningActionsCount - 1;
if (window.obj1421_onTap_runningActionsCount < 0) {
	window.obj1421_onTap_runningActionsCount = 0;
} else if (window.obj1421_onTap_runningActionsCount == 0) {
	obj1421_onTap_actionGroup4();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1426(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1421_onTap_runningActionsCount = window.obj1421_onTap_runningActionsCount - 1;
if (window.obj1421_onTap_runningActionsCount < 0) {
	window.obj1421_onTap_runningActionsCount = 0;
} else if (window.obj1421_onTap_runningActionsCount == 0) {
	obj1421_onTap_actionGroup4();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1421_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1421_onTap_activeActionGroupIndex = -1;
		$("#obj1421").trigger("obj1421_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1421) {
				console.warn("de-queueing event obj1421." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1421").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1421_onTap_activeActionGroupIndex = 4;
	























};
obj1433_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1433_onTap_activeActionGroupIndex = -1;
		$("#obj1433").trigger("obj1433_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1433) {
				console.warn("de-queueing event obj1433." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1433").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1433_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1446 
hide_1435();
function hide_1435() {
	var selector = "#obj1446";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1433_onTap_runningActionsCount = obj1433_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1433_onTap_runningActionsCount = window.obj1433_onTap_runningActionsCount - 1;
if (window.obj1433_onTap_runningActionsCount < 0) {
	window.obj1433_onTap_runningActionsCount = 0;
} else if (window.obj1433_onTap_runningActionsCount == 0) {
	obj1433_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1435(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1433_onTap_runningActionsCount = window.obj1433_onTap_runningActionsCount - 1;
if (window.obj1433_onTap_runningActionsCount < 0) {
	window.obj1433_onTap_runningActionsCount = 0;
} else if (window.obj1433_onTap_runningActionsCount == 0) {
	obj1433_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1433_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1433_onTap_activeActionGroupIndex = -1;
		$("#obj1433").trigger("obj1433_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1433) {
				console.warn("de-queueing event obj1433." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1433").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1433_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj1433 
hide_1437();
function hide_1437() {
	var selector = "#obj1433";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1433_onTap_runningActionsCount = obj1433_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1433_onTap_runningActionsCount = window.obj1433_onTap_runningActionsCount - 1;
if (window.obj1433_onTap_runningActionsCount < 0) {
	window.obj1433_onTap_runningActionsCount = 0;
} else if (window.obj1433_onTap_runningActionsCount == 0) {
	obj1433_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1437(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1433_onTap_runningActionsCount = window.obj1433_onTap_runningActionsCount - 1;
if (window.obj1433_onTap_runningActionsCount < 0) {
	window.obj1433_onTap_runningActionsCount = 0;
} else if (window.obj1433_onTap_runningActionsCount == 0) {
	obj1433_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1446
(function(){
	window.obj1433_onTap_runningActionsCount = obj1433_onTap_runningActionsCount + 1;

	var selector = "#obj1446";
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
					window.obj1433_onTap_runningActionsCount = window.obj1433_onTap_runningActionsCount - 1;
if (window.obj1433_onTap_runningActionsCount < 0) {
	window.obj1433_onTap_runningActionsCount = 0;
} else if (window.obj1433_onTap_runningActionsCount == 0) {
	obj1433_onTap_actionGroup2();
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
				window.obj1433_onTap_runningActionsCount = window.obj1433_onTap_runningActionsCount - 1;
if (window.obj1433_onTap_runningActionsCount < 0) {
	window.obj1433_onTap_runningActionsCount = 0;
} else if (window.obj1433_onTap_runningActionsCount == 0) {
	obj1433_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1433_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1433_onTap_activeActionGroupIndex = -1;
		$("#obj1433").trigger("obj1433_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1433) {
				console.warn("de-queueing event obj1433." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1433").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1433_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj1421
(function(){
	window.obj1433_onTap_runningActionsCount = obj1433_onTap_runningActionsCount + 1;

	var selector = "#obj1421";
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
					window.obj1433_onTap_runningActionsCount = window.obj1433_onTap_runningActionsCount - 1;
if (window.obj1433_onTap_runningActionsCount < 0) {
	window.obj1433_onTap_runningActionsCount = 0;
} else if (window.obj1433_onTap_runningActionsCount == 0) {
	obj1433_onTap_actionGroup3();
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
				window.obj1433_onTap_runningActionsCount = window.obj1433_onTap_runningActionsCount - 1;
if (window.obj1433_onTap_runningActionsCount < 0) {
	window.obj1433_onTap_runningActionsCount = 0;
} else if (window.obj1433_onTap_runningActionsCount == 0) {
	obj1433_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1433_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1433_onTap_activeActionGroupIndex = -1;
		$("#obj1433").trigger("obj1433_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1433) {
				console.warn("de-queueing event obj1433." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1433").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1433_onTap_activeActionGroupIndex = 3;
	























};
obj1430_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1430_onTap_activeActionGroupIndex = -1;
		$("#obj1430").trigger("obj1430_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1430) {
				console.warn("de-queueing event obj1430." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1430").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1430_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1432();
function goToPage_1432() {
	window.obj1430_onTap_runningActionsCount = obj1430_onTap_runningActionsCount + 1;
	$("#anchor100")[0].click();
	window.obj1430_onTap_runningActionsCount = window.obj1430_onTap_runningActionsCount - 1;
if (window.obj1430_onTap_runningActionsCount < 0) {
	window.obj1430_onTap_runningActionsCount = 0;
} else if (window.obj1430_onTap_runningActionsCount == 0) {
	obj1430_onTap_actionGroup1();
}
}






















};
obj1430_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1430_onTap_activeActionGroupIndex = -1;
		$("#obj1430").trigger("obj1430_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1430) {
				console.warn("de-queueing event obj1430." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1430").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1430_onTap_activeActionGroupIndex = 1;
	























};
obj1427_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1427_onTap_activeActionGroupIndex = -1;
		$("#obj1427").trigger("obj1427_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1427) {
				console.warn("de-queueing event obj1427." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1427").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1427_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1429();
function goToPage_1429() {
	window.obj1427_onTap_runningActionsCount = obj1427_onTap_runningActionsCount + 1;
	$("#anchor101")[0].click();
	window.obj1427_onTap_runningActionsCount = window.obj1427_onTap_runningActionsCount - 1;
if (window.obj1427_onTap_runningActionsCount < 0) {
	window.obj1427_onTap_runningActionsCount = 0;
} else if (window.obj1427_onTap_runningActionsCount == 0) {
	obj1427_onTap_actionGroup1();
}
}






















};
obj1427_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1427_onTap_activeActionGroupIndex = -1;
		$("#obj1427").trigger("obj1427_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1427) {
				console.warn("de-queueing event obj1427." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1427").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1427_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

































/*
 *
 *   obj1406: Event Touch Down
 *
 */
$("#obj1406").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1406_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1406_onTap is still running");
	return;
}
var obj1406_onTap_runningActionsCount = 0;
var obj1406_onTap_loopCount = 0;
obj1406_onTap_actionGroup0();
});










/*
 *
 *   obj1409: Event Touch Down
 *
 */
$("#obj1409").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1409_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1409_onTap is still running");
	return;
}
var obj1409_onTap_runningActionsCount = 0;
var obj1409_onTap_loopCount = 0;
obj1409_onTap_actionGroup0();
});






























/*
 *
 *   obj1415: Event Touch Down
 *
 */
$("#obj1415").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1415_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1415_onTap is still running");
	return;
}
var obj1415_onTap_runningActionsCount = 0;
var obj1415_onTap_loopCount = 0;
obj1415_onTap_actionGroup0();
});










/*
 *
 *   obj1439: Event Touch Down
 *
 */
$("#obj1439").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1439_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1439_onTap is still running");
	return;
}
var obj1439_onTap_runningActionsCount = 0;
var obj1439_onTap_loopCount = 0;
obj1439_onTap_actionGroup0();
});










/*
 *
 *   obj1421: Event Touch Down
 *
 */
$("#obj1421").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1421_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1421_onTap is still running");
	return;
}
var obj1421_onTap_runningActionsCount = 0;
var obj1421_onTap_loopCount = 0;
obj1421_onTap_actionGroup0();
});










/*
 *
 *   obj1433: Event Touch Down
 *
 */
$("#obj1433").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1433_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1433_onTap is still running");
	return;
}
var obj1433_onTap_runningActionsCount = 0;
var obj1433_onTap_loopCount = 0;
obj1433_onTap_actionGroup0();
});










/*
 *
 *   obj1430: Event Touch Down
 *
 */
$("#obj1430").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1430_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1430_onTap is still running");
	return;
}
var obj1430_onTap_runningActionsCount = 0;
var obj1430_onTap_loopCount = 0;
obj1430_onTap_actionGroup0();
});










/*
 *
 *   obj1427: Event Touch Down
 *
 */
$("#obj1427").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1427_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1427_onTap is still running");
	return;
}
var obj1427_onTap_runningActionsCount = 0;
var obj1427_onTap_loopCount = 0;
obj1427_onTap_actionGroup0();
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
	
$("#obj1404").trigger('SCEventShow');
$("#obj1450").trigger('SCEventShow');
$("#obj1406").trigger('SCEventShow');
$("#obj1409").trigger('SCEventShow');
$("#obj1446").trigger('SCEventShow');
$("#obj1412").trigger('SCEventShow');
$("#obj1415").trigger('SCEventShow');
$("#obj1421").trigger('SCEventShow');
$("#obj1430").trigger('SCEventShow');
$("#obj1427").trigger('SCEventShow');
	
});