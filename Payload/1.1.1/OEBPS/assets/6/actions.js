pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 977;
pubcoder.page.title = pubcoder.page.title || "6";
pubcoder.page.number = pubcoder.page.number || 6;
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
var obj983_onTap_activeActionGroupIndex = -1;
var obj983_onTap_runningActionsCount = 0;
var obj983_onTap_loopCount = 0;
var obj986_onTap_activeActionGroupIndex = -1;
var obj986_onTap_runningActionsCount = 0;
var obj986_onTap_loopCount = 0;
var obj992_onTap_activeActionGroupIndex = -1;
var obj992_onTap_runningActionsCount = 0;
var obj992_onTap_loopCount = 0;
var obj1016_onTap_activeActionGroupIndex = -1;
var obj1016_onTap_runningActionsCount = 0;
var obj1016_onTap_loopCount = 0;
var obj1010_onTap_activeActionGroupIndex = -1;
var obj1010_onTap_runningActionsCount = 0;
var obj1010_onTap_loopCount = 0;
var obj998_onTap_activeActionGroupIndex = -1;
var obj998_onTap_runningActionsCount = 0;
var obj998_onTap_loopCount = 0;
var obj1007_onTap_activeActionGroupIndex = -1;
var obj1007_onTap_runningActionsCount = 0;
var obj1007_onTap_loopCount = 0;
var obj1004_onTap_activeActionGroupIndex = -1;
var obj1004_onTap_runningActionsCount = 0;
var obj1004_onTap_loopCount = 0;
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
		
