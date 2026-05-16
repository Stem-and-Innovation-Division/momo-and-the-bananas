pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 1504;
pubcoder.page.title = pubcoder.page.title || "15";
pubcoder.page.number = pubcoder.page.number || 15;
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
var obj1510_onTap_activeActionGroupIndex = -1;
var obj1510_onTap_runningActionsCount = 0;
var obj1510_onTap_loopCount = 0;
var obj1513_onTap_activeActionGroupIndex = -1;
var obj1513_onTap_runningActionsCount = 0;
var obj1513_onTap_loopCount = 0;
var obj1519_onTap_activeActionGroupIndex = -1;
var obj1519_onTap_runningActionsCount = 0;
var obj1519_onTap_loopCount = 0;
var obj1543_onTap_activeActionGroupIndex = -1;
var obj1543_onTap_runningActionsCount = 0;
var obj1543_onTap_loopCount = 0;
var obj1537_onTap_activeActionGroupIndex = -1;
var obj1537_onTap_runningActionsCount = 0;
var obj1537_onTap_loopCount = 0;
var obj1531_onTap_activeActionGroupIndex = -1;
var obj1531_onTap_runningActionsCount = 0;
var obj1531_onTap_loopCount = 0;
var obj1534_onTap_activeActionGroupIndex = -1;
var obj1534_onTap_runningActionsCount = 0;
var obj1534_onTap_loopCount = 0;
var obj1525_onTap_activeActionGroupIndex = -1;
var obj1525_onTap_runningActionsCount = 0;
var obj1525_onTap_loopCount = 0;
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
		
