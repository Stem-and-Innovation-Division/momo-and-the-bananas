pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 1452;
pubcoder.page.title = pubcoder.page.title || "14";
pubcoder.page.number = pubcoder.page.number || 14;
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
var obj1458_onTap_activeActionGroupIndex = -1;
var obj1458_onTap_runningActionsCount = 0;
var obj1458_onTap_loopCount = 0;
var obj1461_onTap_activeActionGroupIndex = -1;
var obj1461_onTap_runningActionsCount = 0;
var obj1461_onTap_loopCount = 0;
var obj1467_onTap_activeActionGroupIndex = -1;
var obj1467_onTap_runningActionsCount = 0;
var obj1467_onTap_loopCount = 0;
var obj1491_onTap_activeActionGroupIndex = -1;
var obj1491_onTap_runningActionsCount = 0;
var obj1491_onTap_loopCount = 0;
var obj1473_onTap_activeActionGroupIndex = -1;
var obj1473_onTap_runningActionsCount = 0;
var obj1473_onTap_loopCount = 0;
var obj1485_onTap_activeActionGroupIndex = -1;
var obj1485_onTap_runningActionsCount = 0;
var obj1485_onTap_loopCount = 0;
var obj1482_onTap_activeActionGroupIndex = -1;
var obj1482_onTap_runningActionsCount = 0;
var obj1482_onTap_loopCount = 0;
var obj1479_onTap_activeActionGroupIndex = -1;
var obj1479_onTap_runningActionsCount = 0;
var obj1479_onTap_loopCount = 0;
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
		
