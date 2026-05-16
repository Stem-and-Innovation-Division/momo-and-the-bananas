pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 3074;
pubcoder.page.title = pubcoder.page.title || "21";
pubcoder.page.number = pubcoder.page.number || 21;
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
var obj3514_onTap_activeActionGroupIndex = -1;
var obj3514_onTap_runningActionsCount = 0;
var obj3514_onTap_loopCount = 0;
var obj3079_onTap_activeActionGroupIndex = -1;
var obj3079_onTap_runningActionsCount = 0;
var obj3079_onTap_loopCount = 0;
var obj3082_onTap_activeActionGroupIndex = -1;
var obj3082_onTap_runningActionsCount = 0;
var obj3082_onTap_loopCount = 0;
var obj3098_onTap_activeActionGroupIndex = -1;
var obj3098_onTap_runningActionsCount = 0;
var obj3098_onTap_loopCount = 0;
var obj3088_onTap_activeActionGroupIndex = -1;
var obj3088_onTap_runningActionsCount = 0;
var obj3088_onTap_loopCount = 0;
var obj3095_onTap_activeActionGroupIndex = -1;
var obj3095_onTap_runningActionsCount = 0;
var obj3095_onTap_loopCount = 0;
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
		
obj3514_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3514_onTap_activeActionGroupIndex = -1;
		$("#obj3514").trigger("obj3514_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3514) {
				console.warn("de-queueing event obj3514." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3514").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3514_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3522();
function goToPage_3522() {
	window.obj3514_onTap_runningActionsCount = obj3514_onTap_runningActionsCount + 1;
	$("#anchor150")[0].click();
	window.obj3514_onTap_runningActionsCount = window.obj3514_onTap_runningActionsCount - 1;
if (window.obj3514_onTap_runningActionsCount < 0) {
	window.obj3514_onTap_runningActionsCount = 0;
} else if (window.obj3514_onTap_runningActionsCount == 0) {
	obj3514_onTap_actionGroup1();
}
}






















};
obj3514_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3514_onTap_activeActionGroupIndex = -1;
		$("#obj3514").trigger("obj3514_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3514) {
				console.warn("de-queueing event obj3514." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3514").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3514_onTap_activeActionGroupIndex = 1;
	























};
obj3079_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3079_onTap_activeActionGroupIndex = -1;
		$("#obj3079").trigger("obj3079_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3079) {
				console.warn("de-queueing event obj3079." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3079").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3079_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3081();
function goToPage_3081() {
	window.obj3079_onTap_runningActionsCount = obj3079_onTap_runningActionsCount + 1;
	$("#anchor152")[0].click();
	window.obj3079_onTap_runningActionsCount = window.obj3079_onTap_runningActionsCount - 1;
if (window.obj3079_onTap_runningActionsCount < 0) {
	window.obj3079_onTap_runningActionsCount = 0;
} else if (window.obj3079_onTap_runningActionsCount == 0) {
	obj3079_onTap_actionGroup1();
}
}






















};
obj3079_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3079_onTap_activeActionGroupIndex = -1;
		$("#obj3079").trigger("obj3079_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3079) {
				console.warn("de-queueing event obj3079." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3079").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3079_onTap_activeActionGroupIndex = 1;
	























};
obj3082_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3082_onTap_activeActionGroupIndex = -1;
		$("#obj3082").trigger("obj3082_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3082) {
				console.warn("de-queueing event obj3082." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3082").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3082_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3084();
function goToPage_3084() {
	window.obj3082_onTap_runningActionsCount = obj3082_onTap_runningActionsCount + 1;
	$("#anchor153")[0].click();
	window.obj3082_onTap_runningActionsCount = window.obj3082_onTap_runningActionsCount - 1;
if (window.obj3082_onTap_runningActionsCount < 0) {
	window.obj3082_onTap_runningActionsCount = 0;
} else if (window.obj3082_onTap_runningActionsCount == 0) {
	obj3082_onTap_actionGroup1();
}
}






















};
obj3082_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3082_onTap_activeActionGroupIndex = -1;
		$("#obj3082").trigger("obj3082_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3082) {
				console.warn("de-queueing event obj3082." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3082").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3082_onTap_activeActionGroupIndex = 1;
	























};
obj3098_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3098_onTap_activeActionGroupIndex = -1;
		$("#obj3098").trigger("obj3098_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3098) {
				console.warn("de-queueing event obj3098." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3098").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3098_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj3464
(function(){
	window.obj3098_onTap_runningActionsCount = obj3098_onTap_runningActionsCount + 1;

	var selector = "#obj3464";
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
					window.obj3098_onTap_runningActionsCount = window.obj3098_onTap_runningActionsCount - 1;
if (window.obj3098_onTap_runningActionsCount < 0) {
	window.obj3098_onTap_runningActionsCount = 0;
} else if (window.obj3098_onTap_runningActionsCount == 0) {
	obj3098_onTap_actionGroup1();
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
				window.obj3098_onTap_runningActionsCount = window.obj3098_onTap_runningActionsCount - 1;
if (window.obj3098_onTap_runningActionsCount < 0) {
	window.obj3098_onTap_runningActionsCount = 0;
} else if (window.obj3098_onTap_runningActionsCount == 0) {
	obj3098_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3098_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3098_onTap_activeActionGroupIndex = -1;
		$("#obj3098").trigger("obj3098_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3098) {
				console.warn("de-queueing event obj3098." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3098").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3098_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj3464 
playMovie_3101();
function playMovie_3101() {
	window.obj3098_onTap_runningActionsCount = obj3098_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3464")[0];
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
		    window.obj3098_onTap_runningActionsCount = window.obj3098_onTap_runningActionsCount - 1;
if (window.obj3098_onTap_runningActionsCount < 0) {
	window.obj3098_onTap_runningActionsCount = 0;
} else if (window.obj3098_onTap_runningActionsCount == 0) {
	obj3098_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3098_onTap_runningActionsCount = window.obj3098_onTap_runningActionsCount - 1;
if (window.obj3098_onTap_runningActionsCount < 0) {
	window.obj3098_onTap_runningActionsCount = 0;
} else if (window.obj3098_onTap_runningActionsCount == 0) {
	obj3098_onTap_actionGroup2();
}
	}
}



















};
obj3098_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3098_onTap_activeActionGroupIndex = -1;
		$("#obj3098").trigger("obj3098_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3098) {
				console.warn("de-queueing event obj3098." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3098").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3098_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3098 
hide_3102();
function hide_3102() {
	var selector = "#obj3098";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3098_onTap_runningActionsCount = obj3098_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3098_onTap_runningActionsCount = window.obj3098_onTap_runningActionsCount - 1;
if (window.obj3098_onTap_runningActionsCount < 0) {
	window.obj3098_onTap_runningActionsCount = 0;
} else if (window.obj3098_onTap_runningActionsCount == 0) {
	obj3098_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3102(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3098_onTap_runningActionsCount = window.obj3098_onTap_runningActionsCount - 1;
if (window.obj3098_onTap_runningActionsCount < 0) {
	window.obj3098_onTap_runningActionsCount = 0;
} else if (window.obj3098_onTap_runningActionsCount == 0) {
	obj3098_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj3098_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3098_onTap_activeActionGroupIndex = -1;
		$("#obj3098").trigger("obj3098_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3098) {
				console.warn("de-queueing event obj3098." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3098").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3098_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj3088
(function(){
	window.obj3098_onTap_runningActionsCount = obj3098_onTap_runningActionsCount + 1;

	var selector = "#obj3088";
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
					window.obj3098_onTap_runningActionsCount = window.obj3098_onTap_runningActionsCount - 1;
if (window.obj3098_onTap_runningActionsCount < 0) {
	window.obj3098_onTap_runningActionsCount = 0;
} else if (window.obj3098_onTap_runningActionsCount == 0) {
	obj3098_onTap_actionGroup4();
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
				window.obj3098_onTap_runningActionsCount = window.obj3098_onTap_runningActionsCount - 1;
if (window.obj3098_onTap_runningActionsCount < 0) {
	window.obj3098_onTap_runningActionsCount = 0;
} else if (window.obj3098_onTap_runningActionsCount == 0) {
	obj3098_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3098_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3098_onTap_activeActionGroupIndex = -1;
		$("#obj3098").trigger("obj3098_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3098) {
				console.warn("de-queueing event obj3098." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3098").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3098_onTap_activeActionGroupIndex = 4;
	























};
obj3088_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3088_onTap_activeActionGroupIndex = -1;
		$("#obj3088").trigger("obj3088_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3088) {
				console.warn("de-queueing event obj3088." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3088").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3088_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3464 
hide_3091();
function hide_3091() {
	var selector = "#obj3464";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3088_onTap_runningActionsCount = obj3088_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3088_onTap_runningActionsCount = window.obj3088_onTap_runningActionsCount - 1;
if (window.obj3088_onTap_runningActionsCount < 0) {
	window.obj3088_onTap_runningActionsCount = 0;
} else if (window.obj3088_onTap_runningActionsCount == 0) {
	obj3088_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3091(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3088_onTap_runningActionsCount = window.obj3088_onTap_runningActionsCount - 1;
if (window.obj3088_onTap_runningActionsCount < 0) {
	window.obj3088_onTap_runningActionsCount = 0;
} else if (window.obj3088_onTap_runningActionsCount == 0) {
	obj3088_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj3088 
hide_3092();
function hide_3092() {
	var selector = "#obj3088";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3088_onTap_runningActionsCount = obj3088_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3088_onTap_runningActionsCount = window.obj3088_onTap_runningActionsCount - 1;
if (window.obj3088_onTap_runningActionsCount < 0) {
	window.obj3088_onTap_runningActionsCount = 0;
} else if (window.obj3088_onTap_runningActionsCount == 0) {
	obj3088_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3092(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3088_onTap_runningActionsCount = window.obj3088_onTap_runningActionsCount - 1;
if (window.obj3088_onTap_runningActionsCount < 0) {
	window.obj3088_onTap_runningActionsCount = 0;
} else if (window.obj3088_onTap_runningActionsCount == 0) {
	obj3088_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj3098
(function(){
	window.obj3088_onTap_runningActionsCount = obj3088_onTap_runningActionsCount + 1;

	var selector = "#obj3098";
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
					window.obj3088_onTap_runningActionsCount = window.obj3088_onTap_runningActionsCount - 1;
if (window.obj3088_onTap_runningActionsCount < 0) {
	window.obj3088_onTap_runningActionsCount = 0;
} else if (window.obj3088_onTap_runningActionsCount == 0) {
	obj3088_onTap_actionGroup1();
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
				window.obj3088_onTap_runningActionsCount = window.obj3088_onTap_runningActionsCount - 1;
if (window.obj3088_onTap_runningActionsCount < 0) {
	window.obj3088_onTap_runningActionsCount = 0;
} else if (window.obj3088_onTap_runningActionsCount == 0) {
	obj3088_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj3464 
stopMovie_3090();
function stopMovie_3090() {
	window.obj3088_onTap_runningActionsCount = obj3088_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3464")[0];
	myVideo.pause();
	window.obj3088_onTap_runningActionsCount = window.obj3088_onTap_runningActionsCount - 1;
if (window.obj3088_onTap_runningActionsCount < 0) {
	window.obj3088_onTap_runningActionsCount = 0;
} else if (window.obj3088_onTap_runningActionsCount == 0) {
	obj3088_onTap_actionGroup1();
}
}


















};
obj3088_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3088_onTap_activeActionGroupIndex = -1;
		$("#obj3088").trigger("obj3088_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3088) {
				console.warn("de-queueing event obj3088." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3088").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3088_onTap_activeActionGroupIndex = 1;
	























};
obj3095_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3095_onTap_activeActionGroupIndex = -1;
		$("#obj3095").trigger("obj3095_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3095) {
				console.warn("de-queueing event obj3095." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3095").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3095_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3097();
function goToPage_3097() {
	window.obj3095_onTap_runningActionsCount = obj3095_onTap_runningActionsCount + 1;
	$("#anchor154")[0].click();
	window.obj3095_onTap_runningActionsCount = window.obj3095_onTap_runningActionsCount - 1;
if (window.obj3095_onTap_runningActionsCount < 0) {
	window.obj3095_onTap_runningActionsCount = 0;
} else if (window.obj3095_onTap_runningActionsCount == 0) {
	obj3095_onTap_actionGroup1();
}
}






















};
obj3095_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3095_onTap_activeActionGroupIndex = -1;
		$("#obj3095").trigger("obj3095_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3095) {
				console.warn("de-queueing event obj3095." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3095").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3095_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		



/*
 *
 *   obj3514: Event Touch Down
 *
 */
$("#obj3514").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3514_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3514_onTap is still running");
	return;
}
var obj3514_onTap_runningActionsCount = 0;
var obj3514_onTap_loopCount = 0;
obj3514_onTap_actionGroup0();
});


















































/*
 *
 *   obj3079: Event Touch Down
 *
 */
$("#obj3079").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3079_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3079_onTap is still running");
	return;
}
var obj3079_onTap_runningActionsCount = 0;
var obj3079_onTap_loopCount = 0;
obj3079_onTap_actionGroup0();
});










/*
 *
 *   obj3082: Event Touch Down
 *
 */
$("#obj3082").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3082_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3082_onTap is still running");
	return;
}
var obj3082_onTap_runningActionsCount = 0;
var obj3082_onTap_loopCount = 0;
obj3082_onTap_actionGroup0();
});




















/*
 *
 *   obj3098: Event Touch Down
 *
 */
$("#obj3098").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3098_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3098_onTap is still running");
	return;
}
var obj3098_onTap_runningActionsCount = 0;
var obj3098_onTap_loopCount = 0;
obj3098_onTap_actionGroup0();
});










/*
 *
 *   obj3088: Event Touch Down
 *
 */
$("#obj3088").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3088_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3088_onTap is still running");
	return;
}
var obj3088_onTap_runningActionsCount = 0;
var obj3088_onTap_loopCount = 0;
obj3088_onTap_actionGroup0();
});










/*
 *
 *   obj3095: Event Touch Down
 *
 */
$("#obj3095").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3095_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3095_onTap is still running");
	return;
}
var obj3095_onTap_runningActionsCount = 0;
var obj3095_onTap_loopCount = 0;
obj3095_onTap_actionGroup0();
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
	
$("#obj3514").trigger('SCEventShow');
$("#obj3116").trigger('SCEventShow');
$("#obj3437").trigger('SCEventShow');
$("#obj3077").trigger('SCEventShow');
$("#obj3079").trigger('SCEventShow');
$("#obj3082").trigger('SCEventShow');
$("#obj3085").trigger('SCEventShow');
$("#obj3098").trigger('SCEventShow');
$("#obj3095").trigger('SCEventShow');
	
});