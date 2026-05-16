pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 1042;
pubcoder.page.title = pubcoder.page.title || "7";
pubcoder.page.number = pubcoder.page.number || 7;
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
var obj1048_onTap_activeActionGroupIndex = -1;
var obj1048_onTap_runningActionsCount = 0;
var obj1048_onTap_loopCount = 0;
var obj1051_onTap_activeActionGroupIndex = -1;
var obj1051_onTap_runningActionsCount = 0;
var obj1051_onTap_loopCount = 0;
var obj1057_onTap_activeActionGroupIndex = -1;
var obj1057_onTap_runningActionsCount = 0;
var obj1057_onTap_loopCount = 0;
var obj1081_onTap_activeActionGroupIndex = -1;
var obj1081_onTap_runningActionsCount = 0;
var obj1081_onTap_loopCount = 0;
var obj1075_onTap_activeActionGroupIndex = -1;
var obj1075_onTap_runningActionsCount = 0;
var obj1075_onTap_loopCount = 0;
var obj1063_onTap_activeActionGroupIndex = -1;
var obj1063_onTap_runningActionsCount = 0;
var obj1063_onTap_loopCount = 0;
var obj1072_onTap_activeActionGroupIndex = -1;
var obj1072_onTap_runningActionsCount = 0;
var obj1072_onTap_loopCount = 0;
var obj1069_onTap_activeActionGroupIndex = -1;
var obj1069_onTap_runningActionsCount = 0;
var obj1069_onTap_loopCount = 0;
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
		
