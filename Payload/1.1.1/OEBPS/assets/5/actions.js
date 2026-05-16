pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 925;
pubcoder.page.title = pubcoder.page.title || "5";
pubcoder.page.number = pubcoder.page.number || 5;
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
var obj931_onTap_activeActionGroupIndex = -1;
var obj931_onTap_runningActionsCount = 0;
var obj931_onTap_loopCount = 0;
var obj934_onTap_activeActionGroupIndex = -1;
var obj934_onTap_runningActionsCount = 0;
var obj934_onTap_loopCount = 0;
var obj940_onTap_activeActionGroupIndex = -1;
var obj940_onTap_runningActionsCount = 0;
var obj940_onTap_loopCount = 0;
var obj964_onTap_activeActionGroupIndex = -1;
var obj964_onTap_runningActionsCount = 0;
var obj964_onTap_loopCount = 0;
var obj958_onTap_activeActionGroupIndex = -1;
var obj958_onTap_runningActionsCount = 0;
var obj958_onTap_loopCount = 0;
var obj955_onTap_activeActionGroupIndex = -1;
var obj955_onTap_runningActionsCount = 0;
var obj955_onTap_loopCount = 0;
var obj946_onTap_activeActionGroupIndex = -1;
var obj946_onTap_runningActionsCount = 0;
var obj946_onTap_loopCount = 0;
var obj952_onTap_activeActionGroupIndex = -1;
var obj952_onTap_runningActionsCount = 0;
var obj952_onTap_loopCount = 0;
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
		
