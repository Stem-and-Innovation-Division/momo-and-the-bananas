pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 1296;
pubcoder.page.title = pubcoder.page.title || "11";
pubcoder.page.number = pubcoder.page.number || 11;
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
var obj1302_onTap_activeActionGroupIndex = -1;
var obj1302_onTap_runningActionsCount = 0;
var obj1302_onTap_loopCount = 0;
var obj1305_onTap_activeActionGroupIndex = -1;
var obj1305_onTap_runningActionsCount = 0;
var obj1305_onTap_loopCount = 0;
var obj1311_onTap_activeActionGroupIndex = -1;
var obj1311_onTap_runningActionsCount = 0;
var obj1311_onTap_loopCount = 0;
var obj1317_onTap_activeActionGroupIndex = -1;
var obj1317_onTap_runningActionsCount = 0;
var obj1317_onTap_loopCount = 0;
var obj1329_onTap_activeActionGroupIndex = -1;
var obj1329_onTap_runningActionsCount = 0;
var obj1329_onTap_loopCount = 0;
var obj1335_onTap_activeActionGroupIndex = -1;
var obj1335_onTap_runningActionsCount = 0;
var obj1335_onTap_loopCount = 0;
var obj1326_onTap_activeActionGroupIndex = -1;
var obj1326_onTap_runningActionsCount = 0;
var obj1326_onTap_loopCount = 0;
var obj1323_onTap_activeActionGroupIndex = -1;
var obj1323_onTap_runningActionsCount = 0;
var obj1323_onTap_loopCount = 0;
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
		