obj1048_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1048_onTap_activeActionGroupIndex = -1;
		$("#obj1048").trigger("obj1048_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1048) {
				console.warn("de-queueing event obj1048." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1048").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1048_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1050();
function goToPage_1050() {
	window.obj1048_onTap_runningActionsCount = obj1048_onTap_runningActionsCount + 1;
	$("#anchor55")[0].click();
	window.obj1048_onTap_runningActionsCount = window.obj1048_onTap_runningActionsCount - 1;
if (window.obj1048_onTap_runningActionsCount < 0) {
	window.obj1048_onTap_runningActionsCount = 0;
} else if (window.obj1048_onTap_runningActionsCount == 0) {
	obj1048_onTap_actionGroup1();
}
}






















};
obj1048_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1048_onTap_activeActionGroupIndex = -1;
		$("#obj1048").trigger("obj1048_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1048) {
				console.warn("de-queueing event obj1048." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1048").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1048_onTap_activeActionGroupIndex = 1;
	























};
obj1051_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1051_onTap_activeActionGroupIndex = -1;
		$("#obj1051").trigger("obj1051_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1051) {
				console.warn("de-queueing event obj1051." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1051").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1051_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1053();
function goToPage_1053() {
	window.obj1051_onTap_runningActionsCount = obj1051_onTap_runningActionsCount + 1;
	$("#anchor56")[0].click();
	window.obj1051_onTap_runningActionsCount = window.obj1051_onTap_runningActionsCount - 1;
if (window.obj1051_onTap_runningActionsCount < 0) {
	window.obj1051_onTap_runningActionsCount = 0;
} else if (window.obj1051_onTap_runningActionsCount == 0) {
	obj1051_onTap_actionGroup1();
}
}






















};
obj1051_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1051_onTap_activeActionGroupIndex = -1;
		$("#obj1051").trigger("obj1051_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1051) {
				console.warn("de-queueing event obj1051." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1051").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1051_onTap_activeActionGroupIndex = 1;
	























};
obj1057_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1057_onTap_activeActionGroupIndex = -1;
		$("#obj1057").trigger("obj1057_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1057) {
				console.warn("de-queueing event obj1057." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1057").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1057_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2061
(function(){
	window.obj1057_onTap_runningActionsCount = obj1057_onTap_runningActionsCount + 1;

	var selector = "#obj2061";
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
					window.obj1057_onTap_runningActionsCount = window.obj1057_onTap_runningActionsCount - 1;
if (window.obj1057_onTap_runningActionsCount < 0) {
	window.obj1057_onTap_runningActionsCount = 0;
} else if (window.obj1057_onTap_runningActionsCount == 0) {
	obj1057_onTap_actionGroup1();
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
				window.obj1057_onTap_runningActionsCount = window.obj1057_onTap_runningActionsCount - 1;
if (window.obj1057_onTap_runningActionsCount < 0) {
	window.obj1057_onTap_runningActionsCount = 0;
} else if (window.obj1057_onTap_runningActionsCount == 0) {
	obj1057_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1057_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1057_onTap_activeActionGroupIndex = -1;
		$("#obj1057").trigger("obj1057_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1057) {
				console.warn("de-queueing event obj1057." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1057").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1057_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2061 
playMovie_1060();
function playMovie_1060() {
	window.obj1057_onTap_runningActionsCount = obj1057_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2061")[0];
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
		    window.obj1057_onTap_runningActionsCount = window.obj1057_onTap_runningActionsCount - 1;
if (window.obj1057_onTap_runningActionsCount < 0) {
	window.obj1057_onTap_runningActionsCount = 0;
} else if (window.obj1057_onTap_runningActionsCount == 0) {
	obj1057_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1057_onTap_runningActionsCount = window.obj1057_onTap_runningActionsCount - 1;
if (window.obj1057_onTap_runningActionsCount < 0) {
	window.obj1057_onTap_runningActionsCount = 0;
} else if (window.obj1057_onTap_runningActionsCount == 0) {
	obj1057_onTap_actionGroup2();
}
	}
}



















};
obj1057_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1057_onTap_activeActionGroupIndex = -1;
		$("#obj1057").trigger("obj1057_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1057) {
				console.warn("de-queueing event obj1057." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1057").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1057_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1057 
hide_1061();
function hide_1061() {
	var selector = "#obj1057";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1057_onTap_runningActionsCount = obj1057_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1057_onTap_runningActionsCount = window.obj1057_onTap_runningActionsCount - 1;
if (window.obj1057_onTap_runningActionsCount < 0) {
	window.obj1057_onTap_runningActionsCount = 0;
} else if (window.obj1057_onTap_runningActionsCount == 0) {
	obj1057_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1061(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1057_onTap_runningActionsCount = window.obj1057_onTap_runningActionsCount - 1;
if (window.obj1057_onTap_runningActionsCount < 0) {
	window.obj1057_onTap_runningActionsCount = 0;
} else if (window.obj1057_onTap_runningActionsCount == 0) {
	obj1057_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1057_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1057_onTap_activeActionGroupIndex = -1;
		$("#obj1057").trigger("obj1057_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1057) {
				console.warn("de-queueing event obj1057." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1057").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1057_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1081
(function(){
	window.obj1057_onTap_runningActionsCount = obj1057_onTap_runningActionsCount + 1;

	var selector = "#obj1081";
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
					window.obj1057_onTap_runningActionsCount = window.obj1057_onTap_runningActionsCount - 1;
if (window.obj1057_onTap_runningActionsCount < 0) {
	window.obj1057_onTap_runningActionsCount = 0;
} else if (window.obj1057_onTap_runningActionsCount == 0) {
	obj1057_onTap_actionGroup4();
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
				window.obj1057_onTap_runningActionsCount = window.obj1057_onTap_runningActionsCount - 1;
if (window.obj1057_onTap_runningActionsCount < 0) {
	window.obj1057_onTap_runningActionsCount = 0;
} else if (window.obj1057_onTap_runningActionsCount == 0) {
	obj1057_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1057_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1057_onTap_activeActionGroupIndex = -1;
		$("#obj1057").trigger("obj1057_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1057) {
				console.warn("de-queueing event obj1057." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1057").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1057_onTap_activeActionGroupIndex = 4;
	























};
obj1081_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1081_onTap_activeActionGroupIndex = -1;
		$("#obj1081").trigger("obj1081_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1081) {
				console.warn("de-queueing event obj1081." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1081").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1081_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2061 
hide_1084();
function hide_1084() {
	var selector = "#obj2061";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1081_onTap_runningActionsCount = obj1081_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1081_onTap_runningActionsCount = window.obj1081_onTap_runningActionsCount - 1;
if (window.obj1081_onTap_runningActionsCount < 0) {
	window.obj1081_onTap_runningActionsCount = 0;
} else if (window.obj1081_onTap_runningActionsCount == 0) {
	obj1081_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1084(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1081_onTap_runningActionsCount = window.obj1081_onTap_runningActionsCount - 1;
if (window.obj1081_onTap_runningActionsCount < 0) {
	window.obj1081_onTap_runningActionsCount = 0;
} else if (window.obj1081_onTap_runningActionsCount == 0) {
	obj1081_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1081 
hide_1085();
function hide_1085() {
	var selector = "#obj1081";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1081_onTap_runningActionsCount = obj1081_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1081_onTap_runningActionsCount = window.obj1081_onTap_runningActionsCount - 1;
if (window.obj1081_onTap_runningActionsCount < 0) {
	window.obj1081_onTap_runningActionsCount = 0;
} else if (window.obj1081_onTap_runningActionsCount == 0) {
	obj1081_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1085(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1081_onTap_runningActionsCount = window.obj1081_onTap_runningActionsCount - 1;
if (window.obj1081_onTap_runningActionsCount < 0) {
	window.obj1081_onTap_runningActionsCount = 0;
} else if (window.obj1081_onTap_runningActionsCount == 0) {
	obj1081_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1057
(function(){
	window.obj1081_onTap_runningActionsCount = obj1081_onTap_runningActionsCount + 1;

	var selector = "#obj1057";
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
					window.obj1081_onTap_runningActionsCount = window.obj1081_onTap_runningActionsCount - 1;
if (window.obj1081_onTap_runningActionsCount < 0) {
	window.obj1081_onTap_runningActionsCount = 0;
} else if (window.obj1081_onTap_runningActionsCount == 0) {
	obj1081_onTap_actionGroup1();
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
				window.obj1081_onTap_runningActionsCount = window.obj1081_onTap_runningActionsCount - 1;
if (window.obj1081_onTap_runningActionsCount < 0) {
	window.obj1081_onTap_runningActionsCount = 0;
} else if (window.obj1081_onTap_runningActionsCount == 0) {
	obj1081_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2061 
stopMovie_1083();
function stopMovie_1083() {
	window.obj1081_onTap_runningActionsCount = obj1081_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2061")[0];
	myVideo.pause();
	window.obj1081_onTap_runningActionsCount = window.obj1081_onTap_runningActionsCount - 1;
if (window.obj1081_onTap_runningActionsCount < 0) {
	window.obj1081_onTap_runningActionsCount = 0;
} else if (window.obj1081_onTap_runningActionsCount == 0) {
	obj1081_onTap_actionGroup1();
}
}


















};
obj1081_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1081_onTap_activeActionGroupIndex = -1;
		$("#obj1081").trigger("obj1081_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1081) {
				console.warn("de-queueing event obj1081." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1081").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1081_onTap_activeActionGroupIndex = 1;
	























};
obj1075_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1075_onTap_activeActionGroupIndex = -1;
		$("#obj1075").trigger("obj1075_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1075) {
				console.warn("de-queueing event obj1075." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1075").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1075_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1088 
hide_1077();
function hide_1077() {
	var selector = "#obj1088";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1075_onTap_runningActionsCount = obj1075_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1075_onTap_runningActionsCount = window.obj1075_onTap_runningActionsCount - 1;
if (window.obj1075_onTap_runningActionsCount < 0) {
	window.obj1075_onTap_runningActionsCount = 0;
} else if (window.obj1075_onTap_runningActionsCount == 0) {
	obj1075_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1077(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1075_onTap_runningActionsCount = window.obj1075_onTap_runningActionsCount - 1;
if (window.obj1075_onTap_runningActionsCount < 0) {
	window.obj1075_onTap_runningActionsCount = 0;
} else if (window.obj1075_onTap_runningActionsCount == 0) {
	obj1075_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1075_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1075_onTap_activeActionGroupIndex = -1;
		$("#obj1075").trigger("obj1075_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1075) {
				console.warn("de-queueing event obj1075." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1075").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1075_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj1075 
hide_1079();
function hide_1079() {
	var selector = "#obj1075";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1075_onTap_runningActionsCount = obj1075_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1075_onTap_runningActionsCount = window.obj1075_onTap_runningActionsCount - 1;
if (window.obj1075_onTap_runningActionsCount < 0) {
	window.obj1075_onTap_runningActionsCount = 0;
} else if (window.obj1075_onTap_runningActionsCount == 0) {
	obj1075_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1079(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1075_onTap_runningActionsCount = window.obj1075_onTap_runningActionsCount - 1;
if (window.obj1075_onTap_runningActionsCount < 0) {
	window.obj1075_onTap_runningActionsCount = 0;
} else if (window.obj1075_onTap_runningActionsCount == 0) {
	obj1075_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1088
(function(){
	window.obj1075_onTap_runningActionsCount = obj1075_onTap_runningActionsCount + 1;

	var selector = "#obj1088";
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
					window.obj1075_onTap_runningActionsCount = window.obj1075_onTap_runningActionsCount - 1;
if (window.obj1075_onTap_runningActionsCount < 0) {
	window.obj1075_onTap_runningActionsCount = 0;
} else if (window.obj1075_onTap_runningActionsCount == 0) {
	obj1075_onTap_actionGroup2();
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
				window.obj1075_onTap_runningActionsCount = window.obj1075_onTap_runningActionsCount - 1;
if (window.obj1075_onTap_runningActionsCount < 0) {
	window.obj1075_onTap_runningActionsCount = 0;
} else if (window.obj1075_onTap_runningActionsCount == 0) {
	obj1075_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1075_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1075_onTap_activeActionGroupIndex = -1;
		$("#obj1075").trigger("obj1075_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1075) {
				console.warn("de-queueing event obj1075." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1075").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1075_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj1063
(function(){
	window.obj1075_onTap_runningActionsCount = obj1075_onTap_runningActionsCount + 1;

	var selector = "#obj1063";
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
					window.obj1075_onTap_runningActionsCount = window.obj1075_onTap_runningActionsCount - 1;
if (window.obj1075_onTap_runningActionsCount < 0) {
	window.obj1075_onTap_runningActionsCount = 0;
} else if (window.obj1075_onTap_runningActionsCount == 0) {
	obj1075_onTap_actionGroup3();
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
				window.obj1075_onTap_runningActionsCount = window.obj1075_onTap_runningActionsCount - 1;
if (window.obj1075_onTap_runningActionsCount < 0) {
	window.obj1075_onTap_runningActionsCount = 0;
} else if (window.obj1075_onTap_runningActionsCount == 0) {
	obj1075_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1075_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1075_onTap_activeActionGroupIndex = -1;
		$("#obj1075").trigger("obj1075_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1075) {
				console.warn("de-queueing event obj1075." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1075").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1075_onTap_activeActionGroupIndex = 3;
	























};
obj1063_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1063_onTap_activeActionGroupIndex = -1;
		$("#obj1063").trigger("obj1063_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1063) {
				console.warn("de-queueing event obj1063." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1063").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1063_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1088 
hide_1065();
function hide_1065() {
	var selector = "#obj1088";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1063_onTap_runningActionsCount = obj1063_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1063_onTap_runningActionsCount = window.obj1063_onTap_runningActionsCount - 1;
if (window.obj1063_onTap_runningActionsCount < 0) {
	window.obj1063_onTap_runningActionsCount = 0;
} else if (window.obj1063_onTap_runningActionsCount == 0) {
	obj1063_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1065(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1063_onTap_runningActionsCount = window.obj1063_onTap_runningActionsCount - 1;
if (window.obj1063_onTap_runningActionsCount < 0) {
	window.obj1063_onTap_runningActionsCount = 0;
} else if (window.obj1063_onTap_runningActionsCount == 0) {
	obj1063_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1063_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1063_onTap_activeActionGroupIndex = -1;
		$("#obj1063").trigger("obj1063_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1063) {
				console.warn("de-queueing event obj1063." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1063").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1063_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj1088
(function(){
	window.obj1063_onTap_runningActionsCount = obj1063_onTap_runningActionsCount + 1;

	var selector = "#obj1088";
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
					window.obj1063_onTap_runningActionsCount = window.obj1063_onTap_runningActionsCount - 1;
if (window.obj1063_onTap_runningActionsCount < 0) {
	window.obj1063_onTap_runningActionsCount = 0;
} else if (window.obj1063_onTap_runningActionsCount == 0) {
	obj1063_onTap_actionGroup2();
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
				window.obj1063_onTap_runningActionsCount = window.obj1063_onTap_runningActionsCount - 1;
if (window.obj1063_onTap_runningActionsCount < 0) {
	window.obj1063_onTap_runningActionsCount = 0;
} else if (window.obj1063_onTap_runningActionsCount == 0) {
	obj1063_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1063_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1063_onTap_activeActionGroupIndex = -1;
		$("#obj1063").trigger("obj1063_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1063) {
				console.warn("de-queueing event obj1063." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1063").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1063_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj1075
(function(){
	window.obj1063_onTap_runningActionsCount = obj1063_onTap_runningActionsCount + 1;

	var selector = "#obj1075";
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
					window.obj1063_onTap_runningActionsCount = window.obj1063_onTap_runningActionsCount - 1;
if (window.obj1063_onTap_runningActionsCount < 0) {
	window.obj1063_onTap_runningActionsCount = 0;
} else if (window.obj1063_onTap_runningActionsCount == 0) {
	obj1063_onTap_actionGroup3();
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
				window.obj1063_onTap_runningActionsCount = window.obj1063_onTap_runningActionsCount - 1;
if (window.obj1063_onTap_runningActionsCount < 0) {
	window.obj1063_onTap_runningActionsCount = 0;
} else if (window.obj1063_onTap_runningActionsCount == 0) {
	obj1063_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1063_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1063_onTap_activeActionGroupIndex = -1;
		$("#obj1063").trigger("obj1063_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1063) {
				console.warn("de-queueing event obj1063." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1063").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1063_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj1063 
hide_1068();
function hide_1068() {
	var selector = "#obj1063";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1063_onTap_runningActionsCount = obj1063_onTap_runningActionsCount + 1;
	
	var animationType = "fadeOut";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1063_onTap_runningActionsCount = window.obj1063_onTap_runningActionsCount - 1;
if (window.obj1063_onTap_runningActionsCount < 0) {
	window.obj1063_onTap_runningActionsCount = 0;
} else if (window.obj1063_onTap_runningActionsCount == 0) {
	obj1063_onTap_actionGroup4();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1068(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1063_onTap_runningActionsCount = window.obj1063_onTap_runningActionsCount - 1;
if (window.obj1063_onTap_runningActionsCount < 0) {
	window.obj1063_onTap_runningActionsCount = 0;
} else if (window.obj1063_onTap_runningActionsCount == 0) {
	obj1063_onTap_actionGroup4();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1063_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1063_onTap_activeActionGroupIndex = -1;
		$("#obj1063").trigger("obj1063_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1063) {
				console.warn("de-queueing event obj1063." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1063").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1063_onTap_activeActionGroupIndex = 4;
	























};
obj1072_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1072_onTap_activeActionGroupIndex = -1;
		$("#obj1072").trigger("obj1072_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1072) {
				console.warn("de-queueing event obj1072." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1072").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1072_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1074();
function goToPage_1074() {
	window.obj1072_onTap_runningActionsCount = obj1072_onTap_runningActionsCount + 1;
	$("#anchor57")[0].click();
	window.obj1072_onTap_runningActionsCount = window.obj1072_onTap_runningActionsCount - 1;
if (window.obj1072_onTap_runningActionsCount < 0) {
	window.obj1072_onTap_runningActionsCount = 0;
} else if (window.obj1072_onTap_runningActionsCount == 0) {
	obj1072_onTap_actionGroup1();
}
}






















};
obj1072_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1072_onTap_activeActionGroupIndex = -1;
		$("#obj1072").trigger("obj1072_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1072) {
				console.warn("de-queueing event obj1072." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1072").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1072_onTap_activeActionGroupIndex = 1;
	























};
obj1069_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1069_onTap_activeActionGroupIndex = -1;
		$("#obj1069").trigger("obj1069_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1069) {
				console.warn("de-queueing event obj1069." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1069").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1069_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1071();
function goToPage_1071() {
	window.obj1069_onTap_runningActionsCount = obj1069_onTap_runningActionsCount + 1;
	$("#anchor58")[0].click();
	window.obj1069_onTap_runningActionsCount = window.obj1069_onTap_runningActionsCount - 1;
if (window.obj1069_onTap_runningActionsCount < 0) {
	window.obj1069_onTap_runningActionsCount = 0;
} else if (window.obj1069_onTap_runningActionsCount == 0) {
	obj1069_onTap_actionGroup1();
}
}






















};
obj1069_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1069_onTap_activeActionGroupIndex = -1;
		$("#obj1069").trigger("obj1069_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1069) {
				console.warn("de-queueing event obj1069." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1069").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1069_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		























/*
 *
 *   obj1048: Event Touch Down
 *
 */
$("#obj1048").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1048_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1048_onTap is still running");
	return;
}
var obj1048_onTap_runningActionsCount = 0;
var obj1048_onTap_loopCount = 0;
obj1048_onTap_actionGroup0();
});










/*
 *
 *   obj1051: Event Touch Down
 *
 */
$("#obj1051").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1051_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1051_onTap is still running");
	return;
}
var obj1051_onTap_runningActionsCount = 0;
var obj1051_onTap_loopCount = 0;
obj1051_onTap_actionGroup0();
});






























/*
 *
 *   obj1057: Event Touch Down
 *
 */
$("#obj1057").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1057_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1057_onTap is still running");
	return;
}
var obj1057_onTap_runningActionsCount = 0;
var obj1057_onTap_loopCount = 0;
obj1057_onTap_actionGroup0();
});










/*
 *
 *   obj1081: Event Touch Down
 *
 */
$("#obj1081").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1081_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1081_onTap is still running");
	return;
}
var obj1081_onTap_runningActionsCount = 0;
var obj1081_onTap_loopCount = 0;
obj1081_onTap_actionGroup0();
});










/*
 *
 *   obj1075: Event Touch Down
 *
 */
$("#obj1075").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1075_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1075_onTap is still running");
	return;
}
var obj1075_onTap_runningActionsCount = 0;
var obj1075_onTap_loopCount = 0;
obj1075_onTap_actionGroup0();
});










/*
 *
 *   obj1063: Event Touch Down
 *
 */
$("#obj1063").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1063_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1063_onTap is still running");
	return;
}
var obj1063_onTap_runningActionsCount = 0;
var obj1063_onTap_loopCount = 0;
obj1063_onTap_actionGroup0();
});










/*
 *
 *   obj1072: Event Touch Down
 *
 */
$("#obj1072").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1072_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1072_onTap is still running");
	return;
}
var obj1072_onTap_runningActionsCount = 0;
var obj1072_onTap_loopCount = 0;
obj1072_onTap_actionGroup0();
});










/*
 *
 *   obj1069: Event Touch Down
 *
 */
$("#obj1069").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1069_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1069_onTap is still running");
	return;
}
var obj1069_onTap_runningActionsCount = 0;
var obj1069_onTap_loopCount = 0;
obj1069_onTap_actionGroup0();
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
	
$("#obj1046").trigger('SCEventShow');
$("#obj1092").trigger('SCEventShow');
$("#obj1048").trigger('SCEventShow');
$("#obj1051").trigger('SCEventShow');
$("#obj1088").trigger('SCEventShow');
$("#obj1054").trigger('SCEventShow');
$("#obj1057").trigger('SCEventShow');
$("#obj1063").trigger('SCEventShow');
$("#obj1072").trigger('SCEventShow');
$("#obj1069").trigger('SCEventShow');
	
});