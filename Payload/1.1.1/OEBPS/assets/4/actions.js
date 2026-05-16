pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 871;
pubcoder.page.title = pubcoder.page.title || "4";
pubcoder.page.number = pubcoder.page.number || 4;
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
var obj877_onTap_activeActionGroupIndex = -1;
var obj877_onTap_runningActionsCount = 0;
var obj877_onTap_loopCount = 0;
var obj880_onTap_activeActionGroupIndex = -1;
var obj880_onTap_runningActionsCount = 0;
var obj880_onTap_loopCount = 0;
var obj910_onTap_activeActionGroupIndex = -1;
var obj910_onTap_runningActionsCount = 0;
var obj910_onTap_loopCount = 0;
var obj886_onTap_activeActionGroupIndex = -1;
var obj886_onTap_runningActionsCount = 0;
var obj886_onTap_loopCount = 0;
var obj904_onTap_activeActionGroupIndex = -1;
var obj904_onTap_runningActionsCount = 0;
var obj904_onTap_loopCount = 0;
var obj892_onTap_activeActionGroupIndex = -1;
var obj892_onTap_runningActionsCount = 0;
var obj892_onTap_loopCount = 0;
var obj898_onTap_activeActionGroupIndex = -1;
var obj898_onTap_runningActionsCount = 0;
var obj898_onTap_loopCount = 0;
var obj901_onTap_activeActionGroupIndex = -1;
var obj901_onTap_runningActionsCount = 0;
var obj901_onTap_loopCount = 0;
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
		
