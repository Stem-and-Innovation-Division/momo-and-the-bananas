pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 2;
pubcoder.page.title = pubcoder.page.title || "1";
pubcoder.page.number = pubcoder.page.number || 1;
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
var obj664_onTap_activeActionGroupIndex = -1;
var obj664_onTap_runningActionsCount = 0;
var obj664_onTap_loopCount = 0;
var obj77_onTap_activeActionGroupIndex = -1;
var obj77_onTap_runningActionsCount = 0;
var obj77_onTap_loopCount = 0;
var obj480_onTap_activeActionGroupIndex = -1;
var obj480_onTap_runningActionsCount = 0;
var obj480_onTap_loopCount = 0;
var obj92_onTap_activeActionGroupIndex = -1;
var obj92_onTap_runningActionsCount = 0;
var obj92_onTap_loopCount = 0;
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
		
obj664_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj664_onTap_activeActionGroupIndex = -1;
		$("#obj664").trigger("obj664_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 664) {
				console.warn("de-queueing event obj664." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj664").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj664_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_666();
function goToPage_666() {
	window.obj664_onTap_runningActionsCount = obj664_onTap_runningActionsCount + 1;
	$("#anchor15")[0].click();
	window.obj664_onTap_runningActionsCount = window.obj664_onTap_runningActionsCount - 1;
if (window.obj664_onTap_runningActionsCount < 0) {
	window.obj664_onTap_runningActionsCount = 0;
} else if (window.obj664_onTap_runningActionsCount == 0) {
	obj664_onTap_actionGroup1();
}
}






















};
obj664_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj664_onTap_activeActionGroupIndex = -1;
		$("#obj664").trigger("obj664_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 664) {
				console.warn("de-queueing event obj664." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj664").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj664_onTap_activeActionGroupIndex = 1;
	























};
obj77_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj77_onTap_activeActionGroupIndex = -1;
		$("#obj77").trigger("obj77_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 77) {
				console.warn("de-queueing event obj77." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj77").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj77_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2097
(function(){
	window.obj77_onTap_runningActionsCount = obj77_onTap_runningActionsCount + 1;

	var selector = "#obj2097";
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
					window.obj77_onTap_runningActionsCount = window.obj77_onTap_runningActionsCount - 1;
if (window.obj77_onTap_runningActionsCount < 0) {
	window.obj77_onTap_runningActionsCount = 0;
} else if (window.obj77_onTap_runningActionsCount == 0) {
	obj77_onTap_actionGroup1();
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
				window.obj77_onTap_runningActionsCount = window.obj77_onTap_runningActionsCount - 1;
if (window.obj77_onTap_runningActionsCount < 0) {
	window.obj77_onTap_runningActionsCount = 0;
} else if (window.obj77_onTap_runningActionsCount == 0) {
	obj77_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj77_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj77_onTap_activeActionGroupIndex = -1;
		$("#obj77").trigger("obj77_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 77) {
				console.warn("de-queueing event obj77." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj77").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj77_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2097 
playMovie_80();
function playMovie_80() {
	window.obj77_onTap_runningActionsCount = obj77_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2097")[0];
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
		    window.obj77_onTap_runningActionsCount = window.obj77_onTap_runningActionsCount - 1;
if (window.obj77_onTap_runningActionsCount < 0) {
	window.obj77_onTap_runningActionsCount = 0;
} else if (window.obj77_onTap_runningActionsCount == 0) {
	obj77_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj77_onTap_runningActionsCount = window.obj77_onTap_runningActionsCount - 1;
if (window.obj77_onTap_runningActionsCount < 0) {
	window.obj77_onTap_runningActionsCount = 0;
} else if (window.obj77_onTap_runningActionsCount == 0) {
	obj77_onTap_actionGroup2();
}
	}
}



















};
obj77_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj77_onTap_activeActionGroupIndex = -1;
		$("#obj77").trigger("obj77_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 77) {
				console.warn("de-queueing event obj77." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj77").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj77_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj77 
hide_81();
function hide_81() {
	var selector = "#obj77";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj77_onTap_runningActionsCount = obj77_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj77_onTap_runningActionsCount = window.obj77_onTap_runningActionsCount - 1;
if (window.obj77_onTap_runningActionsCount < 0) {
	window.obj77_onTap_runningActionsCount = 0;
} else if (window.obj77_onTap_runningActionsCount == 0) {
	obj77_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_81(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj77_onTap_runningActionsCount = window.obj77_onTap_runningActionsCount - 1;
if (window.obj77_onTap_runningActionsCount < 0) {
	window.obj77_onTap_runningActionsCount = 0;
} else if (window.obj77_onTap_runningActionsCount == 0) {
	obj77_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj77_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj77_onTap_activeActionGroupIndex = -1;
		$("#obj77").trigger("obj77_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 77) {
				console.warn("de-queueing event obj77." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj77").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj77_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj480
(function(){
	window.obj77_onTap_runningActionsCount = obj77_onTap_runningActionsCount + 1;

	var selector = "#obj480";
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
					window.obj77_onTap_runningActionsCount = window.obj77_onTap_runningActionsCount - 1;
if (window.obj77_onTap_runningActionsCount < 0) {
	window.obj77_onTap_runningActionsCount = 0;
} else if (window.obj77_onTap_runningActionsCount == 0) {
	obj77_onTap_actionGroup4();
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
				window.obj77_onTap_runningActionsCount = window.obj77_onTap_runningActionsCount - 1;
if (window.obj77_onTap_runningActionsCount < 0) {
	window.obj77_onTap_runningActionsCount = 0;
} else if (window.obj77_onTap_runningActionsCount == 0) {
	obj77_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj77_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj77_onTap_activeActionGroupIndex = -1;
		$("#obj77").trigger("obj77_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 77) {
				console.warn("de-queueing event obj77." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj77").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj77_onTap_activeActionGroupIndex = 4;
	























};
obj480_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj480_onTap_activeActionGroupIndex = -1;
		$("#obj480").trigger("obj480_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 480) {
				console.warn("de-queueing event obj480." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj480").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj480_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2097 
hide_483();
function hide_483() {
	var selector = "#obj2097";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj480_onTap_runningActionsCount = obj480_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj480_onTap_runningActionsCount = window.obj480_onTap_runningActionsCount - 1;
if (window.obj480_onTap_runningActionsCount < 0) {
	window.obj480_onTap_runningActionsCount = 0;
} else if (window.obj480_onTap_runningActionsCount == 0) {
	obj480_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_483(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj480_onTap_runningActionsCount = window.obj480_onTap_runningActionsCount - 1;
if (window.obj480_onTap_runningActionsCount < 0) {
	window.obj480_onTap_runningActionsCount = 0;
} else if (window.obj480_onTap_runningActionsCount == 0) {
	obj480_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj480 
hide_484();
function hide_484() {
	var selector = "#obj480";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj480_onTap_runningActionsCount = obj480_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj480_onTap_runningActionsCount = window.obj480_onTap_runningActionsCount - 1;
if (window.obj480_onTap_runningActionsCount < 0) {
	window.obj480_onTap_runningActionsCount = 0;
} else if (window.obj480_onTap_runningActionsCount == 0) {
	obj480_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_484(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj480_onTap_runningActionsCount = window.obj480_onTap_runningActionsCount - 1;
if (window.obj480_onTap_runningActionsCount < 0) {
	window.obj480_onTap_runningActionsCount = 0;
} else if (window.obj480_onTap_runningActionsCount == 0) {
	obj480_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj77
(function(){
	window.obj480_onTap_runningActionsCount = obj480_onTap_runningActionsCount + 1;

	var selector = "#obj77";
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
					window.obj480_onTap_runningActionsCount = window.obj480_onTap_runningActionsCount - 1;
if (window.obj480_onTap_runningActionsCount < 0) {
	window.obj480_onTap_runningActionsCount = 0;
} else if (window.obj480_onTap_runningActionsCount == 0) {
	obj480_onTap_actionGroup1();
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
				window.obj480_onTap_runningActionsCount = window.obj480_onTap_runningActionsCount - 1;
if (window.obj480_onTap_runningActionsCount < 0) {
	window.obj480_onTap_runningActionsCount = 0;
} else if (window.obj480_onTap_runningActionsCount == 0) {
	obj480_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2097 
stopMovie_482();
function stopMovie_482() {
	window.obj480_onTap_runningActionsCount = obj480_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2097")[0];
	myVideo.pause();
	window.obj480_onTap_runningActionsCount = window.obj480_onTap_runningActionsCount - 1;
if (window.obj480_onTap_runningActionsCount < 0) {
	window.obj480_onTap_runningActionsCount = 0;
} else if (window.obj480_onTap_runningActionsCount == 0) {
	obj480_onTap_actionGroup1();
}
}


















};
obj480_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj480_onTap_activeActionGroupIndex = -1;
		$("#obj480").trigger("obj480_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 480) {
				console.warn("de-queueing event obj480." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj480").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj480_onTap_activeActionGroupIndex = 1;
	























};
obj92_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj92_onTap_activeActionGroupIndex = -1;
		$("#obj92").trigger("obj92_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 92) {
				console.warn("de-queueing event obj92." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj92").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj92_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_94();
function goToPage_94() {
	window.obj92_onTap_runningActionsCount = obj92_onTap_runningActionsCount + 1;
	$("#anchor16")[0].click();
	window.obj92_onTap_runningActionsCount = window.obj92_onTap_runningActionsCount - 1;
if (window.obj92_onTap_runningActionsCount < 0) {
	window.obj92_onTap_runningActionsCount = 0;
} else if (window.obj92_onTap_runningActionsCount == 0) {
	obj92_onTap_actionGroup1();
}
}






















};
obj92_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj92_onTap_activeActionGroupIndex = -1;
		$("#obj92").trigger("obj92_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 92) {
				console.warn("de-queueing event obj92." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj92").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj92_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		











































/*
 *
 *   obj664: Event Touch Down
 *
 */
$("#obj664").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj664_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj664_onTap is still running");
	return;
}
var obj664_onTap_runningActionsCount = 0;
var obj664_onTap_loopCount = 0;
obj664_onTap_actionGroup0();
});




















/*
 *
 *   obj77: Event Touch Down
 *
 */
$("#obj77").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj77_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj77_onTap is still running");
	return;
}
var obj77_onTap_runningActionsCount = 0;
var obj77_onTap_loopCount = 0;
obj77_onTap_actionGroup0();
});










/*
 *
 *   obj480: Event Touch Down
 *
 */
$("#obj480").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj480_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj480_onTap is still running");
	return;
}
var obj480_onTap_runningActionsCount = 0;
var obj480_onTap_loopCount = 0;
obj480_onTap_actionGroup0();
});










/*
 *
 *   obj92: Event Touch Down
 *
 */
$("#obj92").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj92_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj92_onTap is still running");
	return;
}
var obj92_onTap_runningActionsCount = 0;
var obj92_onTap_loopCount = 0;
obj92_onTap_actionGroup0();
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
	
$("#obj95").trigger('SCEventShow');
$("#obj3498").trigger('SCEventShow');
$("#obj5").trigger('SCEventShow');
$("#obj66").trigger('SCEventShow');
$("#obj664").trigger('SCEventShow');
$("#obj74").trigger('SCEventShow');
$("#obj77").trigger('SCEventShow');
$("#obj92").trigger('SCEventShow');
$("#obj58").trigger('SCEventShow');
$("#obj63").trigger('SCEventShow');
	
});