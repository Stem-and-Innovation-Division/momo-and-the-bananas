pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 1192;
pubcoder.page.title = pubcoder.page.title || "9";
pubcoder.page.number = pubcoder.page.number || 9;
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
var obj1198_onTap_activeActionGroupIndex = -1;
var obj1198_onTap_runningActionsCount = 0;
var obj1198_onTap_loopCount = 0;
var obj1201_onTap_activeActionGroupIndex = -1;
var obj1201_onTap_runningActionsCount = 0;
var obj1201_onTap_loopCount = 0;
var obj1207_onTap_activeActionGroupIndex = -1;
var obj1207_onTap_runningActionsCount = 0;
var obj1207_onTap_loopCount = 0;
var obj1225_onTap_activeActionGroupIndex = -1;
var obj1225_onTap_runningActionsCount = 0;
var obj1225_onTap_loopCount = 0;
var obj1231_onTap_activeActionGroupIndex = -1;
var obj1231_onTap_runningActionsCount = 0;
var obj1231_onTap_loopCount = 0;
var obj1213_onTap_activeActionGroupIndex = -1;
var obj1213_onTap_runningActionsCount = 0;
var obj1213_onTap_loopCount = 0;
var obj1222_onTap_activeActionGroupIndex = -1;
var obj1222_onTap_runningActionsCount = 0;
var obj1222_onTap_loopCount = 0;
var obj1219_onTap_activeActionGroupIndex = -1;
var obj1219_onTap_runningActionsCount = 0;
var obj1219_onTap_loopCount = 0;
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
		