obj983_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj983_onTap_activeActionGroupIndex = -1;
		$("#obj983").trigger("obj983_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 983) {
				console.warn("de-queueing event obj983." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj983").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj983_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_985();
function goToPage_985() {
	window.obj983_onTap_runningActionsCount = obj983_onTap_runningActionsCount + 1;
	$("#anchor49")[0].click();
	window.obj983_onTap_runningActionsCount = window.obj983_onTap_runningActionsCount - 1;
if (window.obj983_onTap_runningActionsCount < 0) {
	window.obj983_onTap_runningActionsCount = 0;
} else if (window.obj983_onTap_runningActionsCount == 0) {
	obj983_onTap_actionGroup1();
}
}






















};
obj983_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj983_onTap_activeActionGroupIndex = -1;
		$("#obj983").trigger("obj983_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 983) {
				console.warn("de-queueing event obj983." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj983").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj983_onTap_activeActionGroupIndex = 1;
	























};
obj986_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj986_onTap_activeActionGroupIndex = -1;
		$("#obj986").trigger("obj986_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 986) {
				console.warn("de-queueing event obj986." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj986").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj986_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_988();
function goToPage_988() {
	window.obj986_onTap_runningActionsCount = obj986_onTap_runningActionsCount + 1;
	$("#anchor50")[0].click();
	window.obj986_onTap_runningActionsCount = window.obj986_onTap_runningActionsCount - 1;
if (window.obj986_onTap_runningActionsCount < 0) {
	window.obj986_onTap_runningActionsCount = 0;
} else if (window.obj986_onTap_runningActionsCount == 0) {
	obj986_onTap_actionGroup1();
}
}






















};
obj986_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj986_onTap_activeActionGroupIndex = -1;
		$("#obj986").trigger("obj986_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 986) {
				console.warn("de-queueing event obj986." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj986").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj986_onTap_activeActionGroupIndex = 1;
	























};
obj992_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj992_onTap_activeActionGroupIndex = -1;
		$("#obj992").trigger("obj992_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 992) {
				console.warn("de-queueing event obj992." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj992").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj992_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2058
(function(){
	window.obj992_onTap_runningActionsCount = obj992_onTap_runningActionsCount + 1;

	var selector = "#obj2058";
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
					window.obj992_onTap_runningActionsCount = window.obj992_onTap_runningActionsCount - 1;
if (window.obj992_onTap_runningActionsCount < 0) {
	window.obj992_onTap_runningActionsCount = 0;
} else if (window.obj992_onTap_runningActionsCount == 0) {
	obj992_onTap_actionGroup1();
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
				window.obj992_onTap_runningActionsCount = window.obj992_onTap_runningActionsCount - 1;
if (window.obj992_onTap_runningActionsCount < 0) {
	window.obj992_onTap_runningActionsCount = 0;
} else if (window.obj992_onTap_runningActionsCount == 0) {
	obj992_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj992_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj992_onTap_activeActionGroupIndex = -1;
		$("#obj992").trigger("obj992_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 992) {
				console.warn("de-queueing event obj992." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj992").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj992_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2058 
playMovie_995();
function playMovie_995() {
	window.obj992_onTap_runningActionsCount = obj992_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2058")[0];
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
		    window.obj992_onTap_runningActionsCount = window.obj992_onTap_runningActionsCount - 1;
if (window.obj992_onTap_runningActionsCount < 0) {
	window.obj992_onTap_runningActionsCount = 0;
} else if (window.obj992_onTap_runningActionsCount == 0) {
	obj992_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj992_onTap_runningActionsCount = window.obj992_onTap_runningActionsCount - 1;
if (window.obj992_onTap_runningActionsCount < 0) {
	window.obj992_onTap_runningActionsCount = 0;
} else if (window.obj992_onTap_runningActionsCount == 0) {
	obj992_onTap_actionGroup2();
}
	}
}



















};
obj992_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj992_onTap_activeActionGroupIndex = -1;
		$("#obj992").trigger("obj992_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 992) {
				console.warn("de-queueing event obj992." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj992").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj992_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj992 
hide_996();
function hide_996() {
	var selector = "#obj992";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj992_onTap_runningActionsCount = obj992_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj992_onTap_runningActionsCount = window.obj992_onTap_runningActionsCount - 1;
if (window.obj992_onTap_runningActionsCount < 0) {
	window.obj992_onTap_runningActionsCount = 0;
} else if (window.obj992_onTap_runningActionsCount == 0) {
	obj992_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_996(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj992_onTap_runningActionsCount = window.obj992_onTap_runningActionsCount - 1;
if (window.obj992_onTap_runningActionsCount < 0) {
	window.obj992_onTap_runningActionsCount = 0;
} else if (window.obj992_onTap_runningActionsCount == 0) {
	obj992_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj992_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj992_onTap_activeActionGroupIndex = -1;
		$("#obj992").trigger("obj992_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 992) {
				console.warn("de-queueing event obj992." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj992").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj992_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1016
(function(){
	window.obj992_onTap_runningActionsCount = obj992_onTap_runningActionsCount + 1;

	var selector = "#obj1016";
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
					window.obj992_onTap_runningActionsCount = window.obj992_onTap_runningActionsCount - 1;
if (window.obj992_onTap_runningActionsCount < 0) {
	window.obj992_onTap_runningActionsCount = 0;
} else if (window.obj992_onTap_runningActionsCount == 0) {
	obj992_onTap_actionGroup4();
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
				window.obj992_onTap_runningActionsCount = window.obj992_onTap_runningActionsCount - 1;
if (window.obj992_onTap_runningActionsCount < 0) {
	window.obj992_onTap_runningActionsCount = 0;
} else if (window.obj992_onTap_runningActionsCount == 0) {
	obj992_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj992_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj992_onTap_activeActionGroupIndex = -1;
		$("#obj992").trigger("obj992_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 992) {
				console.warn("de-queueing event obj992." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj992").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj992_onTap_activeActionGroupIndex = 4;
	























};
obj1016_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1016_onTap_activeActionGroupIndex = -1;
		$("#obj1016").trigger("obj1016_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1016) {
				console.warn("de-queueing event obj1016." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1016").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1016_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2058 
hide_1019();
function hide_1019() {
	var selector = "#obj2058";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1016_onTap_runningActionsCount = obj1016_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1016_onTap_runningActionsCount = window.obj1016_onTap_runningActionsCount - 1;
if (window.obj1016_onTap_runningActionsCount < 0) {
	window.obj1016_onTap_runningActionsCount = 0;
} else if (window.obj1016_onTap_runningActionsCount == 0) {
	obj1016_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1019(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1016_onTap_runningActionsCount = window.obj1016_onTap_runningActionsCount - 1;
if (window.obj1016_onTap_runningActionsCount < 0) {
	window.obj1016_onTap_runningActionsCount = 0;
} else if (window.obj1016_onTap_runningActionsCount == 0) {
	obj1016_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1016 
hide_1020();
function hide_1020() {
	var selector = "#obj1016";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1016_onTap_runningActionsCount = obj1016_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1016_onTap_runningActionsCount = window.obj1016_onTap_runningActionsCount - 1;
if (window.obj1016_onTap_runningActionsCount < 0) {
	window.obj1016_onTap_runningActionsCount = 0;
} else if (window.obj1016_onTap_runningActionsCount == 0) {
	obj1016_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1020(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1016_onTap_runningActionsCount = window.obj1016_onTap_runningActionsCount - 1;
if (window.obj1016_onTap_runningActionsCount < 0) {
	window.obj1016_onTap_runningActionsCount = 0;
} else if (window.obj1016_onTap_runningActionsCount == 0) {
	obj1016_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj992
(function(){
	window.obj1016_onTap_runningActionsCount = obj1016_onTap_runningActionsCount + 1;

	var selector = "#obj992";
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
					window.obj1016_onTap_runningActionsCount = window.obj1016_onTap_runningActionsCount - 1;
if (window.obj1016_onTap_runningActionsCount < 0) {
	window.obj1016_onTap_runningActionsCount = 0;
} else if (window.obj1016_onTap_runningActionsCount == 0) {
	obj1016_onTap_actionGroup1();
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
				window.obj1016_onTap_runningActionsCount = window.obj1016_onTap_runningActionsCount - 1;
if (window.obj1016_onTap_runningActionsCount < 0) {
	window.obj1016_onTap_runningActionsCount = 0;
} else if (window.obj1016_onTap_runningActionsCount == 0) {
	obj1016_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2058 
stopMovie_1018();
function stopMovie_1018() {
	window.obj1016_onTap_runningActionsCount = obj1016_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2058")[0];
	myVideo.pause();
	window.obj1016_onTap_runningActionsCount = window.obj1016_onTap_runningActionsCount - 1;
if (window.obj1016_onTap_runningActionsCount < 0) {
	window.obj1016_onTap_runningActionsCount = 0;
} else if (window.obj1016_onTap_runningActionsCount == 0) {
	obj1016_onTap_actionGroup1();
}
}


















};
obj1016_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1016_onTap_activeActionGroupIndex = -1;
		$("#obj1016").trigger("obj1016_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1016) {
				console.warn("de-queueing event obj1016." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1016").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1016_onTap_activeActionGroupIndex = 1;
	























};
obj1010_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1010_onTap_activeActionGroupIndex = -1;
		$("#obj1010").trigger("obj1010_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1010) {
				console.warn("de-queueing event obj1010." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1010").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1010_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1023 
hide_1012();
function hide_1012() {
	var selector = "#obj1023";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1010_onTap_runningActionsCount = obj1010_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1010_onTap_runningActionsCount = window.obj1010_onTap_runningActionsCount - 1;
if (window.obj1010_onTap_runningActionsCount < 0) {
	window.obj1010_onTap_runningActionsCount = 0;
} else if (window.obj1010_onTap_runningActionsCount == 0) {
	obj1010_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1012(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1010_onTap_runningActionsCount = window.obj1010_onTap_runningActionsCount - 1;
if (window.obj1010_onTap_runningActionsCount < 0) {
	window.obj1010_onTap_runningActionsCount = 0;
} else if (window.obj1010_onTap_runningActionsCount == 0) {
	obj1010_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1010_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1010_onTap_activeActionGroupIndex = -1;
		$("#obj1010").trigger("obj1010_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1010) {
				console.warn("de-queueing event obj1010." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1010").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1010_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj1010 
hide_1014();
function hide_1014() {
	var selector = "#obj1010";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1010_onTap_runningActionsCount = obj1010_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1010_onTap_runningActionsCount = window.obj1010_onTap_runningActionsCount - 1;
if (window.obj1010_onTap_runningActionsCount < 0) {
	window.obj1010_onTap_runningActionsCount = 0;
} else if (window.obj1010_onTap_runningActionsCount == 0) {
	obj1010_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1014(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1010_onTap_runningActionsCount = window.obj1010_onTap_runningActionsCount - 1;
if (window.obj1010_onTap_runningActionsCount < 0) {
	window.obj1010_onTap_runningActionsCount = 0;
} else if (window.obj1010_onTap_runningActionsCount == 0) {
	obj1010_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1023
(function(){
	window.obj1010_onTap_runningActionsCount = obj1010_onTap_runningActionsCount + 1;

	var selector = "#obj1023";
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
					window.obj1010_onTap_runningActionsCount = window.obj1010_onTap_runningActionsCount - 1;
if (window.obj1010_onTap_runningActionsCount < 0) {
	window.obj1010_onTap_runningActionsCount = 0;
} else if (window.obj1010_onTap_runningActionsCount == 0) {
	obj1010_onTap_actionGroup2();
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
				window.obj1010_onTap_runningActionsCount = window.obj1010_onTap_runningActionsCount - 1;
if (window.obj1010_onTap_runningActionsCount < 0) {
	window.obj1010_onTap_runningActionsCount = 0;
} else if (window.obj1010_onTap_runningActionsCount == 0) {
	obj1010_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1010_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1010_onTap_activeActionGroupIndex = -1;
		$("#obj1010").trigger("obj1010_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1010) {
				console.warn("de-queueing event obj1010." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1010").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1010_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj998
(function(){
	window.obj1010_onTap_runningActionsCount = obj1010_onTap_runningActionsCount + 1;

	var selector = "#obj998";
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
					window.obj1010_onTap_runningActionsCount = window.obj1010_onTap_runningActionsCount - 1;
if (window.obj1010_onTap_runningActionsCount < 0) {
	window.obj1010_onTap_runningActionsCount = 0;
} else if (window.obj1010_onTap_runningActionsCount == 0) {
	obj1010_onTap_actionGroup3();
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
				window.obj1010_onTap_runningActionsCount = window.obj1010_onTap_runningActionsCount - 1;
if (window.obj1010_onTap_runningActionsCount < 0) {
	window.obj1010_onTap_runningActionsCount = 0;
} else if (window.obj1010_onTap_runningActionsCount == 0) {
	obj1010_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1010_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1010_onTap_activeActionGroupIndex = -1;
		$("#obj1010").trigger("obj1010_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1010) {
				console.warn("de-queueing event obj1010." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1010").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1010_onTap_activeActionGroupIndex = 3;
	























};
obj998_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj998_onTap_activeActionGroupIndex = -1;
		$("#obj998").trigger("obj998_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 998) {
				console.warn("de-queueing event obj998." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj998").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj998_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1023 
hide_1000();
function hide_1000() {
	var selector = "#obj1023";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj998_onTap_runningActionsCount = obj998_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj998_onTap_runningActionsCount = window.obj998_onTap_runningActionsCount - 1;
if (window.obj998_onTap_runningActionsCount < 0) {
	window.obj998_onTap_runningActionsCount = 0;
} else if (window.obj998_onTap_runningActionsCount == 0) {
	obj998_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1000(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj998_onTap_runningActionsCount = window.obj998_onTap_runningActionsCount - 1;
if (window.obj998_onTap_runningActionsCount < 0) {
	window.obj998_onTap_runningActionsCount = 0;
} else if (window.obj998_onTap_runningActionsCount == 0) {
	obj998_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj998_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj998_onTap_activeActionGroupIndex = -1;
		$("#obj998").trigger("obj998_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 998) {
				console.warn("de-queueing event obj998." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj998").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj998_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj1023
(function(){
	window.obj998_onTap_runningActionsCount = obj998_onTap_runningActionsCount + 1;

	var selector = "#obj1023";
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
					window.obj998_onTap_runningActionsCount = window.obj998_onTap_runningActionsCount - 1;
if (window.obj998_onTap_runningActionsCount < 0) {
	window.obj998_onTap_runningActionsCount = 0;
} else if (window.obj998_onTap_runningActionsCount == 0) {
	obj998_onTap_actionGroup2();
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
				window.obj998_onTap_runningActionsCount = window.obj998_onTap_runningActionsCount - 1;
if (window.obj998_onTap_runningActionsCount < 0) {
	window.obj998_onTap_runningActionsCount = 0;
} else if (window.obj998_onTap_runningActionsCount == 0) {
	obj998_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj998_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj998_onTap_activeActionGroupIndex = -1;
		$("#obj998").trigger("obj998_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 998) {
				console.warn("de-queueing event obj998." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj998").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj998_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj1010
(function(){
	window.obj998_onTap_runningActionsCount = obj998_onTap_runningActionsCount + 1;

	var selector = "#obj1010";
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
					window.obj998_onTap_runningActionsCount = window.obj998_onTap_runningActionsCount - 1;
if (window.obj998_onTap_runningActionsCount < 0) {
	window.obj998_onTap_runningActionsCount = 0;
} else if (window.obj998_onTap_runningActionsCount == 0) {
	obj998_onTap_actionGroup3();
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
				window.obj998_onTap_runningActionsCount = window.obj998_onTap_runningActionsCount - 1;
if (window.obj998_onTap_runningActionsCount < 0) {
	window.obj998_onTap_runningActionsCount = 0;
} else if (window.obj998_onTap_runningActionsCount == 0) {
	obj998_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj998_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj998_onTap_activeActionGroupIndex = -1;
		$("#obj998").trigger("obj998_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 998) {
				console.warn("de-queueing event obj998." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj998").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj998_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj998 
hide_1003();
function hide_1003() {
	var selector = "#obj998";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj998_onTap_runningActionsCount = obj998_onTap_runningActionsCount + 1;
	
	var animationType = "fadeOut";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj998_onTap_runningActionsCount = window.obj998_onTap_runningActionsCount - 1;
if (window.obj998_onTap_runningActionsCount < 0) {
	window.obj998_onTap_runningActionsCount = 0;
} else if (window.obj998_onTap_runningActionsCount == 0) {
	obj998_onTap_actionGroup4();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1003(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj998_onTap_runningActionsCount = window.obj998_onTap_runningActionsCount - 1;
if (window.obj998_onTap_runningActionsCount < 0) {
	window.obj998_onTap_runningActionsCount = 0;
} else if (window.obj998_onTap_runningActionsCount == 0) {
	obj998_onTap_actionGroup4();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj998_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj998_onTap_activeActionGroupIndex = -1;
		$("#obj998").trigger("obj998_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 998) {
				console.warn("de-queueing event obj998." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj998").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj998_onTap_activeActionGroupIndex = 4;
	























};
obj1007_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1007_onTap_activeActionGroupIndex = -1;
		$("#obj1007").trigger("obj1007_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1007) {
				console.warn("de-queueing event obj1007." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1007").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1007_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1009();
function goToPage_1009() {
	window.obj1007_onTap_runningActionsCount = obj1007_onTap_runningActionsCount + 1;
	$("#anchor51")[0].click();
	window.obj1007_onTap_runningActionsCount = window.obj1007_onTap_runningActionsCount - 1;
if (window.obj1007_onTap_runningActionsCount < 0) {
	window.obj1007_onTap_runningActionsCount = 0;
} else if (window.obj1007_onTap_runningActionsCount == 0) {
	obj1007_onTap_actionGroup1();
}
}






















};
obj1007_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1007_onTap_activeActionGroupIndex = -1;
		$("#obj1007").trigger("obj1007_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1007) {
				console.warn("de-queueing event obj1007." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1007").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1007_onTap_activeActionGroupIndex = 1;
	























};
obj1004_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1004_onTap_activeActionGroupIndex = -1;
		$("#obj1004").trigger("obj1004_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1004) {
				console.warn("de-queueing event obj1004." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1004").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1004_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1006();
function goToPage_1006() {
	window.obj1004_onTap_runningActionsCount = obj1004_onTap_runningActionsCount + 1;
	$("#anchor52")[0].click();
	window.obj1004_onTap_runningActionsCount = window.obj1004_onTap_runningActionsCount - 1;
if (window.obj1004_onTap_runningActionsCount < 0) {
	window.obj1004_onTap_runningActionsCount = 0;
} else if (window.obj1004_onTap_runningActionsCount == 0) {
	obj1004_onTap_actionGroup1();
}
}






















};
obj1004_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1004_onTap_activeActionGroupIndex = -1;
		$("#obj1004").trigger("obj1004_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1004) {
				console.warn("de-queueing event obj1004." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1004").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1004_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

































/*
 *
 *   obj983: Event Touch Down
 *
 */
$("#obj983").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj983_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj983_onTap is still running");
	return;
}
var obj983_onTap_runningActionsCount = 0;
var obj983_onTap_loopCount = 0;
obj983_onTap_actionGroup0();
});










/*
 *
 *   obj986: Event Touch Down
 *
 */
$("#obj986").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj986_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj986_onTap is still running");
	return;
}
var obj986_onTap_runningActionsCount = 0;
var obj986_onTap_loopCount = 0;
obj986_onTap_actionGroup0();
});






























/*
 *
 *   obj992: Event Touch Down
 *
 */
$("#obj992").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj992_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj992_onTap is still running");
	return;
}
var obj992_onTap_runningActionsCount = 0;
var obj992_onTap_loopCount = 0;
obj992_onTap_actionGroup0();
});










/*
 *
 *   obj1016: Event Touch Down
 *
 */
$("#obj1016").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1016_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1016_onTap is still running");
	return;
}
var obj1016_onTap_runningActionsCount = 0;
var obj1016_onTap_loopCount = 0;
obj1016_onTap_actionGroup0();
});










/*
 *
 *   obj1010: Event Touch Down
 *
 */
$("#obj1010").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1010_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1010_onTap is still running");
	return;
}
var obj1010_onTap_runningActionsCount = 0;
var obj1010_onTap_loopCount = 0;
obj1010_onTap_actionGroup0();
});










/*
 *
 *   obj998: Event Touch Down
 *
 */
$("#obj998").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj998_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj998_onTap is still running");
	return;
}
var obj998_onTap_runningActionsCount = 0;
var obj998_onTap_loopCount = 0;
obj998_onTap_actionGroup0();
});










/*
 *
 *   obj1007: Event Touch Down
 *
 */
$("#obj1007").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1007_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1007_onTap is still running");
	return;
}
var obj1007_onTap_runningActionsCount = 0;
var obj1007_onTap_loopCount = 0;
obj1007_onTap_actionGroup0();
});










/*
 *
 *   obj1004: Event Touch Down
 *
 */
$("#obj1004").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1004_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1004_onTap is still running");
	return;
}
var obj1004_onTap_runningActionsCount = 0;
var obj1004_onTap_loopCount = 0;
obj1004_onTap_actionGroup0();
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
	
$("#obj981").trigger('SCEventShow');
$("#obj1031").trigger('SCEventShow');
$("#obj983").trigger('SCEventShow');
$("#obj986").trigger('SCEventShow');
$("#obj1023").trigger('SCEventShow');
$("#obj989").trigger('SCEventShow');
$("#obj992").trigger('SCEventShow');
$("#obj998").trigger('SCEventShow');
$("#obj1007").trigger('SCEventShow');
$("#obj1004").trigger('SCEventShow');
	
});