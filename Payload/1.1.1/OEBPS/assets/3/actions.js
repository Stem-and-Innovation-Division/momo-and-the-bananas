pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 685;
pubcoder.page.title = pubcoder.page.title || "3";
pubcoder.page.number = pubcoder.page.number || 3;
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
var obj693_onTap_activeActionGroupIndex = -1;
var obj693_onTap_runningActionsCount = 0;
var obj693_onTap_loopCount = 0;
var obj696_onTap_activeActionGroupIndex = -1;
var obj696_onTap_runningActionsCount = 0;
var obj696_onTap_loopCount = 0;
var obj702_onTap_activeActionGroupIndex = -1;
var obj702_onTap_runningActionsCount = 0;
var obj702_onTap_loopCount = 0;
var obj726_onTap_activeActionGroupIndex = -1;
var obj726_onTap_runningActionsCount = 0;
var obj726_onTap_loopCount = 0;
var obj708_onTap_activeActionGroupIndex = -1;
var obj708_onTap_runningActionsCount = 0;
var obj708_onTap_loopCount = 0;
var obj720_onTap_activeActionGroupIndex = -1;
var obj720_onTap_runningActionsCount = 0;
var obj720_onTap_loopCount = 0;
var obj717_onTap_activeActionGroupIndex = -1;
var obj717_onTap_runningActionsCount = 0;
var obj717_onTap_loopCount = 0;
var obj714_onTap_activeActionGroupIndex = -1;
var obj714_onTap_runningActionsCount = 0;
var obj714_onTap_loopCount = 0;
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
		