obj1198_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1198_onTap_activeActionGroupIndex = -1;
		$("#obj1198").trigger("obj1198_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1198) {
				console.warn("de-queueing event obj1198." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1198").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1198_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1200();
function goToPage_1200() {
	window.obj1198_onTap_runningActionsCount = obj1198_onTap_runningActionsCount + 1;
	$("#anchor70")[0].click();
	window.obj1198_onTap_runningActionsCount = window.obj1198_onTap_runningActionsCount - 1;
if (window.obj1198_onTap_runningActionsCount < 0) {
	window.obj1198_onTap_runningActionsCount = 0;
} else if (window.obj1198_onTap_runningActionsCount == 0) {
	obj1198_onTap_actionGroup1();
}
}






















};
obj1198_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1198_onTap_activeActionGroupIndex = -1;
		$("#obj1198").trigger("obj1198_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1198) {
				console.warn("de-queueing event obj1198." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1198").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1198_onTap_activeActionGroupIndex = 1;
	























};
obj1201_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1201_onTap_activeActionGroupIndex = -1;
		$("#obj1201").trigger("obj1201_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1201) {
				console.warn("de-queueing event obj1201." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1201").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1201_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1203();
function goToPage_1203() {
	window.obj1201_onTap_runningActionsCount = obj1201_onTap_runningActionsCount + 1;
	$("#anchor71")[0].click();
	window.obj1201_onTap_runningActionsCount = window.obj1201_onTap_runningActionsCount - 1;
if (window.obj1201_onTap_runningActionsCount < 0) {
	window.obj1201_onTap_runningActionsCount = 0;
} else if (window.obj1201_onTap_runningActionsCount == 0) {
	obj1201_onTap_actionGroup1();
}
}






















};
obj1201_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1201_onTap_activeActionGroupIndex = -1;
		$("#obj1201").trigger("obj1201_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1201) {
				console.warn("de-queueing event obj1201." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1201").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1201_onTap_activeActionGroupIndex = 1;
	























};
obj1207_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1207_onTap_activeActionGroupIndex = -1;
		$("#obj1207").trigger("obj1207_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1207) {
				console.warn("de-queueing event obj1207." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1207").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1207_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2070
(function(){
	window.obj1207_onTap_runningActionsCount = obj1207_onTap_runningActionsCount + 1;

	var selector = "#obj2070";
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
					window.obj1207_onTap_runningActionsCount = window.obj1207_onTap_runningActionsCount - 1;
if (window.obj1207_onTap_runningActionsCount < 0) {
	window.obj1207_onTap_runningActionsCount = 0;
} else if (window.obj1207_onTap_runningActionsCount == 0) {
	obj1207_onTap_actionGroup1();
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
				window.obj1207_onTap_runningActionsCount = window.obj1207_onTap_runningActionsCount - 1;
if (window.obj1207_onTap_runningActionsCount < 0) {
	window.obj1207_onTap_runningActionsCount = 0;
} else if (window.obj1207_onTap_runningActionsCount == 0) {
	obj1207_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1207_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1207_onTap_activeActionGroupIndex = -1;
		$("#obj1207").trigger("obj1207_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1207) {
				console.warn("de-queueing event obj1207." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1207").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1207_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2070 
playMovie_1210();
function playMovie_1210() {
	window.obj1207_onTap_runningActionsCount = obj1207_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2070")[0];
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
		    window.obj1207_onTap_runningActionsCount = window.obj1207_onTap_runningActionsCount - 1;
if (window.obj1207_onTap_runningActionsCount < 0) {
	window.obj1207_onTap_runningActionsCount = 0;
} else if (window.obj1207_onTap_runningActionsCount == 0) {
	obj1207_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1207_onTap_runningActionsCount = window.obj1207_onTap_runningActionsCount - 1;
if (window.obj1207_onTap_runningActionsCount < 0) {
	window.obj1207_onTap_runningActionsCount = 0;
} else if (window.obj1207_onTap_runningActionsCount == 0) {
	obj1207_onTap_actionGroup2();
}
	}
}



















};
obj1207_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1207_onTap_activeActionGroupIndex = -1;
		$("#obj1207").trigger("obj1207_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1207) {
				console.warn("de-queueing event obj1207." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1207").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1207_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1207 
hide_1211();
function hide_1211() {
	var selector = "#obj1207";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1207_onTap_runningActionsCount = obj1207_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1207_onTap_runningActionsCount = window.obj1207_onTap_runningActionsCount - 1;
if (window.obj1207_onTap_runningActionsCount < 0) {
	window.obj1207_onTap_runningActionsCount = 0;
} else if (window.obj1207_onTap_runningActionsCount == 0) {
	obj1207_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1211(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1207_onTap_runningActionsCount = window.obj1207_onTap_runningActionsCount - 1;
if (window.obj1207_onTap_runningActionsCount < 0) {
	window.obj1207_onTap_runningActionsCount = 0;
} else if (window.obj1207_onTap_runningActionsCount == 0) {
	obj1207_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1207_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1207_onTap_activeActionGroupIndex = -1;
		$("#obj1207").trigger("obj1207_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1207) {
				console.warn("de-queueing event obj1207." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1207").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1207_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1231
(function(){
	window.obj1207_onTap_runningActionsCount = obj1207_onTap_runningActionsCount + 1;

	var selector = "#obj1231";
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
					window.obj1207_onTap_runningActionsCount = window.obj1207_onTap_runningActionsCount - 1;
if (window.obj1207_onTap_runningActionsCount < 0) {
	window.obj1207_onTap_runningActionsCount = 0;
} else if (window.obj1207_onTap_runningActionsCount == 0) {
	obj1207_onTap_actionGroup4();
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
				window.obj1207_onTap_runningActionsCount = window.obj1207_onTap_runningActionsCount - 1;
if (window.obj1207_onTap_runningActionsCount < 0) {
	window.obj1207_onTap_runningActionsCount = 0;
} else if (window.obj1207_onTap_runningActionsCount == 0) {
	obj1207_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1207_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1207_onTap_activeActionGroupIndex = -1;
		$("#obj1207").trigger("obj1207_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1207) {
				console.warn("de-queueing event obj1207." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1207").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1207_onTap_activeActionGroupIndex = 4;
	























};
obj1225_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1225_onTap_activeActionGroupIndex = -1;
		$("#obj1225").trigger("obj1225_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1225) {
				console.warn("de-queueing event obj1225." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1225").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1225_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1238 
hide_1227();
function hide_1227() {
	var selector = "#obj1238";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1225_onTap_runningActionsCount = obj1225_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1225_onTap_runningActionsCount = window.obj1225_onTap_runningActionsCount - 1;
if (window.obj1225_onTap_runningActionsCount < 0) {
	window.obj1225_onTap_runningActionsCount = 0;
} else if (window.obj1225_onTap_runningActionsCount == 0) {
	obj1225_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1227(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1225_onTap_runningActionsCount = window.obj1225_onTap_runningActionsCount - 1;
if (window.obj1225_onTap_runningActionsCount < 0) {
	window.obj1225_onTap_runningActionsCount = 0;
} else if (window.obj1225_onTap_runningActionsCount == 0) {
	obj1225_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1225_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1225_onTap_activeActionGroupIndex = -1;
		$("#obj1225").trigger("obj1225_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1225) {
				console.warn("de-queueing event obj1225." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1225").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1225_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj1225 
hide_1229();
function hide_1229() {
	var selector = "#obj1225";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1225_onTap_runningActionsCount = obj1225_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1225_onTap_runningActionsCount = window.obj1225_onTap_runningActionsCount - 1;
if (window.obj1225_onTap_runningActionsCount < 0) {
	window.obj1225_onTap_runningActionsCount = 0;
} else if (window.obj1225_onTap_runningActionsCount == 0) {
	obj1225_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1229(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1225_onTap_runningActionsCount = window.obj1225_onTap_runningActionsCount - 1;
if (window.obj1225_onTap_runningActionsCount < 0) {
	window.obj1225_onTap_runningActionsCount = 0;
} else if (window.obj1225_onTap_runningActionsCount == 0) {
	obj1225_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1238
(function(){
	window.obj1225_onTap_runningActionsCount = obj1225_onTap_runningActionsCount + 1;

	var selector = "#obj1238";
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
					window.obj1225_onTap_runningActionsCount = window.obj1225_onTap_runningActionsCount - 1;
if (window.obj1225_onTap_runningActionsCount < 0) {
	window.obj1225_onTap_runningActionsCount = 0;
} else if (window.obj1225_onTap_runningActionsCount == 0) {
	obj1225_onTap_actionGroup2();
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
				window.obj1225_onTap_runningActionsCount = window.obj1225_onTap_runningActionsCount - 1;
if (window.obj1225_onTap_runningActionsCount < 0) {
	window.obj1225_onTap_runningActionsCount = 0;
} else if (window.obj1225_onTap_runningActionsCount == 0) {
	obj1225_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1225_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1225_onTap_activeActionGroupIndex = -1;
		$("#obj1225").trigger("obj1225_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1225) {
				console.warn("de-queueing event obj1225." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1225").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1225_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj1213
(function(){
	window.obj1225_onTap_runningActionsCount = obj1225_onTap_runningActionsCount + 1;

	var selector = "#obj1213";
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
					window.obj1225_onTap_runningActionsCount = window.obj1225_onTap_runningActionsCount - 1;
if (window.obj1225_onTap_runningActionsCount < 0) {
	window.obj1225_onTap_runningActionsCount = 0;
} else if (window.obj1225_onTap_runningActionsCount == 0) {
	obj1225_onTap_actionGroup3();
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
				window.obj1225_onTap_runningActionsCount = window.obj1225_onTap_runningActionsCount - 1;
if (window.obj1225_onTap_runningActionsCount < 0) {
	window.obj1225_onTap_runningActionsCount = 0;
} else if (window.obj1225_onTap_runningActionsCount == 0) {
	obj1225_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1225_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1225_onTap_activeActionGroupIndex = -1;
		$("#obj1225").trigger("obj1225_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1225) {
				console.warn("de-queueing event obj1225." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1225").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1225_onTap_activeActionGroupIndex = 3;
	























};
obj1231_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1231_onTap_activeActionGroupIndex = -1;
		$("#obj1231").trigger("obj1231_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1231) {
				console.warn("de-queueing event obj1231." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1231").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1231_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2070 
hide_1234();
function hide_1234() {
	var selector = "#obj2070";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1231_onTap_runningActionsCount = obj1231_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1231_onTap_runningActionsCount = window.obj1231_onTap_runningActionsCount - 1;
if (window.obj1231_onTap_runningActionsCount < 0) {
	window.obj1231_onTap_runningActionsCount = 0;
} else if (window.obj1231_onTap_runningActionsCount == 0) {
	obj1231_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1234(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1231_onTap_runningActionsCount = window.obj1231_onTap_runningActionsCount - 1;
if (window.obj1231_onTap_runningActionsCount < 0) {
	window.obj1231_onTap_runningActionsCount = 0;
} else if (window.obj1231_onTap_runningActionsCount == 0) {
	obj1231_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1231 
hide_1235();
function hide_1235() {
	var selector = "#obj1231";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1231_onTap_runningActionsCount = obj1231_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1231_onTap_runningActionsCount = window.obj1231_onTap_runningActionsCount - 1;
if (window.obj1231_onTap_runningActionsCount < 0) {
	window.obj1231_onTap_runningActionsCount = 0;
} else if (window.obj1231_onTap_runningActionsCount == 0) {
	obj1231_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1235(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1231_onTap_runningActionsCount = window.obj1231_onTap_runningActionsCount - 1;
if (window.obj1231_onTap_runningActionsCount < 0) {
	window.obj1231_onTap_runningActionsCount = 0;
} else if (window.obj1231_onTap_runningActionsCount == 0) {
	obj1231_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1207
(function(){
	window.obj1231_onTap_runningActionsCount = obj1231_onTap_runningActionsCount + 1;

	var selector = "#obj1207";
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
					window.obj1231_onTap_runningActionsCount = window.obj1231_onTap_runningActionsCount - 1;
if (window.obj1231_onTap_runningActionsCount < 0) {
	window.obj1231_onTap_runningActionsCount = 0;
} else if (window.obj1231_onTap_runningActionsCount == 0) {
	obj1231_onTap_actionGroup1();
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
				window.obj1231_onTap_runningActionsCount = window.obj1231_onTap_runningActionsCount - 1;
if (window.obj1231_onTap_runningActionsCount < 0) {
	window.obj1231_onTap_runningActionsCount = 0;
} else if (window.obj1231_onTap_runningActionsCount == 0) {
	obj1231_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2070 
stopMovie_1233();
function stopMovie_1233() {
	window.obj1231_onTap_runningActionsCount = obj1231_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2070")[0];
	myVideo.pause();
	window.obj1231_onTap_runningActionsCount = window.obj1231_onTap_runningActionsCount - 1;
if (window.obj1231_onTap_runningActionsCount < 0) {
	window.obj1231_onTap_runningActionsCount = 0;
} else if (window.obj1231_onTap_runningActionsCount == 0) {
	obj1231_onTap_actionGroup1();
}
}


















};
obj1231_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1231_onTap_activeActionGroupIndex = -1;
		$("#obj1231").trigger("obj1231_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1231) {
				console.warn("de-queueing event obj1231." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1231").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1231_onTap_activeActionGroupIndex = 1;
	























};
obj1213_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1213_onTap_activeActionGroupIndex = -1;
		$("#obj1213").trigger("obj1213_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1213) {
				console.warn("de-queueing event obj1213." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1213").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1213_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1238 
hide_1215();
function hide_1215() {
	var selector = "#obj1238";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1213_onTap_runningActionsCount = obj1213_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1213_onTap_runningActionsCount = window.obj1213_onTap_runningActionsCount - 1;
if (window.obj1213_onTap_runningActionsCount < 0) {
	window.obj1213_onTap_runningActionsCount = 0;
} else if (window.obj1213_onTap_runningActionsCount == 0) {
	obj1213_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1215(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1213_onTap_runningActionsCount = window.obj1213_onTap_runningActionsCount - 1;
if (window.obj1213_onTap_runningActionsCount < 0) {
	window.obj1213_onTap_runningActionsCount = 0;
} else if (window.obj1213_onTap_runningActionsCount == 0) {
	obj1213_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1213_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1213_onTap_activeActionGroupIndex = -1;
		$("#obj1213").trigger("obj1213_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1213) {
				console.warn("de-queueing event obj1213." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1213").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1213_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj1238
(function(){
	window.obj1213_onTap_runningActionsCount = obj1213_onTap_runningActionsCount + 1;

	var selector = "#obj1238";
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
					window.obj1213_onTap_runningActionsCount = window.obj1213_onTap_runningActionsCount - 1;
if (window.obj1213_onTap_runningActionsCount < 0) {
	window.obj1213_onTap_runningActionsCount = 0;
} else if (window.obj1213_onTap_runningActionsCount == 0) {
	obj1213_onTap_actionGroup2();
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
				window.obj1213_onTap_runningActionsCount = window.obj1213_onTap_runningActionsCount - 1;
if (window.obj1213_onTap_runningActionsCount < 0) {
	window.obj1213_onTap_runningActionsCount = 0;
} else if (window.obj1213_onTap_runningActionsCount == 0) {
	obj1213_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1213_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1213_onTap_activeActionGroupIndex = -1;
		$("#obj1213").trigger("obj1213_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1213) {
				console.warn("de-queueing event obj1213." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1213").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1213_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj1225
(function(){
	window.obj1213_onTap_runningActionsCount = obj1213_onTap_runningActionsCount + 1;

	var selector = "#obj1225";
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
					window.obj1213_onTap_runningActionsCount = window.obj1213_onTap_runningActionsCount - 1;
if (window.obj1213_onTap_runningActionsCount < 0) {
	window.obj1213_onTap_runningActionsCount = 0;
} else if (window.obj1213_onTap_runningActionsCount == 0) {
	obj1213_onTap_actionGroup3();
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
				window.obj1213_onTap_runningActionsCount = window.obj1213_onTap_runningActionsCount - 1;
if (window.obj1213_onTap_runningActionsCount < 0) {
	window.obj1213_onTap_runningActionsCount = 0;
} else if (window.obj1213_onTap_runningActionsCount == 0) {
	obj1213_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1213_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1213_onTap_activeActionGroupIndex = -1;
		$("#obj1213").trigger("obj1213_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1213) {
				console.warn("de-queueing event obj1213." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1213").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1213_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj1213 
hide_1218();
function hide_1218() {
	var selector = "#obj1213";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1213_onTap_runningActionsCount = obj1213_onTap_runningActionsCount + 1;
	
	var animationType = "fadeOut";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1213_onTap_runningActionsCount = window.obj1213_onTap_runningActionsCount - 1;
if (window.obj1213_onTap_runningActionsCount < 0) {
	window.obj1213_onTap_runningActionsCount = 0;
} else if (window.obj1213_onTap_runningActionsCount == 0) {
	obj1213_onTap_actionGroup4();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1218(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1213_onTap_runningActionsCount = window.obj1213_onTap_runningActionsCount - 1;
if (window.obj1213_onTap_runningActionsCount < 0) {
	window.obj1213_onTap_runningActionsCount = 0;
} else if (window.obj1213_onTap_runningActionsCount == 0) {
	obj1213_onTap_actionGroup4();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1213_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1213_onTap_activeActionGroupIndex = -1;
		$("#obj1213").trigger("obj1213_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1213) {
				console.warn("de-queueing event obj1213." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1213").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1213_onTap_activeActionGroupIndex = 4;
	























};
obj1222_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1222_onTap_activeActionGroupIndex = -1;
		$("#obj1222").trigger("obj1222_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1222) {
				console.warn("de-queueing event obj1222." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1222").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1222_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1224();
function goToPage_1224() {
	window.obj1222_onTap_runningActionsCount = obj1222_onTap_runningActionsCount + 1;
	$("#anchor72")[0].click();
	window.obj1222_onTap_runningActionsCount = window.obj1222_onTap_runningActionsCount - 1;
if (window.obj1222_onTap_runningActionsCount < 0) {
	window.obj1222_onTap_runningActionsCount = 0;
} else if (window.obj1222_onTap_runningActionsCount == 0) {
	obj1222_onTap_actionGroup1();
}
}






















};
obj1222_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1222_onTap_activeActionGroupIndex = -1;
		$("#obj1222").trigger("obj1222_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1222) {
				console.warn("de-queueing event obj1222." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1222").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1222_onTap_activeActionGroupIndex = 1;
	























};
obj1219_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1219_onTap_activeActionGroupIndex = -1;
		$("#obj1219").trigger("obj1219_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1219) {
				console.warn("de-queueing event obj1219." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1219").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1219_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1221();
function goToPage_1221() {
	window.obj1219_onTap_runningActionsCount = obj1219_onTap_runningActionsCount + 1;
	$("#anchor73")[0].click();
	window.obj1219_onTap_runningActionsCount = window.obj1219_onTap_runningActionsCount - 1;
if (window.obj1219_onTap_runningActionsCount < 0) {
	window.obj1219_onTap_runningActionsCount = 0;
} else if (window.obj1219_onTap_runningActionsCount == 0) {
	obj1219_onTap_actionGroup1();
}
}






















};
obj1219_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1219_onTap_activeActionGroupIndex = -1;
		$("#obj1219").trigger("obj1219_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1219) {
				console.warn("de-queueing event obj1219." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1219").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1219_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

































/*
 *
 *   obj1198: Event Touch Down
 *
 */
$("#obj1198").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1198_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1198_onTap is still running");
	return;
}
var obj1198_onTap_runningActionsCount = 0;
var obj1198_onTap_loopCount = 0;
obj1198_onTap_actionGroup0();
});










/*
 *
 *   obj1201: Event Touch Down
 *
 */
$("#obj1201").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1201_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1201_onTap is still running");
	return;
}
var obj1201_onTap_runningActionsCount = 0;
var obj1201_onTap_loopCount = 0;
obj1201_onTap_actionGroup0();
});






























/*
 *
 *   obj1207: Event Touch Down
 *
 */
$("#obj1207").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1207_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1207_onTap is still running");
	return;
}
var obj1207_onTap_runningActionsCount = 0;
var obj1207_onTap_loopCount = 0;
obj1207_onTap_actionGroup0();
});










/*
 *
 *   obj1225: Event Touch Down
 *
 */
$("#obj1225").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1225_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1225_onTap is still running");
	return;
}
var obj1225_onTap_runningActionsCount = 0;
var obj1225_onTap_loopCount = 0;
obj1225_onTap_actionGroup0();
});










/*
 *
 *   obj1231: Event Touch Down
 *
 */
$("#obj1231").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1231_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1231_onTap is still running");
	return;
}
var obj1231_onTap_runningActionsCount = 0;
var obj1231_onTap_loopCount = 0;
obj1231_onTap_actionGroup0();
});










/*
 *
 *   obj1213: Event Touch Down
 *
 */
$("#obj1213").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1213_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1213_onTap is still running");
	return;
}
var obj1213_onTap_runningActionsCount = 0;
var obj1213_onTap_loopCount = 0;
obj1213_onTap_actionGroup0();
});










/*
 *
 *   obj1222: Event Touch Down
 *
 */
$("#obj1222").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1222_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1222_onTap is still running");
	return;
}
var obj1222_onTap_runningActionsCount = 0;
var obj1222_onTap_loopCount = 0;
obj1222_onTap_actionGroup0();
});










/*
 *
 *   obj1219: Event Touch Down
 *
 */
$("#obj1219").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1219_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1219_onTap is still running");
	return;
}
var obj1219_onTap_runningActionsCount = 0;
var obj1219_onTap_loopCount = 0;
obj1219_onTap_actionGroup0();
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
	
$("#obj1196").trigger('SCEventShow');
$("#obj1242").trigger('SCEventShow');
$("#obj1198").trigger('SCEventShow');
$("#obj1201").trigger('SCEventShow');
$("#obj1238").trigger('SCEventShow');
$("#obj1204").trigger('SCEventShow');
$("#obj1207").trigger('SCEventShow');
$("#obj1213").trigger('SCEventShow');
$("#obj1222").trigger('SCEventShow');
$("#obj1219").trigger('SCEventShow');
	
});