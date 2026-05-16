pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 1348;
pubcoder.page.title = pubcoder.page.title || "12";
pubcoder.page.number = pubcoder.page.number || 12;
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
var obj1354_onTap_activeActionGroupIndex = -1;
var obj1354_onTap_runningActionsCount = 0;
var obj1354_onTap_loopCount = 0;
var obj1357_onTap_activeActionGroupIndex = -1;
var obj1357_onTap_runningActionsCount = 0;
var obj1357_onTap_loopCount = 0;
var obj1363_onTap_activeActionGroupIndex = -1;
var obj1363_onTap_runningActionsCount = 0;
var obj1363_onTap_loopCount = 0;
var obj1387_onTap_activeActionGroupIndex = -1;
var obj1387_onTap_runningActionsCount = 0;
var obj1387_onTap_loopCount = 0;
var obj1369_onTap_activeActionGroupIndex = -1;
var obj1369_onTap_runningActionsCount = 0;
var obj1369_onTap_loopCount = 0;
var obj1381_onTap_activeActionGroupIndex = -1;
var obj1381_onTap_runningActionsCount = 0;
var obj1381_onTap_loopCount = 0;
var obj1378_onTap_activeActionGroupIndex = -1;
var obj1378_onTap_runningActionsCount = 0;
var obj1378_onTap_loopCount = 0;
var obj1375_onTap_activeActionGroupIndex = -1;
var obj1375_onTap_runningActionsCount = 0;
var obj1375_onTap_loopCount = 0;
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
		