obj877_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj877_onTap_activeActionGroupIndex = -1;
		$("#obj877").trigger("obj877_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 877) {
				console.warn("de-queueing event obj877." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj877").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj877_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_879();
function goToPage_879() {
	window.obj877_onTap_runningActionsCount = obj877_onTap_runningActionsCount + 1;
	$("#anchor34")[0].click();
	window.obj877_onTap_runningActionsCount = window.obj877_onTap_runningActionsCount - 1;
if (window.obj877_onTap_runningActionsCount < 0) {
	window.obj877_onTap_runningActionsCount = 0;
} else if (window.obj877_onTap_runningActionsCount == 0) {
	obj877_onTap_actionGroup1();
}
}






















};
obj877_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj877_onTap_activeActionGroupIndex = -1;
		$("#obj877").trigger("obj877_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 877) {
				console.warn("de-queueing event obj877." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj877").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj877_onTap_activeActionGroupIndex = 1;
	























};
obj880_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj880_onTap_activeActionGroupIndex = -1;
		$("#obj880").trigger("obj880_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 880) {
				console.warn("de-queueing event obj880." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj880").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj880_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_882();
function goToPage_882() {
	window.obj880_onTap_runningActionsCount = obj880_onTap_runningActionsCount + 1;
	$("#anchor35")[0].click();
	window.obj880_onTap_runningActionsCount = window.obj880_onTap_runningActionsCount - 1;
if (window.obj880_onTap_runningActionsCount < 0) {
	window.obj880_onTap_runningActionsCount = 0;
} else if (window.obj880_onTap_runningActionsCount == 0) {
	obj880_onTap_actionGroup1();
}
}






















};
obj880_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj880_onTap_activeActionGroupIndex = -1;
		$("#obj880").trigger("obj880_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 880) {
				console.warn("de-queueing event obj880." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj880").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj880_onTap_activeActionGroupIndex = 1;
	























};
obj910_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj910_onTap_activeActionGroupIndex = -1;
		$("#obj910").trigger("obj910_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 910) {
				console.warn("de-queueing event obj910." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj910").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj910_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2109 
hide_913();
function hide_913() {
	var selector = "#obj2109";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj910_onTap_runningActionsCount = obj910_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj910_onTap_runningActionsCount = window.obj910_onTap_runningActionsCount - 1;
if (window.obj910_onTap_runningActionsCount < 0) {
	window.obj910_onTap_runningActionsCount = 0;
} else if (window.obj910_onTap_runningActionsCount == 0) {
	obj910_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_913(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj910_onTap_runningActionsCount = window.obj910_onTap_runningActionsCount - 1;
if (window.obj910_onTap_runningActionsCount < 0) {
	window.obj910_onTap_runningActionsCount = 0;
} else if (window.obj910_onTap_runningActionsCount == 0) {
	obj910_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj910 
hide_914();
function hide_914() {
	var selector = "#obj910";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj910_onTap_runningActionsCount = obj910_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj910_onTap_runningActionsCount = window.obj910_onTap_runningActionsCount - 1;
if (window.obj910_onTap_runningActionsCount < 0) {
	window.obj910_onTap_runningActionsCount = 0;
} else if (window.obj910_onTap_runningActionsCount == 0) {
	obj910_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_914(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj910_onTap_runningActionsCount = window.obj910_onTap_runningActionsCount - 1;
if (window.obj910_onTap_runningActionsCount < 0) {
	window.obj910_onTap_runningActionsCount = 0;
} else if (window.obj910_onTap_runningActionsCount == 0) {
	obj910_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj886
(function(){
	window.obj910_onTap_runningActionsCount = obj910_onTap_runningActionsCount + 1;

	var selector = "#obj886";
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
					window.obj910_onTap_runningActionsCount = window.obj910_onTap_runningActionsCount - 1;
if (window.obj910_onTap_runningActionsCount < 0) {
	window.obj910_onTap_runningActionsCount = 0;
} else if (window.obj910_onTap_runningActionsCount == 0) {
	obj910_onTap_actionGroup1();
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
				window.obj910_onTap_runningActionsCount = window.obj910_onTap_runningActionsCount - 1;
if (window.obj910_onTap_runningActionsCount < 0) {
	window.obj910_onTap_runningActionsCount = 0;
} else if (window.obj910_onTap_runningActionsCount == 0) {
	obj910_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2109 
stopMovie_912();
function stopMovie_912() {
	window.obj910_onTap_runningActionsCount = obj910_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2109")[0];
	myVideo.pause();
	window.obj910_onTap_runningActionsCount = window.obj910_onTap_runningActionsCount - 1;
if (window.obj910_onTap_runningActionsCount < 0) {
	window.obj910_onTap_runningActionsCount = 0;
} else if (window.obj910_onTap_runningActionsCount == 0) {
	obj910_onTap_actionGroup1();
}
}


















};
obj910_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj910_onTap_activeActionGroupIndex = -1;
		$("#obj910").trigger("obj910_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 910) {
				console.warn("de-queueing event obj910." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj910").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj910_onTap_activeActionGroupIndex = 1;
	























};
obj886_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj886_onTap_activeActionGroupIndex = -1;
		$("#obj886").trigger("obj886_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 886) {
				console.warn("de-queueing event obj886." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj886").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj886_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2109
(function(){
	window.obj886_onTap_runningActionsCount = obj886_onTap_runningActionsCount + 1;

	var selector = "#obj2109";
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
					window.obj886_onTap_runningActionsCount = window.obj886_onTap_runningActionsCount - 1;
if (window.obj886_onTap_runningActionsCount < 0) {
	window.obj886_onTap_runningActionsCount = 0;
} else if (window.obj886_onTap_runningActionsCount == 0) {
	obj886_onTap_actionGroup1();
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
				window.obj886_onTap_runningActionsCount = window.obj886_onTap_runningActionsCount - 1;
if (window.obj886_onTap_runningActionsCount < 0) {
	window.obj886_onTap_runningActionsCount = 0;
} else if (window.obj886_onTap_runningActionsCount == 0) {
	obj886_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj886_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj886_onTap_activeActionGroupIndex = -1;
		$("#obj886").trigger("obj886_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 886) {
				console.warn("de-queueing event obj886." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj886").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj886_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2109 
playMovie_889();
function playMovie_889() {
	window.obj886_onTap_runningActionsCount = obj886_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2109")[0];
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
		    window.obj886_onTap_runningActionsCount = window.obj886_onTap_runningActionsCount - 1;
if (window.obj886_onTap_runningActionsCount < 0) {
	window.obj886_onTap_runningActionsCount = 0;
} else if (window.obj886_onTap_runningActionsCount == 0) {
	obj886_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj886_onTap_runningActionsCount = window.obj886_onTap_runningActionsCount - 1;
if (window.obj886_onTap_runningActionsCount < 0) {
	window.obj886_onTap_runningActionsCount = 0;
} else if (window.obj886_onTap_runningActionsCount == 0) {
	obj886_onTap_actionGroup2();
}
	}
}



















};
obj886_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj886_onTap_activeActionGroupIndex = -1;
		$("#obj886").trigger("obj886_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 886) {
				console.warn("de-queueing event obj886." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj886").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj886_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj886 
hide_890();
function hide_890() {
	var selector = "#obj886";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj886_onTap_runningActionsCount = obj886_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj886_onTap_runningActionsCount = window.obj886_onTap_runningActionsCount - 1;
if (window.obj886_onTap_runningActionsCount < 0) {
	window.obj886_onTap_runningActionsCount = 0;
} else if (window.obj886_onTap_runningActionsCount == 0) {
	obj886_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_890(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj886_onTap_runningActionsCount = window.obj886_onTap_runningActionsCount - 1;
if (window.obj886_onTap_runningActionsCount < 0) {
	window.obj886_onTap_runningActionsCount = 0;
} else if (window.obj886_onTap_runningActionsCount == 0) {
	obj886_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj886_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj886_onTap_activeActionGroupIndex = -1;
		$("#obj886").trigger("obj886_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 886) {
				console.warn("de-queueing event obj886." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj886").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj886_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj910
(function(){
	window.obj886_onTap_runningActionsCount = obj886_onTap_runningActionsCount + 1;

	var selector = "#obj910";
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
					window.obj886_onTap_runningActionsCount = window.obj886_onTap_runningActionsCount - 1;
if (window.obj886_onTap_runningActionsCount < 0) {
	window.obj886_onTap_runningActionsCount = 0;
} else if (window.obj886_onTap_runningActionsCount == 0) {
	obj886_onTap_actionGroup4();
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
				window.obj886_onTap_runningActionsCount = window.obj886_onTap_runningActionsCount - 1;
if (window.obj886_onTap_runningActionsCount < 0) {
	window.obj886_onTap_runningActionsCount = 0;
} else if (window.obj886_onTap_runningActionsCount == 0) {
	obj886_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj886_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj886_onTap_activeActionGroupIndex = -1;
		$("#obj886").trigger("obj886_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 886) {
				console.warn("de-queueing event obj886." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj886").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj886_onTap_activeActionGroupIndex = 4;
	























};
obj904_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj904_onTap_activeActionGroupIndex = -1;
		$("#obj904").trigger("obj904_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 904) {
				console.warn("de-queueing event obj904." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj904").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj904_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj923 
hide_906();
function hide_906() {
	var selector = "#obj923";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj904_onTap_runningActionsCount = obj904_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj904_onTap_runningActionsCount = window.obj904_onTap_runningActionsCount - 1;
if (window.obj904_onTap_runningActionsCount < 0) {
	window.obj904_onTap_runningActionsCount = 0;
} else if (window.obj904_onTap_runningActionsCount == 0) {
	obj904_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_906(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj904_onTap_runningActionsCount = window.obj904_onTap_runningActionsCount - 1;
if (window.obj904_onTap_runningActionsCount < 0) {
	window.obj904_onTap_runningActionsCount = 0;
} else if (window.obj904_onTap_runningActionsCount == 0) {
	obj904_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj904_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj904_onTap_activeActionGroupIndex = -1;
		$("#obj904").trigger("obj904_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 904) {
				console.warn("de-queueing event obj904." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj904").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj904_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj904 
hide_908();
function hide_908() {
	var selector = "#obj904";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj904_onTap_runningActionsCount = obj904_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj904_onTap_runningActionsCount = window.obj904_onTap_runningActionsCount - 1;
if (window.obj904_onTap_runningActionsCount < 0) {
	window.obj904_onTap_runningActionsCount = 0;
} else if (window.obj904_onTap_runningActionsCount == 0) {
	obj904_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_908(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj904_onTap_runningActionsCount = window.obj904_onTap_runningActionsCount - 1;
if (window.obj904_onTap_runningActionsCount < 0) {
	window.obj904_onTap_runningActionsCount = 0;
} else if (window.obj904_onTap_runningActionsCount == 0) {
	obj904_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj923
(function(){
	window.obj904_onTap_runningActionsCount = obj904_onTap_runningActionsCount + 1;

	var selector = "#obj923";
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
					window.obj904_onTap_runningActionsCount = window.obj904_onTap_runningActionsCount - 1;
if (window.obj904_onTap_runningActionsCount < 0) {
	window.obj904_onTap_runningActionsCount = 0;
} else if (window.obj904_onTap_runningActionsCount == 0) {
	obj904_onTap_actionGroup2();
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
				window.obj904_onTap_runningActionsCount = window.obj904_onTap_runningActionsCount - 1;
if (window.obj904_onTap_runningActionsCount < 0) {
	window.obj904_onTap_runningActionsCount = 0;
} else if (window.obj904_onTap_runningActionsCount == 0) {
	obj904_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj904_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj904_onTap_activeActionGroupIndex = -1;
		$("#obj904").trigger("obj904_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 904) {
				console.warn("de-queueing event obj904." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj904").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj904_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj892
(function(){
	window.obj904_onTap_runningActionsCount = obj904_onTap_runningActionsCount + 1;

	var selector = "#obj892";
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
					window.obj904_onTap_runningActionsCount = window.obj904_onTap_runningActionsCount - 1;
if (window.obj904_onTap_runningActionsCount < 0) {
	window.obj904_onTap_runningActionsCount = 0;
} else if (window.obj904_onTap_runningActionsCount == 0) {
	obj904_onTap_actionGroup3();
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
				window.obj904_onTap_runningActionsCount = window.obj904_onTap_runningActionsCount - 1;
if (window.obj904_onTap_runningActionsCount < 0) {
	window.obj904_onTap_runningActionsCount = 0;
} else if (window.obj904_onTap_runningActionsCount == 0) {
	obj904_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj904_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj904_onTap_activeActionGroupIndex = -1;
		$("#obj904").trigger("obj904_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 904) {
				console.warn("de-queueing event obj904." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj904").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj904_onTap_activeActionGroupIndex = 3;
	























};
obj892_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj892_onTap_activeActionGroupIndex = -1;
		$("#obj892").trigger("obj892_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 892) {
				console.warn("de-queueing event obj892." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj892").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj892_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj923 
hide_894();
function hide_894() {
	var selector = "#obj923";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj892_onTap_runningActionsCount = obj892_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj892_onTap_runningActionsCount = window.obj892_onTap_runningActionsCount - 1;
if (window.obj892_onTap_runningActionsCount < 0) {
	window.obj892_onTap_runningActionsCount = 0;
} else if (window.obj892_onTap_runningActionsCount == 0) {
	obj892_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_894(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj892_onTap_runningActionsCount = window.obj892_onTap_runningActionsCount - 1;
if (window.obj892_onTap_runningActionsCount < 0) {
	window.obj892_onTap_runningActionsCount = 0;
} else if (window.obj892_onTap_runningActionsCount == 0) {
	obj892_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj892_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj892_onTap_activeActionGroupIndex = -1;
		$("#obj892").trigger("obj892_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 892) {
				console.warn("de-queueing event obj892." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj892").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj892_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj923
(function(){
	window.obj892_onTap_runningActionsCount = obj892_onTap_runningActionsCount + 1;

	var selector = "#obj923";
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
					window.obj892_onTap_runningActionsCount = window.obj892_onTap_runningActionsCount - 1;
if (window.obj892_onTap_runningActionsCount < 0) {
	window.obj892_onTap_runningActionsCount = 0;
} else if (window.obj892_onTap_runningActionsCount == 0) {
	obj892_onTap_actionGroup2();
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
				window.obj892_onTap_runningActionsCount = window.obj892_onTap_runningActionsCount - 1;
if (window.obj892_onTap_runningActionsCount < 0) {
	window.obj892_onTap_runningActionsCount = 0;
} else if (window.obj892_onTap_runningActionsCount == 0) {
	obj892_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj892_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj892_onTap_activeActionGroupIndex = -1;
		$("#obj892").trigger("obj892_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 892) {
				console.warn("de-queueing event obj892." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj892").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj892_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj904
(function(){
	window.obj892_onTap_runningActionsCount = obj892_onTap_runningActionsCount + 1;

	var selector = "#obj904";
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
					window.obj892_onTap_runningActionsCount = window.obj892_onTap_runningActionsCount - 1;
if (window.obj892_onTap_runningActionsCount < 0) {
	window.obj892_onTap_runningActionsCount = 0;
} else if (window.obj892_onTap_runningActionsCount == 0) {
	obj892_onTap_actionGroup3();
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
				window.obj892_onTap_runningActionsCount = window.obj892_onTap_runningActionsCount - 1;
if (window.obj892_onTap_runningActionsCount < 0) {
	window.obj892_onTap_runningActionsCount = 0;
} else if (window.obj892_onTap_runningActionsCount == 0) {
	obj892_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj892_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj892_onTap_activeActionGroupIndex = -1;
		$("#obj892").trigger("obj892_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 892) {
				console.warn("de-queueing event obj892." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj892").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj892_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj892 
hide_897();
function hide_897() {
	var selector = "#obj892";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj892_onTap_runningActionsCount = obj892_onTap_runningActionsCount + 1;
	
	var animationType = "fadeOut";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj892_onTap_runningActionsCount = window.obj892_onTap_runningActionsCount - 1;
if (window.obj892_onTap_runningActionsCount < 0) {
	window.obj892_onTap_runningActionsCount = 0;
} else if (window.obj892_onTap_runningActionsCount == 0) {
	obj892_onTap_actionGroup4();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_897(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj892_onTap_runningActionsCount = window.obj892_onTap_runningActionsCount - 1;
if (window.obj892_onTap_runningActionsCount < 0) {
	window.obj892_onTap_runningActionsCount = 0;
} else if (window.obj892_onTap_runningActionsCount == 0) {
	obj892_onTap_actionGroup4();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj892_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj892_onTap_activeActionGroupIndex = -1;
		$("#obj892").trigger("obj892_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 892) {
				console.warn("de-queueing event obj892." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj892").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj892_onTap_activeActionGroupIndex = 4;
	























};
obj898_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj898_onTap_activeActionGroupIndex = -1;
		$("#obj898").trigger("obj898_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 898) {
				console.warn("de-queueing event obj898." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj898").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj898_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_900();
function goToPage_900() {
	window.obj898_onTap_runningActionsCount = obj898_onTap_runningActionsCount + 1;
	$("#anchor36")[0].click();
	window.obj898_onTap_runningActionsCount = window.obj898_onTap_runningActionsCount - 1;
if (window.obj898_onTap_runningActionsCount < 0) {
	window.obj898_onTap_runningActionsCount = 0;
} else if (window.obj898_onTap_runningActionsCount == 0) {
	obj898_onTap_actionGroup1();
}
}






















};
obj898_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj898_onTap_activeActionGroupIndex = -1;
		$("#obj898").trigger("obj898_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 898) {
				console.warn("de-queueing event obj898." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj898").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj898_onTap_activeActionGroupIndex = 1;
	























};
obj901_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj901_onTap_activeActionGroupIndex = -1;
		$("#obj901").trigger("obj901_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 901) {
				console.warn("de-queueing event obj901." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj901").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj901_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_903();
function goToPage_903() {
	window.obj901_onTap_runningActionsCount = obj901_onTap_runningActionsCount + 1;
	$("#anchor37")[0].click();
	window.obj901_onTap_runningActionsCount = window.obj901_onTap_runningActionsCount - 1;
if (window.obj901_onTap_runningActionsCount < 0) {
	window.obj901_onTap_runningActionsCount = 0;
} else if (window.obj901_onTap_runningActionsCount == 0) {
	obj901_onTap_actionGroup1();
}
}






















};
obj901_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj901_onTap_activeActionGroupIndex = -1;
		$("#obj901").trigger("obj901_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 901) {
				console.warn("de-queueing event obj901." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj901").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj901_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		























/*
 *
 *   obj877: Event Touch Down
 *
 */
$("#obj877").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj877_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj877_onTap is still running");
	return;
}
var obj877_onTap_runningActionsCount = 0;
var obj877_onTap_loopCount = 0;
obj877_onTap_actionGroup0();
});










/*
 *
 *   obj880: Event Touch Down
 *
 */
$("#obj880").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj880_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj880_onTap is still running");
	return;
}
var obj880_onTap_runningActionsCount = 0;
var obj880_onTap_loopCount = 0;
obj880_onTap_actionGroup0();
});






























/*
 *
 *   obj910: Event Touch Down
 *
 */
$("#obj910").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj910_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj910_onTap is still running");
	return;
}
var obj910_onTap_runningActionsCount = 0;
var obj910_onTap_loopCount = 0;
obj910_onTap_actionGroup0();
});










/*
 *
 *   obj886: Event Touch Down
 *
 */
$("#obj886").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj886_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj886_onTap is still running");
	return;
}
var obj886_onTap_runningActionsCount = 0;
var obj886_onTap_loopCount = 0;
obj886_onTap_actionGroup0();
});










/*
 *
 *   obj904: Event Touch Down
 *
 */
$("#obj904").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj904_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj904_onTap is still running");
	return;
}
var obj904_onTap_runningActionsCount = 0;
var obj904_onTap_loopCount = 0;
obj904_onTap_actionGroup0();
});










/*
 *
 *   obj892: Event Touch Down
 *
 */
$("#obj892").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj892_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj892_onTap is still running");
	return;
}
var obj892_onTap_runningActionsCount = 0;
var obj892_onTap_loopCount = 0;
obj892_onTap_actionGroup0();
});










/*
 *
 *   obj898: Event Touch Down
 *
 */
$("#obj898").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj898_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj898_onTap is still running");
	return;
}
var obj898_onTap_runningActionsCount = 0;
var obj898_onTap_loopCount = 0;
obj898_onTap_actionGroup0();
});










/*
 *
 *   obj901: Event Touch Down
 *
 */
$("#obj901").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj901_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj901_onTap is still running");
	return;
}
var obj901_onTap_runningActionsCount = 0;
var obj901_onTap_loopCount = 0;
obj901_onTap_actionGroup0();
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
	
$("#obj875").trigger('SCEventShow');
$("#obj1035").trigger('SCEventShow');
$("#obj877").trigger('SCEventShow');
$("#obj880").trigger('SCEventShow');
$("#obj923").trigger('SCEventShow');
$("#obj883").trigger('SCEventShow');
$("#obj886").trigger('SCEventShow');
$("#obj892").trigger('SCEventShow');
$("#obj898").trigger('SCEventShow');
$("#obj901").trigger('SCEventShow');
	
});