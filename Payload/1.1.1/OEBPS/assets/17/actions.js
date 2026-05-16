pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 2647;
pubcoder.page.title = pubcoder.page.title || "17";
pubcoder.page.number = pubcoder.page.number || 17;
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
var obj2656_onTap_activeActionGroupIndex = -1;
var obj2656_onTap_runningActionsCount = 0;
var obj2656_onTap_loopCount = 0;
var obj2659_onTap_activeActionGroupIndex = -1;
var obj2659_onTap_runningActionsCount = 0;
var obj2659_onTap_loopCount = 0;
var obj2684_onTap_activeActionGroupIndex = -1;
var obj2684_onTap_runningActionsCount = 0;
var obj2684_onTap_loopCount = 0;
var obj2665_onTap_activeActionGroupIndex = -1;
var obj2665_onTap_runningActionsCount = 0;
var obj2665_onTap_loopCount = 0;
var obj2681_onTap_activeActionGroupIndex = -1;
var obj2681_onTap_runningActionsCount = 0;
var obj2681_onTap_loopCount = 0;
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
	
(function (){
	const objId = "#obj2696";
	const options = {
    quiz: [{"answers":[{"choice":"obj2696_1_1_1","correct":false},{"choice":"obj2696_1_1_2","correct":true},{"choice":"obj2696_1_1_3","correct":false},{"choice":"obj2696_1_1_4","correct":false}],"question":"obj2696_1_1"},{"answers":[{"choice":"obj2696_1_2_1","correct":true},{"choice":"obj2696_1_2_2","correct":false},{"choice":"obj2696_1_2_3","correct":false},{"choice":"obj2696_1_2_4","correct":false}],"question":"obj2696_1_2"},{"answers":[{"choice":"obj2696_1_3_1","correct":false},{"choice":"obj2696_1_3_2","correct":true},{"choice":"obj2696_1_3_3","correct":false},{"choice":"obj2696_1_3_4","correct":false}],"question":"obj2696_1_3"},{"answers":[{"choice":"obj2696_1_4_1","correct":true},{"choice":"obj2696_1_4_2","correct":false},{"choice":"obj2696_1_4_3","correct":false},{"choice":"obj2696_1_4_4","correct":false}],"question":"obj2696_1_4"},{"answers":[{"choice":"obj2696_1_5_1","correct":false},{"choice":"obj2696_1_5_2","correct":false},{"choice":"obj2696_1_5_3","correct":true},{"choice":"obj2696_1_5_4","correct":false}],"question":"obj2696_1_5"}],
    assessmentID: "quiz2696",
    assessmentCategory: "",
    
    uncompletedMessage: "Missing Answers!",
    perfectMessage: "Perfect!",
    mode: "ask-all",
    layout: "paged",
    numberOfQuestionsToAsk: 5,
    showMissed: true,
    enableReset: true,
    autosave: false,
    correctAnswerAccessibilityLabel: "(Correct Answer)",
    wrongAnswerAccessibilityLabel: "(Wrong Answer)",
    missingAnswerAccessibilityLabel: "(Missing Answer)"
	};
	var controller = new SCQuiz(objId, options);
	pubcoder.controllers.SCQuiz = pubcoder.controllers.SCQuiz || {};
	pubcoder.controllers.SCQuiz[objId] = controller;
	pubcoder.controllers.all[objId] = controller;
})();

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
		
