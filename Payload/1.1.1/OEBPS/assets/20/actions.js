pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 2926;
pubcoder.page.title = pubcoder.page.title || "20";
pubcoder.page.number = pubcoder.page.number || 20;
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
var obj3516_onTap_activeActionGroupIndex = -1;
var obj3516_onTap_runningActionsCount = 0;
var obj3516_onTap_loopCount = 0;
var obj2933_onTap_activeActionGroupIndex = -1;
var obj2933_onTap_runningActionsCount = 0;
var obj2933_onTap_loopCount = 0;
var obj2936_onTap_activeActionGroupIndex = -1;
var obj2936_onTap_runningActionsCount = 0;
var obj2936_onTap_loopCount = 0;
var obj2952_onTap_activeActionGroupIndex = -1;
var obj2952_onTap_runningActionsCount = 0;
var obj2952_onTap_loopCount = 0;
var obj2942_onTap_activeActionGroupIndex = -1;
var obj2942_onTap_runningActionsCount = 0;
var obj2942_onTap_loopCount = 0;
var obj2949_onTap_activeActionGroupIndex = -1;
var obj2949_onTap_runningActionsCount = 0;
var obj2949_onTap_loopCount = 0;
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
		
obj3516_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3516_onTap_activeActionGroupIndex = -1;
		$("#obj3516").trigger("obj3516_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3516) {
				console.warn("de-queueing event obj3516." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3516").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3516_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3521();
function goToPage_3521() {
	window.obj3516_onTap_runningActionsCount = obj3516_onTap_runningActionsCount + 1;
	$("#anchor143")[0].click();
	window.obj3516_onTap_runningActionsCount = window.obj3516_onTap_runningActionsCount - 1;
if (window.obj3516_onTap_runningActionsCount < 0) {
	window.obj3516_onTap_runningActionsCount = 0;
} else if (window.obj3516_onTap_runningActionsCount == 0) {
	obj3516_onTap_actionGroup1();
}
}






















};
obj3516_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3516_onTap_activeActionGroupIndex = -1;
		$("#obj3516").trigger("obj3516_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3516) {
				console.warn("de-queueing event obj3516." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3516").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3516_onTap_activeActionGroupIndex = 1;
	























};
obj2933_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2933_onTap_activeActionGroupIndex = -1;
		$("#obj2933").trigger("obj2933_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2933) {
				console.warn("de-queueing event obj2933." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2933").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2933_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2935();
function goToPage_2935() {
	window.obj2933_onTap_runningActionsCount = obj2933_onTap_runningActionsCount + 1;
	$("#anchor145")[0].click();
	window.obj2933_onTap_runningActionsCount = window.obj2933_onTap_runningActionsCount - 1;
if (window.obj2933_onTap_runningActionsCount < 0) {
	window.obj2933_onTap_runningActionsCount = 0;
} else if (window.obj2933_onTap_runningActionsCount == 0) {
	obj2933_onTap_actionGroup1();
}
}






















};
obj2933_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2933_onTap_activeActionGroupIndex = -1;
		$("#obj2933").trigger("obj2933_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2933) {
				console.warn("de-queueing event obj2933." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2933").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2933_onTap_activeActionGroupIndex = 1;
	























};
obj2936_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2936_onTap_activeActionGroupIndex = -1;
		$("#obj2936").trigger("obj2936_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2936) {
				console.warn("de-queueing event obj2936." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2936").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2936_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2938();
function goToPage_2938() {
	window.obj2936_onTap_runningActionsCount = obj2936_onTap_runningActionsCount + 1;
	$("#anchor146")[0].click();
	window.obj2936_onTap_runningActionsCount = window.obj2936_onTap_runningActionsCount - 1;
if (window.obj2936_onTap_runningActionsCount < 0) {
	window.obj2936_onTap_runningActionsCount = 0;
} else if (window.obj2936_onTap_runningActionsCount == 0) {
	obj2936_onTap_actionGroup1();
}
}






















};
obj2936_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2936_onTap_activeActionGroupIndex = -1;
		$("#obj2936").trigger("obj2936_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2936) {
				console.warn("de-queueing event obj2936." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2936").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2936_onTap_activeActionGroupIndex = 1;
	























};
obj2952_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2952_onTap_activeActionGroupIndex = -1;
		$("#obj2952").trigger("obj2952_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2952) {
				console.warn("de-queueing event obj2952." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2952").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2952_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj3461
(function(){
	window.obj2952_onTap_runningActionsCount = obj2952_onTap_runningActionsCount + 1;

	var selector = "#obj3461";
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
					window.obj2952_onTap_runningActionsCount = window.obj2952_onTap_runningActionsCount - 1;
if (window.obj2952_onTap_runningActionsCount < 0) {
	window.obj2952_onTap_runningActionsCount = 0;
} else if (window.obj2952_onTap_runningActionsCount == 0) {
	obj2952_onTap_actionGroup1();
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
				window.obj2952_onTap_runningActionsCount = window.obj2952_onTap_runningActionsCount - 1;
if (window.obj2952_onTap_runningActionsCount < 0) {
	window.obj2952_onTap_runningActionsCount = 0;
} else if (window.obj2952_onTap_runningActionsCount == 0) {
	obj2952_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj2952_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2952_onTap_activeActionGroupIndex = -1;
		$("#obj2952").trigger("obj2952_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2952) {
				console.warn("de-queueing event obj2952." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2952").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2952_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj3461 
playMovie_2955();
function playMovie_2955() {
	window.obj2952_onTap_runningActionsCount = obj2952_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3461")[0];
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
		    window.obj2952_onTap_runningActionsCount = window.obj2952_onTap_runningActionsCount - 1;
if (window.obj2952_onTap_runningActionsCount < 0) {
	window.obj2952_onTap_runningActionsCount = 0;
} else if (window.obj2952_onTap_runningActionsCount == 0) {
	obj2952_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj2952_onTap_runningActionsCount = window.obj2952_onTap_runningActionsCount - 1;
if (window.obj2952_onTap_runningActionsCount < 0) {
	window.obj2952_onTap_runningActionsCount = 0;
} else if (window.obj2952_onTap_runningActionsCount == 0) {
	obj2952_onTap_actionGroup2();
}
	}
}



















};
obj2952_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2952_onTap_activeActionGroupIndex = -1;
		$("#obj2952").trigger("obj2952_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2952) {
				console.warn("de-queueing event obj2952." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2952").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2952_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj2952 
hide_2956();
function hide_2956() {
	var selector = "#obj2952";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2952_onTap_runningActionsCount = obj2952_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2952_onTap_runningActionsCount = window.obj2952_onTap_runningActionsCount - 1;
if (window.obj2952_onTap_runningActionsCount < 0) {
	window.obj2952_onTap_runningActionsCount = 0;
} else if (window.obj2952_onTap_runningActionsCount == 0) {
	obj2952_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2956(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2952_onTap_runningActionsCount = window.obj2952_onTap_runningActionsCount - 1;
if (window.obj2952_onTap_runningActionsCount < 0) {
	window.obj2952_onTap_runningActionsCount = 0;
} else if (window.obj2952_onTap_runningActionsCount == 0) {
	obj2952_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj2952_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2952_onTap_activeActionGroupIndex = -1;
		$("#obj2952").trigger("obj2952_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2952) {
				console.warn("de-queueing event obj2952." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2952").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2952_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj2942
(function(){
	window.obj2952_onTap_runningActionsCount = obj2952_onTap_runningActionsCount + 1;

	var selector = "#obj2942";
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
					window.obj2952_onTap_runningActionsCount = window.obj2952_onTap_runningActionsCount - 1;
if (window.obj2952_onTap_runningActionsCount < 0) {
	window.obj2952_onTap_runningActionsCount = 0;
} else if (window.obj2952_onTap_runningActionsCount == 0) {
	obj2952_onTap_actionGroup4();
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
				window.obj2952_onTap_runningActionsCount = window.obj2952_onTap_runningActionsCount - 1;
if (window.obj2952_onTap_runningActionsCount < 0) {
	window.obj2952_onTap_runningActionsCount = 0;
} else if (window.obj2952_onTap_runningActionsCount == 0) {
	obj2952_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj2952_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2952_onTap_activeActionGroupIndex = -1;
		$("#obj2952").trigger("obj2952_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2952) {
				console.warn("de-queueing event obj2952." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2952").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2952_onTap_activeActionGroupIndex = 4;
	























};
obj2942_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2942_onTap_activeActionGroupIndex = -1;
		$("#obj2942").trigger("obj2942_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2942) {
				console.warn("de-queueing event obj2942." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2942").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2942_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3461 
hide_2945();
function hide_2945() {
	var selector = "#obj3461";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2942_onTap_runningActionsCount = obj2942_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2942_onTap_runningActionsCount = window.obj2942_onTap_runningActionsCount - 1;
if (window.obj2942_onTap_runningActionsCount < 0) {
	window.obj2942_onTap_runningActionsCount = 0;
} else if (window.obj2942_onTap_runningActionsCount == 0) {
	obj2942_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2945(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2942_onTap_runningActionsCount = window.obj2942_onTap_runningActionsCount - 1;
if (window.obj2942_onTap_runningActionsCount < 0) {
	window.obj2942_onTap_runningActionsCount = 0;
} else if (window.obj2942_onTap_runningActionsCount == 0) {
	obj2942_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj2942 
hide_2946();
function hide_2946() {
	var selector = "#obj2942";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2942_onTap_runningActionsCount = obj2942_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2942_onTap_runningActionsCount = window.obj2942_onTap_runningActionsCount - 1;
if (window.obj2942_onTap_runningActionsCount < 0) {
	window.obj2942_onTap_runningActionsCount = 0;
} else if (window.obj2942_onTap_runningActionsCount == 0) {
	obj2942_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2946(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2942_onTap_runningActionsCount = window.obj2942_onTap_runningActionsCount - 1;
if (window.obj2942_onTap_runningActionsCount < 0) {
	window.obj2942_onTap_runningActionsCount = 0;
} else if (window.obj2942_onTap_runningActionsCount == 0) {
	obj2942_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj2952
(function(){
	window.obj2942_onTap_runningActionsCount = obj2942_onTap_runningActionsCount + 1;

	var selector = "#obj2952";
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
					window.obj2942_onTap_runningActionsCount = window.obj2942_onTap_runningActionsCount - 1;
if (window.obj2942_onTap_runningActionsCount < 0) {
	window.obj2942_onTap_runningActionsCount = 0;
} else if (window.obj2942_onTap_runningActionsCount == 0) {
	obj2942_onTap_actionGroup1();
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
				window.obj2942_onTap_runningActionsCount = window.obj2942_onTap_runningActionsCount - 1;
if (window.obj2942_onTap_runningActionsCount < 0) {
	window.obj2942_onTap_runningActionsCount = 0;
} else if (window.obj2942_onTap_runningActionsCount == 0) {
	obj2942_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj3461 
stopMovie_2944();
function stopMovie_2944() {
	window.obj2942_onTap_runningActionsCount = obj2942_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3461")[0];
	myVideo.pause();
	window.obj2942_onTap_runningActionsCount = window.obj2942_onTap_runningActionsCount - 1;
if (window.obj2942_onTap_runningActionsCount < 0) {
	window.obj2942_onTap_runningActionsCount = 0;
} else if (window.obj2942_onTap_runningActionsCount == 0) {
	obj2942_onTap_actionGroup1();
}
}


















};
obj2942_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2942_onTap_activeActionGroupIndex = -1;
		$("#obj2942").trigger("obj2942_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2942) {
				console.warn("de-queueing event obj2942." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2942").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2942_onTap_activeActionGroupIndex = 1;
	























};
obj2949_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2949_onTap_activeActionGroupIndex = -1;
		$("#obj2949").trigger("obj2949_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2949) {
				console.warn("de-queueing event obj2949." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2949").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2949_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2951();
function goToPage_2951() {
	window.obj2949_onTap_runningActionsCount = obj2949_onTap_runningActionsCount + 1;
	$("#anchor147")[0].click();
	window.obj2949_onTap_runningActionsCount = window.obj2949_onTap_runningActionsCount - 1;
if (window.obj2949_onTap_runningActionsCount < 0) {
	window.obj2949_onTap_runningActionsCount = 0;
} else if (window.obj2949_onTap_runningActionsCount == 0) {
	obj2949_onTap_actionGroup1();
}
}






















};
obj2949_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2949_onTap_activeActionGroupIndex = -1;
		$("#obj2949").trigger("obj2949_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2949) {
				console.warn("de-queueing event obj2949." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2949").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2949_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		



/*
 *
 *   obj3516: Event Touch Down
 *
 */
$("#obj3516").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3516_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3516_onTap is still running");
	return;
}
var obj3516_onTap_runningActionsCount = 0;
var obj3516_onTap_loopCount = 0;
obj3516_onTap_actionGroup0();
});


















































/*
 *
 *   obj2933: Event Touch Down
 *
 */
$("#obj2933").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2933_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2933_onTap is still running");
	return;
}
var obj2933_onTap_runningActionsCount = 0;
var obj2933_onTap_loopCount = 0;
obj2933_onTap_actionGroup0();
});










/*
 *
 *   obj2936: Event Touch Down
 *
 */
$("#obj2936").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2936_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2936_onTap is still running");
	return;
}
var obj2936_onTap_runningActionsCount = 0;
var obj2936_onTap_loopCount = 0;
obj2936_onTap_actionGroup0();
});




















/*
 *
 *   obj2952: Event Touch Down
 *
 */
$("#obj2952").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2952_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2952_onTap is still running");
	return;
}
var obj2952_onTap_runningActionsCount = 0;
var obj2952_onTap_loopCount = 0;
obj2952_onTap_actionGroup0();
});










/*
 *
 *   obj2942: Event Touch Down
 *
 */
$("#obj2942").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2942_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2942_onTap is still running");
	return;
}
var obj2942_onTap_runningActionsCount = 0;
var obj2942_onTap_loopCount = 0;
obj2942_onTap_actionGroup0();
});










/*
 *
 *   obj2949: Event Touch Down
 *
 */
$("#obj2949").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2949_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2949_onTap is still running");
	return;
}
var obj2949_onTap_runningActionsCount = 0;
var obj2949_onTap_loopCount = 0;
obj2949_onTap_actionGroup0();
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
	
$("#obj3516").trigger('SCEventShow');
$("#obj2967").trigger('SCEventShow');
$("#obj3435").trigger('SCEventShow');
$("#obj2931").trigger('SCEventShow');
$("#obj2933").trigger('SCEventShow');
$("#obj2936").trigger('SCEventShow');
$("#obj2939").trigger('SCEventShow');
$("#obj2952").trigger('SCEventShow');
$("#obj2949").trigger('SCEventShow');
	
});