obj1302_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1302_onTap_activeActionGroupIndex = -1;
		$("#obj1302").trigger("obj1302_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1302) {
				console.warn("de-queueing event obj1302." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1302").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1302_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1304();
function goToPage_1304() {
	window.obj1302_onTap_runningActionsCount = obj1302_onTap_runningActionsCount + 1;
	$("#anchor84")[0].click();
	window.obj1302_onTap_runningActionsCount = window.obj1302_onTap_runningActionsCount - 1;
if (window.obj1302_onTap_runningActionsCount < 0) {
	window.obj1302_onTap_runningActionsCount = 0;
} else if (window.obj1302_onTap_runningActionsCount == 0) {
	obj1302_onTap_actionGroup1();
}
}






















};
obj1302_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1302_onTap_activeActionGroupIndex = -1;
		$("#obj1302").trigger("obj1302_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1302) {
				console.warn("de-queueing event obj1302." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1302").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1302_onTap_activeActionGroupIndex = 1;
	























};
obj1305_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1305_onTap_activeActionGroupIndex = -1;
		$("#obj1305").trigger("obj1305_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1305) {
				console.warn("de-queueing event obj1305." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1305").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1305_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1307();
function goToPage_1307() {
	window.obj1305_onTap_runningActionsCount = obj1305_onTap_runningActionsCount + 1;
	$("#anchor85")[0].click();
	window.obj1305_onTap_runningActionsCount = window.obj1305_onTap_runningActionsCount - 1;
if (window.obj1305_onTap_runningActionsCount < 0) {
	window.obj1305_onTap_runningActionsCount = 0;
} else if (window.obj1305_onTap_runningActionsCount == 0) {
	obj1305_onTap_actionGroup1();
}
}






















};
obj1305_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1305_onTap_activeActionGroupIndex = -1;
		$("#obj1305").trigger("obj1305_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1305) {
				console.warn("de-queueing event obj1305." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1305").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1305_onTap_activeActionGroupIndex = 1;
	























};
obj1311_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1311_onTap_activeActionGroupIndex = -1;
		$("#obj1311").trigger("obj1311_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1311) {
				console.warn("de-queueing event obj1311." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1311").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1311_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2079
(function(){
	window.obj1311_onTap_runningActionsCount = obj1311_onTap_runningActionsCount + 1;

	var selector = "#obj2079";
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
					window.obj1311_onTap_runningActionsCount = window.obj1311_onTap_runningActionsCount - 1;
if (window.obj1311_onTap_runningActionsCount < 0) {
	window.obj1311_onTap_runningActionsCount = 0;
} else if (window.obj1311_onTap_runningActionsCount == 0) {
	obj1311_onTap_actionGroup1();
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
				window.obj1311_onTap_runningActionsCount = window.obj1311_onTap_runningActionsCount - 1;
if (window.obj1311_onTap_runningActionsCount < 0) {
	window.obj1311_onTap_runningActionsCount = 0;
} else if (window.obj1311_onTap_runningActionsCount == 0) {
	obj1311_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1311_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1311_onTap_activeActionGroupIndex = -1;
		$("#obj1311").trigger("obj1311_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1311) {
				console.warn("de-queueing event obj1311." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1311").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1311_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2079 
playMovie_1314();
function playMovie_1314() {
	window.obj1311_onTap_runningActionsCount = obj1311_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2079")[0];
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
		    window.obj1311_onTap_runningActionsCount = window.obj1311_onTap_runningActionsCount - 1;
if (window.obj1311_onTap_runningActionsCount < 0) {
	window.obj1311_onTap_runningActionsCount = 0;
} else if (window.obj1311_onTap_runningActionsCount == 0) {
	obj1311_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1311_onTap_runningActionsCount = window.obj1311_onTap_runningActionsCount - 1;
if (window.obj1311_onTap_runningActionsCount < 0) {
	window.obj1311_onTap_runningActionsCount = 0;
} else if (window.obj1311_onTap_runningActionsCount == 0) {
	obj1311_onTap_actionGroup2();
}
	}
}



















};
obj1311_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1311_onTap_activeActionGroupIndex = -1;
		$("#obj1311").trigger("obj1311_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1311) {
				console.warn("de-queueing event obj1311." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1311").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1311_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1311 
hide_1315();
function hide_1315() {
	var selector = "#obj1311";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1311_onTap_runningActionsCount = obj1311_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1311_onTap_runningActionsCount = window.obj1311_onTap_runningActionsCount - 1;
if (window.obj1311_onTap_runningActionsCount < 0) {
	window.obj1311_onTap_runningActionsCount = 0;
} else if (window.obj1311_onTap_runningActionsCount == 0) {
	obj1311_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1315(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1311_onTap_runningActionsCount = window.obj1311_onTap_runningActionsCount - 1;
if (window.obj1311_onTap_runningActionsCount < 0) {
	window.obj1311_onTap_runningActionsCount = 0;
} else if (window.obj1311_onTap_runningActionsCount == 0) {
	obj1311_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1311_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1311_onTap_activeActionGroupIndex = -1;
		$("#obj1311").trigger("obj1311_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1311) {
				console.warn("de-queueing event obj1311." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1311").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1311_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1335
(function(){
	window.obj1311_onTap_runningActionsCount = obj1311_onTap_runningActionsCount + 1;

	var selector = "#obj1335";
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
					window.obj1311_onTap_runningActionsCount = window.obj1311_onTap_runningActionsCount - 1;
if (window.obj1311_onTap_runningActionsCount < 0) {
	window.obj1311_onTap_runningActionsCount = 0;
} else if (window.obj1311_onTap_runningActionsCount == 0) {
	obj1311_onTap_actionGroup4();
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
				window.obj1311_onTap_runningActionsCount = window.obj1311_onTap_runningActionsCount - 1;
if (window.obj1311_onTap_runningActionsCount < 0) {
	window.obj1311_onTap_runningActionsCount = 0;
} else if (window.obj1311_onTap_runningActionsCount == 0) {
	obj1311_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1311_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1311_onTap_activeActionGroupIndex = -1;
		$("#obj1311").trigger("obj1311_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1311) {
				console.warn("de-queueing event obj1311." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1311").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1311_onTap_activeActionGroupIndex = 4;
	























};
obj1317_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1317_onTap_activeActionGroupIndex = -1;
		$("#obj1317").trigger("obj1317_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1317) {
				console.warn("de-queueing event obj1317." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1317").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1317_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1342 
hide_1319();
function hide_1319() {
	var selector = "#obj1342";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1317_onTap_runningActionsCount = obj1317_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1317_onTap_runningActionsCount = window.obj1317_onTap_runningActionsCount - 1;
if (window.obj1317_onTap_runningActionsCount < 0) {
	window.obj1317_onTap_runningActionsCount = 0;
} else if (window.obj1317_onTap_runningActionsCount == 0) {
	obj1317_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1319(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1317_onTap_runningActionsCount = window.obj1317_onTap_runningActionsCount - 1;
if (window.obj1317_onTap_runningActionsCount < 0) {
	window.obj1317_onTap_runningActionsCount = 0;
} else if (window.obj1317_onTap_runningActionsCount == 0) {
	obj1317_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1317_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1317_onTap_activeActionGroupIndex = -1;
		$("#obj1317").trigger("obj1317_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1317) {
				console.warn("de-queueing event obj1317." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1317").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1317_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj1342
(function(){
	window.obj1317_onTap_runningActionsCount = obj1317_onTap_runningActionsCount + 1;

	var selector = "#obj1342";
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
					window.obj1317_onTap_runningActionsCount = window.obj1317_onTap_runningActionsCount - 1;
if (window.obj1317_onTap_runningActionsCount < 0) {
	window.obj1317_onTap_runningActionsCount = 0;
} else if (window.obj1317_onTap_runningActionsCount == 0) {
	obj1317_onTap_actionGroup2();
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
				window.obj1317_onTap_runningActionsCount = window.obj1317_onTap_runningActionsCount - 1;
if (window.obj1317_onTap_runningActionsCount < 0) {
	window.obj1317_onTap_runningActionsCount = 0;
} else if (window.obj1317_onTap_runningActionsCount == 0) {
	obj1317_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1317_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1317_onTap_activeActionGroupIndex = -1;
		$("#obj1317").trigger("obj1317_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1317) {
				console.warn("de-queueing event obj1317." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1317").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1317_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj1329
(function(){
	window.obj1317_onTap_runningActionsCount = obj1317_onTap_runningActionsCount + 1;

	var selector = "#obj1329";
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
					window.obj1317_onTap_runningActionsCount = window.obj1317_onTap_runningActionsCount - 1;
if (window.obj1317_onTap_runningActionsCount < 0) {
	window.obj1317_onTap_runningActionsCount = 0;
} else if (window.obj1317_onTap_runningActionsCount == 0) {
	obj1317_onTap_actionGroup3();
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
				window.obj1317_onTap_runningActionsCount = window.obj1317_onTap_runningActionsCount - 1;
if (window.obj1317_onTap_runningActionsCount < 0) {
	window.obj1317_onTap_runningActionsCount = 0;
} else if (window.obj1317_onTap_runningActionsCount == 0) {
	obj1317_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1317_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1317_onTap_activeActionGroupIndex = -1;
		$("#obj1317").trigger("obj1317_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1317) {
				console.warn("de-queueing event obj1317." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1317").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1317_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj1317 
hide_1322();
function hide_1322() {
	var selector = "#obj1317";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1317_onTap_runningActionsCount = obj1317_onTap_runningActionsCount + 1;
	
	var animationType = "fadeOut";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1317_onTap_runningActionsCount = window.obj1317_onTap_runningActionsCount - 1;
if (window.obj1317_onTap_runningActionsCount < 0) {
	window.obj1317_onTap_runningActionsCount = 0;
} else if (window.obj1317_onTap_runningActionsCount == 0) {
	obj1317_onTap_actionGroup4();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1322(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1317_onTap_runningActionsCount = window.obj1317_onTap_runningActionsCount - 1;
if (window.obj1317_onTap_runningActionsCount < 0) {
	window.obj1317_onTap_runningActionsCount = 0;
} else if (window.obj1317_onTap_runningActionsCount == 0) {
	obj1317_onTap_actionGroup4();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1317_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1317_onTap_activeActionGroupIndex = -1;
		$("#obj1317").trigger("obj1317_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1317) {
				console.warn("de-queueing event obj1317." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1317").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1317_onTap_activeActionGroupIndex = 4;
	























};
obj1329_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1329_onTap_activeActionGroupIndex = -1;
		$("#obj1329").trigger("obj1329_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1329) {
				console.warn("de-queueing event obj1329." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1329").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1329_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1342 
hide_1331();
function hide_1331() {
	var selector = "#obj1342";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1329_onTap_runningActionsCount = obj1329_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1329_onTap_runningActionsCount = window.obj1329_onTap_runningActionsCount - 1;
if (window.obj1329_onTap_runningActionsCount < 0) {
	window.obj1329_onTap_runningActionsCount = 0;
} else if (window.obj1329_onTap_runningActionsCount == 0) {
	obj1329_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1331(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1329_onTap_runningActionsCount = window.obj1329_onTap_runningActionsCount - 1;
if (window.obj1329_onTap_runningActionsCount < 0) {
	window.obj1329_onTap_runningActionsCount = 0;
} else if (window.obj1329_onTap_runningActionsCount == 0) {
	obj1329_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1329_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1329_onTap_activeActionGroupIndex = -1;
		$("#obj1329").trigger("obj1329_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1329) {
				console.warn("de-queueing event obj1329." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1329").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1329_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj1329 
hide_1333();
function hide_1333() {
	var selector = "#obj1329";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1329_onTap_runningActionsCount = obj1329_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1329_onTap_runningActionsCount = window.obj1329_onTap_runningActionsCount - 1;
if (window.obj1329_onTap_runningActionsCount < 0) {
	window.obj1329_onTap_runningActionsCount = 0;
} else if (window.obj1329_onTap_runningActionsCount == 0) {
	obj1329_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1333(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1329_onTap_runningActionsCount = window.obj1329_onTap_runningActionsCount - 1;
if (window.obj1329_onTap_runningActionsCount < 0) {
	window.obj1329_onTap_runningActionsCount = 0;
} else if (window.obj1329_onTap_runningActionsCount == 0) {
	obj1329_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1342
(function(){
	window.obj1329_onTap_runningActionsCount = obj1329_onTap_runningActionsCount + 1;

	var selector = "#obj1342";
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
					window.obj1329_onTap_runningActionsCount = window.obj1329_onTap_runningActionsCount - 1;
if (window.obj1329_onTap_runningActionsCount < 0) {
	window.obj1329_onTap_runningActionsCount = 0;
} else if (window.obj1329_onTap_runningActionsCount == 0) {
	obj1329_onTap_actionGroup2();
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
				window.obj1329_onTap_runningActionsCount = window.obj1329_onTap_runningActionsCount - 1;
if (window.obj1329_onTap_runningActionsCount < 0) {
	window.obj1329_onTap_runningActionsCount = 0;
} else if (window.obj1329_onTap_runningActionsCount == 0) {
	obj1329_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1329_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1329_onTap_activeActionGroupIndex = -1;
		$("#obj1329").trigger("obj1329_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1329) {
				console.warn("de-queueing event obj1329." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1329").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1329_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj1317
(function(){
	window.obj1329_onTap_runningActionsCount = obj1329_onTap_runningActionsCount + 1;

	var selector = "#obj1317";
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
					window.obj1329_onTap_runningActionsCount = window.obj1329_onTap_runningActionsCount - 1;
if (window.obj1329_onTap_runningActionsCount < 0) {
	window.obj1329_onTap_runningActionsCount = 0;
} else if (window.obj1329_onTap_runningActionsCount == 0) {
	obj1329_onTap_actionGroup3();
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
				window.obj1329_onTap_runningActionsCount = window.obj1329_onTap_runningActionsCount - 1;
if (window.obj1329_onTap_runningActionsCount < 0) {
	window.obj1329_onTap_runningActionsCount = 0;
} else if (window.obj1329_onTap_runningActionsCount == 0) {
	obj1329_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1329_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1329_onTap_activeActionGroupIndex = -1;
		$("#obj1329").trigger("obj1329_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1329) {
				console.warn("de-queueing event obj1329." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1329").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1329_onTap_activeActionGroupIndex = 3;
	























};
obj1335_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1335_onTap_activeActionGroupIndex = -1;
		$("#obj1335").trigger("obj1335_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1335) {
				console.warn("de-queueing event obj1335." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1335").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1335_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2079 
hide_1338();
function hide_1338() {
	var selector = "#obj2079";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1335_onTap_runningActionsCount = obj1335_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1335_onTap_runningActionsCount = window.obj1335_onTap_runningActionsCount - 1;
if (window.obj1335_onTap_runningActionsCount < 0) {
	window.obj1335_onTap_runningActionsCount = 0;
} else if (window.obj1335_onTap_runningActionsCount == 0) {
	obj1335_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1338(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1335_onTap_runningActionsCount = window.obj1335_onTap_runningActionsCount - 1;
if (window.obj1335_onTap_runningActionsCount < 0) {
	window.obj1335_onTap_runningActionsCount = 0;
} else if (window.obj1335_onTap_runningActionsCount == 0) {
	obj1335_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1335 
hide_1339();
function hide_1339() {
	var selector = "#obj1335";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1335_onTap_runningActionsCount = obj1335_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1335_onTap_runningActionsCount = window.obj1335_onTap_runningActionsCount - 1;
if (window.obj1335_onTap_runningActionsCount < 0) {
	window.obj1335_onTap_runningActionsCount = 0;
} else if (window.obj1335_onTap_runningActionsCount == 0) {
	obj1335_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1339(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1335_onTap_runningActionsCount = window.obj1335_onTap_runningActionsCount - 1;
if (window.obj1335_onTap_runningActionsCount < 0) {
	window.obj1335_onTap_runningActionsCount = 0;
} else if (window.obj1335_onTap_runningActionsCount == 0) {
	obj1335_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1311
(function(){
	window.obj1335_onTap_runningActionsCount = obj1335_onTap_runningActionsCount + 1;

	var selector = "#obj1311";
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
					window.obj1335_onTap_runningActionsCount = window.obj1335_onTap_runningActionsCount - 1;
if (window.obj1335_onTap_runningActionsCount < 0) {
	window.obj1335_onTap_runningActionsCount = 0;
} else if (window.obj1335_onTap_runningActionsCount == 0) {
	obj1335_onTap_actionGroup1();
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
				window.obj1335_onTap_runningActionsCount = window.obj1335_onTap_runningActionsCount - 1;
if (window.obj1335_onTap_runningActionsCount < 0) {
	window.obj1335_onTap_runningActionsCount = 0;
} else if (window.obj1335_onTap_runningActionsCount == 0) {
	obj1335_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2079 
stopMovie_1337();
function stopMovie_1337() {
	window.obj1335_onTap_runningActionsCount = obj1335_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2079")[0];
	myVideo.pause();
	window.obj1335_onTap_runningActionsCount = window.obj1335_onTap_runningActionsCount - 1;
if (window.obj1335_onTap_runningActionsCount < 0) {
	window.obj1335_onTap_runningActionsCount = 0;
} else if (window.obj1335_onTap_runningActionsCount == 0) {
	obj1335_onTap_actionGroup1();
}
}


















};
obj1335_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1335_onTap_activeActionGroupIndex = -1;
		$("#obj1335").trigger("obj1335_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1335) {
				console.warn("de-queueing event obj1335." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1335").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1335_onTap_activeActionGroupIndex = 1;
	























};
obj1326_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1326_onTap_activeActionGroupIndex = -1;
		$("#obj1326").trigger("obj1326_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1326) {
				console.warn("de-queueing event obj1326." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1326").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1326_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1328();
function goToPage_1328() {
	window.obj1326_onTap_runningActionsCount = obj1326_onTap_runningActionsCount + 1;
	$("#anchor86")[0].click();
	window.obj1326_onTap_runningActionsCount = window.obj1326_onTap_runningActionsCount - 1;
if (window.obj1326_onTap_runningActionsCount < 0) {
	window.obj1326_onTap_runningActionsCount = 0;
} else if (window.obj1326_onTap_runningActionsCount == 0) {
	obj1326_onTap_actionGroup1();
}
}






















};
obj1326_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1326_onTap_activeActionGroupIndex = -1;
		$("#obj1326").trigger("obj1326_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1326) {
				console.warn("de-queueing event obj1326." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1326").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1326_onTap_activeActionGroupIndex = 1;
	























};
obj1323_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1323_onTap_activeActionGroupIndex = -1;
		$("#obj1323").trigger("obj1323_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1323) {
				console.warn("de-queueing event obj1323." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1323").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1323_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1325();
function goToPage_1325() {
	window.obj1323_onTap_runningActionsCount = obj1323_onTap_runningActionsCount + 1;
	$("#anchor87")[0].click();
	window.obj1323_onTap_runningActionsCount = window.obj1323_onTap_runningActionsCount - 1;
if (window.obj1323_onTap_runningActionsCount < 0) {
	window.obj1323_onTap_runningActionsCount = 0;
} else if (window.obj1323_onTap_runningActionsCount == 0) {
	obj1323_onTap_actionGroup1();
}
}






















};
obj1323_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1323_onTap_activeActionGroupIndex = -1;
		$("#obj1323").trigger("obj1323_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1323) {
				console.warn("de-queueing event obj1323." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1323").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1323_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

































/*
 *
 *   obj1302: Event Touch Down
 *
 */
$("#obj1302").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1302_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1302_onTap is still running");
	return;
}
var obj1302_onTap_runningActionsCount = 0;
var obj1302_onTap_loopCount = 0;
obj1302_onTap_actionGroup0();
});










/*
 *
 *   obj1305: Event Touch Down
 *
 */
$("#obj1305").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1305_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1305_onTap is still running");
	return;
}
var obj1305_onTap_runningActionsCount = 0;
var obj1305_onTap_loopCount = 0;
obj1305_onTap_actionGroup0();
});






























/*
 *
 *   obj1311: Event Touch Down
 *
 */
$("#obj1311").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1311_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1311_onTap is still running");
	return;
}
var obj1311_onTap_runningActionsCount = 0;
var obj1311_onTap_loopCount = 0;
obj1311_onTap_actionGroup0();
});










/*
 *
 *   obj1317: Event Touch Down
 *
 */
$("#obj1317").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1317_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1317_onTap is still running");
	return;
}
var obj1317_onTap_runningActionsCount = 0;
var obj1317_onTap_loopCount = 0;
obj1317_onTap_actionGroup0();
});










/*
 *
 *   obj1329: Event Touch Down
 *
 */
$("#obj1329").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1329_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1329_onTap is still running");
	return;
}
var obj1329_onTap_runningActionsCount = 0;
var obj1329_onTap_loopCount = 0;
obj1329_onTap_actionGroup0();
});










/*
 *
 *   obj1335: Event Touch Down
 *
 */
$("#obj1335").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1335_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1335_onTap is still running");
	return;
}
var obj1335_onTap_runningActionsCount = 0;
var obj1335_onTap_loopCount = 0;
obj1335_onTap_actionGroup0();
});










/*
 *
 *   obj1326: Event Touch Down
 *
 */
$("#obj1326").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1326_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1326_onTap is still running");
	return;
}
var obj1326_onTap_runningActionsCount = 0;
var obj1326_onTap_loopCount = 0;
obj1326_onTap_actionGroup0();
});










/*
 *
 *   obj1323: Event Touch Down
 *
 */
$("#obj1323").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1323_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1323_onTap is still running");
	return;
}
var obj1323_onTap_runningActionsCount = 0;
var obj1323_onTap_loopCount = 0;
obj1323_onTap_actionGroup0();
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
	
$("#obj1300").trigger('SCEventShow');
$("#obj1346").trigger('SCEventShow');
$("#obj1302").trigger('SCEventShow');
$("#obj1305").trigger('SCEventShow');
$("#obj1342").trigger('SCEventShow');
$("#obj1308").trigger('SCEventShow');
$("#obj1311").trigger('SCEventShow');
$("#obj1317").trigger('SCEventShow');
$("#obj1326").trigger('SCEventShow');
$("#obj1323").trigger('SCEventShow');
	
});