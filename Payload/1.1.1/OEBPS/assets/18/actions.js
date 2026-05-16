pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 2726;
pubcoder.page.title = pubcoder.page.title || "18";
pubcoder.page.number = pubcoder.page.number || 18;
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
var obj2733_onTap_activeActionGroupIndex = -1;
var obj2733_onTap_runningActionsCount = 0;
var obj2733_onTap_loopCount = 0;
var obj2736_onTap_activeActionGroupIndex = -1;
var obj2736_onTap_runningActionsCount = 0;
var obj2736_onTap_loopCount = 0;
var obj2761_onTap_activeActionGroupIndex = -1;
var obj2761_onTap_runningActionsCount = 0;
var obj2761_onTap_loopCount = 0;
var obj2742_onTap_activeActionGroupIndex = -1;
var obj2742_onTap_runningActionsCount = 0;
var obj2742_onTap_loopCount = 0;
var obj2758_onTap_activeActionGroupIndex = -1;
var obj2758_onTap_runningActionsCount = 0;
var obj2758_onTap_loopCount = 0;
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
	
(function (){
	const objId = "obj2800";
	const config = {
		appdata: {
			statements: [
    {
        "index": "0",
        "text": "1.\tMomo climbs onto the coop.    ",
        "isTrue": true
    },
    {
        "index": "1",
        "text": "2.\tMomo likes to eat bananas.",
        "isTrue": true
    },
    {
        "index": "2",
        "text": "3.\tThe dog bites Momo’s tail. ",
        "isTrue": true
    },
    {
        "index": "3",
        "text": "4.\tThe monkey runs behind the dog. ",
        "isTrue": false
    },
    {
        "index": "4",
        "text": "5.\tThe monkey got the bananas from the tree.",
        "isTrue": false
    }
]
,
			checksum: "7EC5337490532B3001B868B8BE089EA2",
			assessmentID: "truefalse2800",
			assessmentCategory: ""
		},
		options: {
			randomStatementsToDisplay: 0,
			labelTrue: "True",
			labelFalse: "False",
			revealCorrectAnswers: true,
			correctAnswerAccessibilityLabel : "(Correct Answer)",
			wrongAnswerAccessibilityLabel: "(Wrong Answer)",
			missingAnswerAccessibilityLabel : "(Missing Answer)"
		}
	};
	
	var controller = new SCTrueFalse(objId, config);
	pubcoder.controllers.SCTrueFalse = pubcoder.controllers.SCTrueFalse || {};
	pubcoder.controllers.SCTrueFalse[objId] = controller;
	pubcoder.controllers.all[objId] = controller;
})();
	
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
		
