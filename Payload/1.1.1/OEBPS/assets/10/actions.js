pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 1244;
pubcoder.page.title = pubcoder.page.title || "10";
pubcoder.page.number = pubcoder.page.number || 10;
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
var obj1250_onTap_activeActionGroupIndex = -1;
var obj1250_onTap_runningActionsCount = 0;
var obj1250_onTap_loopCount = 0;
var obj1253_onTap_activeActionGroupIndex = -1;
var obj1253_onTap_runningActionsCount = 0;
var obj1253_onTap_loopCount = 0;
var obj1259_onTap_activeActionGroupIndex = -1;
var obj1259_onTap_runningActionsCount = 0;
var obj1259_onTap_loopCount = 0;
var obj1283_onTap_activeActionGroupIndex = -1;
var obj1283_onTap_runningActionsCount = 0;
var obj1283_onTap_loopCount = 0;
var obj1265_onTap_activeActionGroupIndex = -1;
var obj1265_onTap_runningActionsCount = 0;
var obj1265_onTap_loopCount = 0;
var obj1271_onTap_activeActionGroupIndex = -1;
var obj1271_onTap_runningActionsCount = 0;
var obj1271_onTap_loopCount = 0;
var obj1274_onTap_activeActionGroupIndex = -1;
var obj1274_onTap_runningActionsCount = 0;
var obj1274_onTap_loopCount = 0;
var obj1277_onTap_activeActionGroupIndex = -1;
var obj1277_onTap_runningActionsCount = 0;
var obj1277_onTap_loopCount = 0;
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
		