obj931_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj931_onTap_activeActionGroupIndex = -1;
		$("#obj931").trigger("obj931_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 931) {
				console.warn("de-queueing event obj931." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj931").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj931_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_933();
function goToPage_933() {
	window.obj931_onTap_runningActionsCount = obj931_onTap_runningActionsCount + 1;
	$("#anchor41")[0].click();
	window.obj931_onTap_runningActionsCount = window.obj931_onTap_runningActionsCount - 1;
if (window.obj931_onTap_runningActionsCount < 0) {
	window.obj931_onTap_runningActionsCount = 0;
} else if (window.obj931_onTap_runningActionsCount == 0) {
	obj931_onTap_actionGroup1();
}
}






















};
obj931_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj931_onTap_activeActionGroupIndex = -1;
		$("#obj931").trigger("obj931_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 931) {
				console.warn("de-queueing event obj931." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj931").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj931_onTap_activeActionGroupIndex = 1;
	























};
obj934_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj934_onTap_activeActionGroupIndex = -1;
		$("#obj934").trigger("obj934_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 934) {
				console.warn("de-queueing event obj934." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj934").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj934_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_936();
function goToPage_936() {
	window.obj934_onTap_runningActionsCount = obj934_onTap_runningActionsCount + 1;
	$("#anchor42")[0].click();
	window.obj934_onTap_runningActionsCount = window.obj934_onTap_runningActionsCount - 1;
if (window.obj934_onTap_runningActionsCount < 0) {
	window.obj934_onTap_runningActionsCount = 0;
} else if (window.obj934_onTap_runningActionsCount == 0) {
	obj934_onTap_actionGroup1();
}
}






















};
obj934_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj934_onTap_activeActionGroupIndex = -1;
		$("#obj934").trigger("obj934_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 934) {
				console.warn("de-queueing event obj934." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj934").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj934_onTap_activeActionGroupIndex = 1;
	























};
obj940_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj940_onTap_activeActionGroupIndex = -1;
		$("#obj940").trigger("obj940_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 940) {
				console.warn("de-queueing event obj940." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj940").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj940_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2055
(function(){
	window.obj940_onTap_runningActionsCount = obj940_onTap_runningActionsCount + 1;

	var selector = "#obj2055";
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
					window.obj940_onTap_runningActionsCount = window.obj940_onTap_runningActionsCount - 1;
if (window.obj940_onTap_runningActionsCount < 0) {
	window.obj940_onTap_runningActionsCount = 0;
} else if (window.obj940_onTap_runningActionsCount == 0) {
	obj940_onTap_actionGroup1();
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
				window.obj940_onTap_runningActionsCount = window.obj940_onTap_runningActionsCount - 1;
if (window.obj940_onTap_runningActionsCount < 0) {
	window.obj940_onTap_runningActionsCount = 0;
} else if (window.obj940_onTap_runningActionsCount == 0) {
	obj940_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj940_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj940_onTap_activeActionGroupIndex = -1;
		$("#obj940").trigger("obj940_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 940) {
				console.warn("de-queueing event obj940." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj940").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj940_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2055 
playMovie_943();
function playMovie_943() {
	window.obj940_onTap_runningActionsCount = obj940_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2055")[0];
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
		    window.obj940_onTap_runningActionsCount = window.obj940_onTap_runningActionsCount - 1;
if (window.obj940_onTap_runningActionsCount < 0) {
	window.obj940_onTap_runningActionsCount = 0;
} else if (window.obj940_onTap_runningActionsCount == 0) {
	obj940_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj940_onTap_runningActionsCount = window.obj940_onTap_runningActionsCount - 1;
if (window.obj940_onTap_runningActionsCount < 0) {
	window.obj940_onTap_runningActionsCount = 0;
} else if (window.obj940_onTap_runningActionsCount == 0) {
	obj940_onTap_actionGroup2();
}
	}
}



















};
obj940_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj940_onTap_activeActionGroupIndex = -1;
		$("#obj940").trigger("obj940_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 940) {
				console.warn("de-queueing event obj940." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj940").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj940_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj940 
hide_944();
function hide_944() {
	var selector = "#obj940";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj940_onTap_runningActionsCount = obj940_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj940_onTap_runningActionsCount = window.obj940_onTap_runningActionsCount - 1;
if (window.obj940_onTap_runningActionsCount < 0) {
	window.obj940_onTap_runningActionsCount = 0;
} else if (window.obj940_onTap_runningActionsCount == 0) {
	obj940_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_944(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj940_onTap_runningActionsCount = window.obj940_onTap_runningActionsCount - 1;
if (window.obj940_onTap_runningActionsCount < 0) {
	window.obj940_onTap_runningActionsCount = 0;
} else if (window.obj940_onTap_runningActionsCount == 0) {
	obj940_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj940_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj940_onTap_activeActionGroupIndex = -1;
		$("#obj940").trigger("obj940_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 940) {
				console.warn("de-queueing event obj940." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj940").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj940_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj964
(function(){
	window.obj940_onTap_runningActionsCount = obj940_onTap_runningActionsCount + 1;

	var selector = "#obj964";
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
					window.obj940_onTap_runningActionsCount = window.obj940_onTap_runningActionsCount - 1;
if (window.obj940_onTap_runningActionsCount < 0) {
	window.obj940_onTap_runningActionsCount = 0;
} else if (window.obj940_onTap_runningActionsCount == 0) {
	obj940_onTap_actionGroup4();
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
				window.obj940_onTap_runningActionsCount = window.obj940_onTap_runningActionsCount - 1;
if (window.obj940_onTap_runningActionsCount < 0) {
	window.obj940_onTap_runningActionsCount = 0;
} else if (window.obj940_onTap_runningActionsCount == 0) {
	obj940_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj940_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj940_onTap_activeActionGroupIndex = -1;
		$("#obj940").trigger("obj940_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 940) {
				console.warn("de-queueing event obj940." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj940").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj940_onTap_activeActionGroupIndex = 4;
	























};
obj964_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj964_onTap_activeActionGroupIndex = -1;
		$("#obj964").trigger("obj964_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 964) {
				console.warn("de-queueing event obj964." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj964").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj964_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2055 
hide_967();
function hide_967() {
	var selector = "#obj2055";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj964_onTap_runningActionsCount = obj964_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj964_onTap_runningActionsCount = window.obj964_onTap_runningActionsCount - 1;
if (window.obj964_onTap_runningActionsCount < 0) {
	window.obj964_onTap_runningActionsCount = 0;
} else if (window.obj964_onTap_runningActionsCount == 0) {
	obj964_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_967(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj964_onTap_runningActionsCount = window.obj964_onTap_runningActionsCount - 1;
if (window.obj964_onTap_runningActionsCount < 0) {
	window.obj964_onTap_runningActionsCount = 0;
} else if (window.obj964_onTap_runningActionsCount == 0) {
	obj964_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj964 
hide_968();
function hide_968() {
	var selector = "#obj964";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj964_onTap_runningActionsCount = obj964_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj964_onTap_runningActionsCount = window.obj964_onTap_runningActionsCount - 1;
if (window.obj964_onTap_runningActionsCount < 0) {
	window.obj964_onTap_runningActionsCount = 0;
} else if (window.obj964_onTap_runningActionsCount == 0) {
	obj964_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_968(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj964_onTap_runningActionsCount = window.obj964_onTap_runningActionsCount - 1;
if (window.obj964_onTap_runningActionsCount < 0) {
	window.obj964_onTap_runningActionsCount = 0;
} else if (window.obj964_onTap_runningActionsCount == 0) {
	obj964_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj940
(function(){
	window.obj964_onTap_runningActionsCount = obj964_onTap_runningActionsCount + 1;

	var selector = "#obj940";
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
					window.obj964_onTap_runningActionsCount = window.obj964_onTap_runningActionsCount - 1;
if (window.obj964_onTap_runningActionsCount < 0) {
	window.obj964_onTap_runningActionsCount = 0;
} else if (window.obj964_onTap_runningActionsCount == 0) {
	obj964_onTap_actionGroup1();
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
				window.obj964_onTap_runningActionsCount = window.obj964_onTap_runningActionsCount - 1;
if (window.obj964_onTap_runningActionsCount < 0) {
	window.obj964_onTap_runningActionsCount = 0;
} else if (window.obj964_onTap_runningActionsCount == 0) {
	obj964_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2055 
stopMovie_966();
function stopMovie_966() {
	window.obj964_onTap_runningActionsCount = obj964_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2055")[0];
	myVideo.pause();
	window.obj964_onTap_runningActionsCount = window.obj964_onTap_runningActionsCount - 1;
if (window.obj964_onTap_runningActionsCount < 0) {
	window.obj964_onTap_runningActionsCount = 0;
} else if (window.obj964_onTap_runningActionsCount == 0) {
	obj964_onTap_actionGroup1();
}
}


















};
obj964_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj964_onTap_activeActionGroupIndex = -1;
		$("#obj964").trigger("obj964_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 964) {
				console.warn("de-queueing event obj964." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj964").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj964_onTap_activeActionGroupIndex = 1;
	























};
obj958_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj958_onTap_activeActionGroupIndex = -1;
		$("#obj958").trigger("obj958_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 958) {
				console.warn("de-queueing event obj958." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj958").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj958_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj973 
hide_960();
function hide_960() {
	var selector = "#obj973";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj958_onTap_runningActionsCount = obj958_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj958_onTap_runningActionsCount = window.obj958_onTap_runningActionsCount - 1;
if (window.obj958_onTap_runningActionsCount < 0) {
	window.obj958_onTap_runningActionsCount = 0;
} else if (window.obj958_onTap_runningActionsCount == 0) {
	obj958_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_960(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj958_onTap_runningActionsCount = window.obj958_onTap_runningActionsCount - 1;
if (window.obj958_onTap_runningActionsCount < 0) {
	window.obj958_onTap_runningActionsCount = 0;
} else if (window.obj958_onTap_runningActionsCount == 0) {
	obj958_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj958_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj958_onTap_activeActionGroupIndex = -1;
		$("#obj958").trigger("obj958_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 958) {
				console.warn("de-queueing event obj958." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj958").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj958_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj958 
hide_962();
function hide_962() {
	var selector = "#obj958";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj958_onTap_runningActionsCount = obj958_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj958_onTap_runningActionsCount = window.obj958_onTap_runningActionsCount - 1;
if (window.obj958_onTap_runningActionsCount < 0) {
	window.obj958_onTap_runningActionsCount = 0;
} else if (window.obj958_onTap_runningActionsCount == 0) {
	obj958_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_962(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj958_onTap_runningActionsCount = window.obj958_onTap_runningActionsCount - 1;
if (window.obj958_onTap_runningActionsCount < 0) {
	window.obj958_onTap_runningActionsCount = 0;
} else if (window.obj958_onTap_runningActionsCount == 0) {
	obj958_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj973
(function(){
	window.obj958_onTap_runningActionsCount = obj958_onTap_runningActionsCount + 1;

	var selector = "#obj973";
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
					window.obj958_onTap_runningActionsCount = window.obj958_onTap_runningActionsCount - 1;
if (window.obj958_onTap_runningActionsCount < 0) {
	window.obj958_onTap_runningActionsCount = 0;
} else if (window.obj958_onTap_runningActionsCount == 0) {
	obj958_onTap_actionGroup2();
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
				window.obj958_onTap_runningActionsCount = window.obj958_onTap_runningActionsCount - 1;
if (window.obj958_onTap_runningActionsCount < 0) {
	window.obj958_onTap_runningActionsCount = 0;
} else if (window.obj958_onTap_runningActionsCount == 0) {
	obj958_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj958_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj958_onTap_activeActionGroupIndex = -1;
		$("#obj958").trigger("obj958_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 958) {
				console.warn("de-queueing event obj958." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj958").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj958_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj946
(function(){
	window.obj958_onTap_runningActionsCount = obj958_onTap_runningActionsCount + 1;

	var selector = "#obj946";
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
					window.obj958_onTap_runningActionsCount = window.obj958_onTap_runningActionsCount - 1;
if (window.obj958_onTap_runningActionsCount < 0) {
	window.obj958_onTap_runningActionsCount = 0;
} else if (window.obj958_onTap_runningActionsCount == 0) {
	obj958_onTap_actionGroup3();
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
				window.obj958_onTap_runningActionsCount = window.obj958_onTap_runningActionsCount - 1;
if (window.obj958_onTap_runningActionsCount < 0) {
	window.obj958_onTap_runningActionsCount = 0;
} else if (window.obj958_onTap_runningActionsCount == 0) {
	obj958_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj958_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj958_onTap_activeActionGroupIndex = -1;
		$("#obj958").trigger("obj958_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 958) {
				console.warn("de-queueing event obj958." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj958").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj958_onTap_activeActionGroupIndex = 3;
	























};
obj955_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj955_onTap_activeActionGroupIndex = -1;
		$("#obj955").trigger("obj955_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 955) {
				console.warn("de-queueing event obj955." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj955").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj955_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_957();
function goToPage_957() {
	window.obj955_onTap_runningActionsCount = obj955_onTap_runningActionsCount + 1;
	$("#anchor43")[0].click();
	window.obj955_onTap_runningActionsCount = window.obj955_onTap_runningActionsCount - 1;
if (window.obj955_onTap_runningActionsCount < 0) {
	window.obj955_onTap_runningActionsCount = 0;
} else if (window.obj955_onTap_runningActionsCount == 0) {
	obj955_onTap_actionGroup1();
}
}






















};
obj955_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj955_onTap_activeActionGroupIndex = -1;
		$("#obj955").trigger("obj955_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 955) {
				console.warn("de-queueing event obj955." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj955").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj955_onTap_activeActionGroupIndex = 1;
	























};
obj946_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj946_onTap_activeActionGroupIndex = -1;
		$("#obj946").trigger("obj946_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 946) {
				console.warn("de-queueing event obj946." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj946").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj946_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj973 
hide_948();
function hide_948() {
	var selector = "#obj973";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj946_onTap_runningActionsCount = obj946_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj946_onTap_runningActionsCount = window.obj946_onTap_runningActionsCount - 1;
if (window.obj946_onTap_runningActionsCount < 0) {
	window.obj946_onTap_runningActionsCount = 0;
} else if (window.obj946_onTap_runningActionsCount == 0) {
	obj946_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_948(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj946_onTap_runningActionsCount = window.obj946_onTap_runningActionsCount - 1;
if (window.obj946_onTap_runningActionsCount < 0) {
	window.obj946_onTap_runningActionsCount = 0;
} else if (window.obj946_onTap_runningActionsCount == 0) {
	obj946_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj946_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj946_onTap_activeActionGroupIndex = -1;
		$("#obj946").trigger("obj946_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 946) {
				console.warn("de-queueing event obj946." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj946").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj946_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj973
(function(){
	window.obj946_onTap_runningActionsCount = obj946_onTap_runningActionsCount + 1;

	var selector = "#obj973";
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
					window.obj946_onTap_runningActionsCount = window.obj946_onTap_runningActionsCount - 1;
if (window.obj946_onTap_runningActionsCount < 0) {
	window.obj946_onTap_runningActionsCount = 0;
} else if (window.obj946_onTap_runningActionsCount == 0) {
	obj946_onTap_actionGroup2();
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
				window.obj946_onTap_runningActionsCount = window.obj946_onTap_runningActionsCount - 1;
if (window.obj946_onTap_runningActionsCount < 0) {
	window.obj946_onTap_runningActionsCount = 0;
} else if (window.obj946_onTap_runningActionsCount == 0) {
	obj946_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj946_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj946_onTap_activeActionGroupIndex = -1;
		$("#obj946").trigger("obj946_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 946) {
				console.warn("de-queueing event obj946." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj946").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj946_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj958
(function(){
	window.obj946_onTap_runningActionsCount = obj946_onTap_runningActionsCount + 1;

	var selector = "#obj958";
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
					window.obj946_onTap_runningActionsCount = window.obj946_onTap_runningActionsCount - 1;
if (window.obj946_onTap_runningActionsCount < 0) {
	window.obj946_onTap_runningActionsCount = 0;
} else if (window.obj946_onTap_runningActionsCount == 0) {
	obj946_onTap_actionGroup3();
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
				window.obj946_onTap_runningActionsCount = window.obj946_onTap_runningActionsCount - 1;
if (window.obj946_onTap_runningActionsCount < 0) {
	window.obj946_onTap_runningActionsCount = 0;
} else if (window.obj946_onTap_runningActionsCount == 0) {
	obj946_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj946_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj946_onTap_activeActionGroupIndex = -1;
		$("#obj946").trigger("obj946_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 946) {
				console.warn("de-queueing event obj946." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj946").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj946_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj946 
hide_951();
function hide_951() {
	var selector = "#obj946";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj946_onTap_runningActionsCount = obj946_onTap_runningActionsCount + 1;
	
	var animationType = "fadeOut";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj946_onTap_runningActionsCount = window.obj946_onTap_runningActionsCount - 1;
if (window.obj946_onTap_runningActionsCount < 0) {
	window.obj946_onTap_runningActionsCount = 0;
} else if (window.obj946_onTap_runningActionsCount == 0) {
	obj946_onTap_actionGroup4();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_951(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj946_onTap_runningActionsCount = window.obj946_onTap_runningActionsCount - 1;
if (window.obj946_onTap_runningActionsCount < 0) {
	window.obj946_onTap_runningActionsCount = 0;
} else if (window.obj946_onTap_runningActionsCount == 0) {
	obj946_onTap_actionGroup4();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj946_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj946_onTap_activeActionGroupIndex = -1;
		$("#obj946").trigger("obj946_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 946) {
				console.warn("de-queueing event obj946." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj946").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj946_onTap_activeActionGroupIndex = 4;
	























};
obj952_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj952_onTap_activeActionGroupIndex = -1;
		$("#obj952").trigger("obj952_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 952) {
				console.warn("de-queueing event obj952." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj952").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj952_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_954();
function goToPage_954() {
	window.obj952_onTap_runningActionsCount = obj952_onTap_runningActionsCount + 1;
	$("#anchor44")[0].click();
	window.obj952_onTap_runningActionsCount = window.obj952_onTap_runningActionsCount - 1;
if (window.obj952_onTap_runningActionsCount < 0) {
	window.obj952_onTap_runningActionsCount = 0;
} else if (window.obj952_onTap_runningActionsCount == 0) {
	obj952_onTap_actionGroup1();
}
}






















};
obj952_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj952_onTap_activeActionGroupIndex = -1;
		$("#obj952").trigger("obj952_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 952) {
				console.warn("de-queueing event obj952." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj952").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj952_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		























/*
 *
 *   obj931: Event Touch Down
 *
 */
$("#obj931").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj931_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj931_onTap is still running");
	return;
}
var obj931_onTap_runningActionsCount = 0;
var obj931_onTap_loopCount = 0;
obj931_onTap_actionGroup0();
});










/*
 *
 *   obj934: Event Touch Down
 *
 */
$("#obj934").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj934_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj934_onTap is still running");
	return;
}
var obj934_onTap_runningActionsCount = 0;
var obj934_onTap_loopCount = 0;
obj934_onTap_actionGroup0();
});






























/*
 *
 *   obj940: Event Touch Down
 *
 */
$("#obj940").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj940_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj940_onTap is still running");
	return;
}
var obj940_onTap_runningActionsCount = 0;
var obj940_onTap_loopCount = 0;
obj940_onTap_actionGroup0();
});










/*
 *
 *   obj964: Event Touch Down
 *
 */
$("#obj964").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj964_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj964_onTap is still running");
	return;
}
var obj964_onTap_runningActionsCount = 0;
var obj964_onTap_loopCount = 0;
obj964_onTap_actionGroup0();
});










/*
 *
 *   obj958: Event Touch Down
 *
 */
$("#obj958").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj958_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj958_onTap is still running");
	return;
}
var obj958_onTap_runningActionsCount = 0;
var obj958_onTap_loopCount = 0;
obj958_onTap_actionGroup0();
});










/*
 *
 *   obj955: Event Touch Down
 *
 */
$("#obj955").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj955_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj955_onTap is still running");
	return;
}
var obj955_onTap_runningActionsCount = 0;
var obj955_onTap_loopCount = 0;
obj955_onTap_actionGroup0();
});










/*
 *
 *   obj946: Event Touch Down
 *
 */
$("#obj946").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj946_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj946_onTap is still running");
	return;
}
var obj946_onTap_runningActionsCount = 0;
var obj946_onTap_loopCount = 0;
obj946_onTap_actionGroup0();
});










/*
 *
 *   obj952: Event Touch Down
 *
 */
$("#obj952").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj952_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj952_onTap is still running");
	return;
}
var obj952_onTap_runningActionsCount = 0;
var obj952_onTap_loopCount = 0;
obj952_onTap_actionGroup0();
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
	
$("#obj929").trigger('SCEventShow');
$("#obj1033").trigger('SCEventShow');
$("#obj931").trigger('SCEventShow');
$("#obj934").trigger('SCEventShow');
$("#obj973").trigger('SCEventShow');
$("#obj937").trigger('SCEventShow');
$("#obj940").trigger('SCEventShow');
$("#obj955").trigger('SCEventShow');
$("#obj946").trigger('SCEventShow');
$("#obj952").trigger('SCEventShow');
	
});