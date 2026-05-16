pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 3;
pubcoder.page.title = pubcoder.page.title || "2";
pubcoder.page.number = pubcoder.page.number || 2;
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
var obj103_onTap_activeActionGroupIndex = -1;
var obj103_onTap_runningActionsCount = 0;
var obj103_onTap_loopCount = 0;
var obj106_onTap_activeActionGroupIndex = -1;
var obj106_onTap_runningActionsCount = 0;
var obj106_onTap_loopCount = 0;
var obj501_onTap_activeActionGroupIndex = -1;
var obj501_onTap_runningActionsCount = 0;
var obj501_onTap_loopCount = 0;
var obj112_onTap_activeActionGroupIndex = -1;
var obj112_onTap_runningActionsCount = 0;
var obj112_onTap_loopCount = 0;
var obj118_onTap_activeActionGroupIndex = -1;
var obj118_onTap_runningActionsCount = 0;
var obj118_onTap_loopCount = 0;
var obj495_onTap_activeActionGroupIndex = -1;
var obj495_onTap_runningActionsCount = 0;
var obj495_onTap_loopCount = 0;
var obj124_onTap_activeActionGroupIndex = -1;
var obj124_onTap_runningActionsCount = 0;
var obj124_onTap_loopCount = 0;
var obj127_onTap_activeActionGroupIndex = -1;
var obj127_onTap_runningActionsCount = 0;
var obj127_onTap_loopCount = 0;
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
		