obj1458_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1458_onTap_activeActionGroupIndex = -1;
		$("#obj1458").trigger("obj1458_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1458) {
				console.warn("de-queueing event obj1458." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1458").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1458_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1460();
function goToPage_1460() {
	window.obj1458_onTap_runningActionsCount = obj1458_onTap_runningActionsCount + 1;
	$("#anchor105")[0].click();
	window.obj1458_onTap_runningActionsCount = window.obj1458_onTap_runningActionsCount - 1;
if (window.obj1458_onTap_runningActionsCount < 0) {
	window.obj1458_onTap_runningActionsCount = 0;
} else if (window.obj1458_onTap_runningActionsCount == 0) {
	obj1458_onTap_actionGroup1();
}
}






















};
obj1458_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1458_onTap_activeActionGroupIndex = -1;
		$("#obj1458").trigger("obj1458_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1458) {
				console.warn("de-queueing event obj1458." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1458").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1458_onTap_activeActionGroupIndex = 1;
	























};
obj1461_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1461_onTap_activeActionGroupIndex = -1;
		$("#obj1461").trigger("obj1461_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1461) {
				console.warn("de-queueing event obj1461." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1461").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1461_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1463();
function goToPage_1463() {
	window.obj1461_onTap_runningActionsCount = obj1461_onTap_runningActionsCount + 1;
	$("#anchor106")[0].click();
	window.obj1461_onTap_runningActionsCount = window.obj1461_onTap_runningActionsCount - 1;
if (window.obj1461_onTap_runningActionsCount < 0) {
	window.obj1461_onTap_runningActionsCount = 0;
} else if (window.obj1461_onTap_runningActionsCount == 0) {
	obj1461_onTap_actionGroup1();
}
}






















};
obj1461_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1461_onTap_activeActionGroupIndex = -1;
		$("#obj1461").trigger("obj1461_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1461) {
				console.warn("de-queueing event obj1461." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1461").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1461_onTap_activeActionGroupIndex = 1;
	























};
obj1467_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1467_onTap_activeActionGroupIndex = -1;
		$("#obj1467").trigger("obj1467_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1467) {
				console.warn("de-queueing event obj1467." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1467").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1467_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2088
(function(){
	window.obj1467_onTap_runningActionsCount = obj1467_onTap_runningActionsCount + 1;

	var selector = "#obj2088";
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
					window.obj1467_onTap_runningActionsCount = window.obj1467_onTap_runningActionsCount - 1;
if (window.obj1467_onTap_runningActionsCount < 0) {
	window.obj1467_onTap_runningActionsCount = 0;
} else if (window.obj1467_onTap_runningActionsCount == 0) {
	obj1467_onTap_actionGroup1();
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
				window.obj1467_onTap_runningActionsCount = window.obj1467_onTap_runningActionsCount - 1;
if (window.obj1467_onTap_runningActionsCount < 0) {
	window.obj1467_onTap_runningActionsCount = 0;
} else if (window.obj1467_onTap_runningActionsCount == 0) {
	obj1467_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1467_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1467_onTap_activeActionGroupIndex = -1;
		$("#obj1467").trigger("obj1467_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1467) {
				console.warn("de-queueing event obj1467." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1467").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1467_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2088 
playMovie_1470();
function playMovie_1470() {
	window.obj1467_onTap_runningActionsCount = obj1467_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2088")[0];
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
		    window.obj1467_onTap_runningActionsCount = window.obj1467_onTap_runningActionsCount - 1;
if (window.obj1467_onTap_runningActionsCount < 0) {
	window.obj1467_onTap_runningActionsCount = 0;
} else if (window.obj1467_onTap_runningActionsCount == 0) {
	obj1467_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1467_onTap_runningActionsCount = window.obj1467_onTap_runningActionsCount - 1;
if (window.obj1467_onTap_runningActionsCount < 0) {
	window.obj1467_onTap_runningActionsCount = 0;
} else if (window.obj1467_onTap_runningActionsCount == 0) {
	obj1467_onTap_actionGroup2();
}
	}
}



















};
obj1467_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1467_onTap_activeActionGroupIndex = -1;
		$("#obj1467").trigger("obj1467_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1467) {
				console.warn("de-queueing event obj1467." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1467").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1467_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1467 
hide_1471();
function hide_1471() {
	var selector = "#obj1467";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1467_onTap_runningActionsCount = obj1467_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1467_onTap_runningActionsCount = window.obj1467_onTap_runningActionsCount - 1;
if (window.obj1467_onTap_runningActionsCount < 0) {
	window.obj1467_onTap_runningActionsCount = 0;
} else if (window.obj1467_onTap_runningActionsCount == 0) {
	obj1467_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1471(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1467_onTap_runningActionsCount = window.obj1467_onTap_runningActionsCount - 1;
if (window.obj1467_onTap_runningActionsCount < 0) {
	window.obj1467_onTap_runningActionsCount = 0;
} else if (window.obj1467_onTap_runningActionsCount == 0) {
	obj1467_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1467_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1467_onTap_activeActionGroupIndex = -1;
		$("#obj1467").trigger("obj1467_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1467) {
				console.warn("de-queueing event obj1467." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1467").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1467_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1491
(function(){
	window.obj1467_onTap_runningActionsCount = obj1467_onTap_runningActionsCount + 1;

	var selector = "#obj1491";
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
					window.obj1467_onTap_runningActionsCount = window.obj1467_onTap_runningActionsCount - 1;
if (window.obj1467_onTap_runningActionsCount < 0) {
	window.obj1467_onTap_runningActionsCount = 0;
} else if (window.obj1467_onTap_runningActionsCount == 0) {
	obj1467_onTap_actionGroup4();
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
				window.obj1467_onTap_runningActionsCount = window.obj1467_onTap_runningActionsCount - 1;
if (window.obj1467_onTap_runningActionsCount < 0) {
	window.obj1467_onTap_runningActionsCount = 0;
} else if (window.obj1467_onTap_runningActionsCount == 0) {
	obj1467_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1467_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1467_onTap_activeActionGroupIndex = -1;
		$("#obj1467").trigger("obj1467_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1467) {
				console.warn("de-queueing event obj1467." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1467").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1467_onTap_activeActionGroupIndex = 4;
	























};
obj1491_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1491_onTap_activeActionGroupIndex = -1;
		$("#obj1491").trigger("obj1491_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1491) {
				console.warn("de-queueing event obj1491." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1491").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1491_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2088 
hide_1494();
function hide_1494() {
	var selector = "#obj2088";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1491_onTap_runningActionsCount = obj1491_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1491_onTap_runningActionsCount = window.obj1491_onTap_runningActionsCount - 1;
if (window.obj1491_onTap_runningActionsCount < 0) {
	window.obj1491_onTap_runningActionsCount = 0;
} else if (window.obj1491_onTap_runningActionsCount == 0) {
	obj1491_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1494(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1491_onTap_runningActionsCount = window.obj1491_onTap_runningActionsCount - 1;
if (window.obj1491_onTap_runningActionsCount < 0) {
	window.obj1491_onTap_runningActionsCount = 0;
} else if (window.obj1491_onTap_runningActionsCount == 0) {
	obj1491_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1491 
hide_1495();
function hide_1495() {
	var selector = "#obj1491";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1491_onTap_runningActionsCount = obj1491_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1491_onTap_runningActionsCount = window.obj1491_onTap_runningActionsCount - 1;
if (window.obj1491_onTap_runningActionsCount < 0) {
	window.obj1491_onTap_runningActionsCount = 0;
} else if (window.obj1491_onTap_runningActionsCount == 0) {
	obj1491_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1495(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1491_onTap_runningActionsCount = window.obj1491_onTap_runningActionsCount - 1;
if (window.obj1491_onTap_runningActionsCount < 0) {
	window.obj1491_onTap_runningActionsCount = 0;
} else if (window.obj1491_onTap_runningActionsCount == 0) {
	obj1491_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1467
(function(){
	window.obj1491_onTap_runningActionsCount = obj1491_onTap_runningActionsCount + 1;

	var selector = "#obj1467";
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
					window.obj1491_onTap_runningActionsCount = window.obj1491_onTap_runningActionsCount - 1;
if (window.obj1491_onTap_runningActionsCount < 0) {
	window.obj1491_onTap_runningActionsCount = 0;
} else if (window.obj1491_onTap_runningActionsCount == 0) {
	obj1491_onTap_actionGroup1();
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
				window.obj1491_onTap_runningActionsCount = window.obj1491_onTap_runningActionsCount - 1;
if (window.obj1491_onTap_runningActionsCount < 0) {
	window.obj1491_onTap_runningActionsCount = 0;
} else if (window.obj1491_onTap_runningActionsCount == 0) {
	obj1491_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2088 
stopMovie_1493();
function stopMovie_1493() {
	window.obj1491_onTap_runningActionsCount = obj1491_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2088")[0];
	myVideo.pause();
	window.obj1491_onTap_runningActionsCount = window.obj1491_onTap_runningActionsCount - 1;
if (window.obj1491_onTap_runningActionsCount < 0) {
	window.obj1491_onTap_runningActionsCount = 0;
} else if (window.obj1491_onTap_runningActionsCount == 0) {
	obj1491_onTap_actionGroup1();
}
}


















};
obj1491_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1491_onTap_activeActionGroupIndex = -1;
		$("#obj1491").trigger("obj1491_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1491) {
				console.warn("de-queueing event obj1491." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1491").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1491_onTap_activeActionGroupIndex = 1;
	























};
obj1473_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1473_onTap_activeActionGroupIndex = -1;
		$("#obj1473").trigger("obj1473_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1473) {
				console.warn("de-queueing event obj1473." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1473").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1473_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1498 
hide_1475();
function hide_1475() {
	var selector = "#obj1498";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1473_onTap_runningActionsCount = obj1473_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1473_onTap_runningActionsCount = window.obj1473_onTap_runningActionsCount - 1;
if (window.obj1473_onTap_runningActionsCount < 0) {
	window.obj1473_onTap_runningActionsCount = 0;
} else if (window.obj1473_onTap_runningActionsCount == 0) {
	obj1473_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1475(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1473_onTap_runningActionsCount = window.obj1473_onTap_runningActionsCount - 1;
if (window.obj1473_onTap_runningActionsCount < 0) {
	window.obj1473_onTap_runningActionsCount = 0;
} else if (window.obj1473_onTap_runningActionsCount == 0) {
	obj1473_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1473_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1473_onTap_activeActionGroupIndex = -1;
		$("#obj1473").trigger("obj1473_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1473) {
				console.warn("de-queueing event obj1473." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1473").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1473_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj1498
(function(){
	window.obj1473_onTap_runningActionsCount = obj1473_onTap_runningActionsCount + 1;

	var selector = "#obj1498";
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
					window.obj1473_onTap_runningActionsCount = window.obj1473_onTap_runningActionsCount - 1;
if (window.obj1473_onTap_runningActionsCount < 0) {
	window.obj1473_onTap_runningActionsCount = 0;
} else if (window.obj1473_onTap_runningActionsCount == 0) {
	obj1473_onTap_actionGroup2();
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
				window.obj1473_onTap_runningActionsCount = window.obj1473_onTap_runningActionsCount - 1;
if (window.obj1473_onTap_runningActionsCount < 0) {
	window.obj1473_onTap_runningActionsCount = 0;
} else if (window.obj1473_onTap_runningActionsCount == 0) {
	obj1473_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1473_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1473_onTap_activeActionGroupIndex = -1;
		$("#obj1473").trigger("obj1473_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1473) {
				console.warn("de-queueing event obj1473." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1473").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1473_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1473 
hide_1478();
function hide_1478() {
	var selector = "#obj1473";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1473_onTap_runningActionsCount = obj1473_onTap_runningActionsCount + 1;
	
	var animationType = "fadeOut";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1473_onTap_runningActionsCount = window.obj1473_onTap_runningActionsCount - 1;
if (window.obj1473_onTap_runningActionsCount < 0) {
	window.obj1473_onTap_runningActionsCount = 0;
} else if (window.obj1473_onTap_runningActionsCount == 0) {
	obj1473_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1478(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1473_onTap_runningActionsCount = window.obj1473_onTap_runningActionsCount - 1;
if (window.obj1473_onTap_runningActionsCount < 0) {
	window.obj1473_onTap_runningActionsCount = 0;
} else if (window.obj1473_onTap_runningActionsCount == 0) {
	obj1473_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1473_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1473_onTap_activeActionGroupIndex = -1;
		$("#obj1473").trigger("obj1473_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1473) {
				console.warn("de-queueing event obj1473." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1473").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1473_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1485
(function(){
	window.obj1473_onTap_runningActionsCount = obj1473_onTap_runningActionsCount + 1;

	var selector = "#obj1485";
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
					window.obj1473_onTap_runningActionsCount = window.obj1473_onTap_runningActionsCount - 1;
if (window.obj1473_onTap_runningActionsCount < 0) {
	window.obj1473_onTap_runningActionsCount = 0;
} else if (window.obj1473_onTap_runningActionsCount == 0) {
	obj1473_onTap_actionGroup4();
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
				window.obj1473_onTap_runningActionsCount = window.obj1473_onTap_runningActionsCount - 1;
if (window.obj1473_onTap_runningActionsCount < 0) {
	window.obj1473_onTap_runningActionsCount = 0;
} else if (window.obj1473_onTap_runningActionsCount == 0) {
	obj1473_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1473_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1473_onTap_activeActionGroupIndex = -1;
		$("#obj1473").trigger("obj1473_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1473) {
				console.warn("de-queueing event obj1473." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1473").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1473_onTap_activeActionGroupIndex = 4;
	























};
obj1485_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1485_onTap_activeActionGroupIndex = -1;
		$("#obj1485").trigger("obj1485_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1485) {
				console.warn("de-queueing event obj1485." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1485").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1485_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1498 
hide_1487();
function hide_1487() {
	var selector = "#obj1498";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1485_onTap_runningActionsCount = obj1485_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1485_onTap_runningActionsCount = window.obj1485_onTap_runningActionsCount - 1;
if (window.obj1485_onTap_runningActionsCount < 0) {
	window.obj1485_onTap_runningActionsCount = 0;
} else if (window.obj1485_onTap_runningActionsCount == 0) {
	obj1485_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1487(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1485_onTap_runningActionsCount = window.obj1485_onTap_runningActionsCount - 1;
if (window.obj1485_onTap_runningActionsCount < 0) {
	window.obj1485_onTap_runningActionsCount = 0;
} else if (window.obj1485_onTap_runningActionsCount == 0) {
	obj1485_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1485_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1485_onTap_activeActionGroupIndex = -1;
		$("#obj1485").trigger("obj1485_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1485) {
				console.warn("de-queueing event obj1485." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1485").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1485_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj1485 
hide_1489();
function hide_1489() {
	var selector = "#obj1485";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1485_onTap_runningActionsCount = obj1485_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1485_onTap_runningActionsCount = window.obj1485_onTap_runningActionsCount - 1;
if (window.obj1485_onTap_runningActionsCount < 0) {
	window.obj1485_onTap_runningActionsCount = 0;
} else if (window.obj1485_onTap_runningActionsCount == 0) {
	obj1485_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1489(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1485_onTap_runningActionsCount = window.obj1485_onTap_runningActionsCount - 1;
if (window.obj1485_onTap_runningActionsCount < 0) {
	window.obj1485_onTap_runningActionsCount = 0;
} else if (window.obj1485_onTap_runningActionsCount == 0) {
	obj1485_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1498
(function(){
	window.obj1485_onTap_runningActionsCount = obj1485_onTap_runningActionsCount + 1;

	var selector = "#obj1498";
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
					window.obj1485_onTap_runningActionsCount = window.obj1485_onTap_runningActionsCount - 1;
if (window.obj1485_onTap_runningActionsCount < 0) {
	window.obj1485_onTap_runningActionsCount = 0;
} else if (window.obj1485_onTap_runningActionsCount == 0) {
	obj1485_onTap_actionGroup2();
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
				window.obj1485_onTap_runningActionsCount = window.obj1485_onTap_runningActionsCount - 1;
if (window.obj1485_onTap_runningActionsCount < 0) {
	window.obj1485_onTap_runningActionsCount = 0;
} else if (window.obj1485_onTap_runningActionsCount == 0) {
	obj1485_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1485_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1485_onTap_activeActionGroupIndex = -1;
		$("#obj1485").trigger("obj1485_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1485) {
				console.warn("de-queueing event obj1485." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1485").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1485_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj1473
(function(){
	window.obj1485_onTap_runningActionsCount = obj1485_onTap_runningActionsCount + 1;

	var selector = "#obj1473";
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
					window.obj1485_onTap_runningActionsCount = window.obj1485_onTap_runningActionsCount - 1;
if (window.obj1485_onTap_runningActionsCount < 0) {
	window.obj1485_onTap_runningActionsCount = 0;
} else if (window.obj1485_onTap_runningActionsCount == 0) {
	obj1485_onTap_actionGroup3();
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
				window.obj1485_onTap_runningActionsCount = window.obj1485_onTap_runningActionsCount - 1;
if (window.obj1485_onTap_runningActionsCount < 0) {
	window.obj1485_onTap_runningActionsCount = 0;
} else if (window.obj1485_onTap_runningActionsCount == 0) {
	obj1485_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1485_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1485_onTap_activeActionGroupIndex = -1;
		$("#obj1485").trigger("obj1485_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1485) {
				console.warn("de-queueing event obj1485." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1485").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1485_onTap_activeActionGroupIndex = 3;
	























};
obj1482_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1482_onTap_activeActionGroupIndex = -1;
		$("#obj1482").trigger("obj1482_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1482) {
				console.warn("de-queueing event obj1482." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1482").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1482_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1484();
function goToPage_1484() {
	window.obj1482_onTap_runningActionsCount = obj1482_onTap_runningActionsCount + 1;
	$("#anchor107")[0].click();
	window.obj1482_onTap_runningActionsCount = window.obj1482_onTap_runningActionsCount - 1;
if (window.obj1482_onTap_runningActionsCount < 0) {
	window.obj1482_onTap_runningActionsCount = 0;
} else if (window.obj1482_onTap_runningActionsCount == 0) {
	obj1482_onTap_actionGroup1();
}
}






















};
obj1482_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1482_onTap_activeActionGroupIndex = -1;
		$("#obj1482").trigger("obj1482_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1482) {
				console.warn("de-queueing event obj1482." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1482").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1482_onTap_activeActionGroupIndex = 1;
	























};
obj1479_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1479_onTap_activeActionGroupIndex = -1;
		$("#obj1479").trigger("obj1479_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1479) {
				console.warn("de-queueing event obj1479." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1479").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1479_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1481();
function goToPage_1481() {
	window.obj1479_onTap_runningActionsCount = obj1479_onTap_runningActionsCount + 1;
	$("#anchor108")[0].click();
	window.obj1479_onTap_runningActionsCount = window.obj1479_onTap_runningActionsCount - 1;
if (window.obj1479_onTap_runningActionsCount < 0) {
	window.obj1479_onTap_runningActionsCount = 0;
} else if (window.obj1479_onTap_runningActionsCount == 0) {
	obj1479_onTap_actionGroup1();
}
}






















};
obj1479_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1479_onTap_activeActionGroupIndex = -1;
		$("#obj1479").trigger("obj1479_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1479) {
				console.warn("de-queueing event obj1479." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1479").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1479_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

































/*
 *
 *   obj1458: Event Touch Down
 *
 */
$("#obj1458").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1458_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1458_onTap is still running");
	return;
}
var obj1458_onTap_runningActionsCount = 0;
var obj1458_onTap_loopCount = 0;
obj1458_onTap_actionGroup0();
});










/*
 *
 *   obj1461: Event Touch Down
 *
 */
$("#obj1461").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1461_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1461_onTap is still running");
	return;
}
var obj1461_onTap_runningActionsCount = 0;
var obj1461_onTap_loopCount = 0;
obj1461_onTap_actionGroup0();
});






























/*
 *
 *   obj1467: Event Touch Down
 *
 */
$("#obj1467").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1467_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1467_onTap is still running");
	return;
}
var obj1467_onTap_runningActionsCount = 0;
var obj1467_onTap_loopCount = 0;
obj1467_onTap_actionGroup0();
});










/*
 *
 *   obj1491: Event Touch Down
 *
 */
$("#obj1491").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1491_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1491_onTap is still running");
	return;
}
var obj1491_onTap_runningActionsCount = 0;
var obj1491_onTap_loopCount = 0;
obj1491_onTap_actionGroup0();
});










/*
 *
 *   obj1473: Event Touch Down
 *
 */
$("#obj1473").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1473_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1473_onTap is still running");
	return;
}
var obj1473_onTap_runningActionsCount = 0;
var obj1473_onTap_loopCount = 0;
obj1473_onTap_actionGroup0();
});










/*
 *
 *   obj1485: Event Touch Down
 *
 */
$("#obj1485").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1485_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1485_onTap is still running");
	return;
}
var obj1485_onTap_runningActionsCount = 0;
var obj1485_onTap_loopCount = 0;
obj1485_onTap_actionGroup0();
});










/*
 *
 *   obj1482: Event Touch Down
 *
 */
$("#obj1482").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1482_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1482_onTap is still running");
	return;
}
var obj1482_onTap_runningActionsCount = 0;
var obj1482_onTap_loopCount = 0;
obj1482_onTap_actionGroup0();
});










/*
 *
 *   obj1479: Event Touch Down
 *
 */
$("#obj1479").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1479_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1479_onTap is still running");
	return;
}
var obj1479_onTap_runningActionsCount = 0;
var obj1479_onTap_loopCount = 0;
obj1479_onTap_actionGroup0();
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
	
$("#obj1456").trigger('SCEventShow');
$("#obj1502").trigger('SCEventShow');
$("#obj1458").trigger('SCEventShow');
$("#obj1461").trigger('SCEventShow');
$("#obj1498").trigger('SCEventShow');
$("#obj1464").trigger('SCEventShow');
$("#obj1467").trigger('SCEventShow');
$("#obj1473").trigger('SCEventShow');
$("#obj1482").trigger('SCEventShow');
$("#obj1479").trigger('SCEventShow');
	
});