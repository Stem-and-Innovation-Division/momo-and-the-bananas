pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 1137;
pubcoder.page.title = pubcoder.page.title || "8";
pubcoder.page.number = pubcoder.page.number || 8;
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
var obj1143_onTap_activeActionGroupIndex = -1;
var obj1143_onTap_runningActionsCount = 0;
var obj1143_onTap_loopCount = 0;
var obj1146_onTap_activeActionGroupIndex = -1;
var obj1146_onTap_runningActionsCount = 0;
var obj1146_onTap_loopCount = 0;
var obj1152_onTap_activeActionGroupIndex = -1;
var obj1152_onTap_runningActionsCount = 0;
var obj1152_onTap_loopCount = 0;
var obj1176_onTap_activeActionGroupIndex = -1;
var obj1176_onTap_runningActionsCount = 0;
var obj1176_onTap_loopCount = 0;
var obj1170_onTap_activeActionGroupIndex = -1;
var obj1170_onTap_runningActionsCount = 0;
var obj1170_onTap_loopCount = 0;
var obj1158_onTap_activeActionGroupIndex = -1;
var obj1158_onTap_runningActionsCount = 0;
var obj1158_onTap_loopCount = 0;
var obj1167_onTap_activeActionGroupIndex = -1;
var obj1167_onTap_runningActionsCount = 0;
var obj1167_onTap_loopCount = 0;
var obj1164_onTap_activeActionGroupIndex = -1;
var obj1164_onTap_runningActionsCount = 0;
var obj1164_onTap_loopCount = 0;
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
		