obj693_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj693_onTap_activeActionGroupIndex = -1;
		$("#obj693").trigger("obj693_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 693) {
				console.warn("de-queueing event obj693." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj693").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj693_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_695();
function goToPage_695() {
	window.obj693_onTap_runningActionsCount = obj693_onTap_runningActionsCount + 1;
	$("#anchor27")[0].click();
	window.obj693_onTap_runningActionsCount = window.obj693_onTap_runningActionsCount - 1;
if (window.obj693_onTap_runningActionsCount < 0) {
	window.obj693_onTap_runningActionsCount = 0;
} else if (window.obj693_onTap_runningActionsCount == 0) {
	obj693_onTap_actionGroup1();
}
}






















};
obj693_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj693_onTap_activeActionGroupIndex = -1;
		$("#obj693").trigger("obj693_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 693) {
				console.warn("de-queueing event obj693." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj693").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj693_onTap_activeActionGroupIndex = 1;
	























};
obj696_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj696_onTap_activeActionGroupIndex = -1;
		$("#obj696").trigger("obj696_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 696) {
				console.warn("de-queueing event obj696." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj696").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj696_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_698();
function goToPage_698() {
	window.obj696_onTap_runningActionsCount = obj696_onTap_runningActionsCount + 1;
	$("#anchor28")[0].click();
	window.obj696_onTap_runningActionsCount = window.obj696_onTap_runningActionsCount - 1;
if (window.obj696_onTap_runningActionsCount < 0) {
	window.obj696_onTap_runningActionsCount = 0;
} else if (window.obj696_onTap_runningActionsCount == 0) {
	obj696_onTap_actionGroup1();
}
}






















};
obj696_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj696_onTap_activeActionGroupIndex = -1;
		$("#obj696").trigger("obj696_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 696) {
				console.warn("de-queueing event obj696." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj696").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj696_onTap_activeActionGroupIndex = 1;
	























};
obj702_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj702_onTap_activeActionGroupIndex = -1;
		$("#obj702").trigger("obj702_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 702) {
				console.warn("de-queueing event obj702." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj702").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj702_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2104
(function(){
	window.obj702_onTap_runningActionsCount = obj702_onTap_runningActionsCount + 1;

	var selector = "#obj2104";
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
					window.obj702_onTap_runningActionsCount = window.obj702_onTap_runningActionsCount - 1;
if (window.obj702_onTap_runningActionsCount < 0) {
	window.obj702_onTap_runningActionsCount = 0;
} else if (window.obj702_onTap_runningActionsCount == 0) {
	obj702_onTap_actionGroup1();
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
				window.obj702_onTap_runningActionsCount = window.obj702_onTap_runningActionsCount - 1;
if (window.obj702_onTap_runningActionsCount < 0) {
	window.obj702_onTap_runningActionsCount = 0;
} else if (window.obj702_onTap_runningActionsCount == 0) {
	obj702_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj702_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj702_onTap_activeActionGroupIndex = -1;
		$("#obj702").trigger("obj702_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 702) {
				console.warn("de-queueing event obj702." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj702").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj702_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2104 
playMovie_705();
function playMovie_705() {
	window.obj702_onTap_runningActionsCount = obj702_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2104")[0];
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
		    window.obj702_onTap_runningActionsCount = window.obj702_onTap_runningActionsCount - 1;
if (window.obj702_onTap_runningActionsCount < 0) {
	window.obj702_onTap_runningActionsCount = 0;
} else if (window.obj702_onTap_runningActionsCount == 0) {
	obj702_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj702_onTap_runningActionsCount = window.obj702_onTap_runningActionsCount - 1;
if (window.obj702_onTap_runningActionsCount < 0) {
	window.obj702_onTap_runningActionsCount = 0;
} else if (window.obj702_onTap_runningActionsCount == 0) {
	obj702_onTap_actionGroup2();
}
	}
}



















};
obj702_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj702_onTap_activeActionGroupIndex = -1;
		$("#obj702").trigger("obj702_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 702) {
				console.warn("de-queueing event obj702." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj702").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj702_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj702 
hide_706();
function hide_706() {
	var selector = "#obj702";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj702_onTap_runningActionsCount = obj702_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj702_onTap_runningActionsCount = window.obj702_onTap_runningActionsCount - 1;
if (window.obj702_onTap_runningActionsCount < 0) {
	window.obj702_onTap_runningActionsCount = 0;
} else if (window.obj702_onTap_runningActionsCount == 0) {
	obj702_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_706(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj702_onTap_runningActionsCount = window.obj702_onTap_runningActionsCount - 1;
if (window.obj702_onTap_runningActionsCount < 0) {
	window.obj702_onTap_runningActionsCount = 0;
} else if (window.obj702_onTap_runningActionsCount == 0) {
	obj702_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj702_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj702_onTap_activeActionGroupIndex = -1;
		$("#obj702").trigger("obj702_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 702) {
				console.warn("de-queueing event obj702." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj702").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj702_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj726
(function(){
	window.obj702_onTap_runningActionsCount = obj702_onTap_runningActionsCount + 1;

	var selector = "#obj726";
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
					window.obj702_onTap_runningActionsCount = window.obj702_onTap_runningActionsCount - 1;
if (window.obj702_onTap_runningActionsCount < 0) {
	window.obj702_onTap_runningActionsCount = 0;
} else if (window.obj702_onTap_runningActionsCount == 0) {
	obj702_onTap_actionGroup4();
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
				window.obj702_onTap_runningActionsCount = window.obj702_onTap_runningActionsCount - 1;
if (window.obj702_onTap_runningActionsCount < 0) {
	window.obj702_onTap_runningActionsCount = 0;
} else if (window.obj702_onTap_runningActionsCount == 0) {
	obj702_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj702_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj702_onTap_activeActionGroupIndex = -1;
		$("#obj702").trigger("obj702_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 702) {
				console.warn("de-queueing event obj702." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj702").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj702_onTap_activeActionGroupIndex = 4;
	























};
obj726_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj726_onTap_activeActionGroupIndex = -1;
		$("#obj726").trigger("obj726_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 726) {
				console.warn("de-queueing event obj726." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj726").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj726_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2104 
hide_729();
function hide_729() {
	var selector = "#obj2104";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj726_onTap_runningActionsCount = obj726_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj726_onTap_runningActionsCount = window.obj726_onTap_runningActionsCount - 1;
if (window.obj726_onTap_runningActionsCount < 0) {
	window.obj726_onTap_runningActionsCount = 0;
} else if (window.obj726_onTap_runningActionsCount == 0) {
	obj726_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_729(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj726_onTap_runningActionsCount = window.obj726_onTap_runningActionsCount - 1;
if (window.obj726_onTap_runningActionsCount < 0) {
	window.obj726_onTap_runningActionsCount = 0;
} else if (window.obj726_onTap_runningActionsCount == 0) {
	obj726_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj726 
hide_730();
function hide_730() {
	var selector = "#obj726";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj726_onTap_runningActionsCount = obj726_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj726_onTap_runningActionsCount = window.obj726_onTap_runningActionsCount - 1;
if (window.obj726_onTap_runningActionsCount < 0) {
	window.obj726_onTap_runningActionsCount = 0;
} else if (window.obj726_onTap_runningActionsCount == 0) {
	obj726_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_730(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj726_onTap_runningActionsCount = window.obj726_onTap_runningActionsCount - 1;
if (window.obj726_onTap_runningActionsCount < 0) {
	window.obj726_onTap_runningActionsCount = 0;
} else if (window.obj726_onTap_runningActionsCount == 0) {
	obj726_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj702
(function(){
	window.obj726_onTap_runningActionsCount = obj726_onTap_runningActionsCount + 1;

	var selector = "#obj702";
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
					window.obj726_onTap_runningActionsCount = window.obj726_onTap_runningActionsCount - 1;
if (window.obj726_onTap_runningActionsCount < 0) {
	window.obj726_onTap_runningActionsCount = 0;
} else if (window.obj726_onTap_runningActionsCount == 0) {
	obj726_onTap_actionGroup1();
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
				window.obj726_onTap_runningActionsCount = window.obj726_onTap_runningActionsCount - 1;
if (window.obj726_onTap_runningActionsCount < 0) {
	window.obj726_onTap_runningActionsCount = 0;
} else if (window.obj726_onTap_runningActionsCount == 0) {
	obj726_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2104 
stopMovie_728();
function stopMovie_728() {
	window.obj726_onTap_runningActionsCount = obj726_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2104")[0];
	myVideo.pause();
	window.obj726_onTap_runningActionsCount = window.obj726_onTap_runningActionsCount - 1;
if (window.obj726_onTap_runningActionsCount < 0) {
	window.obj726_onTap_runningActionsCount = 0;
} else if (window.obj726_onTap_runningActionsCount == 0) {
	obj726_onTap_actionGroup1();
}
}


















};
obj726_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj726_onTap_activeActionGroupIndex = -1;
		$("#obj726").trigger("obj726_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 726) {
				console.warn("de-queueing event obj726." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj726").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj726_onTap_activeActionGroupIndex = 1;
	























};
obj708_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj708_onTap_activeActionGroupIndex = -1;
		$("#obj708").trigger("obj708_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 708) {
				console.warn("de-queueing event obj708." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj708").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj708_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj733 
hide_710();
function hide_710() {
	var selector = "#obj733";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj708_onTap_runningActionsCount = obj708_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj708_onTap_runningActionsCount = window.obj708_onTap_runningActionsCount - 1;
if (window.obj708_onTap_runningActionsCount < 0) {
	window.obj708_onTap_runningActionsCount = 0;
} else if (window.obj708_onTap_runningActionsCount == 0) {
	obj708_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_710(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj708_onTap_runningActionsCount = window.obj708_onTap_runningActionsCount - 1;
if (window.obj708_onTap_runningActionsCount < 0) {
	window.obj708_onTap_runningActionsCount = 0;
} else if (window.obj708_onTap_runningActionsCount == 0) {
	obj708_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj708_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj708_onTap_activeActionGroupIndex = -1;
		$("#obj708").trigger("obj708_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 708) {
				console.warn("de-queueing event obj708." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj708").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj708_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj733
(function(){
	window.obj708_onTap_runningActionsCount = obj708_onTap_runningActionsCount + 1;

	var selector = "#obj733";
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
					window.obj708_onTap_runningActionsCount = window.obj708_onTap_runningActionsCount - 1;
if (window.obj708_onTap_runningActionsCount < 0) {
	window.obj708_onTap_runningActionsCount = 0;
} else if (window.obj708_onTap_runningActionsCount == 0) {
	obj708_onTap_actionGroup2();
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
				window.obj708_onTap_runningActionsCount = window.obj708_onTap_runningActionsCount - 1;
if (window.obj708_onTap_runningActionsCount < 0) {
	window.obj708_onTap_runningActionsCount = 0;
} else if (window.obj708_onTap_runningActionsCount == 0) {
	obj708_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj708_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj708_onTap_activeActionGroupIndex = -1;
		$("#obj708").trigger("obj708_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 708) {
				console.warn("de-queueing event obj708." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj708").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj708_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj720
(function(){
	window.obj708_onTap_runningActionsCount = obj708_onTap_runningActionsCount + 1;

	var selector = "#obj720";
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
					window.obj708_onTap_runningActionsCount = window.obj708_onTap_runningActionsCount - 1;
if (window.obj708_onTap_runningActionsCount < 0) {
	window.obj708_onTap_runningActionsCount = 0;
} else if (window.obj708_onTap_runningActionsCount == 0) {
	obj708_onTap_actionGroup3();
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
				window.obj708_onTap_runningActionsCount = window.obj708_onTap_runningActionsCount - 1;
if (window.obj708_onTap_runningActionsCount < 0) {
	window.obj708_onTap_runningActionsCount = 0;
} else if (window.obj708_onTap_runningActionsCount == 0) {
	obj708_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj708_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj708_onTap_activeActionGroupIndex = -1;
		$("#obj708").trigger("obj708_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 708) {
				console.warn("de-queueing event obj708." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj708").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj708_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj708 
hide_713();
function hide_713() {
	var selector = "#obj708";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj708_onTap_runningActionsCount = obj708_onTap_runningActionsCount + 1;
	
	var animationType = "fadeOut";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj708_onTap_runningActionsCount = window.obj708_onTap_runningActionsCount - 1;
if (window.obj708_onTap_runningActionsCount < 0) {
	window.obj708_onTap_runningActionsCount = 0;
} else if (window.obj708_onTap_runningActionsCount == 0) {
	obj708_onTap_actionGroup4();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_713(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj708_onTap_runningActionsCount = window.obj708_onTap_runningActionsCount - 1;
if (window.obj708_onTap_runningActionsCount < 0) {
	window.obj708_onTap_runningActionsCount = 0;
} else if (window.obj708_onTap_runningActionsCount == 0) {
	obj708_onTap_actionGroup4();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj708_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj708_onTap_activeActionGroupIndex = -1;
		$("#obj708").trigger("obj708_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 708) {
				console.warn("de-queueing event obj708." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj708").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj708_onTap_activeActionGroupIndex = 4;
	























};
obj720_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj720_onTap_activeActionGroupIndex = -1;
		$("#obj720").trigger("obj720_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 720) {
				console.warn("de-queueing event obj720." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj720").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj720_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj733 
hide_722();
function hide_722() {
	var selector = "#obj733";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj720_onTap_runningActionsCount = obj720_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj720_onTap_runningActionsCount = window.obj720_onTap_runningActionsCount - 1;
if (window.obj720_onTap_runningActionsCount < 0) {
	window.obj720_onTap_runningActionsCount = 0;
} else if (window.obj720_onTap_runningActionsCount == 0) {
	obj720_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_722(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj720_onTap_runningActionsCount = window.obj720_onTap_runningActionsCount - 1;
if (window.obj720_onTap_runningActionsCount < 0) {
	window.obj720_onTap_runningActionsCount = 0;
} else if (window.obj720_onTap_runningActionsCount == 0) {
	obj720_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj720_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj720_onTap_activeActionGroupIndex = -1;
		$("#obj720").trigger("obj720_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 720) {
				console.warn("de-queueing event obj720." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj720").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj720_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj720 
hide_724();
function hide_724() {
	var selector = "#obj720";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj720_onTap_runningActionsCount = obj720_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj720_onTap_runningActionsCount = window.obj720_onTap_runningActionsCount - 1;
if (window.obj720_onTap_runningActionsCount < 0) {
	window.obj720_onTap_runningActionsCount = 0;
} else if (window.obj720_onTap_runningActionsCount == 0) {
	obj720_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_724(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj720_onTap_runningActionsCount = window.obj720_onTap_runningActionsCount - 1;
if (window.obj720_onTap_runningActionsCount < 0) {
	window.obj720_onTap_runningActionsCount = 0;
} else if (window.obj720_onTap_runningActionsCount == 0) {
	obj720_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj733
(function(){
	window.obj720_onTap_runningActionsCount = obj720_onTap_runningActionsCount + 1;

	var selector = "#obj733";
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
					window.obj720_onTap_runningActionsCount = window.obj720_onTap_runningActionsCount - 1;
if (window.obj720_onTap_runningActionsCount < 0) {
	window.obj720_onTap_runningActionsCount = 0;
} else if (window.obj720_onTap_runningActionsCount == 0) {
	obj720_onTap_actionGroup2();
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
				window.obj720_onTap_runningActionsCount = window.obj720_onTap_runningActionsCount - 1;
if (window.obj720_onTap_runningActionsCount < 0) {
	window.obj720_onTap_runningActionsCount = 0;
} else if (window.obj720_onTap_runningActionsCount == 0) {
	obj720_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj720_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj720_onTap_activeActionGroupIndex = -1;
		$("#obj720").trigger("obj720_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 720) {
				console.warn("de-queueing event obj720." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj720").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj720_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj708
(function(){
	window.obj720_onTap_runningActionsCount = obj720_onTap_runningActionsCount + 1;

	var selector = "#obj708";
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
					window.obj720_onTap_runningActionsCount = window.obj720_onTap_runningActionsCount - 1;
if (window.obj720_onTap_runningActionsCount < 0) {
	window.obj720_onTap_runningActionsCount = 0;
} else if (window.obj720_onTap_runningActionsCount == 0) {
	obj720_onTap_actionGroup3();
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
				window.obj720_onTap_runningActionsCount = window.obj720_onTap_runningActionsCount - 1;
if (window.obj720_onTap_runningActionsCount < 0) {
	window.obj720_onTap_runningActionsCount = 0;
} else if (window.obj720_onTap_runningActionsCount == 0) {
	obj720_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj720_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj720_onTap_activeActionGroupIndex = -1;
		$("#obj720").trigger("obj720_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 720) {
				console.warn("de-queueing event obj720." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj720").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj720_onTap_activeActionGroupIndex = 3;
	























};
obj717_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj717_onTap_activeActionGroupIndex = -1;
		$("#obj717").trigger("obj717_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 717) {
				console.warn("de-queueing event obj717." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj717").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj717_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_719();
function goToPage_719() {
	window.obj717_onTap_runningActionsCount = obj717_onTap_runningActionsCount + 1;
	$("#anchor29")[0].click();
	window.obj717_onTap_runningActionsCount = window.obj717_onTap_runningActionsCount - 1;
if (window.obj717_onTap_runningActionsCount < 0) {
	window.obj717_onTap_runningActionsCount = 0;
} else if (window.obj717_onTap_runningActionsCount == 0) {
	obj717_onTap_actionGroup1();
}
}






















};
obj717_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj717_onTap_activeActionGroupIndex = -1;
		$("#obj717").trigger("obj717_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 717) {
				console.warn("de-queueing event obj717." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj717").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj717_onTap_activeActionGroupIndex = 1;
	























};
obj714_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj714_onTap_activeActionGroupIndex = -1;
		$("#obj714").trigger("obj714_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 714) {
				console.warn("de-queueing event obj714." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj714").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj714_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_716();
function goToPage_716() {
	window.obj714_onTap_runningActionsCount = obj714_onTap_runningActionsCount + 1;
	$("#anchor30")[0].click();
	window.obj714_onTap_runningActionsCount = window.obj714_onTap_runningActionsCount - 1;
if (window.obj714_onTap_runningActionsCount < 0) {
	window.obj714_onTap_runningActionsCount = 0;
} else if (window.obj714_onTap_runningActionsCount == 0) {
	obj714_onTap_actionGroup1();
}
}






















};
obj714_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj714_onTap_activeActionGroupIndex = -1;
		$("#obj714").trigger("obj714_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 714) {
				console.warn("de-queueing event obj714." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj714").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj714_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		























/*
 *
 *   obj693: Event Touch Down
 *
 */
$("#obj693").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj693_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj693_onTap is still running");
	return;
}
var obj693_onTap_runningActionsCount = 0;
var obj693_onTap_loopCount = 0;
obj693_onTap_actionGroup0();
});










/*
 *
 *   obj696: Event Touch Down
 *
 */
$("#obj696").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj696_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj696_onTap is still running");
	return;
}
var obj696_onTap_runningActionsCount = 0;
var obj696_onTap_loopCount = 0;
obj696_onTap_actionGroup0();
});




















/*
 *
 *   obj702: Event Touch Down
 *
 */
$("#obj702").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj702_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj702_onTap is still running");
	return;
}
var obj702_onTap_runningActionsCount = 0;
var obj702_onTap_loopCount = 0;
obj702_onTap_actionGroup0();
});




















/*
 *
 *   obj726: Event Touch Down
 *
 */
$("#obj726").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj726_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj726_onTap is still running");
	return;
}
var obj726_onTap_runningActionsCount = 0;
var obj726_onTap_loopCount = 0;
obj726_onTap_actionGroup0();
});










/*
 *
 *   obj708: Event Touch Down
 *
 */
$("#obj708").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj708_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj708_onTap is still running");
	return;
}
var obj708_onTap_runningActionsCount = 0;
var obj708_onTap_loopCount = 0;
obj708_onTap_actionGroup0();
});










/*
 *
 *   obj720: Event Touch Down
 *
 */
$("#obj720").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj720_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj720_onTap is still running");
	return;
}
var obj720_onTap_runningActionsCount = 0;
var obj720_onTap_loopCount = 0;
obj720_onTap_actionGroup0();
});










/*
 *
 *   obj717: Event Touch Down
 *
 */
$("#obj717").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj717_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj717_onTap is still running");
	return;
}
var obj717_onTap_runningActionsCount = 0;
var obj717_onTap_loopCount = 0;
obj717_onTap_actionGroup0();
});










/*
 *
 *   obj714: Event Touch Down
 *
 */
$("#obj714").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj714_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj714_onTap is still running");
	return;
}
var obj714_onTap_runningActionsCount = 0;
var obj714_onTap_loopCount = 0;
obj714_onTap_actionGroup0();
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
	
$("#obj691").trigger('SCEventShow');
$("#obj1040").trigger('SCEventShow');
$("#obj693").trigger('SCEventShow');
$("#obj696").trigger('SCEventShow');
$("#obj733").trigger('SCEventShow');
$("#obj702").trigger('SCEventShow');
$("#obj699").trigger('SCEventShow');
$("#obj708").trigger('SCEventShow');
$("#obj717").trigger('SCEventShow');
$("#obj714").trigger('SCEventShow');
	
});