obj2656_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2656_onTap_activeActionGroupIndex = -1;
		$("#obj2656").trigger("obj2656_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2656) {
				console.warn("de-queueing event obj2656." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2656").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2656_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2658();
function goToPage_2658() {
	window.obj2656_onTap_runningActionsCount = obj2656_onTap_runningActionsCount + 1;
	$("#anchor125")[0].click();
	window.obj2656_onTap_runningActionsCount = window.obj2656_onTap_runningActionsCount - 1;
if (window.obj2656_onTap_runningActionsCount < 0) {
	window.obj2656_onTap_runningActionsCount = 0;
} else if (window.obj2656_onTap_runningActionsCount == 0) {
	obj2656_onTap_actionGroup1();
}
}






















};
obj2656_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2656_onTap_activeActionGroupIndex = -1;
		$("#obj2656").trigger("obj2656_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2656) {
				console.warn("de-queueing event obj2656." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2656").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2656_onTap_activeActionGroupIndex = 1;
	























};
obj2659_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2659_onTap_activeActionGroupIndex = -1;
		$("#obj2659").trigger("obj2659_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2659) {
				console.warn("de-queueing event obj2659." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2659").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2659_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2661();
function goToPage_2661() {
	window.obj2659_onTap_runningActionsCount = obj2659_onTap_runningActionsCount + 1;
	$("#anchor126")[0].click();
	window.obj2659_onTap_runningActionsCount = window.obj2659_onTap_runningActionsCount - 1;
if (window.obj2659_onTap_runningActionsCount < 0) {
	window.obj2659_onTap_runningActionsCount = 0;
} else if (window.obj2659_onTap_runningActionsCount == 0) {
	obj2659_onTap_actionGroup1();
}
}






















};
obj2659_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2659_onTap_activeActionGroupIndex = -1;
		$("#obj2659").trigger("obj2659_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2659) {
				console.warn("de-queueing event obj2659." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2659").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2659_onTap_activeActionGroupIndex = 1;
	























};
obj2684_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2684_onTap_activeActionGroupIndex = -1;
		$("#obj2684").trigger("obj2684_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2684) {
				console.warn("de-queueing event obj2684." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2684").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2684_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2845
(function(){
	window.obj2684_onTap_runningActionsCount = obj2684_onTap_runningActionsCount + 1;

	var selector = "#obj2845";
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
					window.obj2684_onTap_runningActionsCount = window.obj2684_onTap_runningActionsCount - 1;
if (window.obj2684_onTap_runningActionsCount < 0) {
	window.obj2684_onTap_runningActionsCount = 0;
} else if (window.obj2684_onTap_runningActionsCount == 0) {
	obj2684_onTap_actionGroup1();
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
				window.obj2684_onTap_runningActionsCount = window.obj2684_onTap_runningActionsCount - 1;
if (window.obj2684_onTap_runningActionsCount < 0) {
	window.obj2684_onTap_runningActionsCount = 0;
} else if (window.obj2684_onTap_runningActionsCount == 0) {
	obj2684_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj2684_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2684_onTap_activeActionGroupIndex = -1;
		$("#obj2684").trigger("obj2684_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2684) {
				console.warn("de-queueing event obj2684." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2684").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2684_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2845 
playMovie_2687();
function playMovie_2687() {
	window.obj2684_onTap_runningActionsCount = obj2684_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2845")[0];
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
		    window.obj2684_onTap_runningActionsCount = window.obj2684_onTap_runningActionsCount - 1;
if (window.obj2684_onTap_runningActionsCount < 0) {
	window.obj2684_onTap_runningActionsCount = 0;
} else if (window.obj2684_onTap_runningActionsCount == 0) {
	obj2684_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj2684_onTap_runningActionsCount = window.obj2684_onTap_runningActionsCount - 1;
if (window.obj2684_onTap_runningActionsCount < 0) {
	window.obj2684_onTap_runningActionsCount = 0;
} else if (window.obj2684_onTap_runningActionsCount == 0) {
	obj2684_onTap_actionGroup2();
}
	}
}



















};
obj2684_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2684_onTap_activeActionGroupIndex = -1;
		$("#obj2684").trigger("obj2684_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2684) {
				console.warn("de-queueing event obj2684." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2684").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2684_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj2684 
hide_2688();
function hide_2688() {
	var selector = "#obj2684";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2684_onTap_runningActionsCount = obj2684_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2684_onTap_runningActionsCount = window.obj2684_onTap_runningActionsCount - 1;
if (window.obj2684_onTap_runningActionsCount < 0) {
	window.obj2684_onTap_runningActionsCount = 0;
} else if (window.obj2684_onTap_runningActionsCount == 0) {
	obj2684_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2688(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2684_onTap_runningActionsCount = window.obj2684_onTap_runningActionsCount - 1;
if (window.obj2684_onTap_runningActionsCount < 0) {
	window.obj2684_onTap_runningActionsCount = 0;
} else if (window.obj2684_onTap_runningActionsCount == 0) {
	obj2684_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj2684_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2684_onTap_activeActionGroupIndex = -1;
		$("#obj2684").trigger("obj2684_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2684) {
				console.warn("de-queueing event obj2684." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2684").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2684_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj2665
(function(){
	window.obj2684_onTap_runningActionsCount = obj2684_onTap_runningActionsCount + 1;

	var selector = "#obj2665";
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
					window.obj2684_onTap_runningActionsCount = window.obj2684_onTap_runningActionsCount - 1;
if (window.obj2684_onTap_runningActionsCount < 0) {
	window.obj2684_onTap_runningActionsCount = 0;
} else if (window.obj2684_onTap_runningActionsCount == 0) {
	obj2684_onTap_actionGroup4();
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
				window.obj2684_onTap_runningActionsCount = window.obj2684_onTap_runningActionsCount - 1;
if (window.obj2684_onTap_runningActionsCount < 0) {
	window.obj2684_onTap_runningActionsCount = 0;
} else if (window.obj2684_onTap_runningActionsCount == 0) {
	obj2684_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj2684_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2684_onTap_activeActionGroupIndex = -1;
		$("#obj2684").trigger("obj2684_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2684) {
				console.warn("de-queueing event obj2684." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2684").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2684_onTap_activeActionGroupIndex = 4;
	























};
obj2665_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2665_onTap_activeActionGroupIndex = -1;
		$("#obj2665").trigger("obj2665_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2665) {
				console.warn("de-queueing event obj2665." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2665").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2665_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2845 
hide_2668();
function hide_2668() {
	var selector = "#obj2845";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2665_onTap_runningActionsCount = obj2665_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2665_onTap_runningActionsCount = window.obj2665_onTap_runningActionsCount - 1;
if (window.obj2665_onTap_runningActionsCount < 0) {
	window.obj2665_onTap_runningActionsCount = 0;
} else if (window.obj2665_onTap_runningActionsCount == 0) {
	obj2665_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2668(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2665_onTap_runningActionsCount = window.obj2665_onTap_runningActionsCount - 1;
if (window.obj2665_onTap_runningActionsCount < 0) {
	window.obj2665_onTap_runningActionsCount = 0;
} else if (window.obj2665_onTap_runningActionsCount == 0) {
	obj2665_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj2665 
hide_2669();
function hide_2669() {
	var selector = "#obj2665";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2665_onTap_runningActionsCount = obj2665_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2665_onTap_runningActionsCount = window.obj2665_onTap_runningActionsCount - 1;
if (window.obj2665_onTap_runningActionsCount < 0) {
	window.obj2665_onTap_runningActionsCount = 0;
} else if (window.obj2665_onTap_runningActionsCount == 0) {
	obj2665_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2669(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2665_onTap_runningActionsCount = window.obj2665_onTap_runningActionsCount - 1;
if (window.obj2665_onTap_runningActionsCount < 0) {
	window.obj2665_onTap_runningActionsCount = 0;
} else if (window.obj2665_onTap_runningActionsCount == 0) {
	obj2665_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj2684
(function(){
	window.obj2665_onTap_runningActionsCount = obj2665_onTap_runningActionsCount + 1;

	var selector = "#obj2684";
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
					window.obj2665_onTap_runningActionsCount = window.obj2665_onTap_runningActionsCount - 1;
if (window.obj2665_onTap_runningActionsCount < 0) {
	window.obj2665_onTap_runningActionsCount = 0;
} else if (window.obj2665_onTap_runningActionsCount == 0) {
	obj2665_onTap_actionGroup1();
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
				window.obj2665_onTap_runningActionsCount = window.obj2665_onTap_runningActionsCount - 1;
if (window.obj2665_onTap_runningActionsCount < 0) {
	window.obj2665_onTap_runningActionsCount = 0;
} else if (window.obj2665_onTap_runningActionsCount == 0) {
	obj2665_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2845 
stopMovie_2667();
function stopMovie_2667() {
	window.obj2665_onTap_runningActionsCount = obj2665_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2845")[0];
	myVideo.pause();
	window.obj2665_onTap_runningActionsCount = window.obj2665_onTap_runningActionsCount - 1;
if (window.obj2665_onTap_runningActionsCount < 0) {
	window.obj2665_onTap_runningActionsCount = 0;
} else if (window.obj2665_onTap_runningActionsCount == 0) {
	obj2665_onTap_actionGroup1();
}
}


















};
obj2665_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2665_onTap_activeActionGroupIndex = -1;
		$("#obj2665").trigger("obj2665_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2665) {
				console.warn("de-queueing event obj2665." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2665").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2665_onTap_activeActionGroupIndex = 1;
	























};
obj2681_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2681_onTap_activeActionGroupIndex = -1;
		$("#obj2681").trigger("obj2681_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2681) {
				console.warn("de-queueing event obj2681." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2681").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2681_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2683();
function goToPage_2683() {
	window.obj2681_onTap_runningActionsCount = obj2681_onTap_runningActionsCount + 1;
	$("#anchor127")[0].click();
	window.obj2681_onTap_runningActionsCount = window.obj2681_onTap_runningActionsCount - 1;
if (window.obj2681_onTap_runningActionsCount < 0) {
	window.obj2681_onTap_runningActionsCount = 0;
} else if (window.obj2681_onTap_runningActionsCount == 0) {
	obj2681_onTap_actionGroup1();
}
}






















};
obj2681_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2681_onTap_activeActionGroupIndex = -1;
		$("#obj2681").trigger("obj2681_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2681) {
				console.warn("de-queueing event obj2681." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2681").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2681_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		











































/*
 *
 *   obj2656: Event Touch Down
 *
 */
$("#obj2656").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2656_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2656_onTap is still running");
	return;
}
var obj2656_onTap_runningActionsCount = 0;
var obj2656_onTap_loopCount = 0;
obj2656_onTap_actionGroup0();
});










/*
 *
 *   obj2659: Event Touch Down
 *
 */
$("#obj2659").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2659_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2659_onTap is still running");
	return;
}
var obj2659_onTap_runningActionsCount = 0;
var obj2659_onTap_loopCount = 0;
obj2659_onTap_actionGroup0();
});










/*
 *
 *   obj2684: Event Touch Down
 *
 */
$("#obj2684").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2684_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2684_onTap is still running");
	return;
}
var obj2684_onTap_runningActionsCount = 0;
var obj2684_onTap_loopCount = 0;
obj2684_onTap_actionGroup0();
});










/*
 *
 *   obj2665: Event Touch Down
 *
 */
$("#obj2665").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2665_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2665_onTap is still running");
	return;
}
var obj2665_onTap_runningActionsCount = 0;
var obj2665_onTap_loopCount = 0;
obj2665_onTap_actionGroup0();
});




















/*
 *
 *   obj2681: Event Touch Down
 *
 */
$("#obj2681").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2681_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2681_onTap is still running");
	return;
}
var obj2681_onTap_runningActionsCount = 0;
var obj2681_onTap_loopCount = 0;
obj2681_onTap_actionGroup0();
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
	
$("#obj2652").trigger('SCEventShow');
$("#obj2696").trigger('SCEventShow');
$("#obj2654").trigger('SCEventShow');
$("#obj2656").trigger('SCEventShow');
$("#obj2659").trigger('SCEventShow');
$("#obj2684").trigger('SCEventShow');
$("#obj2662").trigger('SCEventShow');
$("#obj2681").trigger('SCEventShow');
	
});