obj2733_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2733_onTap_activeActionGroupIndex = -1;
		$("#obj2733").trigger("obj2733_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2733) {
				console.warn("de-queueing event obj2733." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2733").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2733_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2735();
function goToPage_2735() {
	window.obj2733_onTap_runningActionsCount = obj2733_onTap_runningActionsCount + 1;
	$("#anchor131")[0].click();
	window.obj2733_onTap_runningActionsCount = window.obj2733_onTap_runningActionsCount - 1;
if (window.obj2733_onTap_runningActionsCount < 0) {
	window.obj2733_onTap_runningActionsCount = 0;
} else if (window.obj2733_onTap_runningActionsCount == 0) {
	obj2733_onTap_actionGroup1();
}
}






















};
obj2733_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2733_onTap_activeActionGroupIndex = -1;
		$("#obj2733").trigger("obj2733_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2733) {
				console.warn("de-queueing event obj2733." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2733").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2733_onTap_activeActionGroupIndex = 1;
	























};
obj2736_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2736_onTap_activeActionGroupIndex = -1;
		$("#obj2736").trigger("obj2736_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2736) {
				console.warn("de-queueing event obj2736." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2736").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2736_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2738();
function goToPage_2738() {
	window.obj2736_onTap_runningActionsCount = obj2736_onTap_runningActionsCount + 1;
	$("#anchor132")[0].click();
	window.obj2736_onTap_runningActionsCount = window.obj2736_onTap_runningActionsCount - 1;
if (window.obj2736_onTap_runningActionsCount < 0) {
	window.obj2736_onTap_runningActionsCount = 0;
} else if (window.obj2736_onTap_runningActionsCount == 0) {
	obj2736_onTap_actionGroup1();
}
}






















};
obj2736_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2736_onTap_activeActionGroupIndex = -1;
		$("#obj2736").trigger("obj2736_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2736) {
				console.warn("de-queueing event obj2736." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2736").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2736_onTap_activeActionGroupIndex = 1;
	























};
obj2761_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2761_onTap_activeActionGroupIndex = -1;
		$("#obj2761").trigger("obj2761_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2761) {
				console.warn("de-queueing event obj2761." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2761").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2761_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2890
(function(){
	window.obj2761_onTap_runningActionsCount = obj2761_onTap_runningActionsCount + 1;

	var selector = "#obj2890";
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
					window.obj2761_onTap_runningActionsCount = window.obj2761_onTap_runningActionsCount - 1;
if (window.obj2761_onTap_runningActionsCount < 0) {
	window.obj2761_onTap_runningActionsCount = 0;
} else if (window.obj2761_onTap_runningActionsCount == 0) {
	obj2761_onTap_actionGroup1();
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
				window.obj2761_onTap_runningActionsCount = window.obj2761_onTap_runningActionsCount - 1;
if (window.obj2761_onTap_runningActionsCount < 0) {
	window.obj2761_onTap_runningActionsCount = 0;
} else if (window.obj2761_onTap_runningActionsCount == 0) {
	obj2761_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj2761_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2761_onTap_activeActionGroupIndex = -1;
		$("#obj2761").trigger("obj2761_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2761) {
				console.warn("de-queueing event obj2761." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2761").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2761_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2890 
playMovie_2764();
function playMovie_2764() {
	window.obj2761_onTap_runningActionsCount = obj2761_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2890")[0];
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
		    window.obj2761_onTap_runningActionsCount = window.obj2761_onTap_runningActionsCount - 1;
if (window.obj2761_onTap_runningActionsCount < 0) {
	window.obj2761_onTap_runningActionsCount = 0;
} else if (window.obj2761_onTap_runningActionsCount == 0) {
	obj2761_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj2761_onTap_runningActionsCount = window.obj2761_onTap_runningActionsCount - 1;
if (window.obj2761_onTap_runningActionsCount < 0) {
	window.obj2761_onTap_runningActionsCount = 0;
} else if (window.obj2761_onTap_runningActionsCount == 0) {
	obj2761_onTap_actionGroup2();
}
	}
}



















};
obj2761_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2761_onTap_activeActionGroupIndex = -1;
		$("#obj2761").trigger("obj2761_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2761) {
				console.warn("de-queueing event obj2761." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2761").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2761_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj2761 
hide_2765();
function hide_2765() {
	var selector = "#obj2761";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2761_onTap_runningActionsCount = obj2761_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2761_onTap_runningActionsCount = window.obj2761_onTap_runningActionsCount - 1;
if (window.obj2761_onTap_runningActionsCount < 0) {
	window.obj2761_onTap_runningActionsCount = 0;
} else if (window.obj2761_onTap_runningActionsCount == 0) {
	obj2761_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2765(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2761_onTap_runningActionsCount = window.obj2761_onTap_runningActionsCount - 1;
if (window.obj2761_onTap_runningActionsCount < 0) {
	window.obj2761_onTap_runningActionsCount = 0;
} else if (window.obj2761_onTap_runningActionsCount == 0) {
	obj2761_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj2761_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2761_onTap_activeActionGroupIndex = -1;
		$("#obj2761").trigger("obj2761_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2761) {
				console.warn("de-queueing event obj2761." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2761").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2761_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj2742
(function(){
	window.obj2761_onTap_runningActionsCount = obj2761_onTap_runningActionsCount + 1;

	var selector = "#obj2742";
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
					window.obj2761_onTap_runningActionsCount = window.obj2761_onTap_runningActionsCount - 1;
if (window.obj2761_onTap_runningActionsCount < 0) {
	window.obj2761_onTap_runningActionsCount = 0;
} else if (window.obj2761_onTap_runningActionsCount == 0) {
	obj2761_onTap_actionGroup4();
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
				window.obj2761_onTap_runningActionsCount = window.obj2761_onTap_runningActionsCount - 1;
if (window.obj2761_onTap_runningActionsCount < 0) {
	window.obj2761_onTap_runningActionsCount = 0;
} else if (window.obj2761_onTap_runningActionsCount == 0) {
	obj2761_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj2761_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2761_onTap_activeActionGroupIndex = -1;
		$("#obj2761").trigger("obj2761_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2761) {
				console.warn("de-queueing event obj2761." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2761").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2761_onTap_activeActionGroupIndex = 4;
	























};
obj2742_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2742_onTap_activeActionGroupIndex = -1;
		$("#obj2742").trigger("obj2742_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2742) {
				console.warn("de-queueing event obj2742." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2742").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2742_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2890 
hide_2745();
function hide_2745() {
	var selector = "#obj2890";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2742_onTap_runningActionsCount = obj2742_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2742_onTap_runningActionsCount = window.obj2742_onTap_runningActionsCount - 1;
if (window.obj2742_onTap_runningActionsCount < 0) {
	window.obj2742_onTap_runningActionsCount = 0;
} else if (window.obj2742_onTap_runningActionsCount == 0) {
	obj2742_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2745(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2742_onTap_runningActionsCount = window.obj2742_onTap_runningActionsCount - 1;
if (window.obj2742_onTap_runningActionsCount < 0) {
	window.obj2742_onTap_runningActionsCount = 0;
} else if (window.obj2742_onTap_runningActionsCount == 0) {
	obj2742_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj2742 
hide_2746();
function hide_2746() {
	var selector = "#obj2742";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2742_onTap_runningActionsCount = obj2742_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2742_onTap_runningActionsCount = window.obj2742_onTap_runningActionsCount - 1;
if (window.obj2742_onTap_runningActionsCount < 0) {
	window.obj2742_onTap_runningActionsCount = 0;
} else if (window.obj2742_onTap_runningActionsCount == 0) {
	obj2742_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2746(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2742_onTap_runningActionsCount = window.obj2742_onTap_runningActionsCount - 1;
if (window.obj2742_onTap_runningActionsCount < 0) {
	window.obj2742_onTap_runningActionsCount = 0;
} else if (window.obj2742_onTap_runningActionsCount == 0) {
	obj2742_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj2761
(function(){
	window.obj2742_onTap_runningActionsCount = obj2742_onTap_runningActionsCount + 1;

	var selector = "#obj2761";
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
					window.obj2742_onTap_runningActionsCount = window.obj2742_onTap_runningActionsCount - 1;
if (window.obj2742_onTap_runningActionsCount < 0) {
	window.obj2742_onTap_runningActionsCount = 0;
} else if (window.obj2742_onTap_runningActionsCount == 0) {
	obj2742_onTap_actionGroup1();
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
				window.obj2742_onTap_runningActionsCount = window.obj2742_onTap_runningActionsCount - 1;
if (window.obj2742_onTap_runningActionsCount < 0) {
	window.obj2742_onTap_runningActionsCount = 0;
} else if (window.obj2742_onTap_runningActionsCount == 0) {
	obj2742_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2890 
stopMovie_2744();
function stopMovie_2744() {
	window.obj2742_onTap_runningActionsCount = obj2742_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2890")[0];
	myVideo.pause();
	window.obj2742_onTap_runningActionsCount = window.obj2742_onTap_runningActionsCount - 1;
if (window.obj2742_onTap_runningActionsCount < 0) {
	window.obj2742_onTap_runningActionsCount = 0;
} else if (window.obj2742_onTap_runningActionsCount == 0) {
	obj2742_onTap_actionGroup1();
}
}


















};
obj2742_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2742_onTap_activeActionGroupIndex = -1;
		$("#obj2742").trigger("obj2742_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2742) {
				console.warn("de-queueing event obj2742." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2742").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2742_onTap_activeActionGroupIndex = 1;
	























};
obj2758_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2758_onTap_activeActionGroupIndex = -1;
		$("#obj2758").trigger("obj2758_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2758) {
				console.warn("de-queueing event obj2758." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2758").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2758_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2760();
function goToPage_2760() {
	window.obj2758_onTap_runningActionsCount = obj2758_onTap_runningActionsCount + 1;
	$("#anchor133")[0].click();
	window.obj2758_onTap_runningActionsCount = window.obj2758_onTap_runningActionsCount - 1;
if (window.obj2758_onTap_runningActionsCount < 0) {
	window.obj2758_onTap_runningActionsCount = 0;
} else if (window.obj2758_onTap_runningActionsCount == 0) {
	obj2758_onTap_actionGroup1();
}
}






















};
obj2758_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2758_onTap_activeActionGroupIndex = -1;
		$("#obj2758").trigger("obj2758_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2758) {
				console.warn("de-queueing event obj2758." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2758").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2758_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		











































/*
 *
 *   obj2733: Event Touch Down
 *
 */
$("#obj2733").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2733_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2733_onTap is still running");
	return;
}
var obj2733_onTap_runningActionsCount = 0;
var obj2733_onTap_loopCount = 0;
obj2733_onTap_actionGroup0();
});










/*
 *
 *   obj2736: Event Touch Down
 *
 */
$("#obj2736").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2736_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2736_onTap is still running");
	return;
}
var obj2736_onTap_runningActionsCount = 0;
var obj2736_onTap_loopCount = 0;
obj2736_onTap_actionGroup0();
});




















/*
 *
 *   obj2761: Event Touch Down
 *
 */
$("#obj2761").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2761_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2761_onTap is still running");
	return;
}
var obj2761_onTap_runningActionsCount = 0;
var obj2761_onTap_loopCount = 0;
obj2761_onTap_actionGroup0();
});










/*
 *
 *   obj2742: Event Touch Down
 *
 */
$("#obj2742").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2742_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2742_onTap is still running");
	return;
}
var obj2742_onTap_runningActionsCount = 0;
var obj2742_onTap_loopCount = 0;
obj2742_onTap_actionGroup0();
});










/*
 *
 *   obj2758: Event Touch Down
 *
 */
$("#obj2758").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2758_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2758_onTap is still running");
	return;
}
var obj2758_onTap_runningActionsCount = 0;
var obj2758_onTap_loopCount = 0;
obj2758_onTap_actionGroup0();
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
	
$("#obj2729").trigger('SCEventShow');
$("#obj2800").trigger('SCEventShow');
$("#obj2731").trigger('SCEventShow');
$("#obj2733").trigger('SCEventShow');
$("#obj2736").trigger('SCEventShow');
$("#obj2739").trigger('SCEventShow');
$("#obj2761").trigger('SCEventShow');
$("#obj2758").trigger('SCEventShow');
	
});