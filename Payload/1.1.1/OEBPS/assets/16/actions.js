pubcoder.projectID = pubcoder.projectID || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.id = pubcoder.project.id || "E616A97F11194B4FBF2527DB5C0B0F4F";
pubcoder.project.title = pubcoder.project.title || "Monkey and Banana Project";
pubcoder.page.id = pubcoder.page.id || 2597;
pubcoder.page.title = pubcoder.page.title || "16";
pubcoder.page.number = pubcoder.page.number || 16;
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
var obj2841_onTap_activeActionGroupIndex = -1;
var obj2841_onTap_runningActionsCount = 0;
var obj2841_onTap_loopCount = 0;
var obj2606_onTap_activeActionGroupIndex = -1;
var obj2606_onTap_runningActionsCount = 0;
var obj2606_onTap_loopCount = 0;
var obj2609_onTap_activeActionGroupIndex = -1;
var obj2609_onTap_runningActionsCount = 0;
var obj2609_onTap_loopCount = 0;
var obj2615_onTap_activeActionGroupIndex = -1;
var obj2615_onTap_runningActionsCount = 0;
var obj2615_onTap_loopCount = 0;
var obj2634_onTap_activeActionGroupIndex = -1;
var obj2634_onTap_runningActionsCount = 0;
var obj2634_onTap_loopCount = 0;
var obj2631_onTap_activeActionGroupIndex = -1;
var obj2631_onTap_runningActionsCount = 0;
var obj2631_onTap_loopCount = 0;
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
	
(function (){
	const objId = "obj2598";
	const config = {
		appdata: {
			checksum: "46FB4223ADF8DD4ABAF0D7F91F253D29",
			assessmentID: "fillInTheGaps2598",
			assessmentCategory: ""
		},
		options: {
			mode: "fillInModePlace",
			displayCorrectAlongTheWay: true,
			
			inputAriaLabel: "",
			correctAnswerAccessibilityLabel : "(Correct Answer)",
			wrongAnswerAccessibilityLabel: "(Wrong Answer)",
		}
	};
	
	var controller = new SCFillInTheGaps(objId, config);
	pubcoder.controllers.SCFillInTheGaps = pubcoder.controllers.SCFillInTheGaps || {};
	pubcoder.controllers.SCFillInTheGaps[objId] = controller;
	pubcoder.controllers.all[objId] = controller;
})();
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
		