obj1354_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1354_onTap_activeActionGroupIndex = -1;
		$("#obj1354").trigger("obj1354_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1354) {
				console.warn("de-queueing event obj1354." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1354").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1354_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1356();
function goToPage_1356() {
	window.obj1354_onTap_runningActionsCount = obj1354_onTap_runningActionsCount + 1;
	$("#anchor90")[0].click();
	window.obj1354_onTap_runningActionsCount = window.obj1354_onTap_runningActionsCount - 1;
if (window.obj1354_onTap_runningActionsCount < 0) {
	window.obj1354_onTap_runningActionsCount = 0;
} else if (window.obj1354_onTap_runningActionsCount == 0) {
	obj1354_onTap_actionGroup1();
}
}






















};
obj1354_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1354_onTap_activeActionGroupIndex = -1;
		$("#obj1354").trigger("obj1354_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1354) {
				console.warn("de-queueing event obj1354." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1354").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1354_onTap_activeActionGroupIndex = 1;
	























};
obj1357_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1357_onTap_activeActionGroupIndex = -1;
		$("#obj1357").trigger("obj1357_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1357) {
				console.warn("de-queueing event obj1357." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1357").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1357_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1359();
function goToPage_1359() {
	window.obj1357_onTap_runningActionsCount = obj1357_onTap_runningActionsCount + 1;
	$("#anchor91")[0].click();
	window.obj1357_onTap_runningActionsCount = window.obj1357_onTap_runningActionsCount - 1;
if (window.obj1357_onTap_runningActionsCount < 0) {
	window.obj1357_onTap_runningActionsCount = 0;
} else if (window.obj1357_onTap_runningActionsCount == 0) {
	obj1357_onTap_actionGroup1();
}
}






















};
obj1357_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1357_onTap_activeActionGroupIndex = -1;
		$("#obj1357").trigger("obj1357_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1357) {
				console.warn("de-queueing event obj1357." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1357").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1357_onTap_activeActionGroupIndex = 1;
	























};
obj1363_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1363_onTap_activeActionGroupIndex = -1;
		$("#obj1363").trigger("obj1363_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1363) {
				console.warn("de-queueing event obj1363." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1363").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1363_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2082
(function(){
	window.obj1363_onTap_runningActionsCount = obj1363_onTap_runningActionsCount + 1;

	var selector = "#obj2082";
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
					window.obj1363_onTap_runningActionsCount = window.obj1363_onTap_runningActionsCount - 1;
if (window.obj1363_onTap_runningActionsCount < 0) {
	window.obj1363_onTap_runningActionsCount = 0;
} else if (window.obj1363_onTap_runningActionsCount == 0) {
	obj1363_onTap_actionGroup1();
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
				window.obj1363_onTap_runningActionsCount = window.obj1363_onTap_runningActionsCount - 1;
if (window.obj1363_onTap_runningActionsCount < 0) {
	window.obj1363_onTap_runningActionsCount = 0;
} else if (window.obj1363_onTap_runningActionsCount == 0) {
	obj1363_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1363_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1363_onTap_activeActionGroupIndex = -1;
		$("#obj1363").trigger("obj1363_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1363) {
				console.warn("de-queueing event obj1363." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1363").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1363_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2082 
playMovie_1366();
function playMovie_1366() {
	window.obj1363_onTap_runningActionsCount = obj1363_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2082")[0];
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
		    window.obj1363_onTap_runningActionsCount = window.obj1363_onTap_runningActionsCount - 1;
if (window.obj1363_onTap_runningActionsCount < 0) {
	window.obj1363_onTap_runningActionsCount = 0;
} else if (window.obj1363_onTap_runningActionsCount == 0) {
	obj1363_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1363_onTap_runningActionsCount = window.obj1363_onTap_runningActionsCount - 1;
if (window.obj1363_onTap_runningActionsCount < 0) {
	window.obj1363_onTap_runningActionsCount = 0;
} else if (window.obj1363_onTap_runningActionsCount == 0) {
	obj1363_onTap_actionGroup2();
}
	}
}



















};
obj1363_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1363_onTap_activeActionGroupIndex = -1;
		$("#obj1363").trigger("obj1363_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1363) {
				console.warn("de-queueing event obj1363." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1363").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1363_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1363 
hide_1367();
function hide_1367() {
	var selector = "#obj1363";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1363_onTap_runningActionsCount = obj1363_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1363_onTap_runningActionsCount = window.obj1363_onTap_runningActionsCount - 1;
if (window.obj1363_onTap_runningActionsCount < 0) {
	window.obj1363_onTap_runningActionsCount = 0;
} else if (window.obj1363_onTap_runningActionsCount == 0) {
	obj1363_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1367(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1363_onTap_runningActionsCount = window.obj1363_onTap_runningActionsCount - 1;
if (window.obj1363_onTap_runningActionsCount < 0) {
	window.obj1363_onTap_runningActionsCount = 0;
} else if (window.obj1363_onTap_runningActionsCount == 0) {
	obj1363_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1363_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1363_onTap_activeActionGroupIndex = -1;
		$("#obj1363").trigger("obj1363_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1363) {
				console.warn("de-queueing event obj1363." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1363").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1363_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1387
(function(){
	window.obj1363_onTap_runningActionsCount = obj1363_onTap_runningActionsCount + 1;

	var selector = "#obj1387";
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
					window.obj1363_onTap_runningActionsCount = window.obj1363_onTap_runningActionsCount - 1;
if (window.obj1363_onTap_runningActionsCount < 0) {
	window.obj1363_onTap_runningActionsCount = 0;
} else if (window.obj1363_onTap_runningActionsCount == 0) {
	obj1363_onTap_actionGroup4();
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
				window.obj1363_onTap_runningActionsCount = window.obj1363_onTap_runningActionsCount - 1;
if (window.obj1363_onTap_runningActionsCount < 0) {
	window.obj1363_onTap_runningActionsCount = 0;
} else if (window.obj1363_onTap_runningActionsCount == 0) {
	obj1363_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1363_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1363_onTap_activeActionGroupIndex = -1;
		$("#obj1363").trigger("obj1363_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1363) {
				console.warn("de-queueing event obj1363." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1363").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1363_onTap_activeActionGroupIndex = 4;
	























};
obj1387_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1387_onTap_activeActionGroupIndex = -1;
		$("#obj1387").trigger("obj1387_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1387) {
				console.warn("de-queueing event obj1387." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1387").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1387_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2082 
hide_1390();
function hide_1390() {
	var selector = "#obj2082";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1387_onTap_runningActionsCount = obj1387_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1387_onTap_runningActionsCount = window.obj1387_onTap_runningActionsCount - 1;
if (window.obj1387_onTap_runningActionsCount < 0) {
	window.obj1387_onTap_runningActionsCount = 0;
} else if (window.obj1387_onTap_runningActionsCount == 0) {
	obj1387_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1390(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1387_onTap_runningActionsCount = window.obj1387_onTap_runningActionsCount - 1;
if (window.obj1387_onTap_runningActionsCount < 0) {
	window.obj1387_onTap_runningActionsCount = 0;
} else if (window.obj1387_onTap_runningActionsCount == 0) {
	obj1387_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1387 
hide_1391();
function hide_1391() {
	var selector = "#obj1387";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1387_onTap_runningActionsCount = obj1387_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1387_onTap_runningActionsCount = window.obj1387_onTap_runningActionsCount - 1;
if (window.obj1387_onTap_runningActionsCount < 0) {
	window.obj1387_onTap_runningActionsCount = 0;
} else if (window.obj1387_onTap_runningActionsCount == 0) {
	obj1387_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1391(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1387_onTap_runningActionsCount = window.obj1387_onTap_runningActionsCount - 1;
if (window.obj1387_onTap_runningActionsCount < 0) {
	window.obj1387_onTap_runningActionsCount = 0;
} else if (window.obj1387_onTap_runningActionsCount == 0) {
	obj1387_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1363
(function(){
	window.obj1387_onTap_runningActionsCount = obj1387_onTap_runningActionsCount + 1;

	var selector = "#obj1363";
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
					window.obj1387_onTap_runningActionsCount = window.obj1387_onTap_runningActionsCount - 1;
if (window.obj1387_onTap_runningActionsCount < 0) {
	window.obj1387_onTap_runningActionsCount = 0;
} else if (window.obj1387_onTap_runningActionsCount == 0) {
	obj1387_onTap_actionGroup1();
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
				window.obj1387_onTap_runningActionsCount = window.obj1387_onTap_runningActionsCount - 1;
if (window.obj1387_onTap_runningActionsCount < 0) {
	window.obj1387_onTap_runningActionsCount = 0;
} else if (window.obj1387_onTap_runningActionsCount == 0) {
	obj1387_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2082 
stopMovie_1389();
function stopMovie_1389() {
	window.obj1387_onTap_runningActionsCount = obj1387_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2082")[0];
	myVideo.pause();
	window.obj1387_onTap_runningActionsCount = window.obj1387_onTap_runningActionsCount - 1;
if (window.obj1387_onTap_runningActionsCount < 0) {
	window.obj1387_onTap_runningActionsCount = 0;
} else if (window.obj1387_onTap_runningActionsCount == 0) {
	obj1387_onTap_actionGroup1();
}
}


















};
obj1387_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1387_onTap_activeActionGroupIndex = -1;
		$("#obj1387").trigger("obj1387_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1387) {
				console.warn("de-queueing event obj1387." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1387").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1387_onTap_activeActionGroupIndex = 1;
	























};
obj1369_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1369_onTap_activeActionGroupIndex = -1;
		$("#obj1369").trigger("obj1369_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1369) {
				console.warn("de-queueing event obj1369." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1369").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1369_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1394 
hide_1371();
function hide_1371() {
	var selector = "#obj1394";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1369_onTap_runningActionsCount = obj1369_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1369_onTap_runningActionsCount = window.obj1369_onTap_runningActionsCount - 1;
if (window.obj1369_onTap_runningActionsCount < 0) {
	window.obj1369_onTap_runningActionsCount = 0;
} else if (window.obj1369_onTap_runningActionsCount == 0) {
	obj1369_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1371(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1369_onTap_runningActionsCount = window.obj1369_onTap_runningActionsCount - 1;
if (window.obj1369_onTap_runningActionsCount < 0) {
	window.obj1369_onTap_runningActionsCount = 0;
} else if (window.obj1369_onTap_runningActionsCount == 0) {
	obj1369_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1369_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1369_onTap_activeActionGroupIndex = -1;
		$("#obj1369").trigger("obj1369_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1369) {
				console.warn("de-queueing event obj1369." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1369").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1369_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj1394
(function(){
	window.obj1369_onTap_runningActionsCount = obj1369_onTap_runningActionsCount + 1;

	var selector = "#obj1394";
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
					window.obj1369_onTap_runningActionsCount = window.obj1369_onTap_runningActionsCount - 1;
if (window.obj1369_onTap_runningActionsCount < 0) {
	window.obj1369_onTap_runningActionsCount = 0;
} else if (window.obj1369_onTap_runningActionsCount == 0) {
	obj1369_onTap_actionGroup2();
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
				window.obj1369_onTap_runningActionsCount = window.obj1369_onTap_runningActionsCount - 1;
if (window.obj1369_onTap_runningActionsCount < 0) {
	window.obj1369_onTap_runningActionsCount = 0;
} else if (window.obj1369_onTap_runningActionsCount == 0) {
	obj1369_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1369_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1369_onTap_activeActionGroupIndex = -1;
		$("#obj1369").trigger("obj1369_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1369) {
				console.warn("de-queueing event obj1369." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1369").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1369_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj1381
(function(){
	window.obj1369_onTap_runningActionsCount = obj1369_onTap_runningActionsCount + 1;

	var selector = "#obj1381";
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
					window.obj1369_onTap_runningActionsCount = window.obj1369_onTap_runningActionsCount - 1;
if (window.obj1369_onTap_runningActionsCount < 0) {
	window.obj1369_onTap_runningActionsCount = 0;
} else if (window.obj1369_onTap_runningActionsCount == 0) {
	obj1369_onTap_actionGroup3();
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
				window.obj1369_onTap_runningActionsCount = window.obj1369_onTap_runningActionsCount - 1;
if (window.obj1369_onTap_runningActionsCount < 0) {
	window.obj1369_onTap_runningActionsCount = 0;
} else if (window.obj1369_onTap_runningActionsCount == 0) {
	obj1369_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1369_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1369_onTap_activeActionGroupIndex = -1;
		$("#obj1369").trigger("obj1369_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1369) {
				console.warn("de-queueing event obj1369." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1369").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1369_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj1369 
hide_1374();
function hide_1374() {
	var selector = "#obj1369";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1369_onTap_runningActionsCount = obj1369_onTap_runningActionsCount + 1;
	
	var animationType = "fadeOut";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1369_onTap_runningActionsCount = window.obj1369_onTap_runningActionsCount - 1;
if (window.obj1369_onTap_runningActionsCount < 0) {
	window.obj1369_onTap_runningActionsCount = 0;
} else if (window.obj1369_onTap_runningActionsCount == 0) {
	obj1369_onTap_actionGroup4();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1374(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1369_onTap_runningActionsCount = window.obj1369_onTap_runningActionsCount - 1;
if (window.obj1369_onTap_runningActionsCount < 0) {
	window.obj1369_onTap_runningActionsCount = 0;
} else if (window.obj1369_onTap_runningActionsCount == 0) {
	obj1369_onTap_actionGroup4();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1369_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1369_onTap_activeActionGroupIndex = -1;
		$("#obj1369").trigger("obj1369_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1369) {
				console.warn("de-queueing event obj1369." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1369").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1369_onTap_activeActionGroupIndex = 4;
	























};
obj1381_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1381_onTap_activeActionGroupIndex = -1;
		$("#obj1381").trigger("obj1381_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1381) {
				console.warn("de-queueing event obj1381." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1381").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1381_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1394 
hide_1383();
function hide_1383() {
	var selector = "#obj1394";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1381_onTap_runningActionsCount = obj1381_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1381_onTap_runningActionsCount = window.obj1381_onTap_runningActionsCount - 1;
if (window.obj1381_onTap_runningActionsCount < 0) {
	window.obj1381_onTap_runningActionsCount = 0;
} else if (window.obj1381_onTap_runningActionsCount == 0) {
	obj1381_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1383(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1381_onTap_runningActionsCount = window.obj1381_onTap_runningActionsCount - 1;
if (window.obj1381_onTap_runningActionsCount < 0) {
	window.obj1381_onTap_runningActionsCount = 0;
} else if (window.obj1381_onTap_runningActionsCount == 0) {
	obj1381_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1381_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1381_onTap_activeActionGroupIndex = -1;
		$("#obj1381").trigger("obj1381_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1381) {
				console.warn("de-queueing event obj1381." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1381").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1381_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj1381 
hide_1385();
function hide_1385() {
	var selector = "#obj1381";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1381_onTap_runningActionsCount = obj1381_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1381_onTap_runningActionsCount = window.obj1381_onTap_runningActionsCount - 1;
if (window.obj1381_onTap_runningActionsCount < 0) {
	window.obj1381_onTap_runningActionsCount = 0;
} else if (window.obj1381_onTap_runningActionsCount == 0) {
	obj1381_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1385(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1381_onTap_runningActionsCount = window.obj1381_onTap_runningActionsCount - 1;
if (window.obj1381_onTap_runningActionsCount < 0) {
	window.obj1381_onTap_runningActionsCount = 0;
} else if (window.obj1381_onTap_runningActionsCount == 0) {
	obj1381_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1394
(function(){
	window.obj1381_onTap_runningActionsCount = obj1381_onTap_runningActionsCount + 1;

	var selector = "#obj1394";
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
					window.obj1381_onTap_runningActionsCount = window.obj1381_onTap_runningActionsCount - 1;
if (window.obj1381_onTap_runningActionsCount < 0) {
	window.obj1381_onTap_runningActionsCount = 0;
} else if (window.obj1381_onTap_runningActionsCount == 0) {
	obj1381_onTap_actionGroup2();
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
				window.obj1381_onTap_runningActionsCount = window.obj1381_onTap_runningActionsCount - 1;
if (window.obj1381_onTap_runningActionsCount < 0) {
	window.obj1381_onTap_runningActionsCount = 0;
} else if (window.obj1381_onTap_runningActionsCount == 0) {
	obj1381_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1381_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1381_onTap_activeActionGroupIndex = -1;
		$("#obj1381").trigger("obj1381_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1381) {
				console.warn("de-queueing event obj1381." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1381").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1381_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj1369
(function(){
	window.obj1381_onTap_runningActionsCount = obj1381_onTap_runningActionsCount + 1;

	var selector = "#obj1369";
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
					window.obj1381_onTap_runningActionsCount = window.obj1381_onTap_runningActionsCount - 1;
if (window.obj1381_onTap_runningActionsCount < 0) {
	window.obj1381_onTap_runningActionsCount = 0;
} else if (window.obj1381_onTap_runningActionsCount == 0) {
	obj1381_onTap_actionGroup3();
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
				window.obj1381_onTap_runningActionsCount = window.obj1381_onTap_runningActionsCount - 1;
if (window.obj1381_onTap_runningActionsCount < 0) {
	window.obj1381_onTap_runningActionsCount = 0;
} else if (window.obj1381_onTap_runningActionsCount == 0) {
	obj1381_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1381_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1381_onTap_activeActionGroupIndex = -1;
		$("#obj1381").trigger("obj1381_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1381) {
				console.warn("de-queueing event obj1381." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1381").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1381_onTap_activeActionGroupIndex = 3;
	























};
obj1378_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1378_onTap_activeActionGroupIndex = -1;
		$("#obj1378").trigger("obj1378_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1378) {
				console.warn("de-queueing event obj1378." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1378").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1378_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1380();
function goToPage_1380() {
	window.obj1378_onTap_runningActionsCount = obj1378_onTap_runningActionsCount + 1;
	$("#anchor92")[0].click();
	window.obj1378_onTap_runningActionsCount = window.obj1378_onTap_runningActionsCount - 1;
if (window.obj1378_onTap_runningActionsCount < 0) {
	window.obj1378_onTap_runningActionsCount = 0;
} else if (window.obj1378_onTap_runningActionsCount == 0) {
	obj1378_onTap_actionGroup1();
}
}






















};
obj1378_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1378_onTap_activeActionGroupIndex = -1;
		$("#obj1378").trigger("obj1378_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1378) {
				console.warn("de-queueing event obj1378." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1378").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1378_onTap_activeActionGroupIndex = 1;
	























};
obj1375_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1375_onTap_activeActionGroupIndex = -1;
		$("#obj1375").trigger("obj1375_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1375) {
				console.warn("de-queueing event obj1375." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1375").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1375_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1377();
function goToPage_1377() {
	window.obj1375_onTap_runningActionsCount = obj1375_onTap_runningActionsCount + 1;
	$("#anchor93")[0].click();
	window.obj1375_onTap_runningActionsCount = window.obj1375_onTap_runningActionsCount - 1;
if (window.obj1375_onTap_runningActionsCount < 0) {
	window.obj1375_onTap_runningActionsCount = 0;
} else if (window.obj1375_onTap_runningActionsCount == 0) {
	obj1375_onTap_actionGroup1();
}
}






















};
obj1375_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1375_onTap_activeActionGroupIndex = -1;
		$("#obj1375").trigger("obj1375_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1375) {
				console.warn("de-queueing event obj1375." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1375").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1375_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		























/*
 *
 *   obj1354: Event Touch Down
 *
 */
$("#obj1354").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1354_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1354_onTap is still running");
	return;
}
var obj1354_onTap_runningActionsCount = 0;
var obj1354_onTap_loopCount = 0;
obj1354_onTap_actionGroup0();
});










/*
 *
 *   obj1357: Event Touch Down
 *
 */
$("#obj1357").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1357_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1357_onTap is still running");
	return;
}
var obj1357_onTap_runningActionsCount = 0;
var obj1357_onTap_loopCount = 0;
obj1357_onTap_actionGroup0();
});






























/*
 *
 *   obj1363: Event Touch Down
 *
 */
$("#obj1363").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1363_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1363_onTap is still running");
	return;
}
var obj1363_onTap_runningActionsCount = 0;
var obj1363_onTap_loopCount = 0;
obj1363_onTap_actionGroup0();
});










/*
 *
 *   obj1387: Event Touch Down
 *
 */
$("#obj1387").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1387_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1387_onTap is still running");
	return;
}
var obj1387_onTap_runningActionsCount = 0;
var obj1387_onTap_loopCount = 0;
obj1387_onTap_actionGroup0();
});










/*
 *
 *   obj1369: Event Touch Down
 *
 */
$("#obj1369").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1369_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1369_onTap is still running");
	return;
}
var obj1369_onTap_runningActionsCount = 0;
var obj1369_onTap_loopCount = 0;
obj1369_onTap_actionGroup0();
});










/*
 *
 *   obj1381: Event Touch Down
 *
 */
$("#obj1381").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1381_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1381_onTap is still running");
	return;
}
var obj1381_onTap_runningActionsCount = 0;
var obj1381_onTap_loopCount = 0;
obj1381_onTap_actionGroup0();
});










/*
 *
 *   obj1378: Event Touch Down
 *
 */
$("#obj1378").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1378_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1378_onTap is still running");
	return;
}
var obj1378_onTap_runningActionsCount = 0;
var obj1378_onTap_loopCount = 0;
obj1378_onTap_actionGroup0();
});










/*
 *
 *   obj1375: Event Touch Down
 *
 */
$("#obj1375").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1375_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1375_onTap is still running");
	return;
}
var obj1375_onTap_runningActionsCount = 0;
var obj1375_onTap_loopCount = 0;
obj1375_onTap_actionGroup0();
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
	
$("#obj1352").trigger('SCEventShow');
$("#obj1398").trigger('SCEventShow');
$("#obj1354").trigger('SCEventShow');
$("#obj1357").trigger('SCEventShow');
$("#obj1394").trigger('SCEventShow');
$("#obj1360").trigger('SCEventShow');
$("#obj1363").trigger('SCEventShow');
$("#obj1369").trigger('SCEventShow');
$("#obj1378").trigger('SCEventShow');
$("#obj1375").trigger('SCEventShow');
	
});