obj1143_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1143_onTap_activeActionGroupIndex = -1;
		$("#obj1143").trigger("obj1143_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1143) {
				console.warn("de-queueing event obj1143." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1143").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1143_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1145();
function goToPage_1145() {
	window.obj1143_onTap_runningActionsCount = obj1143_onTap_runningActionsCount + 1;
	$("#anchor62")[0].click();
	window.obj1143_onTap_runningActionsCount = window.obj1143_onTap_runningActionsCount - 1;
if (window.obj1143_onTap_runningActionsCount < 0) {
	window.obj1143_onTap_runningActionsCount = 0;
} else if (window.obj1143_onTap_runningActionsCount == 0) {
	obj1143_onTap_actionGroup1();
}
}






















};
obj1143_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1143_onTap_activeActionGroupIndex = -1;
		$("#obj1143").trigger("obj1143_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1143) {
				console.warn("de-queueing event obj1143." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1143").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1143_onTap_activeActionGroupIndex = 1;
	























};
obj1146_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1146_onTap_activeActionGroupIndex = -1;
		$("#obj1146").trigger("obj1146_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1146) {
				console.warn("de-queueing event obj1146." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1146").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1146_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1148();
function goToPage_1148() {
	window.obj1146_onTap_runningActionsCount = obj1146_onTap_runningActionsCount + 1;
	$("#anchor63")[0].click();
	window.obj1146_onTap_runningActionsCount = window.obj1146_onTap_runningActionsCount - 1;
if (window.obj1146_onTap_runningActionsCount < 0) {
	window.obj1146_onTap_runningActionsCount = 0;
} else if (window.obj1146_onTap_runningActionsCount == 0) {
	obj1146_onTap_actionGroup1();
}
}






















};
obj1146_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1146_onTap_activeActionGroupIndex = -1;
		$("#obj1146").trigger("obj1146_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1146) {
				console.warn("de-queueing event obj1146." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1146").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1146_onTap_activeActionGroupIndex = 1;
	























};
obj1152_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1152_onTap_activeActionGroupIndex = -1;
		$("#obj1152").trigger("obj1152_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1152) {
				console.warn("de-queueing event obj1152." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1152").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1152_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2067
(function(){
	window.obj1152_onTap_runningActionsCount = obj1152_onTap_runningActionsCount + 1;

	var selector = "#obj2067";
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
					window.obj1152_onTap_runningActionsCount = window.obj1152_onTap_runningActionsCount - 1;
if (window.obj1152_onTap_runningActionsCount < 0) {
	window.obj1152_onTap_runningActionsCount = 0;
} else if (window.obj1152_onTap_runningActionsCount == 0) {
	obj1152_onTap_actionGroup1();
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
				window.obj1152_onTap_runningActionsCount = window.obj1152_onTap_runningActionsCount - 1;
if (window.obj1152_onTap_runningActionsCount < 0) {
	window.obj1152_onTap_runningActionsCount = 0;
} else if (window.obj1152_onTap_runningActionsCount == 0) {
	obj1152_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1152_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1152_onTap_activeActionGroupIndex = -1;
		$("#obj1152").trigger("obj1152_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1152) {
				console.warn("de-queueing event obj1152." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1152").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1152_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2067 
playMovie_1155();
function playMovie_1155() {
	window.obj1152_onTap_runningActionsCount = obj1152_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2067")[0];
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
		    window.obj1152_onTap_runningActionsCount = window.obj1152_onTap_runningActionsCount - 1;
if (window.obj1152_onTap_runningActionsCount < 0) {
	window.obj1152_onTap_runningActionsCount = 0;
} else if (window.obj1152_onTap_runningActionsCount == 0) {
	obj1152_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1152_onTap_runningActionsCount = window.obj1152_onTap_runningActionsCount - 1;
if (window.obj1152_onTap_runningActionsCount < 0) {
	window.obj1152_onTap_runningActionsCount = 0;
} else if (window.obj1152_onTap_runningActionsCount == 0) {
	obj1152_onTap_actionGroup2();
}
	}
}



















};
obj1152_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1152_onTap_activeActionGroupIndex = -1;
		$("#obj1152").trigger("obj1152_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1152) {
				console.warn("de-queueing event obj1152." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1152").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1152_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1152 
hide_1156();
function hide_1156() {
	var selector = "#obj1152";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1152_onTap_runningActionsCount = obj1152_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1152_onTap_runningActionsCount = window.obj1152_onTap_runningActionsCount - 1;
if (window.obj1152_onTap_runningActionsCount < 0) {
	window.obj1152_onTap_runningActionsCount = 0;
} else if (window.obj1152_onTap_runningActionsCount == 0) {
	obj1152_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1156(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1152_onTap_runningActionsCount = window.obj1152_onTap_runningActionsCount - 1;
if (window.obj1152_onTap_runningActionsCount < 0) {
	window.obj1152_onTap_runningActionsCount = 0;
} else if (window.obj1152_onTap_runningActionsCount == 0) {
	obj1152_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1152_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1152_onTap_activeActionGroupIndex = -1;
		$("#obj1152").trigger("obj1152_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1152) {
				console.warn("de-queueing event obj1152." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1152").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1152_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1176
(function(){
	window.obj1152_onTap_runningActionsCount = obj1152_onTap_runningActionsCount + 1;

	var selector = "#obj1176";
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
					window.obj1152_onTap_runningActionsCount = window.obj1152_onTap_runningActionsCount - 1;
if (window.obj1152_onTap_runningActionsCount < 0) {
	window.obj1152_onTap_runningActionsCount = 0;
} else if (window.obj1152_onTap_runningActionsCount == 0) {
	obj1152_onTap_actionGroup4();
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
				window.obj1152_onTap_runningActionsCount = window.obj1152_onTap_runningActionsCount - 1;
if (window.obj1152_onTap_runningActionsCount < 0) {
	window.obj1152_onTap_runningActionsCount = 0;
} else if (window.obj1152_onTap_runningActionsCount == 0) {
	obj1152_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1152_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1152_onTap_activeActionGroupIndex = -1;
		$("#obj1152").trigger("obj1152_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1152) {
				console.warn("de-queueing event obj1152." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1152").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1152_onTap_activeActionGroupIndex = 4;
	























};
obj1176_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1176_onTap_activeActionGroupIndex = -1;
		$("#obj1176").trigger("obj1176_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1176) {
				console.warn("de-queueing event obj1176." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1176").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1176_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2067 
hide_1179();
function hide_1179() {
	var selector = "#obj2067";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1176_onTap_runningActionsCount = obj1176_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1176_onTap_runningActionsCount = window.obj1176_onTap_runningActionsCount - 1;
if (window.obj1176_onTap_runningActionsCount < 0) {
	window.obj1176_onTap_runningActionsCount = 0;
} else if (window.obj1176_onTap_runningActionsCount == 0) {
	obj1176_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1179(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1176_onTap_runningActionsCount = window.obj1176_onTap_runningActionsCount - 1;
if (window.obj1176_onTap_runningActionsCount < 0) {
	window.obj1176_onTap_runningActionsCount = 0;
} else if (window.obj1176_onTap_runningActionsCount == 0) {
	obj1176_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1176 
hide_1180();
function hide_1180() {
	var selector = "#obj1176";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1176_onTap_runningActionsCount = obj1176_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1176_onTap_runningActionsCount = window.obj1176_onTap_runningActionsCount - 1;
if (window.obj1176_onTap_runningActionsCount < 0) {
	window.obj1176_onTap_runningActionsCount = 0;
} else if (window.obj1176_onTap_runningActionsCount == 0) {
	obj1176_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1180(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1176_onTap_runningActionsCount = window.obj1176_onTap_runningActionsCount - 1;
if (window.obj1176_onTap_runningActionsCount < 0) {
	window.obj1176_onTap_runningActionsCount = 0;
} else if (window.obj1176_onTap_runningActionsCount == 0) {
	obj1176_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1152
(function(){
	window.obj1176_onTap_runningActionsCount = obj1176_onTap_runningActionsCount + 1;

	var selector = "#obj1152";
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
					window.obj1176_onTap_runningActionsCount = window.obj1176_onTap_runningActionsCount - 1;
if (window.obj1176_onTap_runningActionsCount < 0) {
	window.obj1176_onTap_runningActionsCount = 0;
} else if (window.obj1176_onTap_runningActionsCount == 0) {
	obj1176_onTap_actionGroup1();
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
				window.obj1176_onTap_runningActionsCount = window.obj1176_onTap_runningActionsCount - 1;
if (window.obj1176_onTap_runningActionsCount < 0) {
	window.obj1176_onTap_runningActionsCount = 0;
} else if (window.obj1176_onTap_runningActionsCount == 0) {
	obj1176_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2067 
stopMovie_1178();
function stopMovie_1178() {
	window.obj1176_onTap_runningActionsCount = obj1176_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2067")[0];
	myVideo.pause();
	window.obj1176_onTap_runningActionsCount = window.obj1176_onTap_runningActionsCount - 1;
if (window.obj1176_onTap_runningActionsCount < 0) {
	window.obj1176_onTap_runningActionsCount = 0;
} else if (window.obj1176_onTap_runningActionsCount == 0) {
	obj1176_onTap_actionGroup1();
}
}


















};
obj1176_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1176_onTap_activeActionGroupIndex = -1;
		$("#obj1176").trigger("obj1176_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1176) {
				console.warn("de-queueing event obj1176." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1176").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1176_onTap_activeActionGroupIndex = 1;
	























};
obj1170_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1170_onTap_activeActionGroupIndex = -1;
		$("#obj1170").trigger("obj1170_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1170) {
				console.warn("de-queueing event obj1170." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1170").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1170_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1183 
hide_1172();
function hide_1172() {
	var selector = "#obj1183";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1170_onTap_runningActionsCount = obj1170_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1170_onTap_runningActionsCount = window.obj1170_onTap_runningActionsCount - 1;
if (window.obj1170_onTap_runningActionsCount < 0) {
	window.obj1170_onTap_runningActionsCount = 0;
} else if (window.obj1170_onTap_runningActionsCount == 0) {
	obj1170_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1172(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1170_onTap_runningActionsCount = window.obj1170_onTap_runningActionsCount - 1;
if (window.obj1170_onTap_runningActionsCount < 0) {
	window.obj1170_onTap_runningActionsCount = 0;
} else if (window.obj1170_onTap_runningActionsCount == 0) {
	obj1170_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1170_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1170_onTap_activeActionGroupIndex = -1;
		$("#obj1170").trigger("obj1170_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1170) {
				console.warn("de-queueing event obj1170." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1170").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1170_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj1170 
hide_1174();
function hide_1174() {
	var selector = "#obj1170";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1170_onTap_runningActionsCount = obj1170_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1170_onTap_runningActionsCount = window.obj1170_onTap_runningActionsCount - 1;
if (window.obj1170_onTap_runningActionsCount < 0) {
	window.obj1170_onTap_runningActionsCount = 0;
} else if (window.obj1170_onTap_runningActionsCount == 0) {
	obj1170_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1174(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1170_onTap_runningActionsCount = window.obj1170_onTap_runningActionsCount - 1;
if (window.obj1170_onTap_runningActionsCount < 0) {
	window.obj1170_onTap_runningActionsCount = 0;
} else if (window.obj1170_onTap_runningActionsCount == 0) {
	obj1170_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1183
(function(){
	window.obj1170_onTap_runningActionsCount = obj1170_onTap_runningActionsCount + 1;

	var selector = "#obj1183";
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
					window.obj1170_onTap_runningActionsCount = window.obj1170_onTap_runningActionsCount - 1;
if (window.obj1170_onTap_runningActionsCount < 0) {
	window.obj1170_onTap_runningActionsCount = 0;
} else if (window.obj1170_onTap_runningActionsCount == 0) {
	obj1170_onTap_actionGroup2();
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
				window.obj1170_onTap_runningActionsCount = window.obj1170_onTap_runningActionsCount - 1;
if (window.obj1170_onTap_runningActionsCount < 0) {
	window.obj1170_onTap_runningActionsCount = 0;
} else if (window.obj1170_onTap_runningActionsCount == 0) {
	obj1170_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1170_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1170_onTap_activeActionGroupIndex = -1;
		$("#obj1170").trigger("obj1170_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1170) {
				console.warn("de-queueing event obj1170." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1170").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1170_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj1158
(function(){
	window.obj1170_onTap_runningActionsCount = obj1170_onTap_runningActionsCount + 1;

	var selector = "#obj1158";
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
					window.obj1170_onTap_runningActionsCount = window.obj1170_onTap_runningActionsCount - 1;
if (window.obj1170_onTap_runningActionsCount < 0) {
	window.obj1170_onTap_runningActionsCount = 0;
} else if (window.obj1170_onTap_runningActionsCount == 0) {
	obj1170_onTap_actionGroup3();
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
				window.obj1170_onTap_runningActionsCount = window.obj1170_onTap_runningActionsCount - 1;
if (window.obj1170_onTap_runningActionsCount < 0) {
	window.obj1170_onTap_runningActionsCount = 0;
} else if (window.obj1170_onTap_runningActionsCount == 0) {
	obj1170_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1170_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1170_onTap_activeActionGroupIndex = -1;
		$("#obj1170").trigger("obj1170_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1170) {
				console.warn("de-queueing event obj1170." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1170").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1170_onTap_activeActionGroupIndex = 3;
	























};
obj1158_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1158_onTap_activeActionGroupIndex = -1;
		$("#obj1158").trigger("obj1158_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1158) {
				console.warn("de-queueing event obj1158." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1158").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1158_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1183 
hide_1160();
function hide_1160() {
	var selector = "#obj1183";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1158_onTap_runningActionsCount = obj1158_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1158_onTap_runningActionsCount = window.obj1158_onTap_runningActionsCount - 1;
if (window.obj1158_onTap_runningActionsCount < 0) {
	window.obj1158_onTap_runningActionsCount = 0;
} else if (window.obj1158_onTap_runningActionsCount == 0) {
	obj1158_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1160(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1158_onTap_runningActionsCount = window.obj1158_onTap_runningActionsCount - 1;
if (window.obj1158_onTap_runningActionsCount < 0) {
	window.obj1158_onTap_runningActionsCount = 0;
} else if (window.obj1158_onTap_runningActionsCount == 0) {
	obj1158_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1158_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1158_onTap_activeActionGroupIndex = -1;
		$("#obj1158").trigger("obj1158_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1158) {
				console.warn("de-queueing event obj1158." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1158").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1158_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj1183
(function(){
	window.obj1158_onTap_runningActionsCount = obj1158_onTap_runningActionsCount + 1;

	var selector = "#obj1183";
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
					window.obj1158_onTap_runningActionsCount = window.obj1158_onTap_runningActionsCount - 1;
if (window.obj1158_onTap_runningActionsCount < 0) {
	window.obj1158_onTap_runningActionsCount = 0;
} else if (window.obj1158_onTap_runningActionsCount == 0) {
	obj1158_onTap_actionGroup2();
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
				window.obj1158_onTap_runningActionsCount = window.obj1158_onTap_runningActionsCount - 1;
if (window.obj1158_onTap_runningActionsCount < 0) {
	window.obj1158_onTap_runningActionsCount = 0;
} else if (window.obj1158_onTap_runningActionsCount == 0) {
	obj1158_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1158_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1158_onTap_activeActionGroupIndex = -1;
		$("#obj1158").trigger("obj1158_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1158) {
				console.warn("de-queueing event obj1158." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1158").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1158_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj1170
(function(){
	window.obj1158_onTap_runningActionsCount = obj1158_onTap_runningActionsCount + 1;

	var selector = "#obj1170";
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
					window.obj1158_onTap_runningActionsCount = window.obj1158_onTap_runningActionsCount - 1;
if (window.obj1158_onTap_runningActionsCount < 0) {
	window.obj1158_onTap_runningActionsCount = 0;
} else if (window.obj1158_onTap_runningActionsCount == 0) {
	obj1158_onTap_actionGroup3();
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
				window.obj1158_onTap_runningActionsCount = window.obj1158_onTap_runningActionsCount - 1;
if (window.obj1158_onTap_runningActionsCount < 0) {
	window.obj1158_onTap_runningActionsCount = 0;
} else if (window.obj1158_onTap_runningActionsCount == 0) {
	obj1158_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1158_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1158_onTap_activeActionGroupIndex = -1;
		$("#obj1158").trigger("obj1158_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1158) {
				console.warn("de-queueing event obj1158." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1158").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1158_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj1158 
hide_1163();
function hide_1163() {
	var selector = "#obj1158";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1158_onTap_runningActionsCount = obj1158_onTap_runningActionsCount + 1;
	
	var animationType = "fadeOut";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1158_onTap_runningActionsCount = window.obj1158_onTap_runningActionsCount - 1;
if (window.obj1158_onTap_runningActionsCount < 0) {
	window.obj1158_onTap_runningActionsCount = 0;
} else if (window.obj1158_onTap_runningActionsCount == 0) {
	obj1158_onTap_actionGroup4();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1163(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1158_onTap_runningActionsCount = window.obj1158_onTap_runningActionsCount - 1;
if (window.obj1158_onTap_runningActionsCount < 0) {
	window.obj1158_onTap_runningActionsCount = 0;
} else if (window.obj1158_onTap_runningActionsCount == 0) {
	obj1158_onTap_actionGroup4();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1158_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1158_onTap_activeActionGroupIndex = -1;
		$("#obj1158").trigger("obj1158_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1158) {
				console.warn("de-queueing event obj1158." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1158").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1158_onTap_activeActionGroupIndex = 4;
	























};
obj1167_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1167_onTap_activeActionGroupIndex = -1;
		$("#obj1167").trigger("obj1167_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1167) {
				console.warn("de-queueing event obj1167." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1167").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1167_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1169();
function goToPage_1169() {
	window.obj1167_onTap_runningActionsCount = obj1167_onTap_runningActionsCount + 1;
	$("#anchor64")[0].click();
	window.obj1167_onTap_runningActionsCount = window.obj1167_onTap_runningActionsCount - 1;
if (window.obj1167_onTap_runningActionsCount < 0) {
	window.obj1167_onTap_runningActionsCount = 0;
} else if (window.obj1167_onTap_runningActionsCount == 0) {
	obj1167_onTap_actionGroup1();
}
}






















};
obj1167_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1167_onTap_activeActionGroupIndex = -1;
		$("#obj1167").trigger("obj1167_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1167) {
				console.warn("de-queueing event obj1167." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1167").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1167_onTap_activeActionGroupIndex = 1;
	























};
obj1164_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1164_onTap_activeActionGroupIndex = -1;
		$("#obj1164").trigger("obj1164_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1164) {
				console.warn("de-queueing event obj1164." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1164").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1164_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1166();
function goToPage_1166() {
	window.obj1164_onTap_runningActionsCount = obj1164_onTap_runningActionsCount + 1;
	$("#anchor65")[0].click();
	window.obj1164_onTap_runningActionsCount = window.obj1164_onTap_runningActionsCount - 1;
if (window.obj1164_onTap_runningActionsCount < 0) {
	window.obj1164_onTap_runningActionsCount = 0;
} else if (window.obj1164_onTap_runningActionsCount == 0) {
	obj1164_onTap_actionGroup1();
}
}






















};
obj1164_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1164_onTap_activeActionGroupIndex = -1;
		$("#obj1164").trigger("obj1164_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1164) {
				console.warn("de-queueing event obj1164." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1164").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1164_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		























/*
 *
 *   obj1143: Event Touch Down
 *
 */
$("#obj1143").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1143_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1143_onTap is still running");
	return;
}
var obj1143_onTap_runningActionsCount = 0;
var obj1143_onTap_loopCount = 0;
obj1143_onTap_actionGroup0();
});










/*
 *
 *   obj1146: Event Touch Down
 *
 */
$("#obj1146").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1146_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1146_onTap is still running");
	return;
}
var obj1146_onTap_runningActionsCount = 0;
var obj1146_onTap_loopCount = 0;
obj1146_onTap_actionGroup0();
});






























/*
 *
 *   obj1152: Event Touch Down
 *
 */
$("#obj1152").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1152_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1152_onTap is still running");
	return;
}
var obj1152_onTap_runningActionsCount = 0;
var obj1152_onTap_loopCount = 0;
obj1152_onTap_actionGroup0();
});










/*
 *
 *   obj1176: Event Touch Down
 *
 */
$("#obj1176").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1176_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1176_onTap is still running");
	return;
}
var obj1176_onTap_runningActionsCount = 0;
var obj1176_onTap_loopCount = 0;
obj1176_onTap_actionGroup0();
});










/*
 *
 *   obj1170: Event Touch Down
 *
 */
$("#obj1170").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1170_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1170_onTap is still running");
	return;
}
var obj1170_onTap_runningActionsCount = 0;
var obj1170_onTap_loopCount = 0;
obj1170_onTap_actionGroup0();
});










/*
 *
 *   obj1158: Event Touch Down
 *
 */
$("#obj1158").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1158_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1158_onTap is still running");
	return;
}
var obj1158_onTap_runningActionsCount = 0;
var obj1158_onTap_loopCount = 0;
obj1158_onTap_actionGroup0();
});










/*
 *
 *   obj1167: Event Touch Down
 *
 */
$("#obj1167").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1167_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1167_onTap is still running");
	return;
}
var obj1167_onTap_runningActionsCount = 0;
var obj1167_onTap_loopCount = 0;
obj1167_onTap_actionGroup0();
});










/*
 *
 *   obj1164: Event Touch Down
 *
 */
$("#obj1164").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1164_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1164_onTap is still running");
	return;
}
var obj1164_onTap_runningActionsCount = 0;
var obj1164_onTap_loopCount = 0;
obj1164_onTap_actionGroup0();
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
	
$("#obj1141").trigger('SCEventShow');
$("#obj1190").trigger('SCEventShow');
$("#obj1143").trigger('SCEventShow');
$("#obj1146").trigger('SCEventShow');
$("#obj1183").trigger('SCEventShow');
$("#obj1149").trigger('SCEventShow');
$("#obj1152").trigger('SCEventShow');
$("#obj1158").trigger('SCEventShow');
$("#obj1167").trigger('SCEventShow');
$("#obj1164").trigger('SCEventShow');
	
});