obj2841_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2841_onTap_activeActionGroupIndex = -1;
		$("#obj2841").trigger("obj2841_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2841) {
				console.warn("de-queueing event obj2841." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2841").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2841_onTap_activeActionGroupIndex = 0;
	















//	action: Run JavaScript
runjs_2843();
function runjs_2843() {
	window.obj2841_onTap_runningActionsCount = obj2841_onTap_runningActionsCount + 1;

	pubcoder.controllers.SCFillInTheGaps["obj2598"].reset(); 
	
	setTimeout(function() {
		window.obj2841_onTap_runningActionsCount = window.obj2841_onTap_runningActionsCount - 1;
if (window.obj2841_onTap_runningActionsCount < 0) {
	window.obj2841_onTap_runningActionsCount = 0;
} else if (window.obj2841_onTap_runningActionsCount == 0) {
	obj2841_onTap_actionGroup1();
}
	}, 1);
}








};
obj2841_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2841_onTap_activeActionGroupIndex = -1;
		$("#obj2841").trigger("obj2841_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2841) {
				console.warn("de-queueing event obj2841." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2841").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2841_onTap_activeActionGroupIndex = 1;
	























};
obj2606_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2606_onTap_activeActionGroupIndex = -1;
		$("#obj2606").trigger("obj2606_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2606) {
				console.warn("de-queueing event obj2606." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2606").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2606_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2608();
function goToPage_2608() {
	window.obj2606_onTap_runningActionsCount = obj2606_onTap_runningActionsCount + 1;
	$("#anchor119")[0].click();
	window.obj2606_onTap_runningActionsCount = window.obj2606_onTap_runningActionsCount - 1;
if (window.obj2606_onTap_runningActionsCount < 0) {
	window.obj2606_onTap_runningActionsCount = 0;
} else if (window.obj2606_onTap_runningActionsCount == 0) {
	obj2606_onTap_actionGroup1();
}
}






















};
obj2606_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2606_onTap_activeActionGroupIndex = -1;
		$("#obj2606").trigger("obj2606_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2606) {
				console.warn("de-queueing event obj2606." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2606").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2606_onTap_activeActionGroupIndex = 1;
	























};
obj2609_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2609_onTap_activeActionGroupIndex = -1;
		$("#obj2609").trigger("obj2609_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2609) {
				console.warn("de-queueing event obj2609." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2609").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2609_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2611();
function goToPage_2611() {
	window.obj2609_onTap_runningActionsCount = obj2609_onTap_runningActionsCount + 1;
	$("#anchor120")[0].click();
	window.obj2609_onTap_runningActionsCount = window.obj2609_onTap_runningActionsCount - 1;
if (window.obj2609_onTap_runningActionsCount < 0) {
	window.obj2609_onTap_runningActionsCount = 0;
} else if (window.obj2609_onTap_runningActionsCount == 0) {
	obj2609_onTap_actionGroup1();
}
}






















};
obj2609_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2609_onTap_activeActionGroupIndex = -1;
		$("#obj2609").trigger("obj2609_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2609) {
				console.warn("de-queueing event obj2609." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2609").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2609_onTap_activeActionGroupIndex = 1;
	























};
obj2615_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2615_onTap_activeActionGroupIndex = -1;
		$("#obj2615").trigger("obj2615_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2615) {
				console.warn("de-queueing event obj2615." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2615").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2615_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2808 
hide_2618();
function hide_2618() {
	var selector = "#obj2808";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2615_onTap_runningActionsCount = obj2615_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2615_onTap_runningActionsCount = window.obj2615_onTap_runningActionsCount - 1;
if (window.obj2615_onTap_runningActionsCount < 0) {
	window.obj2615_onTap_runningActionsCount = 0;
} else if (window.obj2615_onTap_runningActionsCount == 0) {
	obj2615_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2618(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2615_onTap_runningActionsCount = window.obj2615_onTap_runningActionsCount - 1;
if (window.obj2615_onTap_runningActionsCount < 0) {
	window.obj2615_onTap_runningActionsCount = 0;
} else if (window.obj2615_onTap_runningActionsCount == 0) {
	obj2615_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj2615 
hide_2619();
function hide_2619() {
	var selector = "#obj2615";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2615_onTap_runningActionsCount = obj2615_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2615_onTap_runningActionsCount = window.obj2615_onTap_runningActionsCount - 1;
if (window.obj2615_onTap_runningActionsCount < 0) {
	window.obj2615_onTap_runningActionsCount = 0;
} else if (window.obj2615_onTap_runningActionsCount == 0) {
	obj2615_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2619(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2615_onTap_runningActionsCount = window.obj2615_onTap_runningActionsCount - 1;
if (window.obj2615_onTap_runningActionsCount < 0) {
	window.obj2615_onTap_runningActionsCount = 0;
} else if (window.obj2615_onTap_runningActionsCount == 0) {
	obj2615_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj2634
(function(){
	window.obj2615_onTap_runningActionsCount = obj2615_onTap_runningActionsCount + 1;

	var selector = "#obj2634";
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
					window.obj2615_onTap_runningActionsCount = window.obj2615_onTap_runningActionsCount - 1;
if (window.obj2615_onTap_runningActionsCount < 0) {
	window.obj2615_onTap_runningActionsCount = 0;
} else if (window.obj2615_onTap_runningActionsCount == 0) {
	obj2615_onTap_actionGroup1();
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
				window.obj2615_onTap_runningActionsCount = window.obj2615_onTap_runningActionsCount - 1;
if (window.obj2615_onTap_runningActionsCount < 0) {
	window.obj2615_onTap_runningActionsCount = 0;
} else if (window.obj2615_onTap_runningActionsCount == 0) {
	obj2615_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2808 
stopMovie_2617();
function stopMovie_2617() {
	window.obj2615_onTap_runningActionsCount = obj2615_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2808")[0];
	myVideo.pause();
	window.obj2615_onTap_runningActionsCount = window.obj2615_onTap_runningActionsCount - 1;
if (window.obj2615_onTap_runningActionsCount < 0) {
	window.obj2615_onTap_runningActionsCount = 0;
} else if (window.obj2615_onTap_runningActionsCount == 0) {
	obj2615_onTap_actionGroup1();
}
}


















};
obj2615_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2615_onTap_activeActionGroupIndex = -1;
		$("#obj2615").trigger("obj2615_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2615) {
				console.warn("de-queueing event obj2615." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2615").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2615_onTap_activeActionGroupIndex = 1;
	























};
obj2634_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2634_onTap_activeActionGroupIndex = -1;
		$("#obj2634").trigger("obj2634_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2634) {
				console.warn("de-queueing event obj2634." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2634").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2634_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2808
(function(){
	window.obj2634_onTap_runningActionsCount = obj2634_onTap_runningActionsCount + 1;

	var selector = "#obj2808";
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
					window.obj2634_onTap_runningActionsCount = window.obj2634_onTap_runningActionsCount - 1;
if (window.obj2634_onTap_runningActionsCount < 0) {
	window.obj2634_onTap_runningActionsCount = 0;
} else if (window.obj2634_onTap_runningActionsCount == 0) {
	obj2634_onTap_actionGroup1();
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
				window.obj2634_onTap_runningActionsCount = window.obj2634_onTap_runningActionsCount - 1;
if (window.obj2634_onTap_runningActionsCount < 0) {
	window.obj2634_onTap_runningActionsCount = 0;
} else if (window.obj2634_onTap_runningActionsCount == 0) {
	obj2634_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj2634_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2634_onTap_activeActionGroupIndex = -1;
		$("#obj2634").trigger("obj2634_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2634) {
				console.warn("de-queueing event obj2634." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2634").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2634_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2808 
playMovie_2637();
function playMovie_2637() {
	window.obj2634_onTap_runningActionsCount = obj2634_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2808")[0];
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
		    window.obj2634_onTap_runningActionsCount = window.obj2634_onTap_runningActionsCount - 1;
if (window.obj2634_onTap_runningActionsCount < 0) {
	window.obj2634_onTap_runningActionsCount = 0;
} else if (window.obj2634_onTap_runningActionsCount == 0) {
	obj2634_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj2634_onTap_runningActionsCount = window.obj2634_onTap_runningActionsCount - 1;
if (window.obj2634_onTap_runningActionsCount < 0) {
	window.obj2634_onTap_runningActionsCount = 0;
} else if (window.obj2634_onTap_runningActionsCount == 0) {
	obj2634_onTap_actionGroup2();
}
	}
}



















};
obj2634_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2634_onTap_activeActionGroupIndex = -1;
		$("#obj2634").trigger("obj2634_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2634) {
				console.warn("de-queueing event obj2634." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2634").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2634_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj2634 
hide_2638();
function hide_2638() {
	var selector = "#obj2634";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2634_onTap_runningActionsCount = obj2634_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2634_onTap_runningActionsCount = window.obj2634_onTap_runningActionsCount - 1;
if (window.obj2634_onTap_runningActionsCount < 0) {
	window.obj2634_onTap_runningActionsCount = 0;
} else if (window.obj2634_onTap_runningActionsCount == 0) {
	obj2634_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2638(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2634_onTap_runningActionsCount = window.obj2634_onTap_runningActionsCount - 1;
if (window.obj2634_onTap_runningActionsCount < 0) {
	window.obj2634_onTap_runningActionsCount = 0;
} else if (window.obj2634_onTap_runningActionsCount == 0) {
	obj2634_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj2634_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2634_onTap_activeActionGroupIndex = -1;
		$("#obj2634").trigger("obj2634_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2634) {
				console.warn("de-queueing event obj2634." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2634").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2634_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj2615
(function(){
	window.obj2634_onTap_runningActionsCount = obj2634_onTap_runningActionsCount + 1;

	var selector = "#obj2615";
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
					window.obj2634_onTap_runningActionsCount = window.obj2634_onTap_runningActionsCount - 1;
if (window.obj2634_onTap_runningActionsCount < 0) {
	window.obj2634_onTap_runningActionsCount = 0;
} else if (window.obj2634_onTap_runningActionsCount == 0) {
	obj2634_onTap_actionGroup4();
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
				window.obj2634_onTap_runningActionsCount = window.obj2634_onTap_runningActionsCount - 1;
if (window.obj2634_onTap_runningActionsCount < 0) {
	window.obj2634_onTap_runningActionsCount = 0;
} else if (window.obj2634_onTap_runningActionsCount == 0) {
	obj2634_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj2634_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2634_onTap_activeActionGroupIndex = -1;
		$("#obj2634").trigger("obj2634_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2634) {
				console.warn("de-queueing event obj2634." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2634").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2634_onTap_activeActionGroupIndex = 4;
	























};
obj2631_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2631_onTap_activeActionGroupIndex = -1;
		$("#obj2631").trigger("obj2631_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2631) {
				console.warn("de-queueing event obj2631." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2631").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2631_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2633();
function goToPage_2633() {
	window.obj2631_onTap_runningActionsCount = obj2631_onTap_runningActionsCount + 1;
	$("#anchor121")[0].click();
	window.obj2631_onTap_runningActionsCount = window.obj2631_onTap_runningActionsCount - 1;
if (window.obj2631_onTap_runningActionsCount < 0) {
	window.obj2631_onTap_runningActionsCount = 0;
} else if (window.obj2631_onTap_runningActionsCount == 0) {
	obj2631_onTap_actionGroup1();
}
}






















};
obj2631_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2631_onTap_activeActionGroupIndex = -1;
		$("#obj2631").trigger("obj2631_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2631) {
				console.warn("de-queueing event obj2631." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2631").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2631_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		













/*
 *
 *   obj2841: Event Touch Down
 *
 */
$("#obj2841").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2841_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2841_onTap is still running");
	return;
}
var obj2841_onTap_runningActionsCount = 0;
var obj2841_onTap_loopCount = 0;
obj2841_onTap_actionGroup0();
});








































/*
 *
 *   obj2606: Event Touch Down
 *
 */
$("#obj2606").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2606_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2606_onTap is still running");
	return;
}
var obj2606_onTap_runningActionsCount = 0;
var obj2606_onTap_loopCount = 0;
obj2606_onTap_actionGroup0();
});










/*
 *
 *   obj2609: Event Touch Down
 *
 */
$("#obj2609").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2609_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2609_onTap is still running");
	return;
}
var obj2609_onTap_runningActionsCount = 0;
var obj2609_onTap_loopCount = 0;
obj2609_onTap_actionGroup0();
});




















/*
 *
 *   obj2615: Event Touch Down
 *
 */
$("#obj2615").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2615_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2615_onTap is still running");
	return;
}
var obj2615_onTap_runningActionsCount = 0;
var obj2615_onTap_loopCount = 0;
obj2615_onTap_actionGroup0();
});










/*
 *
 *   obj2634: Event Touch Down
 *
 */
$("#obj2634").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2634_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2634_onTap is still running");
	return;
}
var obj2634_onTap_runningActionsCount = 0;
var obj2634_onTap_loopCount = 0;
obj2634_onTap_actionGroup0();
});










/*
 *
 *   obj2631: Event Touch Down
 *
 */
$("#obj2631").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2631_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2631_onTap is still running");
	return;
}
var obj2631_onTap_runningActionsCount = 0;
var obj2631_onTap_loopCount = 0;
obj2631_onTap_actionGroup0();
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
	
$("#obj2602").trigger('SCEventShow');
$("#obj2841").trigger('SCEventShow');
$("#obj2598").trigger('SCEventShow');
$("#obj2604").trigger('SCEventShow');
$("#obj2606").trigger('SCEventShow');
$("#obj2609").trigger('SCEventShow');
$("#obj2612").trigger('SCEventShow');
$("#obj2634").trigger('SCEventShow');
$("#obj2631").trigger('SCEventShow');
	
});