obj1250_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1250_onTap_activeActionGroupIndex = -1;
		$("#obj1250").trigger("obj1250_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1250) {
				console.warn("de-queueing event obj1250." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1250").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1250_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1252();
function goToPage_1252() {
	window.obj1250_onTap_runningActionsCount = obj1250_onTap_runningActionsCount + 1;
	$("#anchor77")[0].click();
	window.obj1250_onTap_runningActionsCount = window.obj1250_onTap_runningActionsCount - 1;
if (window.obj1250_onTap_runningActionsCount < 0) {
	window.obj1250_onTap_runningActionsCount = 0;
} else if (window.obj1250_onTap_runningActionsCount == 0) {
	obj1250_onTap_actionGroup1();
}
}






















};
obj1250_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1250_onTap_activeActionGroupIndex = -1;
		$("#obj1250").trigger("obj1250_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1250) {
				console.warn("de-queueing event obj1250." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1250").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1250_onTap_activeActionGroupIndex = 1;
	























};
obj1253_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1253_onTap_activeActionGroupIndex = -1;
		$("#obj1253").trigger("obj1253_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1253) {
				console.warn("de-queueing event obj1253." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1253").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1253_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1255();
function goToPage_1255() {
	window.obj1253_onTap_runningActionsCount = obj1253_onTap_runningActionsCount + 1;
	$("#anchor78")[0].click();
	window.obj1253_onTap_runningActionsCount = window.obj1253_onTap_runningActionsCount - 1;
if (window.obj1253_onTap_runningActionsCount < 0) {
	window.obj1253_onTap_runningActionsCount = 0;
} else if (window.obj1253_onTap_runningActionsCount == 0) {
	obj1253_onTap_actionGroup1();
}
}






















};
obj1253_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1253_onTap_activeActionGroupIndex = -1;
		$("#obj1253").trigger("obj1253_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1253) {
				console.warn("de-queueing event obj1253." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1253").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1253_onTap_activeActionGroupIndex = 1;
	























};
obj1259_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1259_onTap_activeActionGroupIndex = -1;
		$("#obj1259").trigger("obj1259_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1259) {
				console.warn("de-queueing event obj1259." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1259").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1259_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2076
(function(){
	window.obj1259_onTap_runningActionsCount = obj1259_onTap_runningActionsCount + 1;

	var selector = "#obj2076";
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
					window.obj1259_onTap_runningActionsCount = window.obj1259_onTap_runningActionsCount - 1;
if (window.obj1259_onTap_runningActionsCount < 0) {
	window.obj1259_onTap_runningActionsCount = 0;
} else if (window.obj1259_onTap_runningActionsCount == 0) {
	obj1259_onTap_actionGroup1();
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
				window.obj1259_onTap_runningActionsCount = window.obj1259_onTap_runningActionsCount - 1;
if (window.obj1259_onTap_runningActionsCount < 0) {
	window.obj1259_onTap_runningActionsCount = 0;
} else if (window.obj1259_onTap_runningActionsCount == 0) {
	obj1259_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1259_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1259_onTap_activeActionGroupIndex = -1;
		$("#obj1259").trigger("obj1259_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1259) {
				console.warn("de-queueing event obj1259." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1259").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1259_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2076 
playMovie_1262();
function playMovie_1262() {
	window.obj1259_onTap_runningActionsCount = obj1259_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2076")[0];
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
		    window.obj1259_onTap_runningActionsCount = window.obj1259_onTap_runningActionsCount - 1;
if (window.obj1259_onTap_runningActionsCount < 0) {
	window.obj1259_onTap_runningActionsCount = 0;
} else if (window.obj1259_onTap_runningActionsCount == 0) {
	obj1259_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1259_onTap_runningActionsCount = window.obj1259_onTap_runningActionsCount - 1;
if (window.obj1259_onTap_runningActionsCount < 0) {
	window.obj1259_onTap_runningActionsCount = 0;
} else if (window.obj1259_onTap_runningActionsCount == 0) {
	obj1259_onTap_actionGroup2();
}
	}
}



















};
obj1259_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1259_onTap_activeActionGroupIndex = -1;
		$("#obj1259").trigger("obj1259_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1259) {
				console.warn("de-queueing event obj1259." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1259").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1259_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1259 
hide_1263();
function hide_1263() {
	var selector = "#obj1259";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1259_onTap_runningActionsCount = obj1259_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1259_onTap_runningActionsCount = window.obj1259_onTap_runningActionsCount - 1;
if (window.obj1259_onTap_runningActionsCount < 0) {
	window.obj1259_onTap_runningActionsCount = 0;
} else if (window.obj1259_onTap_runningActionsCount == 0) {
	obj1259_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1263(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1259_onTap_runningActionsCount = window.obj1259_onTap_runningActionsCount - 1;
if (window.obj1259_onTap_runningActionsCount < 0) {
	window.obj1259_onTap_runningActionsCount = 0;
} else if (window.obj1259_onTap_runningActionsCount == 0) {
	obj1259_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1259_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1259_onTap_activeActionGroupIndex = -1;
		$("#obj1259").trigger("obj1259_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1259) {
				console.warn("de-queueing event obj1259." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1259").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1259_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1283
(function(){
	window.obj1259_onTap_runningActionsCount = obj1259_onTap_runningActionsCount + 1;

	var selector = "#obj1283";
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
					window.obj1259_onTap_runningActionsCount = window.obj1259_onTap_runningActionsCount - 1;
if (window.obj1259_onTap_runningActionsCount < 0) {
	window.obj1259_onTap_runningActionsCount = 0;
} else if (window.obj1259_onTap_runningActionsCount == 0) {
	obj1259_onTap_actionGroup4();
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
				window.obj1259_onTap_runningActionsCount = window.obj1259_onTap_runningActionsCount - 1;
if (window.obj1259_onTap_runningActionsCount < 0) {
	window.obj1259_onTap_runningActionsCount = 0;
} else if (window.obj1259_onTap_runningActionsCount == 0) {
	obj1259_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1259_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1259_onTap_activeActionGroupIndex = -1;
		$("#obj1259").trigger("obj1259_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1259) {
				console.warn("de-queueing event obj1259." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1259").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1259_onTap_activeActionGroupIndex = 4;
	























};
obj1283_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1283_onTap_activeActionGroupIndex = -1;
		$("#obj1283").trigger("obj1283_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1283) {
				console.warn("de-queueing event obj1283." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1283").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1283_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2076 
hide_1286();
function hide_1286() {
	var selector = "#obj2076";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1283_onTap_runningActionsCount = obj1283_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1283_onTap_runningActionsCount = window.obj1283_onTap_runningActionsCount - 1;
if (window.obj1283_onTap_runningActionsCount < 0) {
	window.obj1283_onTap_runningActionsCount = 0;
} else if (window.obj1283_onTap_runningActionsCount == 0) {
	obj1283_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1286(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1283_onTap_runningActionsCount = window.obj1283_onTap_runningActionsCount - 1;
if (window.obj1283_onTap_runningActionsCount < 0) {
	window.obj1283_onTap_runningActionsCount = 0;
} else if (window.obj1283_onTap_runningActionsCount == 0) {
	obj1283_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1283 
hide_1287();
function hide_1287() {
	var selector = "#obj1283";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1283_onTap_runningActionsCount = obj1283_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1283_onTap_runningActionsCount = window.obj1283_onTap_runningActionsCount - 1;
if (window.obj1283_onTap_runningActionsCount < 0) {
	window.obj1283_onTap_runningActionsCount = 0;
} else if (window.obj1283_onTap_runningActionsCount == 0) {
	obj1283_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1287(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1283_onTap_runningActionsCount = window.obj1283_onTap_runningActionsCount - 1;
if (window.obj1283_onTap_runningActionsCount < 0) {
	window.obj1283_onTap_runningActionsCount = 0;
} else if (window.obj1283_onTap_runningActionsCount == 0) {
	obj1283_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1259
(function(){
	window.obj1283_onTap_runningActionsCount = obj1283_onTap_runningActionsCount + 1;

	var selector = "#obj1259";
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
					window.obj1283_onTap_runningActionsCount = window.obj1283_onTap_runningActionsCount - 1;
if (window.obj1283_onTap_runningActionsCount < 0) {
	window.obj1283_onTap_runningActionsCount = 0;
} else if (window.obj1283_onTap_runningActionsCount == 0) {
	obj1283_onTap_actionGroup1();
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
				window.obj1283_onTap_runningActionsCount = window.obj1283_onTap_runningActionsCount - 1;
if (window.obj1283_onTap_runningActionsCount < 0) {
	window.obj1283_onTap_runningActionsCount = 0;
} else if (window.obj1283_onTap_runningActionsCount == 0) {
	obj1283_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2076 
stopMovie_1285();
function stopMovie_1285() {
	window.obj1283_onTap_runningActionsCount = obj1283_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2076")[0];
	myVideo.pause();
	window.obj1283_onTap_runningActionsCount = window.obj1283_onTap_runningActionsCount - 1;
if (window.obj1283_onTap_runningActionsCount < 0) {
	window.obj1283_onTap_runningActionsCount = 0;
} else if (window.obj1283_onTap_runningActionsCount == 0) {
	obj1283_onTap_actionGroup1();
}
}


















};
obj1283_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1283_onTap_activeActionGroupIndex = -1;
		$("#obj1283").trigger("obj1283_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1283) {
				console.warn("de-queueing event obj1283." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1283").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1283_onTap_activeActionGroupIndex = 1;
	























};
obj1265_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1265_onTap_activeActionGroupIndex = -1;
		$("#obj1265").trigger("obj1265_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1265) {
				console.warn("de-queueing event obj1265." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1265").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1265_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1290 
hide_1267();
function hide_1267() {
	var selector = "#obj1290";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1265_onTap_runningActionsCount = obj1265_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1265_onTap_runningActionsCount = window.obj1265_onTap_runningActionsCount - 1;
if (window.obj1265_onTap_runningActionsCount < 0) {
	window.obj1265_onTap_runningActionsCount = 0;
} else if (window.obj1265_onTap_runningActionsCount == 0) {
	obj1265_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1267(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1265_onTap_runningActionsCount = window.obj1265_onTap_runningActionsCount - 1;
if (window.obj1265_onTap_runningActionsCount < 0) {
	window.obj1265_onTap_runningActionsCount = 0;
} else if (window.obj1265_onTap_runningActionsCount == 0) {
	obj1265_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1265_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1265_onTap_activeActionGroupIndex = -1;
		$("#obj1265").trigger("obj1265_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1265) {
				console.warn("de-queueing event obj1265." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1265").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1265_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj1290
(function(){
	window.obj1265_onTap_runningActionsCount = obj1265_onTap_runningActionsCount + 1;

	var selector = "#obj1290";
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
					window.obj1265_onTap_runningActionsCount = window.obj1265_onTap_runningActionsCount - 1;
if (window.obj1265_onTap_runningActionsCount < 0) {
	window.obj1265_onTap_runningActionsCount = 0;
} else if (window.obj1265_onTap_runningActionsCount == 0) {
	obj1265_onTap_actionGroup2();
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
				window.obj1265_onTap_runningActionsCount = window.obj1265_onTap_runningActionsCount - 1;
if (window.obj1265_onTap_runningActionsCount < 0) {
	window.obj1265_onTap_runningActionsCount = 0;
} else if (window.obj1265_onTap_runningActionsCount == 0) {
	obj1265_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1265_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1265_onTap_activeActionGroupIndex = -1;
		$("#obj1265").trigger("obj1265_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1265) {
				console.warn("de-queueing event obj1265." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1265").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1265_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj1277
(function(){
	window.obj1265_onTap_runningActionsCount = obj1265_onTap_runningActionsCount + 1;

	var selector = "#obj1277";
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
					window.obj1265_onTap_runningActionsCount = window.obj1265_onTap_runningActionsCount - 1;
if (window.obj1265_onTap_runningActionsCount < 0) {
	window.obj1265_onTap_runningActionsCount = 0;
} else if (window.obj1265_onTap_runningActionsCount == 0) {
	obj1265_onTap_actionGroup3();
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
				window.obj1265_onTap_runningActionsCount = window.obj1265_onTap_runningActionsCount - 1;
if (window.obj1265_onTap_runningActionsCount < 0) {
	window.obj1265_onTap_runningActionsCount = 0;
} else if (window.obj1265_onTap_runningActionsCount == 0) {
	obj1265_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1265_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1265_onTap_activeActionGroupIndex = -1;
		$("#obj1265").trigger("obj1265_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1265) {
				console.warn("de-queueing event obj1265." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1265").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1265_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj1265 
hide_1270();
function hide_1270() {
	var selector = "#obj1265";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1265_onTap_runningActionsCount = obj1265_onTap_runningActionsCount + 1;
	
	var animationType = "fadeOut";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1265_onTap_runningActionsCount = window.obj1265_onTap_runningActionsCount - 1;
if (window.obj1265_onTap_runningActionsCount < 0) {
	window.obj1265_onTap_runningActionsCount = 0;
} else if (window.obj1265_onTap_runningActionsCount == 0) {
	obj1265_onTap_actionGroup4();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1270(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1265_onTap_runningActionsCount = window.obj1265_onTap_runningActionsCount - 1;
if (window.obj1265_onTap_runningActionsCount < 0) {
	window.obj1265_onTap_runningActionsCount = 0;
} else if (window.obj1265_onTap_runningActionsCount == 0) {
	obj1265_onTap_actionGroup4();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1265_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1265_onTap_activeActionGroupIndex = -1;
		$("#obj1265").trigger("obj1265_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1265) {
				console.warn("de-queueing event obj1265." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1265").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1265_onTap_activeActionGroupIndex = 4;
	























};
obj1271_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1271_onTap_activeActionGroupIndex = -1;
		$("#obj1271").trigger("obj1271_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1271) {
				console.warn("de-queueing event obj1271." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1271").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1271_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1273();
function goToPage_1273() {
	window.obj1271_onTap_runningActionsCount = obj1271_onTap_runningActionsCount + 1;
	$("#anchor79")[0].click();
	window.obj1271_onTap_runningActionsCount = window.obj1271_onTap_runningActionsCount - 1;
if (window.obj1271_onTap_runningActionsCount < 0) {
	window.obj1271_onTap_runningActionsCount = 0;
} else if (window.obj1271_onTap_runningActionsCount == 0) {
	obj1271_onTap_actionGroup1();
}
}






















};
obj1271_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1271_onTap_activeActionGroupIndex = -1;
		$("#obj1271").trigger("obj1271_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1271) {
				console.warn("de-queueing event obj1271." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1271").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1271_onTap_activeActionGroupIndex = 1;
	























};
obj1274_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1274_onTap_activeActionGroupIndex = -1;
		$("#obj1274").trigger("obj1274_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1274) {
				console.warn("de-queueing event obj1274." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1274").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1274_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1276();
function goToPage_1276() {
	window.obj1274_onTap_runningActionsCount = obj1274_onTap_runningActionsCount + 1;
	$("#anchor80")[0].click();
	window.obj1274_onTap_runningActionsCount = window.obj1274_onTap_runningActionsCount - 1;
if (window.obj1274_onTap_runningActionsCount < 0) {
	window.obj1274_onTap_runningActionsCount = 0;
} else if (window.obj1274_onTap_runningActionsCount == 0) {
	obj1274_onTap_actionGroup1();
}
}






















};
obj1274_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1274_onTap_activeActionGroupIndex = -1;
		$("#obj1274").trigger("obj1274_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1274) {
				console.warn("de-queueing event obj1274." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1274").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1274_onTap_activeActionGroupIndex = 1;
	























};
obj1277_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1277_onTap_activeActionGroupIndex = -1;
		$("#obj1277").trigger("obj1277_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1277) {
				console.warn("de-queueing event obj1277." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1277").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1277_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1290 
hide_1279();
function hide_1279() {
	var selector = "#obj1290";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1277_onTap_runningActionsCount = obj1277_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1277_onTap_runningActionsCount = window.obj1277_onTap_runningActionsCount - 1;
if (window.obj1277_onTap_runningActionsCount < 0) {
	window.obj1277_onTap_runningActionsCount = 0;
} else if (window.obj1277_onTap_runningActionsCount == 0) {
	obj1277_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1279(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1277_onTap_runningActionsCount = window.obj1277_onTap_runningActionsCount - 1;
if (window.obj1277_onTap_runningActionsCount < 0) {
	window.obj1277_onTap_runningActionsCount = 0;
} else if (window.obj1277_onTap_runningActionsCount == 0) {
	obj1277_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1277_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1277_onTap_activeActionGroupIndex = -1;
		$("#obj1277").trigger("obj1277_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1277) {
				console.warn("de-queueing event obj1277." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1277").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1277_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj1277 
hide_1281();
function hide_1281() {
	var selector = "#obj1277";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1277_onTap_runningActionsCount = obj1277_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1277_onTap_runningActionsCount = window.obj1277_onTap_runningActionsCount - 1;
if (window.obj1277_onTap_runningActionsCount < 0) {
	window.obj1277_onTap_runningActionsCount = 0;
} else if (window.obj1277_onTap_runningActionsCount == 0) {
	obj1277_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1281(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1277_onTap_runningActionsCount = window.obj1277_onTap_runningActionsCount - 1;
if (window.obj1277_onTap_runningActionsCount < 0) {
	window.obj1277_onTap_runningActionsCount = 0;
} else if (window.obj1277_onTap_runningActionsCount == 0) {
	obj1277_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1290
(function(){
	window.obj1277_onTap_runningActionsCount = obj1277_onTap_runningActionsCount + 1;

	var selector = "#obj1290";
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
					window.obj1277_onTap_runningActionsCount = window.obj1277_onTap_runningActionsCount - 1;
if (window.obj1277_onTap_runningActionsCount < 0) {
	window.obj1277_onTap_runningActionsCount = 0;
} else if (window.obj1277_onTap_runningActionsCount == 0) {
	obj1277_onTap_actionGroup2();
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
				window.obj1277_onTap_runningActionsCount = window.obj1277_onTap_runningActionsCount - 1;
if (window.obj1277_onTap_runningActionsCount < 0) {
	window.obj1277_onTap_runningActionsCount = 0;
} else if (window.obj1277_onTap_runningActionsCount == 0) {
	obj1277_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1277_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1277_onTap_activeActionGroupIndex = -1;
		$("#obj1277").trigger("obj1277_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1277) {
				console.warn("de-queueing event obj1277." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1277").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1277_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj1265
(function(){
	window.obj1277_onTap_runningActionsCount = obj1277_onTap_runningActionsCount + 1;

	var selector = "#obj1265";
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
					window.obj1277_onTap_runningActionsCount = window.obj1277_onTap_runningActionsCount - 1;
if (window.obj1277_onTap_runningActionsCount < 0) {
	window.obj1277_onTap_runningActionsCount = 0;
} else if (window.obj1277_onTap_runningActionsCount == 0) {
	obj1277_onTap_actionGroup3();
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
				window.obj1277_onTap_runningActionsCount = window.obj1277_onTap_runningActionsCount - 1;
if (window.obj1277_onTap_runningActionsCount < 0) {
	window.obj1277_onTap_runningActionsCount = 0;
} else if (window.obj1277_onTap_runningActionsCount == 0) {
	obj1277_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1277_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1277_onTap_activeActionGroupIndex = -1;
		$("#obj1277").trigger("obj1277_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1277) {
				console.warn("de-queueing event obj1277." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1277").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1277_onTap_activeActionGroupIndex = 3;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

































/*
 *
 *   obj1250: Event Touch Down
 *
 */
$("#obj1250").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1250_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1250_onTap is still running");
	return;
}
var obj1250_onTap_runningActionsCount = 0;
var obj1250_onTap_loopCount = 0;
obj1250_onTap_actionGroup0();
});










/*
 *
 *   obj1253: Event Touch Down
 *
 */
$("#obj1253").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1253_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1253_onTap is still running");
	return;
}
var obj1253_onTap_runningActionsCount = 0;
var obj1253_onTap_loopCount = 0;
obj1253_onTap_actionGroup0();
});




















/*
 *
 *   obj1259: Event Touch Down
 *
 */
$("#obj1259").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1259_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1259_onTap is still running");
	return;
}
var obj1259_onTap_runningActionsCount = 0;
var obj1259_onTap_loopCount = 0;
obj1259_onTap_actionGroup0();
});










/*
 *
 *   obj1283: Event Touch Down
 *
 */
$("#obj1283").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1283_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1283_onTap is still running");
	return;
}
var obj1283_onTap_runningActionsCount = 0;
var obj1283_onTap_loopCount = 0;
obj1283_onTap_actionGroup0();
});




















/*
 *
 *   obj1265: Event Touch Down
 *
 */
$("#obj1265").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1265_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1265_onTap is still running");
	return;
}
var obj1265_onTap_runningActionsCount = 0;
var obj1265_onTap_loopCount = 0;
obj1265_onTap_actionGroup0();
});










/*
 *
 *   obj1271: Event Touch Down
 *
 */
$("#obj1271").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1271_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1271_onTap is still running");
	return;
}
var obj1271_onTap_runningActionsCount = 0;
var obj1271_onTap_loopCount = 0;
obj1271_onTap_actionGroup0();
});










/*
 *
 *   obj1274: Event Touch Down
 *
 */
$("#obj1274").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1274_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1274_onTap is still running");
	return;
}
var obj1274_onTap_runningActionsCount = 0;
var obj1274_onTap_loopCount = 0;
obj1274_onTap_actionGroup0();
});










/*
 *
 *   obj1277: Event Touch Down
 *
 */
$("#obj1277").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1277_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1277_onTap is still running");
	return;
}
var obj1277_onTap_runningActionsCount = 0;
var obj1277_onTap_loopCount = 0;
obj1277_onTap_actionGroup0();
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
	
$("#obj1248").trigger('SCEventShow');
$("#obj1294").trigger('SCEventShow');
$("#obj1250").trigger('SCEventShow');
$("#obj1253").trigger('SCEventShow');
$("#obj1290").trigger('SCEventShow');
$("#obj1259").trigger('SCEventShow');
$("#obj1256").trigger('SCEventShow');
$("#obj1265").trigger('SCEventShow');
$("#obj1271").trigger('SCEventShow');
$("#obj1274").trigger('SCEventShow');
	
});