obj103_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj103_onTap_activeActionGroupIndex = -1;
		$("#obj103").trigger("obj103_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 103) {
				console.warn("de-queueing event obj103." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj103").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj103_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_105();
function goToPage_105() {
	window.obj103_onTap_runningActionsCount = obj103_onTap_runningActionsCount + 1;
	$("#anchor20")[0].click();
	window.obj103_onTap_runningActionsCount = window.obj103_onTap_runningActionsCount - 1;
if (window.obj103_onTap_runningActionsCount < 0) {
	window.obj103_onTap_runningActionsCount = 0;
} else if (window.obj103_onTap_runningActionsCount == 0) {
	obj103_onTap_actionGroup1();
}
}






















};
obj103_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj103_onTap_activeActionGroupIndex = -1;
		$("#obj103").trigger("obj103_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 103) {
				console.warn("de-queueing event obj103." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj103").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj103_onTap_activeActionGroupIndex = 1;
	























};
obj106_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj106_onTap_activeActionGroupIndex = -1;
		$("#obj106").trigger("obj106_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 106) {
				console.warn("de-queueing event obj106." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj106").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj106_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_108();
function goToPage_108() {
	window.obj106_onTap_runningActionsCount = obj106_onTap_runningActionsCount + 1;
	$("#anchor21")[0].click();
	window.obj106_onTap_runningActionsCount = window.obj106_onTap_runningActionsCount - 1;
if (window.obj106_onTap_runningActionsCount < 0) {
	window.obj106_onTap_runningActionsCount = 0;
} else if (window.obj106_onTap_runningActionsCount == 0) {
	obj106_onTap_actionGroup1();
}
}






















};
obj106_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj106_onTap_activeActionGroupIndex = -1;
		$("#obj106").trigger("obj106_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 106) {
				console.warn("de-queueing event obj106." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj106").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj106_onTap_activeActionGroupIndex = 1;
	























};
obj501_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj501_onTap_activeActionGroupIndex = -1;
		$("#obj501").trigger("obj501_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 501) {
				console.warn("de-queueing event obj501." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj501").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj501_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2100 
hide_504();
function hide_504() {
	var selector = "#obj2100";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj501_onTap_runningActionsCount = obj501_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj501_onTap_runningActionsCount = window.obj501_onTap_runningActionsCount - 1;
if (window.obj501_onTap_runningActionsCount < 0) {
	window.obj501_onTap_runningActionsCount = 0;
} else if (window.obj501_onTap_runningActionsCount == 0) {
	obj501_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_504(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj501_onTap_runningActionsCount = window.obj501_onTap_runningActionsCount - 1;
if (window.obj501_onTap_runningActionsCount < 0) {
	window.obj501_onTap_runningActionsCount = 0;
} else if (window.obj501_onTap_runningActionsCount == 0) {
	obj501_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj501 
hide_505();
function hide_505() {
	var selector = "#obj501";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj501_onTap_runningActionsCount = obj501_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj501_onTap_runningActionsCount = window.obj501_onTap_runningActionsCount - 1;
if (window.obj501_onTap_runningActionsCount < 0) {
	window.obj501_onTap_runningActionsCount = 0;
} else if (window.obj501_onTap_runningActionsCount == 0) {
	obj501_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_505(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj501_onTap_runningActionsCount = window.obj501_onTap_runningActionsCount - 1;
if (window.obj501_onTap_runningActionsCount < 0) {
	window.obj501_onTap_runningActionsCount = 0;
} else if (window.obj501_onTap_runningActionsCount == 0) {
	obj501_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj112
(function(){
	window.obj501_onTap_runningActionsCount = obj501_onTap_runningActionsCount + 1;

	var selector = "#obj112";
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
					window.obj501_onTap_runningActionsCount = window.obj501_onTap_runningActionsCount - 1;
if (window.obj501_onTap_runningActionsCount < 0) {
	window.obj501_onTap_runningActionsCount = 0;
} else if (window.obj501_onTap_runningActionsCount == 0) {
	obj501_onTap_actionGroup1();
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
				window.obj501_onTap_runningActionsCount = window.obj501_onTap_runningActionsCount - 1;
if (window.obj501_onTap_runningActionsCount < 0) {
	window.obj501_onTap_runningActionsCount = 0;
} else if (window.obj501_onTap_runningActionsCount == 0) {
	obj501_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2100 
stopMovie_503();
function stopMovie_503() {
	window.obj501_onTap_runningActionsCount = obj501_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2100")[0];
	myVideo.pause();
	window.obj501_onTap_runningActionsCount = window.obj501_onTap_runningActionsCount - 1;
if (window.obj501_onTap_runningActionsCount < 0) {
	window.obj501_onTap_runningActionsCount = 0;
} else if (window.obj501_onTap_runningActionsCount == 0) {
	obj501_onTap_actionGroup1();
}
}


















};
obj501_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj501_onTap_activeActionGroupIndex = -1;
		$("#obj501").trigger("obj501_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 501) {
				console.warn("de-queueing event obj501." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj501").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj501_onTap_activeActionGroupIndex = 1;
	























};
obj112_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj112_onTap_activeActionGroupIndex = -1;
		$("#obj112").trigger("obj112_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 112) {
				console.warn("de-queueing event obj112." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj112").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj112_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2100
(function(){
	window.obj112_onTap_runningActionsCount = obj112_onTap_runningActionsCount + 1;

	var selector = "#obj2100";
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
					window.obj112_onTap_runningActionsCount = window.obj112_onTap_runningActionsCount - 1;
if (window.obj112_onTap_runningActionsCount < 0) {
	window.obj112_onTap_runningActionsCount = 0;
} else if (window.obj112_onTap_runningActionsCount == 0) {
	obj112_onTap_actionGroup1();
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
				window.obj112_onTap_runningActionsCount = window.obj112_onTap_runningActionsCount - 1;
if (window.obj112_onTap_runningActionsCount < 0) {
	window.obj112_onTap_runningActionsCount = 0;
} else if (window.obj112_onTap_runningActionsCount == 0) {
	obj112_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj112_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj112_onTap_activeActionGroupIndex = -1;
		$("#obj112").trigger("obj112_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 112) {
				console.warn("de-queueing event obj112." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj112").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj112_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2100 
playMovie_115();
function playMovie_115() {
	window.obj112_onTap_runningActionsCount = obj112_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2100")[0];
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
		    window.obj112_onTap_runningActionsCount = window.obj112_onTap_runningActionsCount - 1;
if (window.obj112_onTap_runningActionsCount < 0) {
	window.obj112_onTap_runningActionsCount = 0;
} else if (window.obj112_onTap_runningActionsCount == 0) {
	obj112_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj112_onTap_runningActionsCount = window.obj112_onTap_runningActionsCount - 1;
if (window.obj112_onTap_runningActionsCount < 0) {
	window.obj112_onTap_runningActionsCount = 0;
} else if (window.obj112_onTap_runningActionsCount == 0) {
	obj112_onTap_actionGroup2();
}
	}
}



















};
obj112_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj112_onTap_activeActionGroupIndex = -1;
		$("#obj112").trigger("obj112_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 112) {
				console.warn("de-queueing event obj112." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj112").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj112_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj112 
hide_116();
function hide_116() {
	var selector = "#obj112";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj112_onTap_runningActionsCount = obj112_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj112_onTap_runningActionsCount = window.obj112_onTap_runningActionsCount - 1;
if (window.obj112_onTap_runningActionsCount < 0) {
	window.obj112_onTap_runningActionsCount = 0;
} else if (window.obj112_onTap_runningActionsCount == 0) {
	obj112_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_116(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj112_onTap_runningActionsCount = window.obj112_onTap_runningActionsCount - 1;
if (window.obj112_onTap_runningActionsCount < 0) {
	window.obj112_onTap_runningActionsCount = 0;
} else if (window.obj112_onTap_runningActionsCount == 0) {
	obj112_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj112_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj112_onTap_activeActionGroupIndex = -1;
		$("#obj112").trigger("obj112_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 112) {
				console.warn("de-queueing event obj112." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj112").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj112_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj501
(function(){
	window.obj112_onTap_runningActionsCount = obj112_onTap_runningActionsCount + 1;

	var selector = "#obj501";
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
					window.obj112_onTap_runningActionsCount = window.obj112_onTap_runningActionsCount - 1;
if (window.obj112_onTap_runningActionsCount < 0) {
	window.obj112_onTap_runningActionsCount = 0;
} else if (window.obj112_onTap_runningActionsCount == 0) {
	obj112_onTap_actionGroup4();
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
				window.obj112_onTap_runningActionsCount = window.obj112_onTap_runningActionsCount - 1;
if (window.obj112_onTap_runningActionsCount < 0) {
	window.obj112_onTap_runningActionsCount = 0;
} else if (window.obj112_onTap_runningActionsCount == 0) {
	obj112_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj112_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj112_onTap_activeActionGroupIndex = -1;
		$("#obj112").trigger("obj112_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 112) {
				console.warn("de-queueing event obj112." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj112").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj112_onTap_activeActionGroupIndex = 4;
	























};
obj118_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj118_onTap_activeActionGroupIndex = -1;
		$("#obj118").trigger("obj118_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 118) {
				console.warn("de-queueing event obj118." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj118").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj118_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj683 
hide_120();
function hide_120() {
	var selector = "#obj683";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj118_onTap_runningActionsCount = obj118_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj118_onTap_runningActionsCount = window.obj118_onTap_runningActionsCount - 1;
if (window.obj118_onTap_runningActionsCount < 0) {
	window.obj118_onTap_runningActionsCount = 0;
} else if (window.obj118_onTap_runningActionsCount == 0) {
	obj118_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_120(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj118_onTap_runningActionsCount = window.obj118_onTap_runningActionsCount - 1;
if (window.obj118_onTap_runningActionsCount < 0) {
	window.obj118_onTap_runningActionsCount = 0;
} else if (window.obj118_onTap_runningActionsCount == 0) {
	obj118_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj118_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj118_onTap_activeActionGroupIndex = -1;
		$("#obj118").trigger("obj118_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 118) {
				console.warn("de-queueing event obj118." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj118").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj118_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj683
(function(){
	window.obj118_onTap_runningActionsCount = obj118_onTap_runningActionsCount + 1;

	var selector = "#obj683";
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
					window.obj118_onTap_runningActionsCount = window.obj118_onTap_runningActionsCount - 1;
if (window.obj118_onTap_runningActionsCount < 0) {
	window.obj118_onTap_runningActionsCount = 0;
} else if (window.obj118_onTap_runningActionsCount == 0) {
	obj118_onTap_actionGroup2();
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
				window.obj118_onTap_runningActionsCount = window.obj118_onTap_runningActionsCount - 1;
if (window.obj118_onTap_runningActionsCount < 0) {
	window.obj118_onTap_runningActionsCount = 0;
} else if (window.obj118_onTap_runningActionsCount == 0) {
	obj118_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj118_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj118_onTap_activeActionGroupIndex = -1;
		$("#obj118").trigger("obj118_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 118) {
				console.warn("de-queueing event obj118." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj118").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj118_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj118 
hide_123();
function hide_123() {
	var selector = "#obj118";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj118_onTap_runningActionsCount = obj118_onTap_runningActionsCount + 1;
	
	var animationType = "fadeOut";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj118_onTap_runningActionsCount = window.obj118_onTap_runningActionsCount - 1;
if (window.obj118_onTap_runningActionsCount < 0) {
	window.obj118_onTap_runningActionsCount = 0;
} else if (window.obj118_onTap_runningActionsCount == 0) {
	obj118_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_123(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj118_onTap_runningActionsCount = window.obj118_onTap_runningActionsCount - 1;
if (window.obj118_onTap_runningActionsCount < 0) {
	window.obj118_onTap_runningActionsCount = 0;
} else if (window.obj118_onTap_runningActionsCount == 0) {
	obj118_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj118_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj118_onTap_activeActionGroupIndex = -1;
		$("#obj118").trigger("obj118_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 118) {
				console.warn("de-queueing event obj118." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj118").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj118_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj495
(function(){
	window.obj118_onTap_runningActionsCount = obj118_onTap_runningActionsCount + 1;

	var selector = "#obj495";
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
	
		var animationType = "fadeIn";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj118_onTap_runningActionsCount = window.obj118_onTap_runningActionsCount - 1;
if (window.obj118_onTap_runningActionsCount < 0) {
	window.obj118_onTap_runningActionsCount = 0;
} else if (window.obj118_onTap_runningActionsCount == 0) {
	obj118_onTap_actionGroup4();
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
				window.obj118_onTap_runningActionsCount = window.obj118_onTap_runningActionsCount - 1;
if (window.obj118_onTap_runningActionsCount < 0) {
	window.obj118_onTap_runningActionsCount = 0;
} else if (window.obj118_onTap_runningActionsCount == 0) {
	obj118_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj118_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj118_onTap_activeActionGroupIndex = -1;
		$("#obj118").trigger("obj118_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 118) {
				console.warn("de-queueing event obj118." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj118").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj118_onTap_activeActionGroupIndex = 4;
	























};
obj495_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj495_onTap_activeActionGroupIndex = -1;
		$("#obj495").trigger("obj495_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 495) {
				console.warn("de-queueing event obj495." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj495").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj495_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj683 
hide_497();
function hide_497() {
	var selector = "#obj683";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj495_onTap_runningActionsCount = obj495_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj495_onTap_runningActionsCount = window.obj495_onTap_runningActionsCount - 1;
if (window.obj495_onTap_runningActionsCount < 0) {
	window.obj495_onTap_runningActionsCount = 0;
} else if (window.obj495_onTap_runningActionsCount == 0) {
	obj495_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_497(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj495_onTap_runningActionsCount = window.obj495_onTap_runningActionsCount - 1;
if (window.obj495_onTap_runningActionsCount < 0) {
	window.obj495_onTap_runningActionsCount = 0;
} else if (window.obj495_onTap_runningActionsCount == 0) {
	obj495_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj495_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj495_onTap_activeActionGroupIndex = -1;
		$("#obj495").trigger("obj495_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 495) {
				console.warn("de-queueing event obj495." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj495").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj495_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj495 
hide_499();
function hide_499() {
	var selector = "#obj495";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj495_onTap_runningActionsCount = obj495_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj495_onTap_runningActionsCount = window.obj495_onTap_runningActionsCount - 1;
if (window.obj495_onTap_runningActionsCount < 0) {
	window.obj495_onTap_runningActionsCount = 0;
} else if (window.obj495_onTap_runningActionsCount == 0) {
	obj495_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_499(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj495_onTap_runningActionsCount = window.obj495_onTap_runningActionsCount - 1;
if (window.obj495_onTap_runningActionsCount < 0) {
	window.obj495_onTap_runningActionsCount = 0;
} else if (window.obj495_onTap_runningActionsCount == 0) {
	obj495_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj683
(function(){
	window.obj495_onTap_runningActionsCount = obj495_onTap_runningActionsCount + 1;

	var selector = "#obj683";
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
					window.obj495_onTap_runningActionsCount = window.obj495_onTap_runningActionsCount - 1;
if (window.obj495_onTap_runningActionsCount < 0) {
	window.obj495_onTap_runningActionsCount = 0;
} else if (window.obj495_onTap_runningActionsCount == 0) {
	obj495_onTap_actionGroup2();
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
				window.obj495_onTap_runningActionsCount = window.obj495_onTap_runningActionsCount - 1;
if (window.obj495_onTap_runningActionsCount < 0) {
	window.obj495_onTap_runningActionsCount = 0;
} else if (window.obj495_onTap_runningActionsCount == 0) {
	obj495_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj495_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj495_onTap_activeActionGroupIndex = -1;
		$("#obj495").trigger("obj495_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 495) {
				console.warn("de-queueing event obj495." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj495").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj495_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj118
(function(){
	window.obj495_onTap_runningActionsCount = obj495_onTap_runningActionsCount + 1;

	var selector = "#obj118";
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
					window.obj495_onTap_runningActionsCount = window.obj495_onTap_runningActionsCount - 1;
if (window.obj495_onTap_runningActionsCount < 0) {
	window.obj495_onTap_runningActionsCount = 0;
} else if (window.obj495_onTap_runningActionsCount == 0) {
	obj495_onTap_actionGroup3();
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
				window.obj495_onTap_runningActionsCount = window.obj495_onTap_runningActionsCount - 1;
if (window.obj495_onTap_runningActionsCount < 0) {
	window.obj495_onTap_runningActionsCount = 0;
} else if (window.obj495_onTap_runningActionsCount == 0) {
	obj495_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj495_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj495_onTap_activeActionGroupIndex = -1;
		$("#obj495").trigger("obj495_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 495) {
				console.warn("de-queueing event obj495." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj495").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj495_onTap_activeActionGroupIndex = 3;
	























};
obj124_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj124_onTap_activeActionGroupIndex = -1;
		$("#obj124").trigger("obj124_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 124) {
				console.warn("de-queueing event obj124." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj124").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj124_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_126();
function goToPage_126() {
	window.obj124_onTap_runningActionsCount = obj124_onTap_runningActionsCount + 1;
	$("#anchor22")[0].click();
	window.obj124_onTap_runningActionsCount = window.obj124_onTap_runningActionsCount - 1;
if (window.obj124_onTap_runningActionsCount < 0) {
	window.obj124_onTap_runningActionsCount = 0;
} else if (window.obj124_onTap_runningActionsCount == 0) {
	obj124_onTap_actionGroup1();
}
}






















};
obj124_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj124_onTap_activeActionGroupIndex = -1;
		$("#obj124").trigger("obj124_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 124) {
				console.warn("de-queueing event obj124." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj124").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj124_onTap_activeActionGroupIndex = 1;
	























};
obj127_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj127_onTap_activeActionGroupIndex = -1;
		$("#obj127").trigger("obj127_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 127) {
				console.warn("de-queueing event obj127." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj127").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj127_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_129();
function goToPage_129() {
	window.obj127_onTap_runningActionsCount = obj127_onTap_runningActionsCount + 1;
	$("#anchor23")[0].click();
	window.obj127_onTap_runningActionsCount = window.obj127_onTap_runningActionsCount - 1;
if (window.obj127_onTap_runningActionsCount < 0) {
	window.obj127_onTap_runningActionsCount = 0;
} else if (window.obj127_onTap_runningActionsCount == 0) {
	obj127_onTap_actionGroup1();
}
}






















};
obj127_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj127_onTap_activeActionGroupIndex = -1;
		$("#obj127").trigger("obj127_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 127) {
				console.warn("de-queueing event obj127." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj127").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj127_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

































/*
 *
 *   obj103: Event Touch Down
 *
 */
$("#obj103").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj103_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj103_onTap is still running");
	return;
}
var obj103_onTap_runningActionsCount = 0;
var obj103_onTap_loopCount = 0;
obj103_onTap_actionGroup0();
});










/*
 *
 *   obj106: Event Touch Down
 *
 */
$("#obj106").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj106_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj106_onTap is still running");
	return;
}
var obj106_onTap_runningActionsCount = 0;
var obj106_onTap_loopCount = 0;
obj106_onTap_actionGroup0();
});










/*
 *
 *   obj501: Event Touch Down
 *
 */
$("#obj501").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj501_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj501_onTap is still running");
	return;
}
var obj501_onTap_runningActionsCount = 0;
var obj501_onTap_loopCount = 0;
obj501_onTap_actionGroup0();
});




















/*
 *
 *   obj112: Event Touch Down
 *
 */
$("#obj112").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj112_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj112_onTap is still running");
	return;
}
var obj112_onTap_runningActionsCount = 0;
var obj112_onTap_loopCount = 0;
obj112_onTap_actionGroup0();
});










/*
 *
 *   obj118: Event Touch Down
 *
 */
$("#obj118").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj118_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj118_onTap is still running");
	return;
}
var obj118_onTap_runningActionsCount = 0;
var obj118_onTap_loopCount = 0;
obj118_onTap_actionGroup0();
});










/*
 *
 *   obj495: Event Touch Down
 *
 */
$("#obj495").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj495_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj495_onTap is still running");
	return;
}
var obj495_onTap_runningActionsCount = 0;
var obj495_onTap_loopCount = 0;
obj495_onTap_actionGroup0();
});










/*
 *
 *   obj124: Event Touch Down
 *
 */
$("#obj124").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj124_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj124_onTap is still running");
	return;
}
var obj124_onTap_runningActionsCount = 0;
var obj124_onTap_loopCount = 0;
obj124_onTap_actionGroup0();
});










/*
 *
 *   obj127: Event Touch Down
 *
 */
$("#obj127").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj127_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj127_onTap is still running");
	return;
}
var obj127_onTap_runningActionsCount = 0;
var obj127_onTap_loopCount = 0;
obj127_onTap_actionGroup0();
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
	
$("#obj683").trigger('SCEventShow');
$("#obj130").trigger('SCEventShow');
$("#obj8").trigger('SCEventShow');
$("#obj103").trigger('SCEventShow');
$("#obj106").trigger('SCEventShow');
$("#obj109").trigger('SCEventShow');
$("#obj112").trigger('SCEventShow');
$("#obj118").trigger('SCEventShow');
$("#obj124").trigger('SCEventShow');
$("#obj127").trigger('SCEventShow');
	
});