obj1510_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1510_onTap_activeActionGroupIndex = -1;
		$("#obj1510").trigger("obj1510_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1510) {
				console.warn("de-queueing event obj1510." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1510").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1510_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1512();
function goToPage_1512() {
	window.obj1510_onTap_runningActionsCount = obj1510_onTap_runningActionsCount + 1;
	$("#anchor111")[0].click();
	window.obj1510_onTap_runningActionsCount = window.obj1510_onTap_runningActionsCount - 1;
if (window.obj1510_onTap_runningActionsCount < 0) {
	window.obj1510_onTap_runningActionsCount = 0;
} else if (window.obj1510_onTap_runningActionsCount == 0) {
	obj1510_onTap_actionGroup1();
}
}






















};
obj1510_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1510_onTap_activeActionGroupIndex = -1;
		$("#obj1510").trigger("obj1510_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1510) {
				console.warn("de-queueing event obj1510." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1510").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1510_onTap_activeActionGroupIndex = 1;
	























};
obj1513_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1513_onTap_activeActionGroupIndex = -1;
		$("#obj1513").trigger("obj1513_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1513) {
				console.warn("de-queueing event obj1513." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1513").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1513_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1515();
function goToPage_1515() {
	window.obj1513_onTap_runningActionsCount = obj1513_onTap_runningActionsCount + 1;
	$("#anchor112")[0].click();
	window.obj1513_onTap_runningActionsCount = window.obj1513_onTap_runningActionsCount - 1;
if (window.obj1513_onTap_runningActionsCount < 0) {
	window.obj1513_onTap_runningActionsCount = 0;
} else if (window.obj1513_onTap_runningActionsCount == 0) {
	obj1513_onTap_actionGroup1();
}
}






















};
obj1513_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1513_onTap_activeActionGroupIndex = -1;
		$("#obj1513").trigger("obj1513_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1513) {
				console.warn("de-queueing event obj1513." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1513").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1513_onTap_activeActionGroupIndex = 1;
	























};
obj1519_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1519_onTap_activeActionGroupIndex = -1;
		$("#obj1519").trigger("obj1519_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1519) {
				console.warn("de-queueing event obj1519." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1519").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1519_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2094
(function(){
	window.obj1519_onTap_runningActionsCount = obj1519_onTap_runningActionsCount + 1;

	var selector = "#obj2094";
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
					window.obj1519_onTap_runningActionsCount = window.obj1519_onTap_runningActionsCount - 1;
if (window.obj1519_onTap_runningActionsCount < 0) {
	window.obj1519_onTap_runningActionsCount = 0;
} else if (window.obj1519_onTap_runningActionsCount == 0) {
	obj1519_onTap_actionGroup1();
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
				window.obj1519_onTap_runningActionsCount = window.obj1519_onTap_runningActionsCount - 1;
if (window.obj1519_onTap_runningActionsCount < 0) {
	window.obj1519_onTap_runningActionsCount = 0;
} else if (window.obj1519_onTap_runningActionsCount == 0) {
	obj1519_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1519_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1519_onTap_activeActionGroupIndex = -1;
		$("#obj1519").trigger("obj1519_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1519) {
				console.warn("de-queueing event obj1519." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1519").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1519_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2094 
playMovie_1522();
function playMovie_1522() {
	window.obj1519_onTap_runningActionsCount = obj1519_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2094")[0];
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
		    window.obj1519_onTap_runningActionsCount = window.obj1519_onTap_runningActionsCount - 1;
if (window.obj1519_onTap_runningActionsCount < 0) {
	window.obj1519_onTap_runningActionsCount = 0;
} else if (window.obj1519_onTap_runningActionsCount == 0) {
	obj1519_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1519_onTap_runningActionsCount = window.obj1519_onTap_runningActionsCount - 1;
if (window.obj1519_onTap_runningActionsCount < 0) {
	window.obj1519_onTap_runningActionsCount = 0;
} else if (window.obj1519_onTap_runningActionsCount == 0) {
	obj1519_onTap_actionGroup2();
}
	}
}



















};
obj1519_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1519_onTap_activeActionGroupIndex = -1;
		$("#obj1519").trigger("obj1519_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1519) {
				console.warn("de-queueing event obj1519." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1519").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1519_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1519 
hide_1523();
function hide_1523() {
	var selector = "#obj1519";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1519_onTap_runningActionsCount = obj1519_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1519_onTap_runningActionsCount = window.obj1519_onTap_runningActionsCount - 1;
if (window.obj1519_onTap_runningActionsCount < 0) {
	window.obj1519_onTap_runningActionsCount = 0;
} else if (window.obj1519_onTap_runningActionsCount == 0) {
	obj1519_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1523(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1519_onTap_runningActionsCount = window.obj1519_onTap_runningActionsCount - 1;
if (window.obj1519_onTap_runningActionsCount < 0) {
	window.obj1519_onTap_runningActionsCount = 0;
} else if (window.obj1519_onTap_runningActionsCount == 0) {
	obj1519_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1519_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1519_onTap_activeActionGroupIndex = -1;
		$("#obj1519").trigger("obj1519_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1519) {
				console.warn("de-queueing event obj1519." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1519").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1519_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1543
(function(){
	window.obj1519_onTap_runningActionsCount = obj1519_onTap_runningActionsCount + 1;

	var selector = "#obj1543";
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
					window.obj1519_onTap_runningActionsCount = window.obj1519_onTap_runningActionsCount - 1;
if (window.obj1519_onTap_runningActionsCount < 0) {
	window.obj1519_onTap_runningActionsCount = 0;
} else if (window.obj1519_onTap_runningActionsCount == 0) {
	obj1519_onTap_actionGroup4();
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
				window.obj1519_onTap_runningActionsCount = window.obj1519_onTap_runningActionsCount - 1;
if (window.obj1519_onTap_runningActionsCount < 0) {
	window.obj1519_onTap_runningActionsCount = 0;
} else if (window.obj1519_onTap_runningActionsCount == 0) {
	obj1519_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1519_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1519_onTap_activeActionGroupIndex = -1;
		$("#obj1519").trigger("obj1519_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1519) {
				console.warn("de-queueing event obj1519." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1519").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1519_onTap_activeActionGroupIndex = 4;
	























};
obj1543_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1543_onTap_activeActionGroupIndex = -1;
		$("#obj1543").trigger("obj1543_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1543) {
				console.warn("de-queueing event obj1543." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1543").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1543_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2094 
hide_1546();
function hide_1546() {
	var selector = "#obj2094";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1543_onTap_runningActionsCount = obj1543_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1543_onTap_runningActionsCount = window.obj1543_onTap_runningActionsCount - 1;
if (window.obj1543_onTap_runningActionsCount < 0) {
	window.obj1543_onTap_runningActionsCount = 0;
} else if (window.obj1543_onTap_runningActionsCount == 0) {
	obj1543_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1546(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1543_onTap_runningActionsCount = window.obj1543_onTap_runningActionsCount - 1;
if (window.obj1543_onTap_runningActionsCount < 0) {
	window.obj1543_onTap_runningActionsCount = 0;
} else if (window.obj1543_onTap_runningActionsCount == 0) {
	obj1543_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1543 
hide_1547();
function hide_1547() {
	var selector = "#obj1543";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1543_onTap_runningActionsCount = obj1543_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1543_onTap_runningActionsCount = window.obj1543_onTap_runningActionsCount - 1;
if (window.obj1543_onTap_runningActionsCount < 0) {
	window.obj1543_onTap_runningActionsCount = 0;
} else if (window.obj1543_onTap_runningActionsCount == 0) {
	obj1543_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1547(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1543_onTap_runningActionsCount = window.obj1543_onTap_runningActionsCount - 1;
if (window.obj1543_onTap_runningActionsCount < 0) {
	window.obj1543_onTap_runningActionsCount = 0;
} else if (window.obj1543_onTap_runningActionsCount == 0) {
	obj1543_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1519
(function(){
	window.obj1543_onTap_runningActionsCount = obj1543_onTap_runningActionsCount + 1;

	var selector = "#obj1519";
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
					window.obj1543_onTap_runningActionsCount = window.obj1543_onTap_runningActionsCount - 1;
if (window.obj1543_onTap_runningActionsCount < 0) {
	window.obj1543_onTap_runningActionsCount = 0;
} else if (window.obj1543_onTap_runningActionsCount == 0) {
	obj1543_onTap_actionGroup1();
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
				window.obj1543_onTap_runningActionsCount = window.obj1543_onTap_runningActionsCount - 1;
if (window.obj1543_onTap_runningActionsCount < 0) {
	window.obj1543_onTap_runningActionsCount = 0;
} else if (window.obj1543_onTap_runningActionsCount == 0) {
	obj1543_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2094 
stopMovie_1545();
function stopMovie_1545() {
	window.obj1543_onTap_runningActionsCount = obj1543_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2094")[0];
	myVideo.pause();
	window.obj1543_onTap_runningActionsCount = window.obj1543_onTap_runningActionsCount - 1;
if (window.obj1543_onTap_runningActionsCount < 0) {
	window.obj1543_onTap_runningActionsCount = 0;
} else if (window.obj1543_onTap_runningActionsCount == 0) {
	obj1543_onTap_actionGroup1();
}
}


















};
obj1543_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1543_onTap_activeActionGroupIndex = -1;
		$("#obj1543").trigger("obj1543_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1543) {
				console.warn("de-queueing event obj1543." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1543").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1543_onTap_activeActionGroupIndex = 1;
	























};
obj1537_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1537_onTap_activeActionGroupIndex = -1;
		$("#obj1537").trigger("obj1537_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1537) {
				console.warn("de-queueing event obj1537." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1537").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1537_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1550 
hide_1539();
function hide_1539() {
	var selector = "#obj1550";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1537_onTap_runningActionsCount = obj1537_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1537_onTap_runningActionsCount = window.obj1537_onTap_runningActionsCount - 1;
if (window.obj1537_onTap_runningActionsCount < 0) {
	window.obj1537_onTap_runningActionsCount = 0;
} else if (window.obj1537_onTap_runningActionsCount == 0) {
	obj1537_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1539(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1537_onTap_runningActionsCount = window.obj1537_onTap_runningActionsCount - 1;
if (window.obj1537_onTap_runningActionsCount < 0) {
	window.obj1537_onTap_runningActionsCount = 0;
} else if (window.obj1537_onTap_runningActionsCount == 0) {
	obj1537_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1537_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1537_onTap_activeActionGroupIndex = -1;
		$("#obj1537").trigger("obj1537_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1537) {
				console.warn("de-queueing event obj1537." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1537").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1537_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj1537 
hide_1541();
function hide_1541() {
	var selector = "#obj1537";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1537_onTap_runningActionsCount = obj1537_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1537_onTap_runningActionsCount = window.obj1537_onTap_runningActionsCount - 1;
if (window.obj1537_onTap_runningActionsCount < 0) {
	window.obj1537_onTap_runningActionsCount = 0;
} else if (window.obj1537_onTap_runningActionsCount == 0) {
	obj1537_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1541(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1537_onTap_runningActionsCount = window.obj1537_onTap_runningActionsCount - 1;
if (window.obj1537_onTap_runningActionsCount < 0) {
	window.obj1537_onTap_runningActionsCount = 0;
} else if (window.obj1537_onTap_runningActionsCount == 0) {
	obj1537_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1550
(function(){
	window.obj1537_onTap_runningActionsCount = obj1537_onTap_runningActionsCount + 1;

	var selector = "#obj1550";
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
					window.obj1537_onTap_runningActionsCount = window.obj1537_onTap_runningActionsCount - 1;
if (window.obj1537_onTap_runningActionsCount < 0) {
	window.obj1537_onTap_runningActionsCount = 0;
} else if (window.obj1537_onTap_runningActionsCount == 0) {
	obj1537_onTap_actionGroup2();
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
				window.obj1537_onTap_runningActionsCount = window.obj1537_onTap_runningActionsCount - 1;
if (window.obj1537_onTap_runningActionsCount < 0) {
	window.obj1537_onTap_runningActionsCount = 0;
} else if (window.obj1537_onTap_runningActionsCount == 0) {
	obj1537_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1537_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1537_onTap_activeActionGroupIndex = -1;
		$("#obj1537").trigger("obj1537_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1537) {
				console.warn("de-queueing event obj1537." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1537").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1537_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj1525
(function(){
	window.obj1537_onTap_runningActionsCount = obj1537_onTap_runningActionsCount + 1;

	var selector = "#obj1525";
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
					window.obj1537_onTap_runningActionsCount = window.obj1537_onTap_runningActionsCount - 1;
if (window.obj1537_onTap_runningActionsCount < 0) {
	window.obj1537_onTap_runningActionsCount = 0;
} else if (window.obj1537_onTap_runningActionsCount == 0) {
	obj1537_onTap_actionGroup3();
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
				window.obj1537_onTap_runningActionsCount = window.obj1537_onTap_runningActionsCount - 1;
if (window.obj1537_onTap_runningActionsCount < 0) {
	window.obj1537_onTap_runningActionsCount = 0;
} else if (window.obj1537_onTap_runningActionsCount == 0) {
	obj1537_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1537_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1537_onTap_activeActionGroupIndex = -1;
		$("#obj1537").trigger("obj1537_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1537) {
				console.warn("de-queueing event obj1537." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1537").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1537_onTap_activeActionGroupIndex = 3;
	























};
obj1531_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1531_onTap_activeActionGroupIndex = -1;
		$("#obj1531").trigger("obj1531_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1531) {
				console.warn("de-queueing event obj1531." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1531").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1531_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1533();
function goToPage_1533() {
	window.obj1531_onTap_runningActionsCount = obj1531_onTap_runningActionsCount + 1;
	$("#anchor113")[0].click();
	window.obj1531_onTap_runningActionsCount = window.obj1531_onTap_runningActionsCount - 1;
if (window.obj1531_onTap_runningActionsCount < 0) {
	window.obj1531_onTap_runningActionsCount = 0;
} else if (window.obj1531_onTap_runningActionsCount == 0) {
	obj1531_onTap_actionGroup1();
}
}






















};
obj1531_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1531_onTap_activeActionGroupIndex = -1;
		$("#obj1531").trigger("obj1531_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1531) {
				console.warn("de-queueing event obj1531." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1531").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1531_onTap_activeActionGroupIndex = 1;
	























};
obj1534_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1534_onTap_activeActionGroupIndex = -1;
		$("#obj1534").trigger("obj1534_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1534) {
				console.warn("de-queueing event obj1534." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1534").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1534_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1536();
function goToPage_1536() {
	window.obj1534_onTap_runningActionsCount = obj1534_onTap_runningActionsCount + 1;
	$("#anchor114")[0].click();
	window.obj1534_onTap_runningActionsCount = window.obj1534_onTap_runningActionsCount - 1;
if (window.obj1534_onTap_runningActionsCount < 0) {
	window.obj1534_onTap_runningActionsCount = 0;
} else if (window.obj1534_onTap_runningActionsCount == 0) {
	obj1534_onTap_actionGroup1();
}
}






















};
obj1534_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1534_onTap_activeActionGroupIndex = -1;
		$("#obj1534").trigger("obj1534_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1534) {
				console.warn("de-queueing event obj1534." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1534").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1534_onTap_activeActionGroupIndex = 1;
	























};
obj1525_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1525_onTap_activeActionGroupIndex = -1;
		$("#obj1525").trigger("obj1525_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1525) {
				console.warn("de-queueing event obj1525." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1525").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1525_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1550 
hide_1527();
function hide_1527() {
	var selector = "#obj1550";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1525_onTap_runningActionsCount = obj1525_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1525_onTap_runningActionsCount = window.obj1525_onTap_runningActionsCount - 1;
if (window.obj1525_onTap_runningActionsCount < 0) {
	window.obj1525_onTap_runningActionsCount = 0;
} else if (window.obj1525_onTap_runningActionsCount == 0) {
	obj1525_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1527(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1525_onTap_runningActionsCount = window.obj1525_onTap_runningActionsCount - 1;
if (window.obj1525_onTap_runningActionsCount < 0) {
	window.obj1525_onTap_runningActionsCount = 0;
} else if (window.obj1525_onTap_runningActionsCount == 0) {
	obj1525_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1525_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1525_onTap_activeActionGroupIndex = -1;
		$("#obj1525").trigger("obj1525_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1525) {
				console.warn("de-queueing event obj1525." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1525").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1525_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj1550
(function(){
	window.obj1525_onTap_runningActionsCount = obj1525_onTap_runningActionsCount + 1;

	var selector = "#obj1550";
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
					window.obj1525_onTap_runningActionsCount = window.obj1525_onTap_runningActionsCount - 1;
if (window.obj1525_onTap_runningActionsCount < 0) {
	window.obj1525_onTap_runningActionsCount = 0;
} else if (window.obj1525_onTap_runningActionsCount == 0) {
	obj1525_onTap_actionGroup2();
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
				window.obj1525_onTap_runningActionsCount = window.obj1525_onTap_runningActionsCount - 1;
if (window.obj1525_onTap_runningActionsCount < 0) {
	window.obj1525_onTap_runningActionsCount = 0;
} else if (window.obj1525_onTap_runningActionsCount == 0) {
	obj1525_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1525_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1525_onTap_activeActionGroupIndex = -1;
		$("#obj1525").trigger("obj1525_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1525) {
				console.warn("de-queueing event obj1525." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1525").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1525_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1525 
hide_1530();
function hide_1530() {
	var selector = "#obj1525";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1525_onTap_runningActionsCount = obj1525_onTap_runningActionsCount + 1;
	
	var animationType = "fadeOut";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1525_onTap_runningActionsCount = window.obj1525_onTap_runningActionsCount - 1;
if (window.obj1525_onTap_runningActionsCount < 0) {
	window.obj1525_onTap_runningActionsCount = 0;
} else if (window.obj1525_onTap_runningActionsCount == 0) {
	obj1525_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1530(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1525_onTap_runningActionsCount = window.obj1525_onTap_runningActionsCount - 1;
if (window.obj1525_onTap_runningActionsCount < 0) {
	window.obj1525_onTap_runningActionsCount = 0;
} else if (window.obj1525_onTap_runningActionsCount == 0) {
	obj1525_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1537
(function(){
	window.obj1525_onTap_runningActionsCount = obj1525_onTap_runningActionsCount + 1;

	var selector = "#obj1537";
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
					window.obj1525_onTap_runningActionsCount = window.obj1525_onTap_runningActionsCount - 1;
if (window.obj1525_onTap_runningActionsCount < 0) {
	window.obj1525_onTap_runningActionsCount = 0;
} else if (window.obj1525_onTap_runningActionsCount == 0) {
	obj1525_onTap_actionGroup3();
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
				window.obj1525_onTap_runningActionsCount = window.obj1525_onTap_runningActionsCount - 1;
if (window.obj1525_onTap_runningActionsCount < 0) {
	window.obj1525_onTap_runningActionsCount = 0;
} else if (window.obj1525_onTap_runningActionsCount == 0) {
	obj1525_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1525_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1525_onTap_activeActionGroupIndex = -1;
		$("#obj1525").trigger("obj1525_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1525) {
				console.warn("de-queueing event obj1525." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1525").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1525_onTap_activeActionGroupIndex = 3;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		























/*
 *
 *   obj1510: Event Touch Down
 *
 */
$("#obj1510").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1510_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1510_onTap is still running");
	return;
}
var obj1510_onTap_runningActionsCount = 0;
var obj1510_onTap_loopCount = 0;
obj1510_onTap_actionGroup0();
});










/*
 *
 *   obj1513: Event Touch Down
 *
 */
$("#obj1513").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1513_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1513_onTap is still running");
	return;
}
var obj1513_onTap_runningActionsCount = 0;
var obj1513_onTap_loopCount = 0;
obj1513_onTap_actionGroup0();
});






























/*
 *
 *   obj1519: Event Touch Down
 *
 */
$("#obj1519").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1519_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1519_onTap is still running");
	return;
}
var obj1519_onTap_runningActionsCount = 0;
var obj1519_onTap_loopCount = 0;
obj1519_onTap_actionGroup0();
});










/*
 *
 *   obj1543: Event Touch Down
 *
 */
$("#obj1543").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1543_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1543_onTap is still running");
	return;
}
var obj1543_onTap_runningActionsCount = 0;
var obj1543_onTap_loopCount = 0;
obj1543_onTap_actionGroup0();
});










/*
 *
 *   obj1537: Event Touch Down
 *
 */
$("#obj1537").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1537_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1537_onTap is still running");
	return;
}
var obj1537_onTap_runningActionsCount = 0;
var obj1537_onTap_loopCount = 0;
obj1537_onTap_actionGroup0();
});










/*
 *
 *   obj1531: Event Touch Down
 *
 */
$("#obj1531").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1531_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1531_onTap is still running");
	return;
}
var obj1531_onTap_runningActionsCount = 0;
var obj1531_onTap_loopCount = 0;
obj1531_onTap_actionGroup0();
});










/*
 *
 *   obj1534: Event Touch Down
 *
 */
$("#obj1534").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1534_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1534_onTap is still running");
	return;
}
var obj1534_onTap_runningActionsCount = 0;
var obj1534_onTap_loopCount = 0;
obj1534_onTap_actionGroup0();
});










/*
 *
 *   obj1525: Event Touch Down
 *
 */
$("#obj1525").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1525_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1525_onTap is still running");
	return;
}
var obj1525_onTap_runningActionsCount = 0;
var obj1525_onTap_loopCount = 0;
obj1525_onTap_actionGroup0();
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
	
$("#obj1508").trigger('SCEventShow');
$("#obj1557").trigger('SCEventShow');
$("#obj1510").trigger('SCEventShow');
$("#obj1513").trigger('SCEventShow');
$("#obj1550").trigger('SCEventShow');
$("#obj1516").trigger('SCEventShow');
$("#obj1519").trigger('SCEventShow');
$("#obj1531").trigger('SCEventShow');
$("#obj1534").trigger('SCEventShow');
$("#obj1525").trigger('SCEventShow');
	
});