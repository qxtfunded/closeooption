function isThisMobileFunc() {
    if (navigator.userAgent.match(/Android/i) ||
        navigator.userAgent.match(/webOS/i) ||
        navigator.userAgent.match(/iPhone/i) ||
        navigator.userAgent.match(/iPad/i) ||
        navigator.userAgent.match(/iPod/i) ||
        navigator.userAgent.match(/BlackBerry/i) ||
        navigator.userAgent.match(/Windows Phone/i)
    ) {
        return true;
    } else {
        return false;
    }
}
var isThisMobile = isThisMobileFunc();
//	main functions

//	$('.el')[0].hasClass('p123')
Array.prototype.hasClass = function(className) {
    if (this.length <= 0)
        return false;
    for (var i = 0; i < this.length; i++) {
        var lnE = this[i].classList,
            lnELength = lnE.length;
        for (var j = 0; j < lnELength; j++) {
            if (lnE[j] == className) {
                return true;
            }
        }
    }
    return false;
}
HTMLElement.prototype.hasClass = function(className) {
    if (this == undefined)
        return false;
    var lnE = this.classList,
        lnELength = lnE.length;
    for (var i = 0; i < lnELength; i++) {
        if (lnE[i] == className) {
            return true;
        }
    }
    return false;
}
//	$('.el')[0].addClass('p123')
Array.prototype.addClass = function(className) {
    if (this.length <= 0)
        return this;
    for (var i = 0; i < this.length; i++) {
        if (!(this[i].hasClass(className)))
            this[i].classList.add(className);
    }
    return this;
}
HTMLElement.prototype.addClass = function(className) {
    if (this == undefined)
        return this;
    if (!(this.hasClass(className)))
        this.classList.add(className);
    return this;
}
//	$('.el')[0].removeClass('p123')
Array.prototype.removeClass = function(className) {
    if (this.length <= 0)
        return false;
    for (var i = 0; i < this.length; i++) {
        if (this[i].hasClass(className))
            this[i].classList.remove(className);
    }
    return this;
}
HTMLElement.prototype.removeClass = function(className) {
    if (this == undefined)
        return this;
    if (this.hasClass(className))
        this.classList.remove(className);
    return this;
}
//	$('.el')[0].toggleClass('p123')
Array.prototype.toggleClass = function(className) {
    if (this.length <= 0)
        return false;
    for (var i = 0; i < this.length; i++) {
        if (!(this[i].hasClass(className)))
            this[i].classList.add(className);
        else
            this[i].classList.remove(className);
    }
    return this;
}
HTMLElement.prototype.toggleClass = function(className) {
    if (this == undefined)
        return this;
    if (!(this.hasClass(className)))
        this.classList.add(className);
    else
        this.classList.remove(className);
    return this;
}
//	$('.el')[0].closestByClass('inputsDivOut')
Array.prototype.closestByClass = function(className) {
    var _this = this,
        _thisArr = [];
    if (_this.length <= 0)
        return false;
    for (var i = 0; i < this.length; i++) {
        while (!(_this[i].parentNode.hasClass(className))) {
            _this[i] = _this[i].parentNode;
            if (_this[i].parentNode.nodeType !== 1) break;
        }
        if (_this[i].parentNode.nodeType === 1) {
            _thisArr.push(_this[i].parentNode);
        }
    }
    return (_thisArr);
}
HTMLElement.prototype.closestByClass = function(className) {
    var _this = this,
        _thisArr = [];
    if (_this == undefined)
        return this;

    while (!(_this.parentNode.hasClass(className))) {
        _this = _this.parentNode;
        if (_this.parentNode.nodeType !== 1) break;
    }
    if (_this.parentNode.nodeType === 1) {
        _thisArr.push(_this.parentNode);
    }
    return _thisArr;
}
//	$('.el')[0].closestByID('IDName')
Array.prototype.closestByID = function(IDName) {
    var _this = this,
        _thisArr = [];
    if (_this.length <= 0)
        return false;
    for (var i = 0; i < this.length; i++) {
        while (!(_this[i].parentNode.id === IDName)) {
            _this[i] = _this[i].parentNode;
            if (_this[i].parentNode.nodeType !== 1) break;
        }
        if (_this[i].parentNode.nodeType === 1) {
            _thisArr.push(_this[i].parentNode);
        }
    }
    return (_thisArr);
}
HTMLElement.prototype.closestByID = function(IDName) {
    var _this = this,
        _thisArr = [];
    if (_this == undefined)
        return this;
    while (!(_this.parentNode.id === IDName)) {
        _this = _this.parentNode;
        if (_this.parentNode.nodeType !== 1) break;
    }
    if (_this.parentNode.nodeType === 1) {
        _thisArr.push(_this.parentNode);
    }
    return (_thisArr);
}
//	$('.el')[0].find('inputsDivOut')
Array.prototype.find = function(el) {
    var elements = this;
    var elements2 = [];
    for (var i = 0; i < elements.length; i++) {
        if ((typeof elements[i] === 'object') && (elements[i].nodeType === 1)) {
            var subI = elements[i].querySelectorAll(el);
            for (var j = 0; j < subI.length; j++) {
                elements2.push(subI[j]);
            }
        }
    }
    return elements2;
}
HTMLElement.prototype.find = function(el) {
    var element = this;
    var elements2 = [];
    if ((typeof element === 'object') && (element.nodeType === 1)) {
        var subI = element.querySelectorAll(el);
        for (var j = 0; j < subI.length; j++) {
            elements2.push(subI[j]);
        }
    }
    return elements2;
}
Array.prototype.findByClass = function(className) {
    var _this = this,
        thisChild = [];
    if (_this == undefined)
        return [];
    for (var i = 0; i < this.length; i++) {
        for (var j = 0; j < _this[i].children.length; j++) {
            if (_this[i].children[j].hasClass(className))
                thisChild.push(_this[i].children[j])
        }
    }
    return thisChild;
}
HTMLElement.prototype.findByClass = function(className) {
    var _this = this,
        thisChild = [];
    if (_this == undefined)
        return this;
    for (var i = 0; i < _this.children.length; i++) {
        if (_this.children[i].hasClass(className))
            thisChild.push(_this.children[i])
    }
    return thisChild;
}
//	_this.isInBox(e, thisW, thisH, wrapperW, wrapperH, wrapper.offsetLeft, wrapper.offsetTop);
HTMLElement.prototype.isInBox = function(e, thisW, thisH, wrapperW, wrapperH, wrapperLeft, wrapperTop) {
    var O = {
        X: 0,
        Y: 0,
        boolX: false,
        boolY: false,
    };

    if ((e.clientX - thisW) < wrapperLeft) {
        O.boolX = true;
        O.X = 0;
    } else if ((e.clientX + thisW) > (wrapperLeft + wrapperW)) {
        O.boolX = true;
        O.X = wrapperW - 2 * thisW;
    } else {
        O.boolX = true;
        O.X = e.clientX - wrapperLeft - thisW;
    }

    if ((e.clientY - thisH) < wrapperTop) {
        O.boolY = true;
        O.Y = 0;
    } else if ((e.clientY + thisH) > (wrapperTop + wrapperH)) {
        O.boolY = true;
        O.Y = wrapperH - 2 * thisH;
    } else {
        O.boolY = true;
        O.Y = e.clientY - wrapperTop - thisH;
    }

    return O;
}
//	$('.draggable').seniorDraggable({ handle: $('.handle'), wrapper: $('#wrapper'), onUpdate: callback, onComplete: onComplete });
Array.prototype.seniorDraggable = function(args) {
    var _this = this[0],
        handle = args.handle[0],
        wrapper = args.wrapper[0],
        onUpdate = (args.onUpdate != null) ? args.onUpdate : false,
        onComplete = (args.onComplete != null) ? args.onComplete : false,
        thisW = parseInt(getTheStyle(_this, 'width')) / 2,
        thisH = parseInt(getTheStyle(_this, 'height')) / 2,
        wrapperW = parseInt(getTheStyle(wrapper, 'width')),
        wrapperH = parseInt(getTheStyle(wrapper, 'height')),
        wrapperLeft = wrapper.getBoundingClientRect().left - window.scrollX,
        wrapperTop = wrapper.getBoundingClientRect().top - window.scrollY,
        XY = {};
    window.addEventListener('resize', function() {
        setTimeout(function() {
            wrapperW = parseInt(getTheStyle(wrapper, 'width'));
            wrapperH = parseInt(getTheStyle(wrapper, 'height'));
            wrapperLeft = wrapper.getBoundingClientRect().left - window.scrollX;
            wrapperTop = wrapper.getBoundingClientRect().top - window.scrollY;
        }, 100);
        setTimeout(function() {
            thisW = parseInt(getTheStyle(_this, 'width')) / 2;
            thisH = parseInt(getTheStyle(_this, 'height')) / 2;
            wrapperW = parseInt(getTheStyle(wrapper, 'width'));
            wrapperH = parseInt(getTheStyle(wrapper, 'height'));
            wrapperLeft = wrapper.getBoundingClientRect().left - window.scrollX;
            wrapperTop = wrapper.getBoundingClientRect().top - window.scrollY;
        }, 1000);
    });
    var dragSweep = {
        x: 0,
        y: 0
    };
    if (isThisMobile) {
        var dragMobileFunc = function(e) {
            wrapperLeft = wrapper.getBoundingClientRect().left - window.scrollX;
            wrapperTop = wrapper.getBoundingClientRect().top - window.scrollY;
            XY = _this.isInBox(e.touches[0], thisW, thisH, wrapperW, wrapperH, wrapperLeft, wrapperTop);
            if (XY.boolX)
                _this.style.right = 'auto';
            _this.style.left = XY.X + 'px';
            if (XY.boolY)
                _this.style.bottom = 'auto';
            _this.style.top = XY.Y + 'px';
            if (onUpdate)
                onUpdate(XY);
        };

        function touchStart(e) {
            e.preventDefault();
            dragSweep = {
                x: e.clientX,
                y: e.clientY
            };
            //		wrapper.style.position = 'relative';
            _this.style.position = 'absolute';
            _this.setAttribute('data-dragging', 'true');
            _this.addEventListener('touchmove', dragMobileFunc, true);
        }

        function touchEnd(e) {
            _this.removeEventListener('touchmove', dragMobileFunc, true);
            if ((onComplete != false) && (_this.getAttribute('data-dragging') == 'true')) onComplete(XY);
            _this.setAttribute('data-dragging', 'false');
        }

        function touchCancel(e) {
            _this.removeEventListener('touchmove', dragMobileFunc, true);
            if ((onComplete != false) && (_this.getAttribute('data-dragging') == 'true')) onComplete(XY);
            _this.setAttribute('data-dragging', 'false');
        }

        handle.addEventListener("touchstart", touchStart, true);
        handle.addEventListener("touchend", touchEnd, false);
        handle.addEventListener("touchcancel", touchCancel, false);
    } else {
        var dragFunc = function(e) {
            wrapperLeft = wrapper.getBoundingClientRect().left - window.scrollX;
            wrapperTop = wrapper.getBoundingClientRect().top - window.scrollY;
            XY = _this.isInBox(e, thisW, thisH, wrapperW, wrapperH, wrapperLeft, wrapperTop);
            if (XY.boolX) _this.style.right = 'auto';
            _this.style.left = XY.X + 'px';
            if (XY.boolY) _this.style.bottom = 'auto';
            _this.style.top = XY.Y + 'px';
            if (onUpdate) onUpdate(XY);
        };
        handle.addEventListener('mousedown', function(e) {
            e.preventDefault();
            dragSweep = {
                x: e.clientX,
                y: e.clientY
            };
            //		wrapper.style.position = 'relative';
            _this.style.position = 'absolute';
            _this.setAttribute('data-dragging', 'true');
            window.addEventListener('mousemove', dragFunc, true);
        }, true);
        window.addEventListener('mouseup', function(e) {
            window.removeEventListener('mousemove', dragFunc, true);
            if ((onComplete != false) && (_this.getAttribute('data-dragging') == 'true')) onComplete(XY);
            _this.setAttribute('data-dragging', 'false');
        }, true);
    }
}
//	$('.draggable')[0].seniorDraggable({ handle: $('.handle')[0], wrapper: $('#wrapper')[0], onUpdate: callback, onComplete: onComplete });
HTMLElement.prototype.seniorDraggable = function(args) {
    var _this = this,
        handle = args.handle,
        wrapper = args.wrapper,
        onUpdate = (args.onUpdate != null) ? args.onUpdate : false,
        onComplete = (args.onComplete != null) ? args.onComplete : false,
        thisW = parseInt(getTheStyle(_this, 'width')) / 2,
        thisH = parseInt(getTheStyle(_this, 'height')) / 2,
        wrapperW = parseInt(getTheStyle(wrapper, 'width')),
        wrapperH = parseInt(getTheStyle(wrapper, 'height')),
        wrapperLeft = wrapper.getBoundingClientRect().left - window.scrollX,
        wrapperTop = wrapper.getBoundingClientRect().top - window.scrollY,
        XY = {};
    window.addEventListener('resize', function() {
        setTimeout(function() {
            wrapperW = parseInt(getTheStyle(wrapper, 'width'));
            wrapperH = parseInt(getTheStyle(wrapper, 'height'));
            wrapperLeft = wrapper.getBoundingClientRect().left - window.scrollX;
            wrapperTop = wrapper.getBoundingClientRect().top - window.scrollY;
        }, 100);
        setTimeout(function() {
            thisW = parseInt(getTheStyle(_this, 'width')) / 2;
            thisH = parseInt(getTheStyle(_this, 'height')) / 2;
            wrapperW = parseInt(getTheStyle(wrapper, 'width'));
            wrapperH = parseInt(getTheStyle(wrapper, 'height'));
            wrapperLeft = wrapper.getBoundingClientRect().left - window.scrollX;
            wrapperTop = wrapper.getBoundingClientRect().top - window.scrollY;
        }, 1000);
    });
    var dragSweep = {
        x: 0,
        y: 0
    };
    if (isThisMobile) {
        var dragMobileFunc = function(e) {
            wrapperLeft = wrapper.getBoundingClientRect().left - window.scrollX;
            wrapperTop = wrapper.getBoundingClientRect().top - window.scrollY;
            XY = _this.isInBox(e.touches[0], thisW, thisH, wrapperW, wrapperH, wrapperLeft, wrapperTop);
            if (XY.boolX)
                _this.style.right = 'auto';
            _this.style.left = XY.X + 'px';
            if (XY.boolY)
                _this.style.bottom = 'auto';
            _this.style.top = XY.Y + 'px';
            if (onUpdate != false)
                onUpdate(XY);
        }

        function touchStart(e) {
            e.preventDefault();
            dragSweep = {
                x: e.clientX,
                y: e.clientY
            };
            //		wrapper.style.position = 'relative';
            _this.style.position = 'absolute';
            _this.setAttribute('data-dragging', 'true');
            _this.addEventListener('touchmove', dragMobileFunc, true);
        }

        function touchEnd(e) {
            _this.removeEventListener('touchmove', dragMobileFunc, true);
            if ((onComplete != false) && (_this.getAttribute('data-dragging') == 'true')) onComplete(XY);
            _this.setAttribute('data-dragging', 'false');
        }

        function touchCancel(e) {
            _this.removeEventListener('touchmove', dragMobileFunc, true);
            if ((onComplete != false) && (_this.getAttribute('data-dragging') == 'true')) onComplete(XY);
            _this.setAttribute('data-dragging', 'false');
        }

        handle.addEventListener("touchstart", touchStart, true);
        handle.addEventListener("touchend", touchEnd, false);
        handle.addEventListener("touchcancel", touchCancel, false);
    } else {
        var dragFunc = function(e) {
            wrapperLeft = wrapper.getBoundingClientRect().left - window.scrollX;
            wrapperTop = wrapper.getBoundingClientRect().top - window.scrollY;
            XY = _this.isInBox(e, thisW, thisH, wrapperW, wrapperH, wrapperLeft, wrapperTop);
            if (XY.boolX) _this.style.right = 'auto';
            _this.style.left = XY.X + 'px';
            if (XY.boolY) _this.style.bottom = 'auto';
            _this.style.top = XY.Y + 'px';
            if (onUpdate != false) onUpdate(XY);
        }
        handle.addEventListener('mousedown', function(e) {
            e.preventDefault();
            dragSweep = {
                x: e.clientX,
                y: e.clientY
            };
            //		wrapper.style.position = 'relative';
            _this.style.position = 'absolute';
            _this.setAttribute('data-dragging', 'true');
            window.addEventListener('mousemove', dragFunc, true);
        }, true);
        window.addEventListener('mouseup', function(e) {
            window.removeEventListener('mousemove', dragFunc, true);
            if ((onComplete != false) && (_this.getAttribute('data-dragging') == 'true')) onComplete(XY);
            _this.setAttribute('data-dragging', 'false');
        }, true);
    }
}
//	$('#slider').seniorSlider({ bar: $('#slider .paBar'), handle: $('#slider .Handle'), Update: function (O, val) { console.log(O, val); }, Complete: function (O, val) { console.log(O, val); } });
Array.prototype.seniorSlider = function(args) {
    var _this = this[0],
        Update = args.Update,
        Complete = args.Complete,
        paBar = args.bar[0],
        paHandle = args.handle[0],
        paRange = paBar.querySelector('.paRange'),
        min = parseInt(_this.getAttribute('data-min')),
        max = parseInt(_this.getAttribute('data-max'));

    var paHandleW = parseInt(getTheStyle(paHandle, 'width')) / 2,
        thisW = parseInt(getTheStyle(_this, 'width')) - (2 * paHandleW),
        opacity = (_this.getAttribute('data-tr') != null && _this.getAttribute('data-tr') != '') ? parseInt(_this.getAttribute('data-tr')) : min;
    paRange.style.width = thisW * (opacity - min) / (max - min) + paHandleW + 'px';
    paHandle.style.left = thisW * (opacity - min) / (max - min) + 'px';
    paHandle.seniorDraggable({
        handle: paHandle,
        wrapper: _this,
        onUpdate: function(O) {
            // O = { X:'number', Y:'number', boolX:'number', boolY:'number' }
            paRange.style.width = O.X + paHandleW + 'px';
            opacity = parseInt((O.X / thisW) * (max - min) + min);
            _this.setAttribute('data-tr', opacity);
            Update(O, opacity);
        },
        onComplete: function(O) {
            // O = { X:'number', Y:'number', boolX:'number', boolY:'number' }
            Complete(O, opacity);
        }
    });
}
//	$('#slider')[0].seniorSlider({ bar: $('#slider .paBar')[0], handle: $('#slider .Handle')[0], Update: function (O, val) { console.log(O, val); }, Complete: function (O, val) { console.log(O, val); } });
HTMLElement.prototype.seniorSlider = function(args) {
    var _this = this,
        Update = args.Update,
        Complete = args.Complete,
        paBar = args.bar,
        paHandle = args.handle,
        paRange = paBar.querySelector('.paRange'),
        min = parseInt(_this.getAttribute('data-min')),
        max = parseInt(_this.getAttribute('data-max'));

    var paHandleW = parseInt(getTheStyle(paHandle, 'width')) / 2,
        thisW = parseInt(getTheStyle(_this, 'width')) - (2 * paHandleW),
        opacity = (_this.getAttribute('data-tr') != null && _this.getAttribute('data-tr') != '') ? parseInt(_this.getAttribute('data-tr')) : min;
    paRange.style.width = thisW * (opacity - min) / (max - min) + paHandleW + 'px';
    paHandle.style.left = thisW * (opacity - min) / (max - min) + 'px';
    paHandle.seniorDraggable({
        handle: paHandle,
        wrapper: _this,
        onUpdate: function(O) {
            // O = { X:'number', Y:'number', boolX:'number', boolY:'number' }
            paRange.style.width = O.X + paHandleW + 'px';
            opacity = parseInt((O.X / thisW) * (max - min) + min);
            _this.setAttribute('data-tr', opacity);
            Update(O, opacity);
        },
        onComplete: function(O) {
            // O = { X:'number', Y:'number', boolX:'number', boolY:'number' }
            Complete(O, opacity);
        }
    });
}
//	body.mobileTouch();
HTMLElement.prototype.mobileTouch = function(wrapID, touchLRUnit) {
    var _this = this,
        touchSweep = [],
        sweepsMobile = [],
        sweepsMobileX = [],
        sweepsRightIndex = [],
        sweepsLeftIndex = [],
        sweepsRightValue = [],
        sweepsLeftValue = [];
    var sweepFuncTouch = function(e) {
        if (e.touches.length <= 1) {
            var maxTime1 = moment(window[wrapID].maxTime).add((window[wrapID].timeInterval / 2), 's');
            if ((touchSweep[0].x - e.touches[0].clientX) > touchLRUnit) {
                var tempPeriodSweep = Math.round(moment(maxTime1).diff(window[wrapID].minTime, 's') / (window[wrapID].WIDTHInner / parseInt(Math.abs(touchSweep[0].x - e.touches[0].clientX))));
                //				document.getElementById('tempInput').value = 'Sweep Right' + parseInt(Math.abs(touchSweep[0].x - e.touches[0].clientX)) + ' , ' + tempPeriodSweep;
                goLRNoAnimate(wrapID, 1, tempPeriodSweep);
                sweepsMobileX[0] = touchSweep[0];
                touchSweep[0] = {
                    x: parseInt(e.touches[0].clientX),
                    y: parseInt(e.touches[0].clientY)
                }
                sweepsMobile[0] = 'sweepRight';
            } else if ((touchSweep[0].x - e.touches[0].clientX) < -touchLRUnit) {
                var tempPeriodSweep = Math.round(moment(maxTime1).diff(window[wrapID].minTime, 's') / (window[wrapID].WIDTHInner / parseInt(Math.abs(touchSweep[0].x - e.touches[0].clientX))));
                //				document.getElementById('tempInput').value = 'Sweep Left' + parseInt(Math.abs(touchSweep[0].x - e.touches[0].clientX)) + ' , ' + tempPeriodSweep;
                goLRNoAnimate(wrapID, -1, tempPeriodSweep);
                sweepsMobileX[0] = touchSweep[0];
                touchSweep[0] = {
                    x: parseInt(e.touches[0].clientX),
                    y: parseInt(e.touches[0].clientY)
                }
                sweepsMobile[0] = 'sweepLeft';
            }
        } else {
            for (var i = 0; i < e.touches.length; i++) {
                if ((touchSweep[i].x - e.touches[i].clientX) > touchLRUnit) {
                    //					console.log('sweepRight[ ', i, ' ] : ', touchSweep[i].x - e.touches[i].clientX);
                    sweepsMobileX[i] = touchSweep[i];
                    touchSweep[i] = {
                        x: parseInt(e.touches[i].clientX),
                        y: parseInt(e.touches[i].clientY)
                    }
                    sweepsMobile[i] = 'sweepRight';
                } else if ((touchSweep[i].x - e.touches[i].clientX) < -touchLRUnit) {
                    //					console.log('sweepLeft[ ', i, ' ] : ', touchSweep[i].x - e.touches[i].clientX);
                    sweepsMobileX[i] = touchSweep[i];
                    touchSweep[i] = {
                        x: parseInt(e.touches[i].clientX),
                        y: parseInt(e.touches[i].clientY)
                    }
                    sweepsMobile[i] = 'sweepLeft';
                }
            }
            if ((sweepsMobile.indexOf("sweepLeft") >= 0) && (sweepsMobile.indexOf("sweepRight") >= 0)) {
                sweepsMobile.forEach(function(element, index) {
                    if (element == 'sweepRight') sweepsRightIndex.push(sweepsMobileX[index].x);
                    else if (element == 'sweepLeft') sweepsLeftIndex.push(sweepsMobileX[index].x);
                });
                sweepsRightValue[0] = sweepsRightIndex.min2();
                sweepsRightValue[1] = sweepsRightIndex.max2();
                sweepsLeftValue[0] = sweepsLeftIndex.min2();
                sweepsLeftValue[1] = sweepsLeftIndex.max2();

                if ((sweepsRightValue[0] < sweepsLeftValue[0]) || (sweepsRightValue[1] < sweepsLeftValue[1])) {
                    zoomInFunc(wrapID);
                    //					console.log('Zoomed In');
                    _this.removeEventListener('touchmove', sweepFuncTouch, true);
                } else if ((sweepsRightValue[0] > sweepsLeftValue[0]) || (sweepsRightValue[1] > sweepsLeftValue[1])) {
                    zoomOutFunc(wrapID);
                    //					console.log('Zoomed Out');
                    _this.removeEventListener('touchmove', sweepFuncTouch, true);
                } else {
                    //					console.log(sweepsMobile);
                }
            } else {
                // Do Nothing
            }
        }
    }
    let startDrawingFunc = function(e) {
        let rect = window[wrapID].canvas.getBoundingClientRect();
        sweepX = {
            x: e.x - rect.left,
            y: e.y - rect.top
        };
        startDrawingTools.firstPoint = sweepX;
        startDrawingTools.endPoint = sweepX;
        if (startDrawingTools.type === 'line') {
            _this.addEventListener('touchmove', drawingLineToolsTouch, true);
        } else if (startDrawingTools.type === 'horizontal_line') {
            drawingHLineTools(startDrawingTools.wrapID, sweepX);
            _this.addEventListener('touchmove', drawingHLineToolsTouch, true);
        } else if (startDrawingTools.type === 'vertical_line') {
            drawingVLineTools(startDrawingTools.wrapID, sweepX);
            _this.addEventListener('touchmove', drawingVLineToolsTouch, true);
        } else if (startDrawingTools.type === 'trend_line') {
            _this.addEventListener('touchmove', drawingTrendLineToolsTouch, true);
        } else if (startDrawingTools.type === 'fibonacci_lines') {
            _this.addEventListener('touchmove', drawingFLinesToolsTouch, true);
        } else if (startDrawingTools.type === 'text') {
            let theID = 'txtTool' + txtToolIDCounter++;
            var txtTool = document.createElement("div");
            txtTool.setAttribute('class', 'toolsTxt drawing');
            txtTool.setAttribute('id', theID);
            txtTool.html('<input class="inner" maxlength="22" placeholder="Write some thing here">');

            $('#' + wrapID).append(txtTool);
            startDrawingTools.endPoint = sweepX;
            startDrawingTools.theID = theID;
            txtTool.addEventListener('keyup', function(e) {
                let theVal = e.target.value;
                let theEl = e.target.parentNode.getAttribute('id');
                let index = -1;
                clApp.AnalysisToolsArray.map(function(element, i) {
                    if (theEl === element.theID) index = i;
                });
                clApp.AnalysisToolsArray[index].caption = theVal;
                setCookie('AnalysisToolsArray', JSON.stringify(clApp.AnalysisToolsArray), 2);
            });

            drawingTextTools(startDrawingTools.wrapID, sweepX);
            _this.addEventListener('touchmove', drawingTextToolsTouch, true);
        }
    }

    function touchStart(e) {
        sweep = {
            x: e.touches[0].clientX,
            y: e.touches[0].clientY
        };
        if (startDrawingTools.bool) {
            startDrawingFunc(sweep);
        } else {
            let sweepFuncBoolean = true,
                rect = window[wrapID].canvas.getBoundingClientRect(),
                eClientX = e.touches[0].clientX - rect.left,
                eClientY = e.touches[0].clientY - rect.top;

            clApp.AnalysisToolsArray.map(function(el, index) {
                if (el.show && (el.pairName === clApp.selectedPair[0])) {
                    let sweepStart = {
                        x: parseInt(getPosX(wrapID, el.start.x * 1000)),
                        y: parseInt(getPosY(wrapID, el.start.y))
                    };
                    let sweepEnd = {
                        x: parseInt(getPosX(wrapID, el.end.x * 1000)),
                        y: parseInt(getPosY(wrapID, el.end.y))
                    };

                    if (((eClientX <= sweepStart.x + 5) && (eClientX >= sweepStart.x - 5)) && ((eClientY <= sweepStart.y + 5) && (eClientY >= sweepStart.y - 5))) {
                        sweepFuncBoolean = false;
                        clApp.AnalysisToolsArray.splice(index, 1);
                        drawAllTools(wrapID);
                        reDrawingTools = {
                            'bool': true,
                            'wrapID': wrapID,
                            'sweepStart': sweepStart,
                            'sweepEnd': sweepEnd,
                            'firstPoint': sweepStart,
                            'endPoint': sweepEnd,
                            'theID': el.theID,
                            'caption': el.caption,
                            'el': el
                        }

                        if (el.type === 'line') {
                            drawingLineTools(wrapID, sweepStart, 'start');
                            _this.addEventListener('touchmove', drawingLineToolsTouchEditStart, true);
                            return;
                        } else if (el.type === 'trend_line') {
                            drawingTrendLineTools(wrapID, sweepStart, 'start');
                            _this.addEventListener('touchmove', drawingTrendLineToolsTouchEditStart);
                            return;
                        } else if (el.type === 'fibonacci_lines') {
                            drawingFLinesTools(wrapID, sweepStart, 'start');
                            _this.addEventListener('touchmove', drawingFLinesToolsTouchEditStart);
                            return;
                        } else if (el.type === 'horizontal_line') {
                            drawingHLineTools(wrapID, sweepStart, 'start');
                            _this.addEventListener('touchmove', drawingHLineToolsTouchEditStart);
                            return;
                        } else if (el.type === 'vertical_line') {
                            drawingVLineTools(wrapID, sweepStart, 'start');
                            _this.addEventListener('touchmove', drawingVLineToolsTouchEditStart);
                            return;
                        } else if (el.type === 'text') {
                            drawingTextTools(wrapID, sweepStart, 'start');
                            _this.addEventListener('touchmove', drawingTextToolsTouchEditStart);
                            return;
                        }
                    }
                    if (((eClientX <= sweepEnd.x + 5) && (eClientX >= sweepEnd.x - 5)) && ((eClientY <= sweepEnd.y + 5) && (eClientY >= sweepEnd.y - 5))) {
                        sweepFuncBoolean = false;
                        clApp.AnalysisToolsArray.splice(index, 1);
                        drawAllTools(wrapID);
                        reDrawingTools = {
                            'bool': true,
                            'wrapID': wrapID,
                            'sweepStart': sweepStart,
                            'sweepEnd': sweepEnd,
                            'firstPoint': sweepStart,
                            'endPoint': sweepEnd,
                            'el': el
                        }

                        if (el.type === 'line') {
                            drawingLineTools(wrapID, sweepEnd, 'end');
                            _this.addEventListener('touchmove', drawingLineToolsTouchEditEnd, true);
                            return;
                        } else if (el.type === 'trend_line') {
                            drawingTrendLineTools(wrapID, sweepEnd, 'end');
                            _this.addEventListener('touchmove', drawingTrendLineToolsTouchEditEnd);
                            return;
                        } else if (el.type === 'fibonacci_lines') {
                            drawingFLinesTools(wrapID, sweepStart, 'end');
                            _this.addEventListener('touchmove', drawingFLinesToolsTouchEditEnd);
                            return;
                        }
                    }
                }
            });

            if (sweepFuncBoolean) {
                for (var i = 0; i < e.touches.length; i++) {
                    touchSweep[i] = {
                        x: parseInt(e.touches[i].clientX),
                        y: parseInt(e.touches[i].clientY)
                    }
                }
                _this.addEventListener('touchmove', sweepFuncTouch, true);
                //		------------------ for Multi Touch ----------------
                // if (e.touches.length > 1) {
                // 	console.log('Multi touched');
                // 	console.log(touchSweep);
                // }
            }
        }
    }

    function touchEnd(e) {
        if (startDrawingTools.bool) {
            startDrawingTools.bool = false;
            window[startDrawingTools.wrapID].mousePos.css({
                'cursor': 'pointer'
            });
            let addToToolsArray = {
                'id': moment().format('X'),
                'type': startDrawingTools.type,
                'wrapID': startDrawingTools.wrapID,
                'pairName': clApp.selectedPair[0],
                'show': true,
                'start': {
                    'x': getTimestampFposX(wrapID, startDrawingTools.firstPoint),
                    'y': getPriceFposY(wrapID, startDrawingTools.firstPoint)
                },
                'end': {
                    'x': getTimestampFposX(wrapID, startDrawingTools.endPoint),
                    'y': getPriceFposY(wrapID, startDrawingTools.endPoint)
                }
            }
            if (startDrawingTools.type === 'text') {
                addToToolsArray.theID = startDrawingTools.theID;
                addToToolsArray.caption = '';
            }

            clApp.AnalysisToolsArray.push(addToToolsArray);
            setCookie('AnalysisToolsArray', JSON.stringify(clApp.AnalysisToolsArray), 2);
            window[wrapID].c2.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);

            if (addToToolsArray.type === 'line') {
                _this.removeEventListener('touchmove', drawingLineToolsTouch, true);
                drawLineTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'horizontal_line') {
                _this.removeEventListener('touchmove', drawingHLineToolsTouch, true);
                drawHLineTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'vertical_line') {
                _this.removeEventListener('touchmove', drawingVLineToolsTouch, true);
                drawVLineTools(wrapID, addToToolsArray);
            } else if (startDrawingTools.type === 'trend_line') {
                _this.removeEventListener('touchmove', drawingTrendLineToolsTouch, true);
                drawTrendLineTools(wrapID, addToToolsArray);
            } else if (startDrawingTools.type === 'fibonacci_lines') {
                _this.removeEventListener('touchmove', drawingFLinesToolsTouch, true);
                drawFLinesTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'text') {
                _this.removeEventListener('touchmove', drawingTextToolsTouch, true);
                drawingTextTools(wrapID, addToToolsArray);
                $('#' + startDrawingTools.theID).removeClass('drawing');
                $('#' + startDrawingTools.theID + ' input')[0].focus();
            }
        } else if (reDrawingTools.bool) {
            reDrawingTools.bool = false;
            window[reDrawingTools.wrapID].mousePos.css({
                'cursor': 'pointer'
            });
            let addToToolsArray = {
                'id': reDrawingTools.el.id,
                'type': reDrawingTools.el.type,
                'wrapID': reDrawingTools.el.wrapID,
                'pairName': reDrawingTools.el.pairName,
                'theID': reDrawingTools.el.theID,
                'caption': reDrawingTools.el.caption,
                'show': true,
                'start': {
                    'x': getTimestampFposX(wrapID, reDrawingTools.firstPoint),
                    'y': getPriceFposY(wrapID, reDrawingTools.firstPoint)
                },
                'end': {
                    'x': getTimestampFposX(wrapID, reDrawingTools.endPoint),
                    'y': getPriceFposY(wrapID, reDrawingTools.endPoint)
                }
            }

            clApp.AnalysisToolsArray.push(addToToolsArray);
            setCookie('AnalysisToolsArray', JSON.stringify(clApp.AnalysisToolsArray), 2);
            window[wrapID].c2.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);

            if (addToToolsArray.type === 'line') {
                _this.removeEventListener('touchmove', drawingLineToolsTouchEditStart, true);
                _this.removeEventListener('touchmove', drawingLineToolsTouchEditEnd, true);
                drawLineTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'trend_line') {
                _this.removeEventListener('touchmove', drawingTrendLineToolsTouchEditStart);
                _this.removeEventListener('touchmove', drawingTrendLineToolsTouchEditEnd);
                drawTrendLineTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'fibonacci_lines') {
                _this.removeEventListener('touchmove', drawingFLinesToolsTouchEditStart);
                _this.removeEventListener('touchmove', drawingFLinesToolsTouchEditEnd);
                drawFLinesTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'horizontal_line') {
                _this.removeEventListener('touchmove', drawingHLineToolsTouchEditStart);
                drawHLineTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'vertical_line') {
                _this.removeEventListener('touchmove', drawingVLineToolsTouchEditStart);
                drawVLineTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'text') {
                _this.removeEventListener('touchmove', drawingTextToolsTouchEditStart);
                drawTextTools(wrapID, addToToolsArray);
            }
            reDrawingTools = {
                'bool': false,
                'wrapID': '',
                el: {}
            };
        } else {
            _this.removeEventListener('touchmove', sweepFuncTouch, true);
        }
        touchSweep = [];
        sweepsMobile = [];
        sweepsMobileX = [];
        sweepsRightValue = [];
        sweepsLeftValue = [];
        sweepsRightIndex = [];
        sweepsLeftIndex = [];
        //		console.log('touch Ended');
    }

    function touchCancel(e) {
        if (startDrawingTools.bool) {
            startDrawingTools.bool = false;
            window[startDrawingTools.wrapID].mousePos.css({
                'cursor': 'pointer'
            });
            let addToToolsArray = {
                'id': moment().format('X'),
                'type': startDrawingTools.type,
                'wrapID': startDrawingTools.wrapID,
                'pairName': clApp.selectedPair[0],
                'show': true,
                'start': {
                    'x': getTimestampFposX(wrapID, startDrawingTools.firstPoint),
                    'y': getPriceFposY(wrapID, startDrawingTools.firstPoint)
                },
                'end': {
                    'x': getTimestampFposX(wrapID, startDrawingTools.endPoint),
                    'y': getPriceFposY(wrapID, startDrawingTools.endPoint)
                }
            }
            if (startDrawingTools.type === 'text') {
                addToToolsArray.theID = startDrawingTools.theID;
                addToToolsArray.caption = '';
            }

            clApp.AnalysisToolsArray.push(addToToolsArray);
            setCookie('AnalysisToolsArray', JSON.stringify(clApp.AnalysisToolsArray), 2);
            window[wrapID].c2.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);

            if (addToToolsArray.type === 'line') {
                _this.removeEventListener('touchmove', drawingLineToolsTouch, true);
                drawLineTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'horizontal_line') {
                _this.removeEventListener('touchmove', drawingHLineToolsTouch, true);
                drawHLineTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'vertical_line') {
                _this.removeEventListener('touchmove', drawingVLineToolsTouch, true);
                drawVLineTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'trend_line') {
                _this.removeEventListener('touchmove', drawingTrendLineToolsTouch, true);
                drawTrendLineTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'fibonacci_lines') {
                _this.removeEventListener('touchmove', drawingFLinesToolsTouch, true);
                drawFLinesTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'text') {
                _this.removeEventListener('touchmove', drawingTextToolsTouch, true);
                drawingTextTools(wrapID, addToToolsArray);
                $('#' + startDrawingTools.theID).removeClass('drawing');
                $('#' + startDrawingTools.theID + ' input')[0].focus();
            }
        } else if (reDrawingTools.bool) {
            reDrawingTools.bool = false;
            window[reDrawingTools.wrapID].mousePos.css({
                'cursor': 'pointer'
            });
            let addToToolsArray = {
                'id': reDrawingTools.el.id,
                'type': reDrawingTools.el.type,
                'wrapID': reDrawingTools.el.wrapID,
                'pairName': reDrawingTools.el.pairName,
                'theID': reDrawingTools.el.theID,
                'caption': reDrawingTools.el.caption,
                'show': true,
                'start': {
                    'x': getTimestampFposX(wrapID, reDrawingTools.firstPoint),
                    'y': getPriceFposY(wrapID, reDrawingTools.firstPoint)
                },
                'end': {
                    'x': getTimestampFposX(wrapID, reDrawingTools.endPoint),
                    'y': getPriceFposY(wrapID, reDrawingTools.endPoint)
                }
            }

            clApp.AnalysisToolsArray.push(addToToolsArray);
            setCookie('AnalysisToolsArray', JSON.stringify(clApp.AnalysisToolsArray), 2);
            window[wrapID].c2.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);

            if (addToToolsArray.type === 'line') {
                _this.removeEventListener('touchmove', drawingLineToolsTouchEditStart, true);
                _this.removeEventListener('touchmove', drawingLineToolsTouchEditEnd, true);
                drawLineTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'trend_line') {
                _this.removeEventListener('touchmove', drawingTrendLineToolsTouchEditStart);
                _this.removeEventListener('touchmove', drawingTrendLineToolsTouchEditEnd);
                drawTrendLineTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'fibonacci_lines') {
                _this.removeEventListener('touchmove', drawingFLinesToolsTouchEditStart);
                _this.removeEventListener('touchmove', drawingFLinesToolsTouchEditEnd);
                drawFLinesTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'horizontal_line') {
                _this.removeEventListener('touchmove', drawingHLineToolsTouchEditStart);
                drawHLineTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'vertical_line') {
                _this.removeEventListener('touchmove', drawingVLineToolsTouchEditStart);
                drawVLineTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'text') {
                _this.removeEventListener('touchmove', drawingTextToolsTouchEditStart);
                drawTextTools(wrapID, addToToolsArray);
            }
            reDrawingTools = {
                'bool': false,
                'wrapID': '',
                el: {}
            };
        } else {
            _this.removeEventListener('touchmove', sweepFuncTouch, true);
        }
        touchSweep = [];
        sweepsMobile = [];
        sweepsMobileX = [];
        sweepsRightValue = [];
        sweepsLeftValue = [];
        sweepsRightIndex = [];
        sweepsLeftIndex = [];
        //		console.log('Touch Canceled');
    }

    _this.addEventListener("touchstart", touchStart, true);
    _this.addEventListener("touchend", touchEnd, false);
    _this.addEventListener("touchcancel", touchCancel, false);
}

function zoomOutFunc(wrapID) {
    window[wrapID].startTime = prices[0].x;
    var tempT = moment(window[wrapID].minTime).add(-2.5 * (window[wrapID].timeInterval), 's');
    var rep = prices.length - (window[wrapID].miniPrices.length + 2.5 * window[wrapID].timeInterval);
    //	if (moment(tempT).isAfter(window[wrapID].startTime) && (rep > 0) && window[wrapID].clickAllow) {

    let startTimeTempTime = moment(window[wrapID].startTime).add(window[wrapID].timeInterval * 2, 's');
    if (moment(startTimeTempTime).isAfter(tempT) && (window[wrapID].timeInterval < 3000)) {
        if (!window[wrapID].isLoadingNewPrice && window[wrapID].historicalTickCounter < 25) {
            startMoreLoadingData(wrapID);
        }
    }

    if (moment(tempT).isAfter(window[wrapID].startTime) && (rep > 0)) {
        if (window[wrapID].timeInterval < 3000) {
            window[wrapID].clickAllow = false;
            let helpTimeInterval = window[wrapID].timeInterval;
            let helpMinTime = window[wrapID].minTime;
            let helpMaxTime = moment(window[wrapID].maxTime).add(1 + helpTimeInterval / 2, 's');

            var tempRMTime = (findindexTime(helpMaxTime) < 0) ? prices.length : findindexTime(helpMaxTime);
            window[wrapID].firstStartStop = {
                s: findindexTime(helpMinTime),
                e: tempRMTime,
                interval: helpTimeInterval
            };
            var s1 = Math.floor(2.5 * helpTimeInterval),
                e1 = Math.floor(2.5 * helpTimeInterval);
            tempRMTime = (findindexTime(moment(helpMaxTime).add(e1, 's')) < 0) ? prices.length : findindexTime(moment(helpMaxTime).add(e1, 's'));
            let startStop = {
                s: findindexTime(moment(helpMinTime).add(-s1, 's')),
                e: tempRMTime,
                interval: 2 * helpTimeInterval
            };
            window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
            window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
            TweenLite.lagSmoothing(0);
            TweenLite.ticker.useRAF(false);
            TweenLite.ticker.fps(20);
            window[wrapID].clearLastC = true;
            var tempTimeAnimate = 0.5;
            if (isThisMobile) tempTimeAnimate = 0;
            TweenLite.to(window[wrapID].firstStartStop, tempTimeAnimate, {
                s: startStop.s,
                e: startStop.e,
                interval: startStop.interval,
                onUpdate: drawZoom,
                onComplete: endDrawZoom,
                onUpdateParams: [wrapID],
                onCompleteParams: [wrapID],
                ease: Linear.easeNone
            });
            setTimeout(function() {
                window[wrapID].clearLastC = false;
            }, 1000);
        }
    } else {
        if (window[wrapID].timeInterval < 3000) {
            window[wrapID].clickAllow = false;
            let helpTimeInterval = window[wrapID].timeInterval;
            let helpMinTime = window[wrapID].minTime;
            let helpMaxTime = moment(window[wrapID].maxTime).add(1 + helpTimeInterval / 2, 's');

            let tempRMTime = (findindexTime(helpMaxTime) < 0) ? prices.length : findindexTime(helpMaxTime);
            window[wrapID].firstStartStop = {
                s: findindexTime(helpMinTime),
                e: tempRMTime,
                interval: helpTimeInterval
            };

            let timeIntervalCoefficient = 1 + (1800 / window[wrapID].miniPrices.length);

            let s1 = Math.floor(1.25 * timeIntervalCoefficient * helpTimeInterval),
                e1 = Math.floor(1.25 * timeIntervalCoefficient * helpTimeInterval);
            tempRMTime = (findindexTime(moment(helpMaxTime).add(e1, 's')) < 0) ? prices.length : findindexTime(moment(helpMaxTime).add(e1, 's'));
            let startStop = {
                s: findindexTime(moment(helpMinTime).add(-s1, 's')),
                e: tempRMTime,
                interval: timeIntervalCoefficient * helpTimeInterval
            };
            window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
            window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
            TweenLite.lagSmoothing(0);
            TweenLite.ticker.useRAF(false);
            TweenLite.ticker.fps(20);
            window[wrapID].clearLastC = true;
            var tempTimeAnimate = 0.5;
            if (isThisMobile) tempTimeAnimate = 0;
            TweenLite.to(window[wrapID].firstStartStop, tempTimeAnimate, {
                s: startStop.s,
                e: startStop.e,
                interval: startStop.interval,
                onUpdate: drawZoom,
                onComplete: endDrawZoom,
                onUpdateParams: [wrapID],
                onCompleteParams: [wrapID],
                ease: Linear.easeNone
            });
            setTimeout(function() {
                window[wrapID].clearLastC = false;
            }, 1000);
        }
    }
}

function zoomInFunc(wrapID) {
    //	if (window[wrapID].timeInterval > 50 && window[wrapID].clickAllow) {
    if (window[wrapID].timeInterval > 50) {
        window[wrapID].clickAllow = false;
        let helpTimeInterval = window[wrapID].timeInterval;
        let helpMinTime = window[wrapID].minTime;
        let helpMaxTime = moment(window[wrapID].maxTime).add(1 + helpTimeInterval / 2, 's');

        let tempRMTime = (findindexTime(helpMaxTime) < 0) ? prices.length : findindexTime(helpMaxTime);
        window[wrapID].firstStartStop = {
            s: findindexTime(helpMinTime),
            e: tempRMTime,
            interval: helpTimeInterval
        };
        let s1 = Math.floor(2.5 * helpTimeInterval / 2),
            e1 = Math.floor(2.5 * helpTimeInterval / 2);
        tempRMTime = (findindexTime(moment(helpMaxTime).add(-e1, 's')) < 0) ? prices.length : findindexTime(moment(helpMaxTime).add(-e1, 's'));
        let startStop = {
            s: findindexTime(moment(helpMinTime).add(s1, 's')),
            e: tempRMTime,
            interval: helpTimeInterval / 2
        };
        if (findindexTime(moment(helpMinTime).add(s1 + (1.5 * startStop.interval), 's')) >= 0) {
            window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
            window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
            TweenLite.lagSmoothing(0);
            TweenLite.ticker.useRAF(false);
            TweenLite.ticker.fps(20);
            window[wrapID].clearLastC = true;
            var tempTimeAnimate = 0.5;
            if (isThisMobile) tempTimeAnimate = 0;
            TweenLite.to(window[wrapID].firstStartStop, tempTimeAnimate, {
                s: startStop.s,
                e: startStop.e,
                interval: startStop.interval,
                onUpdate: drawZoom,
                onComplete: endDrawZoom,
                onUpdateParams: [wrapID],
                onCompleteParams: [wrapID],
                ease: Linear.easeNone
            });
            setTimeout(function() {
                window[wrapID].clearLastC = false;
            }, 1000);
        }
    }
}
//	body.mouseTouch();
HTMLElement.prototype.mouseTouch = function(wrapID, mouseLRUnit) {
    var _this = this,
        sweep = {
            x: 0,
            y: 0
        };
    let sweepFunc = function(e) {
        var maxTime1 = moment(window[wrapID].maxTime).add((window[wrapID].timeInterval / 2), 's');
        if ((sweep.x - e.clientX) > mouseLRUnit) {
            var tempPeriodSweep = Math.round(moment(maxTime1).diff(window[wrapID].minTime, 's') / (window[wrapID].WIDTHInner / parseInt(Math.abs(sweep.x - e.clientX))));
            //			console.log( 'Sweep Right', parseInt(Math.abs(sweep.x - e.clientX)), tempPeriodSweep);
            goLRNoAnimate(wrapID, 1, tempPeriodSweep);
            sweep = {
                x: e.clientX,
                y: e.clientY
            }
        } else if ((sweep.x - e.clientX) < -mouseLRUnit) {
            var tempPeriodSweep = Math.round(moment(maxTime1).diff(window[wrapID].minTime, 's') / (window[wrapID].WIDTHInner / parseInt(Math.abs(sweep.x - e.clientX))));
            //			console.log( 'Sweep Left', parseInt(Math.abs(sweep.x - e.clientX)), tempPeriodSweep);
            goLRNoAnimate(wrapID, -1, tempPeriodSweep);
            sweep = {
                x: e.clientX,
                y: e.clientY
            }
        }
    }

    let startDrawingFunc = function(sweep) {
        let rect = window[wrapID].canvas.getBoundingClientRect();
        let sweepX = {
            x: sweep.x - rect.left,
            y: sweep.y - rect.top
        };
        startDrawingTools.firstPoint = sweepX;
        if (startDrawingTools.type === 'line') {
            _this.addEventListener('mousemove', drawingLineToolsMouseFirst);
        } else if (startDrawingTools.type === 'horizontal_line') {
            startDrawingTools.endPoint = sweepX;
            drawingHLineTools(startDrawingTools.wrapID, sweepX);
            _this.addEventListener('mousemove', drawingHLineToolsMouse);
        } else if (startDrawingTools.type === 'vertical_line') {
            startDrawingTools.endPoint = sweepX;
            drawingVLineTools(startDrawingTools.wrapID, sweepX);
            _this.addEventListener('mousemove', drawingVLineToolsMouse);
        } else if (startDrawingTools.type === 'trend_line') {
            _this.addEventListener('mousemove', drawingTrendLineToolsMouse);
        } else if (startDrawingTools.type === 'fibonacci_lines') {
            _this.addEventListener('mousemove', drawingFLinesToolsMouse);
        } else if (startDrawingTools.type === 'text') {
            let theID = 'txtTool' + txtToolIDCounter++;
            var txtTool = document.createElement("div");
            txtTool.setAttribute('class', 'toolsTxt drawing');
            txtTool.setAttribute('id', theID);
            txtTool.html('<input class="inner" maxlength="22" placeholder="Write some thing here">');

            $('#' + wrapID).append(txtTool);
            startDrawingTools.endPoint = sweepX;
            startDrawingTools.theID = theID;
            txtTool.addEventListener('keyup', function(e) {
                let theVal = e.target.value;
                let theEl = e.target.parentNode.getAttribute('id');
                let index = -1;
                clApp.AnalysisToolsArray.map(function(element, i) {
                    if (theEl === element.theID) index = i;
                });
                clApp.AnalysisToolsArray[index].caption = theVal;
                setCookie('AnalysisToolsArray', JSON.stringify(clApp.AnalysisToolsArray), 2);
            });

            drawingTextTools(startDrawingTools.wrapID, sweepX);
            _this.addEventListener('mousemove', drawingTextToolsMouse);
        }
    }

    _this.onmousedown = function(e) {
        sweep = {
            x: e.clientX,
            y: e.clientY
        };
        if (startDrawingTools.bool) {
            startDrawingFunc(sweep);
        } else if (startDrawingTools.second) {

        } else {
            let sweepFuncBoolean = true,
                rect = window[wrapID].canvas.getBoundingClientRect(),
                eClientX = e.clientX - rect.left,
                eClientY = e.clientY - rect.top;

            clApp.AnalysisToolsArray.map(function(el, index) {
                if (el.show && (el.pairName === clApp.selectedPair[0])) {
                    let sweepStart = {
                        x: parseInt(getPosX(wrapID, el.start.x * 1000)),
                        y: parseInt(getPosY(wrapID, el.start.y))
                    };
                    let sweepEnd = {
                        x: parseInt(getPosX(wrapID, el.end.x * 1000)),
                        y: parseInt(getPosY(wrapID, el.end.y))
                    };

                    if (((eClientX <= sweepStart.x + 5) && (eClientX >= sweepStart.x - 5)) && ((eClientY <= sweepStart.y + 5) && (eClientY >= sweepStart.y - 5))) {
                        sweepFuncBoolean = false;
                        clApp.AnalysisToolsArray.splice(index, 1);
                        drawAllTools(wrapID)
                        reDrawingTools = {
                            'bool': true,
                            'wrapID': wrapID,
                            'sweepStart': sweepStart,
                            'sweepEnd': sweepEnd,
                            'firstPoint': sweepStart,
                            'endPoint': sweepEnd,
                            'theID': el.theID,
                            'caption': el.caption,
                            'el': el
                        }

                        if (el.type === 'line') {
                            drawingLineTools(wrapID, sweepStart, 'start');
                            _this.addEventListener('mousemove', drawingLineToolsMouseEditStart);
                            return;
                        } else if (el.type === 'trend_line') {
                            drawingTrendLineTools(wrapID, sweepStart, 'start');
                            _this.addEventListener('mousemove', drawingTrendLineToolsMouseEditStart);
                            return;
                        } else if (el.type === 'fibonacci_lines') {
                            drawingFLinesTools(wrapID, sweepStart, 'start');
                            _this.addEventListener('mousemove', drawingFLinesToolsMouseEditStart);
                            return;
                        } else if (el.type === 'horizontal_line') {
                            drawingHLineTools(wrapID, sweepStart, 'start');
                            _this.addEventListener('mousemove', drawingHLineToolsMouseEditStart);
                            return;
                        } else if (el.type === 'vertical_line') {
                            drawingVLineTools(wrapID, sweepStart, 'start');
                            _this.addEventListener('mousemove', drawingVLineToolsMouseEditStart);
                            return;
                        } else if (el.type === 'text') {
                            drawingTextTools(wrapID, sweepStart, 'start');
                            _this.addEventListener('mousemove', drawingTextToolsMouseEditStart);
                            return;
                        }
                    }
                    if (((eClientX <= sweepEnd.x + 5) && (eClientX >= sweepEnd.x - 5)) && ((eClientY <= sweepEnd.y + 5) && (eClientY >= sweepEnd.y - 5))) {
                        sweepFuncBoolean = false;
                        clApp.AnalysisToolsArray.splice(index, 1);
                        drawAllTools(wrapID);
                        reDrawingTools = {
                            'bool': true,
                            'wrapID': wrapID,
                            'sweepStart': sweepStart,
                            'sweepEnd': sweepEnd,
                            'firstPoint': sweepStart,
                            'endPoint': sweepEnd,
                            'el': el
                        }

                        if (el.type === 'line') {
                            drawingLineTools(wrapID, sweepEnd, 'end');
                            _this.addEventListener('mousemove', drawingLineToolsMouseEditEnd);
                            return;
                        } else if (el.type === 'trend_line') {
                            drawingTrendLineTools(wrapID, sweepEnd, 'end');
                            _this.addEventListener('mousemove', drawingTrendLineToolsMouseEditEnd);
                            return;
                        } else if (el.type === 'fibonacci_lines') {
                            drawingFLinesTools(wrapID, sweepEnd, 'end');
                            _this.addEventListener('mousemove', drawingFLinesToolsMouseEditEnd);
                            return;
                        }
                    }
                }
            });

            if (sweepFuncBoolean) {
                this.addEventListener('mousemove', sweepFunc);
            }
        }
    }
    _this.onmouseup = function(e) {
        let rect = window[wrapID].canvas.getBoundingClientRect();
        sweep = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
        if (startDrawingTools.bool) {
            startDrawingTools.bool = false;
            startDrawingTools.second = true;

            if (startDrawingTools.type === 'horizontal_line') {
                window[startDrawingTools.wrapID].mousePos.css({
                    'cursor': 'pointer'
                });
                let addToToolsArray = {
                    'id': moment().format('X'),
                    'type': startDrawingTools.type,
                    'wrapID': startDrawingTools.wrapID,
                    'pairName': clApp.selectedPair[0],
                    'show': true,
                    'start': {
                        'x': getTimestampFposX(wrapID, startDrawingTools.firstPoint),
                        'y': getPriceFposY(wrapID, startDrawingTools.firstPoint)
                    },
                    'end': {
                        'x': getTimestampFposX(wrapID, startDrawingTools.endPoint),
                        'y': getPriceFposY(wrapID, startDrawingTools.endPoint)
                    }
                }

                clApp.AnalysisToolsArray.push(addToToolsArray);
                setCookie('AnalysisToolsArray', JSON.stringify(clApp.AnalysisToolsArray), 2);
                window[wrapID].c2.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);

                startDrawingTools.second = false;
                drawHLineTools(wrapID, addToToolsArray);
                _this.removeEventListener('mousemove', drawingHLineToolsMouse);
            } else if (startDrawingTools.type === 'vertical_line') {
                window[startDrawingTools.wrapID].mousePos.css({
                    'cursor': 'pointer'
                });
                let addToToolsArray = {
                    'id': moment().format('X'),
                    'type': startDrawingTools.type,
                    'wrapID': startDrawingTools.wrapID,
                    'pairName': clApp.selectedPair[0],
                    'show': true,
                    'start': {
                        'x': getTimestampFposX(wrapID, startDrawingTools.firstPoint),
                        'y': getPriceFposY(wrapID, startDrawingTools.firstPoint)
                    },
                    'end': {
                        'x': getTimestampFposX(wrapID, startDrawingTools.endPoint),
                        'y': getPriceFposY(wrapID, startDrawingTools.endPoint)
                    }
                }

                clApp.AnalysisToolsArray.push(addToToolsArray);
                setCookie('AnalysisToolsArray', JSON.stringify(clApp.AnalysisToolsArray), 2);
                window[wrapID].c2.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);

                startDrawingTools.second = false;
                drawVLineTools(wrapID, addToToolsArray);
                _this.removeEventListener('mousemove', drawingVLineToolsMouse);
            } else if (startDrawingTools.type === 'text') {
                window[startDrawingTools.wrapID].mousePos.css({
                    'cursor': 'pointer'
                });
                let addToToolsArray = {
                    'id': moment().format('X'),
                    'type': startDrawingTools.type,
                    'wrapID': startDrawingTools.wrapID,
                    'pairName': clApp.selectedPair[0],
                    'show': true,
                    'theID': startDrawingTools.theID,
                    'start': {
                        'x': getTimestampFposX(wrapID, startDrawingTools.firstPoint),
                        'y': getPriceFposY(wrapID, startDrawingTools.firstPoint)
                    },
                    'end': {
                        'x': getTimestampFposX(wrapID, startDrawingTools.endPoint),
                        'y': getPriceFposY(wrapID, startDrawingTools.endPoint)
                    }
                }

                clApp.AnalysisToolsArray.push(addToToolsArray);
                setCookie('AnalysisToolsArray', JSON.stringify(clApp.AnalysisToolsArray), 2);

                startDrawingTools.second = false;
                _this.removeEventListener('mousemove', drawingTextToolsMouse);
                drawingTextTools(wrapID, addToToolsArray);
                $('#' + startDrawingTools.theID).removeClass('drawing');
                $('#' + startDrawingTools.theID + ' input')[0].focus();
            }
        } else if (startDrawingTools.second) {
            startDrawingTools.bool = false;
            startDrawingTools.second = false;
            window[startDrawingTools.wrapID].mousePos.css({
                'cursor': 'pointer'
            });
            let addToToolsArray = {
                'id': moment().format('X'),
                'type': startDrawingTools.type,
                'wrapID': startDrawingTools.wrapID,
                'pairName': clApp.selectedPair[0],
                'show': true,
                'start': {
                    'x': getTimestampFposX(wrapID, startDrawingTools.firstPoint),
                    'y': getPriceFposY(wrapID, startDrawingTools.firstPoint)
                },
                'end': {
                    'x': getTimestampFposX(wrapID, sweep),
                    'y': getPriceFposY(wrapID, sweep)
                }
            }

            clApp.AnalysisToolsArray.push(addToToolsArray);
            setCookie('AnalysisToolsArray', JSON.stringify(clApp.AnalysisToolsArray), 2);
            window[wrapID].c2.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);

            if (addToToolsArray.type === 'line') {
                drawLineTools(wrapID, addToToolsArray);
                _this.removeEventListener('mousemove', drawingLineToolsMouseFirst);
            } else if (addToToolsArray.type === 'trend_line') {
                drawTrendLineTools(wrapID, addToToolsArray);
                _this.removeEventListener('mousemove', drawingTrendLineToolsMouse);
            } else if (addToToolsArray.type === 'fibonacci_lines') {
                drawFLinesTools(wrapID, addToToolsArray);
                _this.removeEventListener('mousemove', drawingFLinesToolsMouse);
            }
        } else if (reDrawingTools.bool) {
            reDrawingTools.bool = false;
            window[reDrawingTools.wrapID].mousePos.css({
                'cursor': 'pointer'
            });
            let addToToolsArray = {
                'id': reDrawingTools.el.id,
                'type': reDrawingTools.el.type,
                'wrapID': reDrawingTools.el.wrapID,
                'pairName': reDrawingTools.el.pairName,
                'theID': reDrawingTools.el.theID,
                'caption': reDrawingTools.el.caption,
                'show': true,
                'start': {
                    'x': getTimestampFposX(wrapID, reDrawingTools.firstPoint),
                    'y': getPriceFposY(wrapID, reDrawingTools.firstPoint)
                },
                'end': {
                    'x': getTimestampFposX(wrapID, reDrawingTools.endPoint),
                    'y': getPriceFposY(wrapID, reDrawingTools.endPoint)
                }
            }

            clApp.AnalysisToolsArray.push(addToToolsArray);
            setCookie('AnalysisToolsArray', JSON.stringify(clApp.AnalysisToolsArray), 2);
            window[wrapID].c2.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);

            if (addToToolsArray.type === 'line') {
                _this.removeEventListener('mousemove', drawingLineToolsMouseEditStart);
                _this.removeEventListener('mousemove', drawingLineToolsMouseEditEnd);
                drawLineTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'trend_line') {
                _this.removeEventListener('mousemove', drawingTrendLineToolsMouseEditStart);
                _this.removeEventListener('mousemove', drawingTrendLineToolsMouseEditEnd);
                drawTrendLineTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'fibonacci_lines') {
                _this.removeEventListener('mousemove', drawingFLinesToolsMouseEditStart);
                _this.removeEventListener('mousemove', drawingFLinesToolsMouseEditEnd);
                drawFLinesTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'horizontal_line') {
                _this.removeEventListener('mousemove', drawingHLineToolsMouseEditStart);
                drawHLineTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'vertical_line') {
                _this.removeEventListener('mousemove', drawingVLineToolsMouseEditStart);
                drawVLineTools(wrapID, addToToolsArray);
            } else if (addToToolsArray.type === 'text') {
                _this.removeEventListener('mousemove', drawingTextToolsMouseEditStart);
                drawTextTools(wrapID, addToToolsArray);
            }
            reDrawingTools = {
                'bool': false,
                'wrapID': '',
                el: {}
            };
        } else {
            this.removeEventListener('mousemove', sweepFunc);
        }
    }
    _this.onmouseenter = function(e) {
        if (e.buttons != 1) {
            // console.log('onmouseenter');
            this.removeEventListener('mousemove', sweepFunc);
        }
    }
}

// ----------------------- start Drawing Tools -----------------------------------
function drawingLineToolsTouch(e) {
    let wrapID = startDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
    };
    startDrawingTools.endPoint = sweep;
    drawingLineTools(wrapID, sweep, null);
}

function drawingLineToolsTouchEditStart(e) {
    let wrapID = reDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
    };

    reDrawingTools.firstPoint = sweep;
    reDrawingTools.endPoint = reDrawingTools.sweepEnd;
    drawingLineTools(wrapID, sweep, 'start');
}

function drawingLineToolsTouchEditEnd(e) {
    let wrapID = reDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
    };

    reDrawingTools.firstPoint = reDrawingTools.sweepStart;
    reDrawingTools.endPoint = sweep;
    drawingLineTools(wrapID, sweep, 'end');
}

function drawingLineToolsMouseFirst(e) {
    let wrapID = startDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };
    drawingLineTools(wrapID, sweep, null);
}

function drawingLineToolsMouseEditStart(e) {
    let wrapID = reDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };

    reDrawingTools.firstPoint = sweep;
    reDrawingTools.endPoint = reDrawingTools.sweepEnd;
    drawingLineTools(wrapID, sweep, 'start');
}

function drawingLineToolsMouseEditEnd(e) {
    let wrapID = reDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };

    reDrawingTools.firstPoint = reDrawingTools.sweepStart;
    reDrawingTools.endPoint = sweep;
    drawingLineTools(wrapID, sweep, 'end');
}

function drawingLineTools(wrapID, sweep, drwCondition) {
    if (drwCondition == null) {
        let ctx = window[wrapID].c2;
        ctx.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        ctx.save();
        ctx.beginPath();
        ctx.arc(startDrawingTools.firstPoint.x, startDrawingTools.firstPoint.y, 3, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.fillStyle = '#3498db';
        ctx.strokeStyle = '#3498db';
        ctx.lineWidth = 1.5;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(startDrawingTools.firstPoint.x, startDrawingTools.firstPoint.y);
        ctx.lineTo(sweep.x, sweep.y);
        ctx.stroke();
        ctx.restore();
    } else {
        let ctx = window[wrapID].c2;
        ctx.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        ctx.save();
        ctx.beginPath();
        ctx.arc(reDrawingTools.firstPoint.x, reDrawingTools.firstPoint.y, 3, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.fillStyle = '#3498db';
        ctx.strokeStyle = '#3498db';
        ctx.lineWidth = 1.5;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(reDrawingTools.endPoint.x, reDrawingTools.endPoint.y, 3, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(reDrawingTools.firstPoint.x, reDrawingTools.firstPoint.y);
        ctx.lineTo(reDrawingTools.endPoint.x, reDrawingTools.endPoint.y);
        ctx.stroke();
        ctx.restore();
    }
}

function drawingHLineToolsTouch(e) {
    let wrapID = startDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
    };
    startDrawingTools.firstPoint = sweep;
    startDrawingTools.endPoint = sweep;
    drawingHLineTools(wrapID, sweep, null);
}

function drawingHLineToolsTouchEditStart(e) {
    let wrapID = reDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
    };
    reDrawingTools.firstPoint = sweep;
    reDrawingTools.endPoint = sweep;
    drawingHLineTools(wrapID, sweep, 'start');
}

function drawingHLineToolsMouse(e) {
    let wrapID = startDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };
    startDrawingTools.firstPoint = sweep;
    startDrawingTools.endPoint = sweep;
    drawingHLineTools(wrapID, sweep, null);
}

function drawingHLineToolsMouseEditStart(e) {
    let wrapID = reDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };
    reDrawingTools.firstPoint = sweep;
    reDrawingTools.endPoint = sweep;
    drawingHLineTools(wrapID, sweep, 'start');
}

function drawingHLineTools(wrapID, sweep, drwCondition) {
    if (drwCondition == null) {
        let ctx = window[wrapID].c2;
        ctx.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        ctx.save();
        ctx.beginPath();
        ctx.arc(startDrawingTools.endPoint.x, startDrawingTools.endPoint.y, 3, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.fillStyle = '#3498db';
        ctx.strokeStyle = '#3498db';
        ctx.lineWidth = 1.5;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(0, startDrawingTools.endPoint.y);
        ctx.lineTo(window[wrapID].ctx.w, startDrawingTools.endPoint.y);
        ctx.stroke();
        ctx.restore();
    } else {
        let ctx = window[wrapID].c2;
        ctx.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        ctx.save();
        ctx.beginPath();
        ctx.arc(reDrawingTools.endPoint.x, reDrawingTools.endPoint.y, 3, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.fillStyle = '#3498db';
        ctx.strokeStyle = '#3498db';
        ctx.lineWidth = 1.5;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(0, reDrawingTools.endPoint.y);
        ctx.lineTo(window[wrapID].ctx.w, reDrawingTools.endPoint.y);
        ctx.stroke();
        ctx.restore();
    }
}

function drawingVLineToolsTouch(e) {
    let wrapID = startDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
    };
    startDrawingTools.firstPoint = sweep;
    startDrawingTools.endPoint = sweep;
    drawingVLineTools(wrapID, sweep, null);
}

function drawingVLineToolsTouchEditStart(e) {
    let wrapID = reDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
    };
    reDrawingTools.firstPoint = sweep;
    reDrawingTools.endPoint = sweep;
    drawingVLineTools(wrapID, sweep, 'start');
}

function drawingVLineToolsMouse(e) {
    let wrapID = startDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };
    startDrawingTools.firstPoint = sweep;
    startDrawingTools.endPoint = sweep;
    drawingVLineTools(wrapID, sweep, null);
}

function drawingVLineToolsMouseEditStart(e) {
    let wrapID = reDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };
    reDrawingTools.firstPoint = sweep;
    reDrawingTools.endPoint = sweep;
    drawingVLineTools(wrapID, sweep, 'start');
}

function drawingVLineTools(wrapID, sweep, drwCondition) {
    if (drwCondition == null) {
        let ctx = window[wrapID].c2;
        ctx.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        ctx.save();
        ctx.beginPath();
        ctx.arc(startDrawingTools.endPoint.x, startDrawingTools.endPoint.y, 3, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.fillStyle = '#3498db';
        ctx.strokeStyle = '#3498db';
        ctx.lineWidth = 1.5;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(startDrawingTools.endPoint.x, 0);
        ctx.lineTo(startDrawingTools.endPoint.x, window[wrapID].ctx.h);
        ctx.stroke();
        ctx.restore();
    } else {
        let ctx = window[wrapID].c2;
        ctx.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        ctx.save();
        ctx.beginPath();
        ctx.arc(reDrawingTools.endPoint.x, reDrawingTools.endPoint.y, 3, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.fillStyle = '#3498db';
        ctx.strokeStyle = '#3498db';
        ctx.lineWidth = 1.5;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(reDrawingTools.endPoint.x, 0);
        ctx.lineTo(reDrawingTools.endPoint.x, window[wrapID].ctx.h);
        ctx.stroke();
        ctx.restore();
    }
}

function drawingTrendLineToolsTouch(e) {
    let wrapID = startDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
    };
    startDrawingTools.endPoint = sweep;
    drawingTrendLineTools(wrapID, sweep, null);
}

function drawingTrendLineToolsTouchEditStart(e) {
    let wrapID = reDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
    };

    reDrawingTools.firstPoint = sweep;
    reDrawingTools.endPoint = reDrawingTools.sweepEnd;
    drawingTrendLineTools(wrapID, sweep, 'start');
}

function drawingTrendLineToolsTouchEditEnd(e) {
    let wrapID = reDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
    };

    reDrawingTools.firstPoint = reDrawingTools.sweepStart;
    reDrawingTools.endPoint = sweep;
    drawingTrendLineTools(wrapID, sweep, 'end');
}

function drawingTrendLineToolsMouse(e) {
    let wrapID = startDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };
    drawingTrendLineTools(wrapID, sweep, null);
}

function drawingTrendLineToolsMouseEditStart(e) {
    let wrapID = reDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };

    reDrawingTools.firstPoint = sweep;
    reDrawingTools.endPoint = reDrawingTools.sweepEnd;
    drawingTrendLineTools(wrapID, sweep, 'start');
}

function drawingTrendLineToolsMouseEditEnd(e) {
    let wrapID = reDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };

    reDrawingTools.firstPoint = reDrawingTools.sweepStart;
    reDrawingTools.endPoint = sweep;
    drawingTrendLineTools(wrapID, sweep, 'end');
}

function drawingTrendLineTools(wrapID, sweep, drwCondition) {
    if (drwCondition == null) {
        let ctx = window[wrapID].c2;
        ctx.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        ctx.save();
        ctx.beginPath();
        ctx.arc(startDrawingTools.firstPoint.x, startDrawingTools.firstPoint.y, 3, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.fillStyle = '#3498db';
        ctx.strokeStyle = '#3498db';
        ctx.lineWidth = 1.5;
        ctx.fill();

        let deltaX = sweep.x - startDrawingTools.firstPoint.x;
        let deltaY = sweep.y - startDrawingTools.firstPoint.y;
        let radians = Math.atan2(deltaY, deltaX);

        let drawCondition = 'X';
        if (radians > -1.6 && radians < 0) {
            deltaXC = window[wrapID].ctx.w - startDrawingTools.firstPoint.x;
            deltaYC = 0 - startDrawingTools.firstPoint.y;
            radiansC = Math.atan2(deltaYC, deltaXC);
            if (radians < radiansC) drawCondition = 'Y';
        } else if (radians > 0 && radians < 1.6) {
            deltaXC = window[wrapID].ctx.w - startDrawingTools.firstPoint.x;
            deltaYC = window[wrapID].ctx.h - startDrawingTools.firstPoint.y;
            radiansC = Math.atan2(deltaYC, deltaXC);
            if (radians > radiansC) drawCondition = 'Y';
        } else if (radians > 1.6) {
            deltaXC = 0 - startDrawingTools.firstPoint.x;
            deltaYC = window[wrapID].ctx.h - startDrawingTools.firstPoint.y;
            radiansC = Math.atan2(deltaYC, deltaXC);
            if (radians < radiansC) drawCondition = 'Y';
        } else {
            deltaXC = 0 - startDrawingTools.firstPoint.x;
            deltaYC = 0 - startDrawingTools.firstPoint.y;
            radiansC = Math.atan2(deltaYC, deltaXC);
            if (radians > radiansC) drawCondition = 'Y';
        }

        if (drawCondition === 'X') {
            let x = 0;
            if (radians < 1.6 && radians > -1.6) {
                x = window[wrapID].ctx.w;
            }
            let radius = Math.abs((x - startDrawingTools.firstPoint.x) / Math.cos(radians));
            let y2y = Math.round(startDrawingTools.firstPoint.y + (radius * Math.sin(radians)));
            // console.log(radius * Math.sin(radians));

            ctx.beginPath();
            ctx.moveTo(startDrawingTools.firstPoint.x, startDrawingTools.firstPoint.y);
            ctx.lineTo(x, y2y);
            ctx.stroke();
            ctx.restore();
        } else {
            let y = 0;
            if (radians > 0) {
                y = window[wrapID].ctx.h;
            }
            let radius = Math.abs((y - startDrawingTools.firstPoint.y) / Math.sin(radians));
            let x2x = Math.round(startDrawingTools.firstPoint.x + (radius * Math.cos(radians)));
            // console.log(radius * Math.sin(radians));

            ctx.beginPath();
            ctx.moveTo(startDrawingTools.firstPoint.x, startDrawingTools.firstPoint.y);
            ctx.lineTo(x2x, y);
            ctx.stroke();
            ctx.restore();
        }
    } else {
        let ctx = window[wrapID].c2;
        ctx.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        ctx.save();
        ctx.beginPath();
        ctx.arc(reDrawingTools.firstPoint.x, reDrawingTools.firstPoint.y, 3, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.fillStyle = '#3498db';
        ctx.strokeStyle = '#3498db';
        ctx.lineWidth = 1.5;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(reDrawingTools.endPoint.x, reDrawingTools.endPoint.y, 3, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.fill();

        let deltaX = reDrawingTools.endPoint.x - reDrawingTools.firstPoint.x;
        let deltaY = reDrawingTools.endPoint.y - reDrawingTools.firstPoint.y;
        let radians = Math.atan2(deltaY, deltaX);

        let drawCondition = 'X';
        if (radians > -1.6 && radians < 0) {
            deltaXC = window[wrapID].ctx.w - reDrawingTools.firstPoint.x;
            deltaYC = 0 - reDrawingTools.firstPoint.y;
            radiansC = Math.atan2(deltaYC, deltaXC);
            if (radians < radiansC) drawCondition = 'Y';
        } else if (radians > 0 && radians < 1.6) {
            deltaXC = window[wrapID].ctx.w - reDrawingTools.firstPoint.x;
            deltaYC = window[wrapID].ctx.h - reDrawingTools.firstPoint.y;
            radiansC = Math.atan2(deltaYC, deltaXC);
            if (radians > radiansC) drawCondition = 'Y';
        } else if (radians > 1.6) {
            deltaXC = 0 - reDrawingTools.firstPoint.x;
            deltaYC = window[wrapID].ctx.h - reDrawingTools.firstPoint.y;
            radiansC = Math.atan2(deltaYC, deltaXC);
            if (radians < radiansC) drawCondition = 'Y';
        } else {
            deltaXC = 0 - reDrawingTools.firstPoint.x;
            deltaYC = 0 - reDrawingTools.firstPoint.y;
            radiansC = Math.atan2(deltaYC, deltaXC);
            if (radians > radiansC) drawCondition = 'Y';
        }

        if (drawCondition === 'X') {
            let x = 0;
            if (radians < 1.6 && radians > -1.6) {
                x = window[wrapID].ctx.w;
            }
            let radius = Math.abs((x - reDrawingTools.firstPoint.x) / Math.cos(radians));
            let y2y = Math.round(reDrawingTools.firstPoint.y + (radius * Math.sin(radians)));
            // console.log(radius * Math.sin(radians));

            ctx.beginPath();
            ctx.moveTo(reDrawingTools.firstPoint.x, reDrawingTools.firstPoint.y);
            ctx.lineTo(x, y2y);
            ctx.stroke();
            ctx.restore();
        } else {
            let y = 0;
            if (radians > 0) {
                y = window[wrapID].ctx.h;
            }
            let radius = Math.abs((y - reDrawingTools.firstPoint.y) / Math.sin(radians));
            let x2x = Math.round(reDrawingTools.firstPoint.x + (radius * Math.cos(radians)));
            // console.log(radius * Math.sin(radians));

            ctx.beginPath();
            ctx.moveTo(reDrawingTools.firstPoint.x, reDrawingTools.firstPoint.y);
            ctx.lineTo(x2x, y);
            ctx.stroke();
            ctx.restore();
        }
    }
}

function drawingFLinesToolsTouch(e) {
    let wrapID = startDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
    };
    startDrawingTools.endPoint = sweep;
    drawingFLinesTools(wrapID, sweep, null);
}

function drawingFLinesToolsTouchEditStart(e) {
    let wrapID = reDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
    };
    reDrawingTools.firstPoint = sweep;
    reDrawingTools.endPoint = reDrawingTools.sweepEnd;
    drawingFLinesTools(wrapID, sweep, 'start');
}

function drawingFLinesToolsTouchEditEnd(e) {
    let wrapID = reDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
    };
    reDrawingTools.firstPoint = reDrawingTools.sweepStart;
    reDrawingTools.endPoint = sweep;
    drawingFLinesTools(wrapID, sweep, 'end');
}

function drawingFLinesToolsMouse(e) {
    let wrapID = startDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };
    drawingFLinesTools(wrapID, sweep, null);
}

function drawingFLinesToolsMouseEditStart(e) {
    let wrapID = reDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };
    reDrawingTools.firstPoint = sweep;
    reDrawingTools.endPoint = reDrawingTools.sweepEnd;
    drawingFLinesTools(wrapID, sweep, 'start');
}

function drawingFLinesToolsMouseEditEnd(e) {
    let wrapID = reDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };
    reDrawingTools.firstPoint = reDrawingTools.sweepStart;
    reDrawingTools.endPoint = sweep;
    drawingFLinesTools(wrapID, sweep, 'end');
}

function drawingFLinesTools(wrapID, sweep, drwCondition) {
    if (drwCondition == null) {
        let ctx = window[wrapID].c2;
        ctx.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        ctx.save();

        ctx.beginPath();
        ctx.arc(startDrawingTools.firstPoint.x, startDrawingTools.firstPoint.y, 3, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.fillStyle = '#3498db';
        ctx.strokeStyle = '#3498db';
        ctx.lineWidth = 1.5;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(startDrawingTools.firstPoint.x, startDrawingTools.firstPoint.y);
        ctx.lineTo(sweep.x, sweep.y);
        ctx.stroke();

        let percentFib = (sweep.y - startDrawingTools.firstPoint.y) / 100;

        ctx.font = (window[wrapID].WIDTHInner <= 717) ? '10px Vazir' : '12px Vazir';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#888';
        let fibArray = [0, 14.6, 23.6, 38.2, 61.8, 100, 161.8, 261.8, 423.6, 685.4]

        if (sweep.x >= startDrawingTools.firstPoint.x) {
            ctx.textAlign = 'right';
            for (let i = 0; i < fibArray.length; i++) {
                ctx.moveTo(sweep.x, sweep.y - (fibArray[i] * percentFib));
                ctx.lineTo(window[wrapID].ctx.w, sweep.y - (fibArray[i] * percentFib));
                ctx.stroke();
                ctx.fillText(fibArray[i], sweep.x - 5, sweep.y - (fibArray[i] * percentFib));
            }
        } else {
            ctx.textAlign = 'left';
            for (let i = 0; i < fibArray.length; i++) {
                ctx.moveTo(sweep.x, sweep.y - (fibArray[i] * percentFib));
                ctx.lineTo(0, sweep.y - (fibArray[i] * percentFib));
                ctx.stroke();
                ctx.fillText(fibArray[i], sweep.x + 5, sweep.y - (fibArray[i] * percentFib));
            }
        }

        ctx.restore();
    } else {
        let ctx = window[wrapID].c2;
        ctx.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        ctx.save();

        ctx.beginPath();
        ctx.arc(reDrawingTools.firstPoint.x, reDrawingTools.firstPoint.y, 3, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.fillStyle = '#3498db';
        ctx.strokeStyle = '#3498db';
        ctx.lineWidth = 1.5;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(reDrawingTools.endPoint.x, reDrawingTools.endPoint.y, 3, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(reDrawingTools.firstPoint.x, reDrawingTools.firstPoint.y);
        ctx.lineTo(reDrawingTools.endPoint.x, reDrawingTools.endPoint.y);
        ctx.stroke();

        let percentFib = (reDrawingTools.endPoint.y - reDrawingTools.firstPoint.y) / 100;

        ctx.font = (window[wrapID].WIDTHInner <= 717) ? '10px Vazir' : '12px Vazir';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#888';
        let fibArray = [0, 14.6, 23.6, 38.2, 61.8, 100, 161.8, 261.8, 423.6, 685.4]

        if (reDrawingTools.endPoint.x >= reDrawingTools.firstPoint.x) {
            ctx.textAlign = 'right';
            for (let i = 0; i < fibArray.length; i++) {
                ctx.moveTo(reDrawingTools.endPoint.x, reDrawingTools.endPoint.y - (fibArray[i] * percentFib));
                ctx.lineTo(window[wrapID].ctx.w, reDrawingTools.endPoint.y - (fibArray[i] * percentFib));
                ctx.stroke();
                ctx.fillText(fibArray[i], reDrawingTools.endPoint.x - 5, reDrawingTools.endPoint.y - (fibArray[i] * percentFib));
            }
        } else {
            ctx.textAlign = 'left';
            for (let i = 0; i < fibArray.length; i++) {
                ctx.moveTo(reDrawingTools.endPoint.x, reDrawingTools.endPoint.y - (fibArray[i] * percentFib));
                ctx.lineTo(0, reDrawingTools.endPoint.y - (fibArray[i] * percentFib));
                ctx.stroke();
                ctx.fillText(fibArray[i], reDrawingTools.endPoint.x + 5, reDrawingTools.endPoint.y - (fibArray[i] * percentFib));
            }
        }

        ctx.restore();
    }
}

function drawingTextToolsTouch(e) {
    let wrapID = startDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
    };
    startDrawingTools.firstPoint = sweep;
    startDrawingTools.endPoint = sweep;
    drawingTextTools(wrapID, sweep, null);
}

function drawingTextToolsTouchEditStart(e) {
    let wrapID = reDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
    };
    reDrawingTools.firstPoint = sweep;
    reDrawingTools.endPoint = sweep;
    drawingTextTools(wrapID, sweep, 'start');
}

function drawingTextToolsMouse(e) {
    let wrapID = startDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };
    startDrawingTools.firstPoint = sweep;
    startDrawingTools.endPoint = sweep;
    drawingTextTools(wrapID, sweep, null);
}

function drawingTextToolsMouseEditStart(e) {
    let wrapID = reDrawingTools.wrapID;
    let rect = window[wrapID].canvas.getBoundingClientRect();
    let sweep = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };
    reDrawingTools.firstPoint = sweep;
    reDrawingTools.endPoint = sweep;
    drawingTextTools(wrapID, sweep, 'start');
}

function drawingTextTools(wrapID, sweep, drwCondition) {
    if (drwCondition == null) {
        let ctx = window[wrapID].c2;
        ctx.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        ctx.save();
        ctx.beginPath();
        ctx.arc(startDrawingTools.endPoint.x, startDrawingTools.endPoint.y, 3, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.fillStyle = '#3498db';
        ctx.strokeStyle = '#3498db';
        ctx.lineWidth = 1.5;
        ctx.fill();
        ctx.restore();

        document.getElementById(startDrawingTools.theID).css({
            'left': (startDrawingTools.endPoint.x - 103) + 'px',
            'top': (startDrawingTools.endPoint.y - 54) + 'px'
        });
    } else {
        let ctx = window[wrapID].c2;
        ctx.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        ctx.save();
        ctx.beginPath();
        ctx.arc(reDrawingTools.endPoint.x, reDrawingTools.endPoint.y, 3, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.fillStyle = '#3498db';
        ctx.strokeStyle = '#3498db';
        ctx.lineWidth = 1.5;
        ctx.fill();
        ctx.restore();

        document.getElementById(reDrawingTools.theID).css({
            'left': (reDrawingTools.endPoint.x - 103) + 'px',
            'top': (reDrawingTools.endPoint.y - 54) + 'px'
        });
    }
}

//  goLRNoAnimate(sign => left(sweepLeft): -1 & right(sweepRight): 1, tempPeriodSweep => seconds that chart be left: number);
function goLRNoAnimate(wrapID, sign, tempPeriodSweep) {
    //	if (window[wrapID].clickAllow) {
    window[wrapID].clearLastC = true;
    window[wrapID].Focused = false;
    window[wrapID].lRMinTime = window[wrapID].minTime;
    window[wrapID].lRMaxTime = moment(window[wrapID].maxTime).add(window[wrapID].timeInterval / 2, 's');

    var min = findindexTime(moment(window[wrapID].lRMinTime).add(sign * tempPeriodSweep, 's')),
        max = findindexTime(moment(window[wrapID].lRMaxTime).add(sign * tempPeriodSweep, 's')),
        tempRMTime = (max < 0) ? prices.length : max,
        tempRMMin = (max < 0) ? min : (tempRMTime - window[wrapID].partX * window[wrapID].timeInterval);
    if (min < 0 && sign === 1) {
        tempRMMin = (tempRMTime - window[wrapID].partX * window[wrapID].timeInterval);
    }
    window[wrapID].leftRightArr = {
        s: parseInt(tempRMMin),
        e: tempRMTime
    };
    if (((sign === 1) && ((window[wrapID].leftRightArr.s > (window[wrapID].leftRightArr.e - (5 / 3 * window[wrapID].timeInterval))) || (window[wrapID].leftRightArr.e <= window[wrapID].leftRightArr.s + parseInt(clApp.periodTime))))) {
        return;
    }
    // -------- loading new historical tick data ------------
    else if ((sign === -1) && min < 0) {
        if (!window[wrapID].isLoadingNewPrice && window[wrapID].historicalTickCounter < 25) {
            startMoreLoadingData(wrapID);
        }
    } else {
        //			if ( ((sign === 1) && !(moment(Now).isAfter(lRMaxTime))) || ((sign === -1) && !(moment(Now).isAfter(lRMaxTime))) ) {
        if (((sign === 1) && !(moment(Now).isAfter(window[wrapID].lRMaxTime))) || ((sign === -1) && !(moment(Now).isAfter(window[wrapID].maxTime)))) {
            window[wrapID].points = 0;
            window[wrapID].Focused = true;
        }
        drawLRNoAnimate(wrapID, sign);
    }
    setTimeout(function() {
        window[wrapID].clearLastC = false;
    }, 1000);
    //	}
}

function startMoreLoadingData(wrapID) {
    window[wrapID].isLoadingNewPrice = true;

    let temPricing = prices[0].y;
    let prices0X = moment(prices[0].x).format('X');
    window[wrapID].prices0atLoding = prices[0]
    for (let prIndex = 1; prIndex <= 2400; prIndex++) {
        let toTimestamp = prices0X - prIndex;
        // console.log(prices0X, prIndex, moment(moment.unix(toTimestamp)).toString());
        let X = moment.unix(toTimestamp);
        prices.unshift({
            x: X,
            y: temPricing,
            s: moment(X).toString()
        });
    }

    let Exchange = window[wrapID].selectedAsset,
        rechargURL = URLname2 + "getHistoricalPrice",
        tempPairType = Exchange.split(':')[1],
        thePairType = '';

    if (tempPairType === 'AFX') {
        thePairType = 'Forex';
    } else if (tempPairType === 'CBAT') {
        thePairType = 'Crypto';
    }
    let data = {
        pairType: thePairType,
        pair: Exchange,
        publicCode: PublicCode,
        counter: window[wrapID].historicalTickCounter,
        startTime: $('[name="startTime"]')[0].value
    };

    let xmlhttp = new XMLHttpRequest();
    xmlhttp.open('POST', rechargURL);
    xmlhttp.setRequestHeader('Content-Type', 'application/json');
    xmlhttp.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
    xmlhttp.send(JSON.stringify(data));
    xmlhttp.onreadystatechange = function() {
        if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
            let data = JSON.parse(xmlhttp.responseText);
            if (data.head === 'success.') {
                serializeHistoricalMoreData(wrapID, data);
            }
        } else if ((xmlhttp.readyState != 2 || xmlhttp.readyState != 4) && xmlhttp.status != 200 && clApp.refreshContestsRankCount++ < 5) {
            console.log('error in loading data');
        }
    }
}

function serializeHistoricalMoreData(wrapID, data) {
    window[wrapID].isLoadingNewPrice = false;
    window[wrapID].historicalTickCounter++;

    var PRICE = data.price;
    var startStopTime = data.startTimeStopTime;

    if (PRICE[0].timeStamp > startStopTime.startTime) {
        let tempObj = PRICE[0];
        let timeCount = startStopTime.startTime - tempObj.timeStamp;
        for (let i = -1; i > timeCount; i--) {
            let tempAdd = tempObj;
            let tempTimeStamp = tempAdd.timeStamp + i;
            PRICE.unshift({
                timeStamp: tempTimeStamp,
                value: tempAdd.value
            });
        }
    }

    if (PRICE[PRICE.length - 1].timeStamp < startStopTime.stopTime) {
        let tempObj = PRICE[PRICE.length - 1];
        let timeCount = startStopTime.stopTime - tempObj.timeStamp;
        for (let i = 1; i <= timeCount; i++) {
            let tempAdd = tempObj;
            let tempTimeStamp = tempAdd.timeStamp + i;
            PRICE.push({
                timeStamp: tempTimeStamp,
                value: tempAdd.value
            });
        }
    }

    prices.splice(0, 2400);

    let temPricing = parseFloat(PRICE[0].value);
    let toTimestamp = PRICE[0].timeStamp;
    let X = moment.unix(toTimestamp);

    for (let prIndex = PRICE.length - 1; prIndex >= 0; prIndex--) {
        temPricing = parseFloat(PRICE[prIndex].value);
        toTimestamp = PRICE[prIndex].timeStamp;
        let difference = (parseInt(moment(prices[0].x).format('X')) - toTimestamp);
        if (difference <= 0) {
            continue;
        } else if (difference > 1) {
            for (let xi = difference - 1; xi > 0; xi--) {
                let temPricing2 = (prIndex > 0) ? PRICE[prIndex - 1].value : PRICE[prIndex].value;
                let toTimestamp2 = toTimestamp + xi;
                X = moment.unix(toTimestamp2);
                prices.unshift({
                    x: X,
                    y: temPricing2,
                    s: moment(X).toString()
                });
            }
        }
        X = moment.unix(toTimestamp);
        prices.unshift({
            x: X,
            y: temPricing,
            s: moment(X).toString()
        });
    }

    drawUpdateC(wrapID, true);

    clApp.changePairAllow = true;
}

//function goLRNoAnimate(wrapID, sign, No){
//	if (window[wrapID].clickAllow) {
//		window[wrapID].clearLastC = true;
//		window[wrapID].Focused = false;
//		window[wrapID].lRMinTime = window[wrapID].minTime;
//		window[wrapID].lRMaxTime = moment(window[wrapID].maxTime).add(1 + window[wrapID].timeInterval/2,'s');
//
//		var min = findindexTime(moment(window[wrapID].lRMinTime).add(sign * window[wrapID].timeInterval/No, 's')),
//			max = findindexTime(moment(window[wrapID].lRMaxTime).add(sign * window[wrapID].timeInterval/No, 's')),
//			tempRMTime = ( max < 0 )? prices.length : max,
//			tempRMMin = ( max < 0 )? min : (tempRMTime - window[wrapID].partX * window[wrapID].timeInterval);
//		if (min < 0 && sign === 1) {
//			tempRMMin = (tempRMTime - window[wrapID].partX * window[wrapID].timeInterval);
//		}
//		window[wrapID].leftRightArr = {
//			s: parseInt(tempRMMin), e: tempRMTime
//		}
//		if ( ((sign === 1) && ( (window[wrapID].leftRightArr.s > (window[wrapID].leftRightArr.e - 2*window[wrapID].timeInterval/3)) || (window[wrapID].leftRightArr.e <= window[wrapID].leftRightArr.s + parseInt(clApp.periodTime)) )) || ((sign === -1) && min < 0) ) {
//			return;
//		}
//		else {
//			//			if ( ((sign === 1) && !(moment(Now).isAfter(lRMaxTime))) || ((sign === -1) && !(moment(Now).isAfter(lRMaxTime))) ) {
//			if ( ((sign === 1) && !(moment(Now).isAfter(window[wrapID].lRMaxTime))) || ((sign === -1) && !(moment(Now).isAfter(window[wrapID].maxTime))) ) {
//				window[wrapID].points = 0;
//				window[wrapID].Focused = true;
//			}
//			drawLRNoAnimate(wrapID, sign);
//		}
//		setTimeout(function(){
//			window[wrapID].clearLastC = false;
//		}, 1000);
//	}
//}
function drawLRNoAnimate(wrapID, sign) {
    window[wrapID].points = 0;
    var start = Math.floor(window[wrapID].leftRightArr.s);
    var end = Math.floor(window[wrapID].leftRightArr.e);
    start = (start < 0) ? 0 : start;
    end = (end < (start + window[wrapID].partX * window[wrapID].timeInterval)) ? prices.length : end;
    if (end < prices.length) end += 1;
    window[wrapID].minTime = moment(prices[start].x);
    window[wrapID].maxTime = moment(prices[start].x).add((window[wrapID].partX * window[wrapID].timeInterval) - (window[wrapID].timeInterval / 2), 's');

    window[wrapID].TemMaxT = moment(window[wrapID].maxTime).add(sign * window[wrapID].timeInterval * 3 / 2, 's');
    window[wrapID].miniPrices = [];
    for (var i = start, j = 0; i < end; i++, j++) {
        window[wrapID].miniPrices[j] = prices[i];
    }
    window[wrapID].lastMaxYtemp = window[wrapID].maxYtemp = (typeof window[wrapID].miniPrices.max() === 'undefined') ? window[wrapID].lastMaxYtemp : window[wrapID].miniPrices.max();
    window[wrapID].lastMinYtemp = window[wrapID].minYtemp = (typeof window[wrapID].miniPrices.min() === 'undefined') ? window[wrapID].lastMinYtemp : window[wrapID].miniPrices.min();
    window[wrapID].maxY = parseFloat(window[wrapID].maxYtemp) + parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
    window[wrapID].minY = parseFloat(window[wrapID].minYtemp) - parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
    if (window[wrapID].minY === window[wrapID].maxY) {
        window[wrapID].maxY = window[wrapID].maxY + 0.0003;
        window[wrapID].minY = window[wrapID].minY - 0.0003;
    }

    window[wrapID].bcCanvasDraw = false;
    window[wrapID].currDraw = false;
    window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
    window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
    setXvlaues(wrapID);
    drawUpdateC(wrapID, true);
    if (moment(Now).isBefore(window[wrapID].TemMaxT) && window[wrapID].goRbool) {
        window[wrapID].Focused = true;
    }
}

//	-------------------- FADE animates --------------------------------
//	$('.el')[0].fadeIn(0.5,Power1.easeInOut);
Array.prototype.fadeIn = function(time, Easing, callback) {
    var _this = this,
        Easing = (Easing != null) ? Easing : 'Linear.easeNone';
    if (_this.length <= 0)
        return _this;
    for (var i = 0; i < _this.length; i++) {
        var thisAttr = _this[i].getAttribute('data-ptr');

        _this[i].style.removeProperty('height');
        _this[i].style.removeProperty('overflow');
        var paddingT = 0,
            paddingB = 0,
            marginTop = 0,
            marginBottom = 0,
            Height = 0,
            display = '';
        if (_this[i].seniorAttrs == null) {
            paddingT = parseInt(getTheStyle(_this[i], 'padding-top'));
            paddingB = parseInt(getTheStyle(_this[i], 'padding-bottom'));
            marginTop = parseInt(getTheStyle(_this[i], 'margin-top'));
            marginBottom = parseInt(getTheStyle(_this[i], 'margin-bottom'));
            if (getTheStyle(_this[i], 'box-sizing') === 'content-box') {
                Height = _this[i].offsetHeight - paddingT - paddingB;
            } else {
                Height = _this[i].offsetHeight;
            }
            if (getTheStyle(_this[i], 'display') == 'none') {
                display = 'block';
            } else {
                display = getTheStyle(_this[i], 'display');
            }

            _this[i].seniorAttrs = {
                paddingTop: paddingT,
                paddingBottom: paddingB,
                marginTop: marginTop,
                marginBottom: marginBottom,
                display: display,
                height: Height,
            }
        } else {
            var seniorAttrs = _this[i].seniorAttrs;
            paddingT = seniorAttrs.paddingTop;
            paddingB = seniorAttrs.paddingBottom;
            marginTop = seniorAttrs.marginTop;
            marginBottom = seniorAttrs.marginBottom;
            display = seniorAttrs.display;
            Height = seniorAttrs.height;
        }
        _this[i].seniorAttrs.animation = 'fadeIn';
        if ((parseInt(getTheStyle(_this[i], 'height')) - paddingT - paddingB - parseInt(getTheStyle(_this[i], 'border-top-width')) - parseInt(getTheStyle(_this[i], 'border-bottom-width'))) <= 0) {
            _this[i].style.height = 'auto';
        }
        _this[i].style.paddingTop = paddingT + 'px';
        _this[i].style.paddingBottom = paddingB + 'px';
        _this[i].style.marginTop = marginTop + 'px';
        _this[i].style.marginBottom = marginBottom + 'px';

        if (_this[i].getAttribute('data-ptr') == null) {
            if (getTheStyle(_this[i], 'display') == 'none' || getTheStyle(_this[i], 'opacity') == 0 || getTheStyle(_this[i], 'height') == 0) {
                TweenLite.killTweensOf(_this[i], true);
                if (getTheStyle(_this[i], 'display') == 'none') {
                    _this[i].style.opacity = 0;
                    _this[i].style.removeProperty('display');
                    if (getTheStyle(_this[i], 'display') == 'none') {
                        _this[i].style.display = 'block';
                    }
                }
                TweenLite.to(_this[i], time, {
                    opacity: 1,
                    onComplete: function() {
                        if (getTheStyle(this.target, 'box-sizing') === 'content-box') {
                            this.target.seniorAttrs.height = this.target.offsetHeight - paddingT - paddingB;
                        } else {
                            this.target.seniorAttrs.height = this.target.offsetHeight;
                        }
                        if (callback != null) {
                            callback(this.target);
                        }
                    },
                    ease: Easing
                });
            } else {
                _this[i].setAttribute('data-ptr', 'visible');
                continue;
            }
        } else if (thisAttr === 'invisible') {
            TweenLite.killTweensOf(_this[i], true);
            if (getTheStyle(_this[i], 'display') == 'none') {
                _this[i].style.opacity = 0;
                _this[i].style.removeProperty('display');
                if (getTheStyle(_this[i], 'display') == 'none') {
                    _this[i].style.display = 'block';
                }
            }
            TweenLite.to(_this[i], time, {
                opacity: 1,
                onComplete: function() {
                    if (getTheStyle(this.target, 'box-sizing') === 'content-box') {
                        this.target.seniorAttrs.height = this.target.offsetHeight - paddingT - paddingB;
                    } else {
                        this.target.seniorAttrs.height = this.target.offsetHeight;
                    }
                    if (callback != null) {
                        callback(this.target);
                    }
                },
                ease: Easing
            });
        }
        _this[i].setAttribute('data-ptr', 'visible');
    }
    return _this;
}
HTMLElement.prototype.fadeIn = function(time, Easing, callback) {
    var _this = this,
        Easing = (Easing != null) ? Easing : 'Linear.easeNone';
    if (this == undefined)
        return this;
    var thisAttr = _this.getAttribute('data-ptr');

    _this.style.removeProperty('height');
    _this.style.removeProperty('overflow');
    var paddingT = 0,
        paddingB = 0,
        marginTop = 0,
        marginBottom = 0,
        Height = 0,
        display = '';
    if (_this.seniorAttrs == null) {
        paddingT = parseInt(getTheStyle(_this, 'padding-top'));
        paddingB = parseInt(getTheStyle(_this, 'padding-bottom'));
        marginTop = parseInt(getTheStyle(_this, 'margin-top'));
        marginBottom = parseInt(getTheStyle(_this, 'margin-bottom'));
        if (getTheStyle(_this, 'box-sizing') === 'content-box') {
            Height = _this.offsetHeight - paddingT - paddingB;
        } else {
            Height = _this.offsetHeight;
        }
        if (getTheStyle(_this, 'display') == 'none') {
            display = 'block';
        } else {
            display = getTheStyle(_this, 'display');
        }

        _this.seniorAttrs = {
            paddingTop: paddingT,
            paddingBottom: paddingB,
            marginTop: marginTop,
            marginBottom: marginBottom,
            display: display,
            height: Height,
        }
    } else {
        var seniorAttrs = _this.seniorAttrs;
        paddingT = seniorAttrs.paddingTop;
        paddingB = seniorAttrs.paddingBottom;
        marginTop = seniorAttrs.marginTop;
        marginBottom = seniorAttrs.marginBottom;
        display = seniorAttrs.display;
        Height = seniorAttrs.height;
    }
    _this.seniorAttrs.animation = 'fadeIn';
    if ((parseInt(getTheStyle(_this, 'height')) - paddingT - paddingB - parseInt(getTheStyle(_this, 'border-top-width')) - parseInt(getTheStyle(_this, 'border-bottom-width'))) <= 0) {
        _this.style.height = 'auto';
    }
    _this.style.paddingTop = paddingT + 'px';
    _this.style.paddingBottom = paddingB + 'px';
    _this.style.marginTop = marginTop + 'px';
    _this.style.marginBottom = marginBottom + 'px';

    if (_this.getAttribute('data-ptr') == null) {
        if (getTheStyle(_this, 'display') == 'none' || getTheStyle(_this, 'opacity') == 0 || getTheStyle(_this, 'height') == 0) {
            TweenLite.killTweensOf(_this, true);
            if (getTheStyle(_this, 'display') == 'none') {
                _this.style.opacity = 0;
                _this.style.removeProperty('display');
                if (getTheStyle(_this, 'display') == 'none') {
                    _this.style.display = 'block';
                }
            }
            TweenLite.to(_this, time, {
                opacity: 1,
                onComplete: function() {
                    if (getTheStyle(this.target, 'box-sizing') === 'content-box') {
                        this.target.seniorAttrs.height = this.target.offsetHeight - paddingT - paddingB;
                    } else {
                        this.target.seniorAttrs.height = this.target.offsetHeight;
                    }
                    if (callback != null) {
                        callback(this.target);
                    }
                },
                ease: Easing
            });
        } else {
            _this.setAttribute('data-ptr', 'visible');
            return this;
        }
    } else if (thisAttr === 'invisible') {
        TweenLite.killTweensOf(_this, true);
        if (getTheStyle(_this, 'display') == 'none') {
            _this.style.opacity = 0;
            _this.style.removeProperty('display');
            if (getTheStyle(_this, 'display') == 'none') {
                _this.style.display = 'block';
            }
        }
        TweenLite.to(_this, time, {
            opacity: 1,
            onComplete: function() {
                if (getTheStyle(this.target, 'box-sizing') === 'content-box') {
                    this.target.seniorAttrs.height = this.target.offsetHeight - paddingT - paddingB;
                } else {
                    this.target.seniorAttrs.height = this.target.offsetHeight;
                }
                if (callback != null) {
                    callback(this.target);
                }
            },
            ease: Easing
        });
    }
    _this.setAttribute('data-ptr', 'visible');

    return this;
}
//	$('.el')[0].fadeOut(0.5,Power1.easeInOut);
Array.prototype.fadeOut = function(time, Easing, callback) {
    var _this = this,
        Easing = (Easing != null) ? Easing : 'Linear.easeNone';
    if (_this.length <= 0)
        return _this;
    var fadeOutBool = false;
    for (var i = 0; i < _this.length; i++) {
        var thisAttr = _this[i].getAttribute('data-ptr');
        if (_this[i].seniorAttrs == null) {
            fadeOutBool = false;
        } else {
            if (_this[i].seniorAttrs.animation == 'slideUp') {
                fadeOutBool = true;
            }
        }
        if ((thisAttr !== 'invisible') || fadeOutBool) {
            TweenLite.killTweensOf(_this[i], true);

            _this[i].style.removeProperty('height');
            _this[i].style.removeProperty('overflow');
            var paddingT = 0,
                paddingB = 0,
                marginTop = 0,
                marginBottom = 0,
                Height = 0,
                display = '';
            if (_this[i].seniorAttrs == null) {
                paddingT = parseInt(getTheStyle(_this[i], 'padding-top'));
                paddingB = parseInt(getTheStyle(_this[i], 'padding-bottom'));
                marginTop = parseInt(getTheStyle(_this[i], 'margin-top'));
                marginBottom = parseInt(getTheStyle(_this[i], 'margin-bottom'));
                if (getTheStyle(_this[i], 'box-sizing') === 'content-box') {
                    Height = _this[i].offsetHeight - paddingT - paddingB;
                } else {
                    Height = _this[i].offsetHeight;
                }
                if (getTheStyle(_this[i], 'display') == 'none') {
                    display = 'block';
                } else {
                    display = getTheStyle(_this[i], 'display');
                }

                _this[i].seniorAttrs = {
                    paddingTop: paddingT,
                    paddingBottom: paddingB,
                    marginTop: marginTop,
                    marginBottom: marginBottom,
                    display: display,
                    height: Height,
                }
            } else {
                var seniorAttrs = _this[i].seniorAttrs;
                paddingT = seniorAttrs.paddingTop;
                paddingB = seniorAttrs.paddingBottom;
                marginTop = seniorAttrs.marginTop;
                marginBottom = seniorAttrs.marginBottom;
                display = seniorAttrs.display;
                Height = seniorAttrs.height;
            }
            _this[i].seniorAttrs.animation = 'fadeOut';

            TweenLite.to(_this[i], time, {
                opacity: 0,
                onComplete: function() {
                    this.target.style.display = 'none';
                    if (callback != null)
                        callback(this.target);
                },
                ease: Easing
            });
        }
        _this[i].setAttribute('data-ptr', 'invisible');
    }
    return _this;
}
HTMLElement.prototype.fadeOut = function(time, Easing, callback) {
    var _this = this,
        Easing = (Easing != null) ? Easing : 'Linear.easeNone';
    if (this == undefined)
        return this;
    var thisAttr = _this.getAttribute('data-ptr');
    var fadeOutBool = false;

    if (_this.seniorAttrs == null) {
        fadeOutBool = false;
    } else {
        if (_this.seniorAttrs.animation == 'slideUp') {
            fadeOutBool = true;
        }
    }
    if ((thisAttr !== 'invisible') || fadeOutBool) {
        TweenLite.killTweensOf(_this, true);

        _this.style.removeProperty('height');
        _this.style.removeProperty('overflow');
        var paddingT = 0,
            paddingB = 0,
            marginTop = 0,
            marginBottom = 0,
            Height = 0,
            display = '';
        if (_this.seniorAttrs == null) {
            paddingT = parseInt(getTheStyle(_this, 'padding-top'));
            paddingB = parseInt(getTheStyle(_this, 'padding-bottom'));
            marginTop = parseInt(getTheStyle(_this, 'margin-top'));
            marginBottom = parseInt(getTheStyle(_this, 'margin-bottom'));
            if (getTheStyle(_this, 'box-sizing') === 'content-box') {
                Height = _this.offsetHeight - paddingT - paddingB;
            } else {
                Height = _this.offsetHeight;
            }
            if (getTheStyle(_this, 'display') == 'none') {
                display = 'block';
            } else {
                display = getTheStyle(_this, 'display');
            }

            _this.seniorAttrs = {
                paddingTop: paddingT,
                paddingBottom: paddingB,
                marginTop: marginTop,
                marginBottom: marginBottom,
                display: display,
                height: Height
            }
        } else {
            var seniorAttrs = _this.seniorAttrs;
            paddingT = seniorAttrs.paddingTop;
            paddingB = seniorAttrs.paddingBottom;
            marginTop = seniorAttrs.marginTop;
            marginBottom = seniorAttrs.marginBottom;
            display = seniorAttrs.display;
            Height = seniorAttrs.height;
        }
        _this.seniorAttrs.animation = 'fadeOut';

        TweenLite.to(_this, time, {
            opacity: 0,
            onComplete: function() {
                this.target.style.display = 'none';
                if (callback != null)
                    callback(this.target);
            },
            ease: Easing
        });
    }
    _this.setAttribute('data-ptr', 'invisible');

    return _this;
}
//	$('.el')[0].fadeToggle(0.5,Power1.easeInOut);
Array.prototype.fadeToggle = function(time, Easing, callback) {
    var _this = this,
        Easing = (Easing != null) ? Easing : 'Linear.easeNone';
    if (_this.length <= 0)
        return _this;

    for (var i = 0; i < _this.length; i++) {
        var ifNullAttr = _this[i].getAttribute('data-ptr'),
            thisAttr = ptrVisibility(_this[i], ifNullAttr);

        _this[i].style.removeProperty('height');
        _this[i].style.removeProperty('overflow');
        var paddingT = 0,
            paddingB = 0,
            marginTop = 0,
            marginBottom = 0,
            Height = 0,
            display = '';
        if (_this[i].seniorAttrs == null) {
            paddingT = parseInt(getTheStyle(_this[i], 'padding-top'));
            paddingB = parseInt(getTheStyle(_this[i], 'padding-bottom'));
            marginTop = parseInt(getTheStyle(_this[i], 'margin-top'));
            marginBottom = parseInt(getTheStyle(_this[i], 'margin-bottom'));
            if (getTheStyle(_this[i], 'box-sizing') === 'content-box') {
                Height = _this[i].offsetHeight - paddingT - paddingB;
            } else {
                Height = _this[i].offsetHeight;
            }
            if (getTheStyle(_this[i], 'display') == 'none') {
                display = 'block';
            } else {
                display = getTheStyle(_this[i], 'display');
            }

            _this[i].seniorAttrs = {
                paddingTop: paddingT,
                paddingBottom: paddingB,
                marginTop: marginTop,
                marginBottom: marginBottom,
                display: display,
                height: Height,
            }
        } else {
            var seniorAttrs = _this[i].seniorAttrs;
            paddingT = seniorAttrs.paddingTop;
            paddingB = seniorAttrs.paddingBottom;
            marginTop = seniorAttrs.marginTop;
            marginBottom = seniorAttrs.marginBottom;
            display = seniorAttrs.display;
            Height = seniorAttrs.height;
        }
        if (parseInt(getTheStyle(_this[i], 'height')) == 0) {
            _this[i].style.height = 'auto';
        }
        _this[i].style.paddingTop = paddingT + 'px';
        _this[i].style.paddingBottom = paddingB + 'px';
        _this[i].style.marginTop = marginTop + 'px';
        _this[i].style.marginBottom = marginBottom + 'px';

        if (ifNullAttr == null) {
            if (getTheStyle(_this[i], 'display') == 'none' || getTheStyle(_this[i], 'opacity') == 0 || getTheStyle(_this[i], 'height') == 0) {
                TweenLite.killTweensOf(_this[i], true);
                _this[i].seniorAttrs.animation = 'fadeIn';
                _this[i].setAttribute('data-ptr', 'visible');
                if (getTheStyle(_this[i], 'display') == 'none') {
                    _this[i].style.opacity = 0;
                    _this[i].style.removeProperty('display');
                    if (getTheStyle(_this[i], 'display') == 'none') {
                        _this[i].style.display = 'block';
                    }
                }
                if ((parseInt(getTheStyle(_this[i], 'height')) - paddingT - paddingB - parseInt(getTheStyle(_this[i], 'border-top-width')) - parseInt(getTheStyle(_this[i], 'border-bottom-width'))) <= 0) {
                    _this[i].style.height = 'auto';
                }
                TweenLite.to(_this[i], time, {
                    opacity: 1,
                    onComplete: function() {
                        if (getTheStyle(_this[i], 'box-sizing') === 'content-box') {
                            _this[i].seniorAttrs.height = _this[i].offsetHeight - paddingT - paddingB;
                        } else {
                            _this[i].seniorAttrs.height = _this[i].offsetHeight;
                        }
                        if (callback != null) callback(this.target);
                    },
                    ease: Easing
                });
            } else {
                TweenLite.killTweensOf(_this[i], true);
                _this[i].seniorAttrs.animation = 'fadeOut';
                TweenLite.to(_this[i], time, {
                    opacity: 0,
                    onComplete: function() {
                        this.target.style.display = 'none';
                        if (callback != null) callback(this.target);
                    },
                    ease: Easing
                });
                _this[i].setAttribute('data-ptr', 'invisible');
            }
        } else if (thisAttr === 'visible') {
            var firstDisplayNone = (getTheStyle(_this[i], 'display') == 'none') ? true : false;
            if (_this[i].getAttribute('data-ptr') == null) {
                if (getTheStyle(_this[i], 'display') == 'none' || getTheStyle(_this[i], 'opacity') == 0 || getTheStyle(_this[i], 'height') == 0) {
                    TweenLite.killTweensOf(_this[i], true);
                    _this[i].seniorAttrs.animation = 'fadeIn';
                    _this[i].setAttribute('data-ptr', 'visible');
                    if (getTheStyle(_this[i], 'display') == 'none') {
                        _this[i].style.opacity = 0;
                        _this[i].style.removeProperty('display');
                        if (getTheStyle(_this[i], 'display') == 'none') {
                            _this[i].style.display = 'block';
                        }
                    }
                    if ((parseInt(getTheStyle(_this[i], 'height')) - paddingT - paddingB - parseInt(getTheStyle(_this[i], 'border-top-width')) - parseInt(getTheStyle(_this[i], 'border-bottom-width'))) <= 0) {
                        _this[i].style.height = 'auto';
                    }
                    TweenLite.to(_this[i], time, {
                        opacity: 1,
                        onComplete: function() {
                            if (getTheStyle(_this[i], 'box-sizing') === 'content-box') {
                                _this[i].seniorAttrs.height = _this[i].offsetHeight - paddingT - paddingB;
                            } else {
                                _this[i].seniorAttrs.height = _this[i].offsetHeight;
                            }
                            if (callback != null) callback(this.target);
                        },
                        ease: Easing
                    });
                } else {
                    TweenLite.killTweensOf(_this[i], true);
                    _this[i].seniorAttrs.animation = 'fadeOut';
                    TweenLite.to(_this[i], time, {
                        opacity: 0,
                        onComplete: function() {
                            this.target.style.display = 'none';
                            if (callback != null) callback(this.target);
                        },
                        ease: Easing
                    });
                    _this[i].setAttribute('data-ptr', 'invisible');
                }
            } else if ((ifNullAttr === 'invisible') || (getTheStyle(_this[i], 'display') == 'none')) {
                TweenLite.killTweensOf(_this[i], true);
                _this[i].seniorAttrs.animation = 'fadeIn';
                if (getTheStyle(_this[i], 'display') == 'none') {
                    _this[i].style.opacity = 0;
                    _this[i].style.removeProperty('display');
                    if (getTheStyle(_this[i], 'display') == 'none') {
                        _this[i].style.display = 'block';
                    }
                }
                if ((parseInt(getTheStyle(_this[i], 'height')) - paddingT - paddingB - parseInt(getTheStyle(_this[i], 'border-top-width')) - parseInt(getTheStyle(_this[i], 'border-bottom-width'))) <= 0) {
                    _this[i].style.height = 'auto';
                }
                TweenLite.to(_this[i], time, {
                    opacity: 1,
                    onComplete: function() {
                        if (getTheStyle(_this[i], 'box-sizing') === 'content-box') {
                            _this[i].seniorAttrs.height = _this[i].offsetHeight - paddingT - paddingB;
                        } else {
                            _this[i].seniorAttrs.height = _this[i].offsetHeight;
                        }
                        if (callback != null) callback(this.target);
                    },
                    ease: Easing
                });
            }
        } else if (thisAttr === 'invisible') {
            TweenLite.killTweensOf(_this[i], true);
            _this[i].seniorAttrs.animation = 'fadeOut';
            TweenLite.to(_this[i], time, {
                opacity: 0,
                onComplete: function() {
                    this.target.style.display = 'none';
                    if (callback != null) callback(this.target);
                },
                ease: Easing
            });
        }
    }
    return _this;
}
HTMLElement.prototype.fadeToggle = function(time, Easing, callback) {
    TweenLite.killTweensOf(this, true);
    var _this = this,
        Easing = (Easing != null) ? Easing : 'Linear.easeNone';
    if (this == undefined)
        return this;

    var ifNullAttr = _this.getAttribute('data-ptr'),
        thisAttr = ptrVisibility(_this, ifNullAttr);

    _this.style.removeProperty('height');
    _this.style.removeProperty('overflow');
    var paddingT = 0,
        paddingB = 0,
        marginTop = 0,
        marginBottom = 0,
        Height = 0,
        display = '';
    if (_this.seniorAttrs == null) {
        paddingT = parseInt(getTheStyle(_this, 'padding-top'));
        paddingB = parseInt(getTheStyle(_this, 'padding-bottom'));
        marginTop = parseInt(getTheStyle(_this, 'margin-top'));
        marginBottom = parseInt(getTheStyle(_this, 'margin-bottom'));
        if (getTheStyle(_this, 'box-sizing') === 'content-box') {
            Height = _this.offsetHeight - paddingT - paddingB;
        } else {
            Height = _this.offsetHeight;
        }
        if (getTheStyle(_this, 'display') == 'none') {
            display = 'block';
        } else {
            display = getTheStyle(_this, 'display');
        }

        _this.seniorAttrs = {
            paddingTop: paddingT,
            paddingBottom: paddingB,
            marginTop: marginTop,
            marginBottom: marginBottom,
            display: display,
            height: Height,
        }
    } else {
        var seniorAttrs = _this.seniorAttrs;
        paddingT = seniorAttrs.paddingTop;
        paddingB = seniorAttrs.paddingBottom;
        marginTop = seniorAttrs.marginTop;
        marginBottom = seniorAttrs.marginBottom;
        display = seniorAttrs.display;
        Height = seniorAttrs.height;
    }
    if (parseInt(getTheStyle(_this, 'height')) == 0) {
        _this.style.height = 'auto';
    }
    _this.style.paddingTop = paddingT + 'px';
    _this.style.paddingBottom = paddingB + 'px';
    _this.style.marginTop = marginTop + 'px';
    _this.style.marginBottom = marginBottom + 'px';

    if (ifNullAttr == null) {
        if (getTheStyle(_this, 'display') == 'none' || getTheStyle(_this, 'opacity') == 0 || getTheStyle(_this, 'height') == 0) {
            TweenLite.killTweensOf(_this, true);
            _this.seniorAttrs.animation = 'fadeIn';
            _this.setAttribute('data-ptr', 'visible');
            if (getTheStyle(_this, 'display') == 'none') {
                _this.style.opacity = 0;
                _this.style.removeProperty('display');
                if (getTheStyle(_this, 'display') == 'none') {
                    _this.style.display = 'block';
                }
            }
            if ((parseInt(getTheStyle(_this, 'height')) - paddingT - paddingB - parseInt(getTheStyle(_this, 'border-top-width')) - parseInt(getTheStyle(_this, 'border-bottom-width'))) <= 0) {
                _this.style.height = 'auto';
            }
            TweenLite.to(_this, time, {
                opacity: 1,
                onComplete: function() {
                    if (getTheStyle(_this, 'box-sizing') === 'content-box') {
                        _this.seniorAttrs.height = _this.offsetHeight - paddingT - paddingB;
                    } else {
                        _this.seniorAttrs.height = _this.offsetHeight;
                    }
                    if (callback != null) callback(this.target);
                },
                ease: Easing
            });
        } else {
            TweenLite.killTweensOf(_this, true);
            _this.seniorAttrs.animation = 'fadeOut';
            TweenLite.to(_this, time, {
                opacity: 0,
                onComplete: function() {
                    this.target.style.display = 'none';
                    if (callback != null) callback(this.target);
                },
                ease: Easing
            });
            _this.setAttribute('data-ptr', 'invisible');
        }
    } else if (thisAttr === 'visible') {
        var firstDisplayNone = (getTheStyle(_this, 'display') == 'none') ? true : false;
        if (_this.getAttribute('data-ptr') == null) {
            if (getTheStyle(_this, 'display') == 'none' || getTheStyle(_this, 'opacity') == 0 || getTheStyle(_this, 'height') == 0) {
                TweenLite.killTweensOf(_this, true);
                _this.seniorAttrs.animation = 'fadeIn';
                _this.setAttribute('data-ptr', 'visible');
                if (getTheStyle(_this, 'display') == 'none') {
                    _this.style.opacity = 0;
                    _this.style.removeProperty('display');
                    if (getTheStyle(_this, 'display') == 'none') {
                        _this.style.display = 'block';
                    }
                }
                if ((parseInt(getTheStyle(_this, 'height')) - paddingT - paddingB - parseInt(getTheStyle(_this, 'border-top-width')) - parseInt(getTheStyle(_this, 'border-bottom-width'))) <= 0) {
                    _this.style.height = 'auto';
                }
                TweenLite.to(_this, time, {
                    opacity: 1,
                    onComplete: function() {
                        if (getTheStyle(_this, 'box-sizing') === 'content-box') {
                            _this.seniorAttrs.height = _this.offsetHeight - paddingT - paddingB;
                        } else {
                            _this.seniorAttrs.height = _this.offsetHeight;
                        }
                        if (callback != null) callback(this.target);
                    },
                    ease: Easing
                });
            } else {
                TweenLite.killTweensOf(_this, true);
                _this.seniorAttrs.animation = 'fadeOut';
                TweenLite.to(_this, time, {
                    opacity: 0,
                    onComplete: function() {
                        this.target.style.display = 'none';
                        if (callback != null) callback(this.target);
                    },
                    ease: Easing
                });
                _this.setAttribute('data-ptr', 'invisible');
            }
        } else if ((ifNullAttr === 'invisible') || (getTheStyle(_this, 'display') == 'none')) {
            TweenLite.killTweensOf(_this, true);
            _this.seniorAttrs.animation = 'fadeIn';
            if (getTheStyle(_this, 'display') == 'none') {
                _this.style.opacity = 0;
                _this.style.removeProperty('display');
                if (getTheStyle(_this, 'display') == 'none') {
                    _this.style.display = 'block';
                }
            }
            if ((parseInt(getTheStyle(_this, 'height')) - paddingT - paddingB - parseInt(getTheStyle(_this, 'border-top-width')) - parseInt(getTheStyle(_this, 'border-bottom-width'))) <= 0) {
                _this.style.height = 'auto';
            }
            TweenLite.to(_this, time, {
                opacity: 1,
                onComplete: function() {
                    if (getTheStyle(_this, 'box-sizing') === 'content-box') {
                        _this.seniorAttrs.height = _this.offsetHeight - paddingT - paddingB;
                    } else {
                        _this.seniorAttrs.height = _this.offsetHeight;
                    }
                    if (callback != null) callback(this.target);
                },
                ease: Easing
            });
        }
    } else if (thisAttr === 'invisible') {
        TweenLite.killTweensOf(_this, true);
        _this.seniorAttrs.animation = 'fadeOut';
        TweenLite.to(_this, time, {
            opacity: 0,
            onComplete: function() {
                this.target.style.display = 'none';
                if (callback != null) callback(this.target);
            },
            ease: Easing
        });
    }

    return _this;
}
//	$('.el')[0].css({'padding-right': '25px'});
Array.prototype.css = function(styles, callback) {
    var _this = this;
    if (_this.length <= 0)
        return _this;

    for (var i = 0; i < _this.length; i++) {
        for (var x in styles) {
            _this[i].style[x] = styles[x];
        }
    }

    if (callback != null) callback(_this);
    return _this;
}
HTMLElement.prototype.css = function(styles, callback) {
    var _this = this;
    if (this == undefined)
        return this;
    for (var x in styles) {
        _this.style[x] = styles[x];
    }

    if (callback != null) callback(_this);
    return _this;
}
Array.prototype.animate = function(animationObj, time, Easing, callback) {
    var _this = this,
        Easing = (Easing != null) ? Easing : 'Linear.easeNone';
    if (_this.length <= 0)
        return _this;

    for (var i = 0; i < _this.length; i++) {
        TweenLite.killTweensOf(_this[i], true);
        TweenLite.to(_this[i], time, {
            css: animationObj,
            ease: Easing,
            onComplete: function() {
                if (callback != null) callback(this.target);
            }
        });
    }

    return _this;
}
HTMLElement.prototype.animate = function(animationObj, time, Easing, callback) {
    TweenLite.killTweensOf(this, true);
    var _this = this,
        Easing = (Easing != null) ? Easing : 'Linear.easeNone';
    if (this == undefined)
        return this;

    TweenLite.to(_this, time, {
        css: animationObj,
        ease: Easing,
        onComplete: function() {
            if (callback != null) callback(this.target);
        }
    });

    return _this;
}

//	-------------------- SLIDE animate --------------------------------
//	$('.el')[0].slideDown(0.3,Power1.easeInOut);
Array.prototype.slideDown = function(time, Easing, callback) {
    var _this = this;
    time = (time != null) ? time : 0;
    Easing = (Easing != null) ? Easing : 'Linear.easeNone';

    for (var i = 0; i < _this.length; i++) {
        var thisAttr = _this[i].getAttribute('data-ptr');
        var firstDisplayNone = (getTheStyle(_this[i], 'display') == 'none') ? true : false;
        if (_this[i].getAttribute('data-ptr') == null) {
            if (getTheStyle(_this[i], 'display') == 'none' || getTheStyle(_this[i], 'opacity') == 0 || getTheStyle(_this[i], 'height') == 0) {
                TweenLite.killTweensOf(_this[i], true);
                if (parseInt(getTheStyle(_this[i], 'height')) == 0) {
                    _this[i].style.height = 'auto';
                }
                if (_this[i].seniorAttrs != null) {
                    if ((_this[i].seniorAttrs.animation == 'fadeIn') || (_this[i].seniorAttrs.animation == 'fadeOut')) {
                        _this[i].style.removeProperty('opacity');
                    }
                }
                if (getTheStyle(_this[i], 'opacity') == 0) {
                    _this[i].style.opacity = 1;
                }

                var paddingT = 0,
                    paddingB = 0,
                    marginTop = 0,
                    marginBottom = 0,
                    Height = 0,
                    display = '';
                if (_this[i].seniorAttrs == null) {
                    display = (getTheStyle(_this[i], 'display') == 'none') ? 'block' : getTheStyle(_this[i], 'display');
                    _this[i].style.display = display;
                    paddingT = parseInt(getTheStyle(_this[i], 'padding-top'));
                    paddingB = parseInt(getTheStyle(_this[i], 'padding-bottom'));
                    marginTop = parseInt(getTheStyle(_this[i], 'margin-top'));
                    marginBottom = parseInt(getTheStyle(_this[i], 'margin-bottom'));
                    borderTop = parseInt(getTheStyle(_this[i], 'border-top'));
                    borderBottom = parseInt(getTheStyle(_this[i], 'border-bottom'));
                    if (getTheStyle(_this[i], 'box-sizing') === 'content-box') {
                        Height = _this[i].offsetHeight - paddingT - paddingB;
                    } else {
                        Height = _this[i].offsetHeight;
                    }

                    _this[i].seniorAttrs = {
                        paddingTop: paddingT,
                        paddingBottom: paddingB,
                        marginTop: marginTop,
                        marginBottom: marginBottom,
                        display: display,
                        height: Height,
                    }
                } else {
                    var seniorAttrs = _this[i].seniorAttrs;
                    display = (seniorAttrs.display == 'none') ? ((getTheStyle(_this[i], 'display') == 'none') ? 'block' : getTheStyle(_this[i], 'display')) : seniorAttrs.display;
                    _this[i].style.display = display;
                    paddingT = seniorAttrs.paddingTop;
                    paddingB = seniorAttrs.paddingBottom;
                    marginTop = seniorAttrs.marginTop;
                    marginBottom = seniorAttrs.marginBottom;
                    Height = seniorAttrs.height;
                }
                if (_this[i].seniorAttrs.animation == 'fadeOut') {
                    _this[i].style.removeProperty('opacity');
                    if (getTheStyle(_this[i], 'opacity') == 0) {
                        _this[i].style.opacity = 1;
                    }
                    _this[i].style.height = 0;
                    _this[i].style.paddingTop = 0;
                    _this[i].style.paddingBottom = 0;
                    _this[i].style.marginTop = 0;
                    _this[i].style.marginBottom = 0;
                }
                _this[i].seniorAttrs.animation = 'slideDown';

                var thisHeight = 0,
                    thisPaddingT = 0,
                    thisPaddingB = 0,
                    thisMarginB = 0,
                    thisMarginT = 0;
                if (!firstDisplayNone) {
                    thisHeight = getTheStyle(_this[i], 'height');
                    thisPaddingT = getTheStyle(_this[i], 'padding-top');
                    thisPaddingB = getTheStyle(_this[i], 'padding-bottom');
                    thisMarginT = getTheStyle(_this[i], 'margin-top');
                    thisMarginB = getTheStyle(_this[i], 'margin-bottom');
                }
                _this[i].style.overflow = 'hidden';
                if (getTheStyle(_this[i], 'display') == 'none') {
                    _this[i].style.removeProperty('display');
                    if (getTheStyle(_this[i], 'display') == 'none') {
                        _this[i].style.display = 'block';
                    }
                }
                Height = (Height == 0) ? 'auto' : Height;

                TweenLite.set(_this[i], {
                    height: Height,
                    paddingTop: paddingT,
                    paddingBottom: paddingB,
                    marginTop: marginTop,
                    marginBottom: marginBottom,
                });
                TweenLite.from(_this[i], time, {
                    height: thisHeight,
                    paddingTop: thisPaddingT,
                    paddingBottom: thisPaddingB,
                    marginTop: thisMarginT,
                    marginBottom: thisMarginB,
                    onComplete: function() {
                        this.target.style.removeProperty('overflow');
                        this.target.style.height = 'auto';
                        if (callback != null) callback(this.target);
                    },
                    ease: Easing
                });
            } else {
                _this[i].setAttribute('data-ptr', 'visible');
                continue;
            }
        } else if ((thisAttr === 'invisible') || (getTheStyle(_this[i], 'display') == 'none')) {
            TweenLite.killTweensOf(_this[i], true);
            if (parseInt(getTheStyle(_this[i], 'height')) == 0) {
                _this[i].style.height = 'auto';
            }
            if (_this[i].seniorAttrs != null) {
                if ((_this[i].seniorAttrs.animation == 'fadeIn') || (_this[i].seniorAttrs.animation == 'fadeOut')) {
                    _this[i].style.removeProperty('opacity');
                }
            }
            if (getTheStyle(_this[i], 'opacity') == 0) {
                _this[i].style.opacity = 1;
            }

            var paddingT = 0,
                paddingB = 0,
                marginTop = 0,
                marginBottom = 0,
                Height = 0,
                display = '';
            if (_this[i].seniorAttrs == null) {
                display = (getTheStyle(_this[i], 'display') == 'none') ? 'block' : getTheStyle(_this[i], 'display');
                _this[i].style.display = display;
                paddingT = parseInt(getTheStyle(_this[i], 'padding-top'));
                paddingB = parseInt(getTheStyle(_this[i], 'padding-bottom'));
                marginTop = parseInt(getTheStyle(_this[i], 'margin-top'));
                marginBottom = parseInt(getTheStyle(_this[i], 'margin-bottom'));
                if (getTheStyle(_this[i], 'box-sizing') === 'content-box') {
                    Height = _this[i].offsetHeight - paddingT - paddingB;
                } else {
                    Height = _this[i].offsetHeight;
                }

                _this[i].seniorAttrs = {
                    paddingTop: paddingT,
                    paddingBottom: paddingB,
                    marginTop: marginTop,
                    marginBottom: marginBottom,
                    display: display,
                    height: Height,
                }
            } else {
                var seniorAttrs = _this[i].seniorAttrs;
                display = (seniorAttrs.display == 'none') ? ((getTheStyle(_this[i], 'display') == 'none') ? 'block' : getTheStyle(_this[i], 'display')) : seniorAttrs.display;
                _this[i].style.display = display;
                paddingT = seniorAttrs.paddingTop;
                paddingB = seniorAttrs.paddingBottom;
                marginTop = seniorAttrs.marginTop;
                marginBottom = seniorAttrs.marginBottom;
                Height = seniorAttrs.height;
            }
            if (_this[i].seniorAttrs.animation == 'fadeOut') {
                _this[i].style.removeProperty('opacity');
                if (getTheStyle(_this[i], 'opacity') == 0) {
                    _this[i].style.opacity = 1;
                }
                _this[i].style.height = 0;
                _this[i].style.paddingTop = 0;
                _this[i].style.paddingBottom = 0;
                _this[i].style.marginTop = 0;
                _this[i].style.marginBottom = 0;
            }
            _this[i].seniorAttrs.animation = 'slideDown';

            var thisHeight = 0,
                thisPaddingT = 0,
                thisPaddingB = 0,
                thisMarginB = 0,
                thisMarginT = 0;
            if (!firstDisplayNone) {
                thisHeight = getTheStyle(_this[i], 'height');
                thisPaddingT = getTheStyle(_this[i], 'padding-top');
                thisPaddingB = getTheStyle(_this[i], 'padding-bottom');
                thisMarginT = getTheStyle(_this[i], 'margin-top');
                thisMarginB = getTheStyle(_this[i], 'margin-bottom');
            }
            _this[i].style.overflow = 'hidden';
            if (getTheStyle(_this[i], 'display') == 'none') {
                _this[i].style.removeProperty('display');
                if (getTheStyle(_this[i], 'display') == 'none') {
                    _this[i].style.display = 'block';
                }
            }
            Height = (Height == 0) ? 'auto' : Height;

            TweenLite.set(_this[i], {
                height: Height,
                paddingTop: paddingT,
                paddingBottom: paddingB,
                marginTop: marginTop,
                marginBottom: marginBottom,
            });
            TweenLite.from(_this[i], time, {
                height: thisHeight,
                paddingTop: thisPaddingT,
                paddingBottom: thisPaddingB,
                marginTop: thisMarginT,
                marginBottom: thisMarginB,
                onComplete: function() {
                    this.target.style.removeProperty('overflow');
                    this.target.style.height = 'auto';
                    if (callback != null) callback(this.target);
                },
                ease: Easing
            });
        }
        _this[i].setAttribute('data-ptr', 'visible');
    }
    return _this;
}
HTMLElement.prototype.slideDown = function(time, Easing, callback) {
    var _this = this;
    time = (time != null) ? time : 0;
    Easing = (Easing != null) ? Easing : 'Linear.easeNone';
    var thisAttr = _this.getAttribute('data-ptr');
    var firstDisplayNone = (getTheStyle(_this, 'display') == 'none') ? true : false;

    if (_this.getAttribute('data-ptr') == null) {
        if (getTheStyle(_this, 'display') == 'none' || getTheStyle(_this, 'opacity') == 0 || getTheStyle(_this, 'height') == 0) {
            TweenLite.killTweensOf(_this, true);
            if (parseInt(getTheStyle(_this, 'height')) == 0) {
                _this.style.height = 'auto';
            }
            if (_this.seniorAttrs != null) {
                if ((_this.seniorAttrs.animation == 'fadeIn') || (_this.seniorAttrs.animation == 'fadeOut')) {
                    _this.style.removeProperty('opacity');
                }
            }
            if (getTheStyle(_this, 'opacity') == 0) {
                _this.style.opacity = 1;
            }

            var paddingT = 0,
                paddingB = 0,
                marginTop = 0,
                marginBottom = 0,
                Height = 0,
                display = '';
            if (_this.seniorAttrs == null) {
                display = (getTheStyle(_this, 'display') == 'none') ? 'block' : getTheStyle(_this, 'display');
                _this.style.display = display;
                paddingT = parseInt(getTheStyle(_this, 'padding-top'));
                paddingB = parseInt(getTheStyle(_this, 'padding-bottom'));
                marginTop = parseInt(getTheStyle(_this, 'margin-top'));
                marginBottom = parseInt(getTheStyle(_this, 'margin-bottom'));
                if (getTheStyle(_this, 'box-sizing') === 'content-box') {
                    Height = _this.offsetHeight - paddingT - paddingB;
                } else {
                    Height = _this.offsetHeight;
                }

                _this.seniorAttrs = {
                    paddingTop: paddingT,
                    paddingBottom: paddingB,
                    marginTop: marginTop,
                    marginBottom: marginBottom,
                    display: display,
                    height: Height,
                }
            } else {
                var seniorAttrs = _this.seniorAttrs;
                display = (seniorAttrs.display == 'none') ? ((getTheStyle(_this, 'display') == 'none') ? 'block' : getTheStyle(_this, 'display')) : seniorAttrs.display;
                _this.style.display = display;
                paddingT = seniorAttrs.paddingTop;
                paddingB = seniorAttrs.paddingBottom;
                marginTop = seniorAttrs.marginTop;
                marginBottom = seniorAttrs.marginBottom;
                Height = seniorAttrs.height;
            }
            if (_this.seniorAttrs.animation == 'fadeOut') {
                _this.style.removeProperty('opacity');
                if (getTheStyle(_this, 'opacity') == 0) {
                    _this.style.opacity = 1;
                }
                _this.style.height = 0;
                _this.style.paddingTop = 0;
                _this.style.paddingBottom = 0;
                _this.style.marginTop = 0;
                _this.style.marginBottom = 0;
            }
            _this.seniorAttrs.animation = 'slideDown';

            var thisHeight = 0,
                thisPaddingT = 0,
                thisPaddingB = 0,
                thisMarginB = 0,
                thisMarginT = 0;
            if (!firstDisplayNone) {
                thisHeight = getTheStyle(_this, 'height');
                thisPaddingT = getTheStyle(_this, 'padding-top');
                thisPaddingB = getTheStyle(_this, 'padding-bottom');
                thisMarginT = getTheStyle(_this, 'margin-top');
                thisMarginB = getTheStyle(_this, 'margin-bottom');
            }
            _this.style.overflow = 'hidden';
            if (getTheStyle(_this, 'display') == 'none') {
                _this.style.removeProperty('display');
                if (getTheStyle(_this, 'display') == 'none') {
                    _this.style.display = 'block';
                }
            }
            Height = (Height == 0) ? 'auto' : Height;

            TweenLite.set(_this, {
                height: Height,
                paddingTop: paddingT,
                paddingBottom: paddingB,
                marginTop: marginTop,
                marginBottom: marginBottom,
            });
            TweenLite.from(_this, time, {
                height: thisHeight,
                paddingTop: thisPaddingT,
                paddingBottom: thisPaddingB,
                marginTop: thisMarginT,
                marginBottom: thisMarginB,
                onComplete: function() {
                    this.target.style.removeProperty('overflow');
                    this.target.style.height = 'auto';
                    if (callback != null) callback(this.target);
                },
                ease: Easing
            });
        } else {
            _this.setAttribute('data-ptr', 'visible');
            return _this;
        }
    } else if ((thisAttr === 'invisible') || (getTheStyle(_this, 'display') == 'none')) {
        TweenLite.killTweensOf(_this, true);
        if (parseInt(getTheStyle(_this, 'height')) == 0) {
            _this.style.height = 'auto';
        }
        if (_this.seniorAttrs != null) {
            if ((_this.seniorAttrs.animation == 'fadeIn') || (_this.seniorAttrs.animation == 'fadeOut')) {
                _this.style.removeProperty('opacity');
            }
        }
        if (getTheStyle(_this, 'opacity') == 0) {
            _this.style.opacity = 1;
        }

        var paddingT = 0,
            paddingB = 0,
            marginTop = 0,
            marginBottom = 0,
            Height = 0,
            display = '';
        if (_this.seniorAttrs == null) {
            display = (getTheStyle(_this, 'display') == 'none') ? 'block' : getTheStyle(_this, 'display');
            _this.style.display = display;
            paddingT = parseInt(getTheStyle(_this, 'padding-top'));
            paddingB = parseInt(getTheStyle(_this, 'padding-bottom'));
            marginTop = parseInt(getTheStyle(_this, 'margin-top'));
            marginBottom = parseInt(getTheStyle(_this, 'margin-bottom'));
            if (getTheStyle(_this, 'box-sizing') === 'content-box') {
                Height = _this.offsetHeight - paddingT - paddingB;
            } else {
                Height = _this.offsetHeight;
            }

            _this.seniorAttrs = {
                paddingTop: paddingT,
                paddingBottom: paddingB,
                marginTop: marginTop,
                marginBottom: marginBottom,
                display: display,
                height: Height,
            }
        } else {
            var seniorAttrs = _this.seniorAttrs;
            display = (seniorAttrs.display == 'none') ? ((getTheStyle(_this, 'display') == 'none') ? 'block' : getTheStyle(_this, 'display')) : seniorAttrs.display;
            _this.style.display = display;
            paddingT = seniorAttrs.paddingTop;
            paddingB = seniorAttrs.paddingBottom;
            marginTop = seniorAttrs.marginTop;
            marginBottom = seniorAttrs.marginBottom;
            Height = seniorAttrs.height;
        }
        if (_this.seniorAttrs.animation == 'fadeOut') {
            _this.style.removeProperty('opacity');
            if (getTheStyle(_this, 'opacity') == 0) {
                _this.style.opacity = 1;
            }
            _this.style.height = 0;
            _this.style.paddingTop = 0;
            _this.style.paddingBottom = 0;
            _this.style.marginTop = 0;
            _this.style.marginBottom = 0;
        }
        _this.seniorAttrs.animation = 'slideDown';

        var thisHeight = 0,
            thisPaddingT = 0,
            thisPaddingB = 0,
            thisMarginB = 0,
            thisMarginT = 0;
        if (!firstDisplayNone) {
            thisHeight = getTheStyle(_this, 'height');
            thisPaddingT = getTheStyle(_this, 'padding-top');
            thisPaddingB = getTheStyle(_this, 'padding-bottom');
            thisMarginT = getTheStyle(_this, 'margin-top');
            thisMarginB = getTheStyle(_this, 'margin-bottom');
        }
        _this.style.overflow = 'hidden';
        if (getTheStyle(_this, 'display') == 'none') {
            _this.style.removeProperty('display');
            if (getTheStyle(_this, 'display') == 'none') {
                _this.style.display = 'block';
            }
        }
        Height = (Height == 0) ? 'auto' : Height;

        TweenLite.set(_this, {
            height: Height,
            paddingTop: paddingT,
            paddingBottom: paddingB,
            marginTop: marginTop,
            marginBottom: marginBottom,
        });
        TweenLite.from(_this, time, {
            height: thisHeight,
            paddingTop: thisPaddingT,
            paddingBottom: thisPaddingB,
            marginTop: thisMarginT,
            marginBottom: thisMarginB,
            onComplete: function() {
                this.target.style.removeProperty('overflow');
                this.target.style.height = 'auto';
                if (callback != null) callback(this.target);
            },
            ease: Easing
        });
    }
    _this.setAttribute('data-ptr', 'visible');

    return _this;
}
//	$('.el')[0].slideUp(0.3,Power1.easeInOut);
Array.prototype.slideUp = function(time, Easing, callback) {
    var _this = this;
    time = (time != null) ? time : 0;
    Easing = (Easing != null) ? Easing : 'Linear.easeNone';

    for (var i = 0; i < _this.length; i++) {
        if (_this[i].seniorAttrs != null) {
            if ((_this[i].seniorAttrs.animation == 'fadeIn') || (_this[i].seniorAttrs.animation == 'fadeOut')) {
                _this[i].style.removeProperty('opacity');
            }
        }
        if (getTheStyle(_this[i], 'opacity') == 0) {
            _this[i].style.opacity = 1;
        }
        var thisAttr = _this[i].getAttribute('data-ptr');
        if ((thisAttr !== 'invisible') && (getTheStyle(_this[i], 'display') != 'none')) {
            TweenLite.killTweensOf(_this[i], true);
            _this[i].style.overflow = 'hidden';
            var paddingT = 0,
                paddingB = 0,
                marginTop = 0,
                marginBottom = 0,
                Height = 0,
                display = '';
            if (_this[i].seniorAttrs == null) {
                paddingT = parseInt(getTheStyle(_this[i], 'padding-top'));
                paddingB = parseInt(getTheStyle(_this[i], 'padding-bottom'));
                marginTop = parseInt(getTheStyle(_this[i], 'margin-top'));
                marginBottom = parseInt(getTheStyle(_this[i], 'margin-bottom'));
                if (getTheStyle(_this[i], 'box-sizing') === 'content-box') {
                    Height = _this[i].offsetHeight - paddingT - paddingB;
                } else {
                    Height = _this[i].offsetHeight;
                }
                if (getTheStyle(_this[i], 'display') == 'none') {
                    display = 'block';
                } else {
                    display = getTheStyle(_this[i], 'display');
                }

                _this[i].seniorAttrs = {
                    paddingTop: paddingT,
                    paddingBottom: paddingB,
                    marginTop: marginTop,
                    marginBottom: marginBottom,
                    display: display,
                    height: Height
                }
            } else {
                var seniorAttrs = _this[i].seniorAttrs;
                paddingT = seniorAttrs.paddingTop;
                paddingB = seniorAttrs.paddingBottom;
                marginTop = seniorAttrs.marginTop;
                marginBottom = seniorAttrs.marginBottom;
                display = seniorAttrs.display;
                Height = seniorAttrs.height;
            }
            _this[i].seniorAttrs.animation = 'slideUp';
            _this[i].style.removeProperty('height');

            TweenLite.to(_this[i], time, {
                height: 0,
                paddingTop: 0,
                paddingBottom: 0,
                marginTop: 0,
                marginBottom: 0,
                onComplete: function() {
                    this.target.style.display = 'none';
                    this.target.style.removeProperty('overflow');
                    if (callback != null) callback(this.target);
                },
                ease: Easing
            });
        } else {
            if (callback != null) callback(_this[i]);
        }
        _this[i].setAttribute('data-ptr', 'invisible');
    }
    return _this;
}
HTMLElement.prototype.slideUp = function(time, Easing, callback) {
    var _this = this;
    time = (time != null) ? time : 0;
    Easing = (Easing != null) ? Easing : 'Linear.easeNone';
    var thisAttr = _this.getAttribute('data-ptr');

    if (_this.seniorAttrs != null) {
        if ((_this.seniorAttrs.animation == 'fadeIn') || (_this.seniorAttrs.animation == 'fadeOut')) {
            _this.style.removeProperty('opacity');
        }
    }
    if (getTheStyle(_this, 'opacity') == 0) {
        _this.style.opacity = 1;
    }
    if ((thisAttr !== 'invisible') && (getTheStyle(_this, 'display') != 'none')) {
        TweenLite.killTweensOf(_this, true);
        _this.style.overflow = 'hidden';
        var paddingT = 0,
            paddingB = 0,
            marginTop = 0,
            marginBottom = 0,
            Height = 0,
            display = '';
        if (_this.seniorAttrs == null) {
            paddingT = parseInt(getTheStyle(_this, 'padding-top'));
            paddingB = parseInt(getTheStyle(_this, 'padding-bottom'));
            marginTop = parseInt(getTheStyle(_this, 'margin-top'));
            marginBottom = parseInt(getTheStyle(_this, 'margin-bottom'));
            if (getTheStyle(_this, 'box-sizing') === 'content-box') {
                Height = _this.offsetHeight - paddingT - paddingB;
            } else {
                Height = _this.offsetHeight;
            }
            if (getTheStyle(_this, 'display') == 'none') {
                display = 'block';
            } else {
                display = getTheStyle(_this, 'display');
            }

            _this.seniorAttrs = {
                paddingTop: paddingT,
                paddingBottom: paddingB,
                marginTop: marginTop,
                marginBottom: marginBottom,
                display: display,
                height: Height,
            }
        } else {
            var seniorAttrs = _this.seniorAttrs;
            paddingT = seniorAttrs.paddingTop;
            paddingB = seniorAttrs.paddingBottom;
            marginTop = seniorAttrs.marginTop;
            marginBottom = seniorAttrs.marginBottom;
            display = seniorAttrs.display;
            Height = seniorAttrs.height;
        }
        _this.seniorAttrs.animation = 'slideUp';
        _this.style.removeProperty('height');

        TweenLite.to(_this, time, {
            height: 0,
            paddingTop: 0,
            paddingBottom: 0,
            marginTop: 0,
            marginBottom: 0,
            onComplete: function() {
                this.target.style.display = 'none';
                this.target.style.removeProperty('overflow');
                if (callback != null) callback(this.target);
            },
            ease: Easing
        });
    } else {
        if (callback != null) callback(_this[i]);
    }
    _this.setAttribute('data-ptr', 'invisible');

    return _this;
}
//	$('.el')[0].slideToggle(0.3,Power1.easeInOut);
Array.prototype.slideToggle = function(time, Easing, callback) {
    var _this = this,
        Easing = (Easing != null) ? Easing : 'Linear.easeNone';

    for (var i = 0; i < _this.length; i++) {
        var ifNullAttr = _this[i].getAttribute('data-ptr'),
            thisAttr = ptrVisibility(_this[i], ifNullAttr);
        if (ifNullAttr == null) {
            if (getTheStyle(_this[i], 'display') == 'none' || getTheStyle(_this[i], 'opacity') == 0 || getTheStyle(_this[i], 'height') == 0) {
                var firstDisplayNone = (getTheStyle(_this[i], 'display') == 'none') ? true : false;

                TweenLite.killTweensOf(_this[i], true);
                if (parseInt(getTheStyle(_this[i], 'height')) == 0) {
                    _this[i].style.height = 'auto';
                }
                if (_this[i].seniorAttrs != null) {
                    if ((_this[i].seniorAttrs.animation == 'fadeIn') || (_this[i].seniorAttrs.animation == 'fadeOut')) {
                        _this[i].style.removeProperty('opacity');
                    }
                }
                if (getTheStyle(_this[i], 'opacity') == 0) {
                    _this[i].style.opacity = 1;
                }

                var paddingT = 0,
                    paddingB = 0,
                    marginTop = 0,
                    marginBottom = 0,
                    Height = 0,
                    display = '';
                if (_this[i].seniorAttrs == null) {
                    display = (getTheStyle(_this[i], 'display') == 'none') ? 'block' : getTheStyle(_this[i], 'display');
                    _this[i].style.display = display;
                    paddingT = parseInt(getTheStyle(_this[i], 'padding-top'));
                    paddingB = parseInt(getTheStyle(_this[i], 'padding-bottom'));
                    marginTop = parseInt(getTheStyle(_this[i], 'margin-top'));
                    marginBottom = parseInt(getTheStyle(_this[i], 'margin-bottom'));
                    if (getTheStyle(_this[i], 'box-sizing') === 'content-box') {
                        Height = _this[i].offsetHeight - paddingT - paddingB;
                    } else {
                        Height = _this[i].offsetHeight;
                    }

                    _this[i].seniorAttrs = {
                        paddingTop: paddingT,
                        paddingBottom: paddingB,
                        marginTop: marginTop,
                        marginBottom: marginBottom,
                        display: display,
                        height: Height,
                    }
                } else {
                    var seniorAttrs = _this[i].seniorAttrs;
                    display = (seniorAttrs.display == 'none') ? ((getTheStyle(_this[i], 'display') == 'none') ? 'block' : getTheStyle(_this[i], 'display')) : seniorAttrs.display;
                    _this[i].style.display = display;
                    paddingT = seniorAttrs.paddingTop;
                    paddingB = seniorAttrs.paddingBottom;
                    marginTop = seniorAttrs.marginTop;
                    marginBottom = seniorAttrs.marginBottom;
                    Height = seniorAttrs.height;
                }
                if (_this[i].seniorAttrs.animation == 'fadeOut') {
                    _this[i].style.removeProperty('opacity');
                    if (getTheStyle(_this[i], 'opacity') == 0) {
                        _this[i].style.opacity = 1;
                    }
                    _this[i].style.height = 0;
                    _this[i].style.paddingTop = 0;
                    _this[i].style.paddingBottom = 0;
                    _this[i].style.marginTop = 0;
                    _this[i].style.marginBottom = 0;
                }
                _this[i].seniorAttrs.animation = 'slideDown';

                var thisHeight = 0,
                    thisPaddingT = 0,
                    thisPaddingB = 0,
                    thisMarginB = 0,
                    thisMarginT = 0;
                if (!firstDisplayNone) {
                    thisHeight = getTheStyle(_this[i], 'height');
                    thisPaddingT = getTheStyle(_this[i], 'padding-top');
                    thisPaddingB = getTheStyle(_this[i], 'padding-bottom');
                    thisMarginT = getTheStyle(_this[i], 'margin-top');
                    thisMarginB = getTheStyle(_this[i], 'margin-bottom');
                }
                _this[i].style.overflow = 'hidden';
                if (getTheStyle(_this[i], 'display') == 'none') {
                    _this[i].style.removeProperty('display');
                    if (getTheStyle(_this[i], 'display') == 'none') {
                        _this[i].style.display = 'block';
                    }
                }
                Height = (Height == 0) ? 'auto' : Height;

                _this[i].setAttribute('data-ptr', 'visible');
                TweenLite.set(_this[i], {
                    height: Height,
                    paddingTop: paddingT,
                    paddingBottom: paddingB,
                    marginTop: marginTop,
                    marginBottom: marginBottom,
                });
                TweenLite.from(_this[i], time, {
                    height: thisHeight,
                    paddingTop: thisPaddingT,
                    paddingBottom: thisPaddingB,
                    marginTop: thisMarginT,
                    marginBottom: thisMarginB,
                    onComplete: function() {
                        this.target.style.removeProperty('overflow');
                        this.target.style.height = 'auto';
                        if (callback != null) callback(this.target);
                    },
                    ease: Easing
                });
            } else {
                TweenLite.killTweensOf(_this[i], true);
                if (_this[i].seniorAttrs != null) {
                    if ((_this[i].seniorAttrs.animation == 'fadeIn') || (_this[i].seniorAttrs.animation == 'fadeOut')) {
                        _this[i].style.removeProperty('opacity');
                    }
                }
                if (getTheStyle(_this[i], 'opacity') == 0) {
                    _this[i].style.opacity = 1;
                }
                _this[i].style.overflow = 'hidden';
                var paddingT = 0,
                    paddingB = 0,
                    marginTop = 0,
                    marginBottom = 0,
                    Height = 0,
                    display = '';
                if (_this[i].seniorAttrs == null) {
                    paddingT = parseInt(getTheStyle(_this[i], 'padding-top'));
                    paddingB = parseInt(getTheStyle(_this[i], 'padding-bottom'));
                    marginTop = parseInt(getTheStyle(_this[i], 'margin-top'));
                    marginBottom = parseInt(getTheStyle(_this[i], 'margin-bottom'));
                    if (getTheStyle(_this[i], 'box-sizing') === 'content-box') {
                        Height = _this[i].offsetHeight - paddingT - paddingB;
                    } else {
                        Height = _this[i].offsetHeight;
                    }
                    if (getTheStyle(_this[i], 'display') == 'none') {
                        display = 'block';
                    } else {
                        display = getTheStyle(_this[i], 'display');
                    }

                    _this[i].seniorAttrs = {
                        paddingTop: paddingT,
                        paddingBottom: paddingB,
                        marginTop: marginTop,
                        marginBottom: marginBottom,
                        display: display,
                        height: Height,
                    }
                } else {
                    var seniorAttrs = _this[i].seniorAttrs;
                    paddingT = seniorAttrs.paddingTop;
                    paddingB = seniorAttrs.paddingBottom;
                    marginTop = seniorAttrs.marginTop;
                    marginBottom = seniorAttrs.marginBottom;
                    display = seniorAttrs.display;
                    Height = seniorAttrs.height;
                }
                _this[i].seniorAttrs.animation = 'slideUp';
                _this[i].style.removeProperty('height');

                TweenLite.to(_this[i], time, {
                    height: 0,
                    paddingTop: 0,
                    paddingBottom: 0,
                    marginTop: 0,
                    marginBottom: 0,
                    onComplete: function() {
                        this.target.style.display = 'none';
                        this.target.style.removeProperty('overflow');
                        if (callback != null) callback(this.target);
                    },
                    ease: Easing
                });
                _this[i].setAttribute('data-ptr', 'invisible');
            }
        } else if (thisAttr === 'visible') {
            var firstDisplayNone = (getTheStyle(_this[i], 'display') == 'none') ? true : false;
            if (_this[i].getAttribute('data-ptr') == null) {
                if (getTheStyle(_this[i], 'display') == 'none' || getTheStyle(_this[i], 'opacity') == 0 || getTheStyle(_this[i], 'height') == 0) {
                    TweenLite.killTweensOf(_this[i], true);
                    if (parseInt(getTheStyle(_this[i], 'height')) == 0) {
                        _this[i].style.height = 'auto';
                    }
                    if (_this[i].seniorAttrs != null) {
                        if ((_this[i].seniorAttrs.animation == 'fadeIn') || (_this[i].seniorAttrs.animation == 'fadeOut')) {
                            _this[i].style.removeProperty('opacity');
                        }
                    }
                    if (getTheStyle(_this[i], 'opacity') == 0) {
                        _this[i].style.opacity = 1;
                    }

                    var paddingT = 0,
                        paddingB = 0,
                        marginTop = 0,
                        marginBottom = 0,
                        Height = 0,
                        display = '';
                    if (_this[i].seniorAttrs == null) {
                        display = (getTheStyle(_this[i], 'display') == 'none') ? 'block' : getTheStyle(_this[i], 'display');
                        _this[i].style.display = display;
                        paddingT = parseInt(getTheStyle(_this[i], 'padding-top'));
                        paddingB = parseInt(getTheStyle(_this[i], 'padding-bottom'));
                        marginTop = parseInt(getTheStyle(_this[i], 'margin-top'));
                        marginBottom = parseInt(getTheStyle(_this[i], 'margin-bottom'));
                        if (getTheStyle(_this[i], 'box-sizing') === 'content-box') {
                            Height = _this[i].offsetHeight - paddingT - paddingB;
                        } else {
                            Height = _this[i].offsetHeight;
                        }

                        _this[i].seniorAttrs = {
                            paddingTop: paddingT,
                            paddingBottom: paddingB,
                            marginTop: marginTop,
                            marginBottom: marginBottom,
                            display: display,
                            height: Height,
                        }
                    } else {
                        var seniorAttrs = _this[i].seniorAttrs;
                        display = (seniorAttrs.display == 'none') ? ((getTheStyle(_this[i], 'display') == 'none') ? 'block' : getTheStyle(_this[i], 'display')) : seniorAttrs.display;
                        _this[i].style.display = display;
                        paddingT = seniorAttrs.paddingTop;
                        paddingB = seniorAttrs.paddingBottom;
                        marginTop = seniorAttrs.marginTop;
                        marginBottom = seniorAttrs.marginBottom;
                        Height = seniorAttrs.height;
                    }
                    if (_this[i].seniorAttrs.animation == 'fadeOut') {
                        _this[i].style.removeProperty('opacity');
                        if (getTheStyle(_this[i], 'opacity') == 0) {
                            _this[i].style.opacity = 1;
                        }
                        _this[i].style.height = 0;
                        _this[i].style.paddingTop = 0;
                        _this[i].style.paddingBottom = 0;
                        _this[i].style.marginTop = 0;
                        _this[i].style.marginBottom = 0;
                    }
                    _this[i].seniorAttrs.animation = 'slideDown';

                    var thisHeight = 0,
                        thisPaddingT = 0,
                        thisPaddingB = 0,
                        thisMarginB = 0,
                        thisMarginT = 0;
                    if (!firstDisplayNone) {
                        thisHeight = getTheStyle(_this[i], 'height');
                        thisPaddingT = getTheStyle(_this[i], 'padding-top');
                        thisPaddingB = getTheStyle(_this[i], 'padding-bottom');
                        thisMarginT = getTheStyle(_this[i], 'margin-top');
                        thisMarginB = getTheStyle(_this[i], 'margin-bottom');
                    }
                    _this[i].style.overflow = 'hidden';
                    if (getTheStyle(_this[i], 'display') == 'none') {
                        _this[i].style.removeProperty('display');
                        if (getTheStyle(_this[i], 'display') == 'none') {
                            _this[i].style.display = 'block';
                        }
                    }
                    Height = (Height == 0) ? 'auto' : Height;

                    TweenLite.set(_this[i], {
                        height: Height,
                        paddingTop: paddingT,
                        paddingBottom: paddingB,
                        marginTop: marginTop,
                        marginBottom: marginBottom,
                    });
                    TweenLite.from(_this[i], time, {
                        height: thisHeight,
                        paddingTop: thisPaddingT,
                        paddingBottom: thisPaddingB,
                        marginTop: thisMarginT,
                        marginBottom: thisMarginB,
                        onComplete: function() {
                            this.target.style.removeProperty('overflow');
                            this.target.style.height = 'auto';
                            if (callback != null) callback(this.target);
                        },
                        ease: Easing
                    });
                } else {
                    _this[i].setAttribute('data-ptr', 'visible');
                    continue;
                }
            } else if ((ifNullAttr === 'invisible') || (getTheStyle(_this[i], 'display') == 'none')) {
                TweenLite.killTweensOf(_this[i], true);
                if (parseInt(getTheStyle(_this[i], 'height')) == 0) {
                    _this[i].style.height = 'auto';
                }
                if (_this[i].seniorAttrs != null) {
                    if ((_this[i].seniorAttrs.animation == 'fadeIn') || (_this[i].seniorAttrs.animation == 'fadeOut')) {
                        _this[i].style.removeProperty('opacity');
                    }
                }
                if (getTheStyle(_this[i], 'opacity') == 0) {
                    _this[i].style.opacity = 1;
                }

                var paddingT = 0,
                    paddingB = 0,
                    marginTop = 0,
                    marginBottom = 0,
                    Height = 0,
                    display = '';
                if (_this[i].seniorAttrs == null) {
                    display = (getTheStyle(_this[i], 'display') == 'none') ? 'block' : getTheStyle(_this[i], 'display');
                    _this[i].style.display = display;
                    paddingT = parseInt(getTheStyle(_this[i], 'padding-top'));
                    paddingB = parseInt(getTheStyle(_this[i], 'padding-bottom'));
                    marginTop = parseInt(getTheStyle(_this[i], 'margin-top'));
                    marginBottom = parseInt(getTheStyle(_this[i], 'margin-bottom'));
                    if (getTheStyle(_this[i], 'box-sizing') === 'content-box') {
                        Height = _this[i].offsetHeight - paddingT - paddingB;
                    } else {
                        Height = _this[i].offsetHeight;
                    }

                    _this[i].seniorAttrs = {
                        paddingTop: paddingT,
                        paddingBottom: paddingB,
                        marginTop: marginTop,
                        marginBottom: marginBottom,
                        display: display,
                        height: Height,
                    }
                } else {
                    var seniorAttrs = _this[i].seniorAttrs;
                    display = (seniorAttrs.display == 'none') ? ((getTheStyle(_this[i], 'display') == 'none') ? 'block' : getTheStyle(_this[i], 'display')) : seniorAttrs.display;
                    _this[i].style.display = display;
                    paddingT = seniorAttrs.paddingTop;
                    paddingB = seniorAttrs.paddingBottom;
                    marginTop = seniorAttrs.marginTop;
                    marginBottom = seniorAttrs.marginBottom;
                    Height = seniorAttrs.height;
                }
                if (_this[i].seniorAttrs.animation == 'fadeOut') {
                    _this[i].style.removeProperty('opacity');
                    if (getTheStyle(_this[i], 'opacity') == 0) {
                        _this[i].style.opacity = 1;
                    }
                    _this[i].style.height = 0;
                    _this[i].style.paddingTop = 0;
                    _this[i].style.paddingBottom = 0;
                    _this[i].style.marginTop = 0;
                    _this[i].style.marginBottom = 0;
                }
                _this[i].seniorAttrs.animation = 'slideDown';

                var thisHeight = 0,
                    thisPaddingT = 0,
                    thisPaddingB = 0,
                    thisMarginB = 0,
                    thisMarginT = 0;
                if (!firstDisplayNone) {
                    thisHeight = getTheStyle(_this[i], 'height');
                    thisPaddingT = getTheStyle(_this[i], 'padding-top');
                    thisPaddingB = getTheStyle(_this[i], 'padding-bottom');
                    thisMarginT = getTheStyle(_this[i], 'margin-top');
                    thisMarginB = getTheStyle(_this[i], 'margin-bottom');
                }
                _this[i].style.overflow = 'hidden';
                if (getTheStyle(_this[i], 'display') == 'none') {
                    _this[i].style.removeProperty('display');
                    if (getTheStyle(_this[i], 'display') == 'none') {
                        _this[i].style.display = 'block';
                    }
                }
                Height = (Height == 0) ? 'auto' : Height;

                TweenLite.set(_this[i], {
                    height: Height,
                    paddingTop: paddingT,
                    paddingBottom: paddingB,
                    marginTop: marginTop,
                    marginBottom: marginBottom,
                });
                TweenLite.from(_this[i], time, {
                    height: thisHeight,
                    paddingTop: thisPaddingT,
                    paddingBottom: thisPaddingB,
                    marginTop: thisMarginT,
                    marginBottom: thisMarginB,
                    onComplete: function() {
                        this.target.style.removeProperty('overflow');
                        this.target.style.height = 'auto';
                        if (callback != null) callback(this.target);
                    },
                    ease: Easing
                });
            }
        } else if (thisAttr === 'invisible') {
            TweenLite.killTweensOf(_this[i], true);
            if (_this[i].seniorAttrs != null) {
                if ((_this[i].seniorAttrs.animation == 'fadeIn') || (_this[i].seniorAttrs.animation == 'fadeOut')) {
                    _this[i].style.removeProperty('opacity');
                }
            }
            if (getTheStyle(_this[i], 'opacity') == 0) {
                _this[i].style.opacity = 1;
            }
            _this[i].style.overflow = 'hidden';
            var paddingT = 0,
                paddingB = 0,
                marginTop = 0,
                marginBottom = 0,
                Height = 0,
                display = '';
            if (_this[i].seniorAttrs == null) {
                paddingT = parseInt(getTheStyle(_this[i], 'padding-top'));
                paddingB = parseInt(getTheStyle(_this[i], 'padding-bottom'));
                marginTop = parseInt(getTheStyle(_this[i], 'margin-top'));
                marginBottom = parseInt(getTheStyle(_this[i], 'margin-bottom'));
                if (getTheStyle(_this[i], 'box-sizing') === 'content-box') {
                    Height = _this[i].offsetHeight - paddingT - paddingB;
                } else {
                    Height = _this[i].offsetHeight;
                }
                if (getTheStyle(_this[i], 'display') == 'none') {
                    display = 'block';
                } else {
                    display = getTheStyle(_this[i], 'display');
                }

                _this[i].seniorAttrs = {
                    paddingTop: paddingT,
                    paddingBottom: paddingB,
                    marginTop: marginTop,
                    marginBottom: marginBottom,
                    display: display,
                    height: Height,
                }
            } else {
                var seniorAttrs = _this[i].seniorAttrs;
                paddingT = seniorAttrs.paddingTop;
                paddingB = seniorAttrs.paddingBottom;
                marginTop = seniorAttrs.marginTop;
                marginBottom = seniorAttrs.marginBottom;
                display = seniorAttrs.display;
                Height = seniorAttrs.height;
            }
            _this[i].seniorAttrs.animation = 'slideUp';
            _this[i].style.removeProperty('height');

            TweenLite.to(_this[i], time, {
                height: 0,
                paddingTop: 0,
                paddingBottom: 0,
                marginTop: 0,
                marginBottom: 0,
                onComplete: function() {
                    this.target.style.display = 'none';
                    this.target.style.removeProperty('overflow');
                    if (callback != null) callback(this.target);
                },
                ease: Easing
            });
        }
    }
    return _this;
}
HTMLElement.prototype.slideToggle = function(time, Easing, callback) {
    var _this = this,
        ifNullAttr = _this.getAttribute('data-ptr'),
        thisAttr = ptrVisibility(_this, ifNullAttr);
    TweenLite.killTweensOf(_this, true);
    Easing = (Easing != null) ? Easing : 'Linear.easeNone';

    if (ifNullAttr == null) {
        if (getTheStyle(_this, 'display') == 'none' || getTheStyle(_this, 'opacity') == 0 || getTheStyle(_this, 'height') == 0) {
            var firstDisplayNone = (getTheStyle(_this, 'display') == 'none') ? true : false;

            TweenLite.killTweensOf(_this, true);
            if (parseInt(getTheStyle(_this, 'height')) == 0) {
                _this.style.height = 'auto';
            }
            if (_this.seniorAttrs != null) {
                if ((_this.seniorAttrs.animation == 'fadeIn') || (_this.seniorAttrs.animation == 'fadeOut')) {
                    _this.style.removeProperty('opacity');
                }
            }
            if (getTheStyle(_this, 'opacity') == 0) {
                _this.style.opacity = 1;
            }

            var paddingT = 0,
                paddingB = 0,
                marginTop = 0,
                marginBottom = 0,
                Height = 0,
                display = '';
            if (_this.seniorAttrs == null) {
                display = (getTheStyle(_this, 'display') == 'none') ? 'block' : getTheStyle(_this, 'display');
                _this.style.display = display;
                paddingT = parseInt(getTheStyle(_this, 'padding-top'));
                paddingB = parseInt(getTheStyle(_this, 'padding-bottom'));
                marginTop = parseInt(getTheStyle(_this, 'margin-top'));
                marginBottom = parseInt(getTheStyle(_this, 'margin-bottom'));
                if (getTheStyle(_this, 'box-sizing') === 'content-box') {
                    Height = _this.offsetHeight - paddingT - paddingB;
                } else {
                    Height = _this.offsetHeight;
                }

                _this.seniorAttrs = {
                    paddingTop: paddingT,
                    paddingBottom: paddingB,
                    marginTop: marginTop,
                    marginBottom: marginBottom,
                    display: display,
                    height: Height,
                }
            } else {
                var seniorAttrs = _this.seniorAttrs;
                display = (seniorAttrs.display == 'none') ? ((getTheStyle(_this, 'display') == 'none') ? 'block' : getTheStyle(_this, 'display')) : seniorAttrs.display;
                _this.style.display = display;
                paddingT = seniorAttrs.paddingTop;
                paddingB = seniorAttrs.paddingBottom;
                marginTop = seniorAttrs.marginTop;
                marginBottom = seniorAttrs.marginBottom;
                Height = seniorAttrs.height;
            }
            if (_this.seniorAttrs.animation == 'fadeOut') {
                _this.style.removeProperty('opacity');
                if (getTheStyle(_this, 'opacity') == 0) {
                    _this.style.opacity = 1;
                }
                _this.style.height = 0;
                _this.style.paddingTop = 0;
                _this.style.paddingBottom = 0;
                _this.style.marginTop = 0;
                _this.style.marginBottom = 0;
            }
            _this.seniorAttrs.animation = 'slideDown';

            var thisHeight = 0,
                thisPaddingT = 0,
                thisPaddingB = 0,
                thisMarginB = 0,
                thisMarginT = 0;
            if (!firstDisplayNone) {
                thisHeight = getTheStyle(_this, 'height');
                thisPaddingT = getTheStyle(_this, 'padding-top');
                thisPaddingB = getTheStyle(_this, 'padding-bottom');
                thisMarginT = getTheStyle(_this, 'margin-top');
                thisMarginB = getTheStyle(_this, 'margin-bottom');
            }
            _this.style.overflow = 'hidden';
            if (getTheStyle(_this, 'display') == 'none') {
                _this.style.removeProperty('display');
                if (getTheStyle(_this, 'display') == 'none') {
                    _this.style.display = 'block';
                }
            }
            Height = (Height == 0) ? 'auto' : Height;

            _this.setAttribute('data-ptr', 'visible');
            TweenLite.set(_this, {
                height: Height,
                paddingTop: paddingT,
                paddingBottom: paddingB,
                marginTop: marginTop,
                marginBottom: marginBottom,
            });
            TweenLite.from(_this, time, {
                height: thisHeight,
                paddingTop: thisPaddingT,
                paddingBottom: thisPaddingB,
                marginTop: thisMarginT,
                marginBottom: thisMarginB,
                onComplete: function() {
                    this.target.style.removeProperty('overflow');
                    this.target.style.height = 'auto';
                    if (callback != null) callback(this.target);
                },
                ease: Easing
            });
        } else {
            TweenLite.killTweensOf(_this, true);
            if (_this.seniorAttrs != null) {
                if ((_this.seniorAttrs.animation == 'fadeIn') || (_this.seniorAttrs.animation == 'fadeOut')) {
                    _this.style.removeProperty('opacity');
                }
            }
            if (getTheStyle(_this, 'opacity') == 0) {
                _this.style.opacity = 1;
            }
            _this.style.overflow = 'hidden';
            var paddingT = 0,
                paddingB = 0,
                marginTop = 0,
                marginBottom = 0,
                Height = 0,
                display = '';
            if (_this.seniorAttrs == null) {
                paddingT = parseInt(getTheStyle(_this, 'padding-top'));
                paddingB = parseInt(getTheStyle(_this, 'padding-bottom'));
                marginTop = parseInt(getTheStyle(_this, 'margin-top'));
                marginBottom = parseInt(getTheStyle(_this, 'margin-bottom'));
                if (getTheStyle(_this, 'box-sizing') === 'content-box') {
                    Height = _this.offsetHeight - paddingT - paddingB;
                } else {
                    Height = _this.offsetHeight;
                }
                if (getTheStyle(_this, 'display') == 'none') {
                    display = 'block';
                } else {
                    display = getTheStyle(_this, 'display');
                }

                _this.seniorAttrs = {
                    paddingTop: paddingT,
                    paddingBottom: paddingB,
                    marginTop: marginTop,
                    marginBottom: marginBottom,
                    display: display,
                    height: Height,
                }
            } else {
                var seniorAttrs = _this.seniorAttrs;
                paddingT = seniorAttrs.paddingTop;
                paddingB = seniorAttrs.paddingBottom;
                marginTop = seniorAttrs.marginTop;
                marginBottom = seniorAttrs.marginBottom;
                display = seniorAttrs.display;
                Height = seniorAttrs.height;
            }
            _this.seniorAttrs.animation = 'slideUp';
            _this.style.removeProperty('height');

            TweenLite.to(_this, time, {
                height: 0,
                paddingTop: 0,
                paddingBottom: 0,
                marginTop: 0,
                marginBottom: 0,
                onComplete: function() {
                    this.target.style.display = 'none';
                    this.target.style.removeProperty('overflow');
                    if (callback != null) callback(this.target);
                },
                ease: Easing
            });
            _this.setAttribute('data-ptr', 'invisible');
        }
    } else if (thisAttr === 'visible') {
        var firstDisplayNone = (getTheStyle(_this, 'display') == 'none') ? true : false;
        if (_this.getAttribute('data-ptr') == null) {
            if (getTheStyle(_this, 'display') == 'none' || getTheStyle(_this, 'opacity') == 0 || getTheStyle(_this, 'height') == 0) {
                TweenLite.killTweensOf(_this, true);
                if (parseInt(getTheStyle(_this, 'height')) == 0) {
                    _this.style.height = 'auto';
                }
                if (_this.seniorAttrs != null) {
                    if ((_this.seniorAttrs.animation == 'fadeIn') || (_this.seniorAttrs.animation == 'fadeOut')) {
                        _this.style.removeProperty('opacity');
                    }
                }
                if (getTheStyle(_this, 'opacity') == 0) {
                    _this.style.opacity = 1;
                }

                var paddingT = 0,
                    paddingB = 0,
                    marginTop = 0,
                    marginBottom = 0,
                    Height = 0,
                    display = '';
                if (_this.seniorAttrs == null) {
                    display = (getTheStyle(_this, 'display') == 'none') ? 'block' : getTheStyle(_this, 'display');
                    _this.style.display = display;
                    paddingT = parseInt(getTheStyle(_this, 'padding-top'));
                    paddingB = parseInt(getTheStyle(_this, 'padding-bottom'));
                    marginTop = parseInt(getTheStyle(_this, 'margin-top'));
                    marginBottom = parseInt(getTheStyle(_this, 'margin-bottom'));
                    if (getTheStyle(_this, 'box-sizing') === 'content-box') {
                        Height = _this.offsetHeight - paddingT - paddingB;
                    } else {
                        Height = _this.offsetHeight;
                    }

                    _this.seniorAttrs = {
                        paddingTop: paddingT,
                        paddingBottom: paddingB,
                        marginTop: marginTop,
                        marginBottom: marginBottom,
                        display: display,
                        height: Height,
                    }
                } else {
                    var seniorAttrs = _this.seniorAttrs;
                    display = (seniorAttrs.display == 'none') ? ((getTheStyle(_this, 'display') == 'none') ? 'block' : getTheStyle(_this, 'display')) : seniorAttrs.display;
                    _this.style.display = display;
                    paddingT = seniorAttrs.paddingTop;
                    paddingB = seniorAttrs.paddingBottom;
                    marginTop = seniorAttrs.marginTop;
                    marginBottom = seniorAttrs.marginBottom;
                    Height = seniorAttrs.height;
                }
                if (_this.seniorAttrs.animation == 'fadeOut') {
                    _this.style.removeProperty('opacity');
                    if (getTheStyle(_this, 'opacity') == 0) {
                        _this.style.opacity = 1;
                    }
                    _this.style.height = 0;
                    _this.style.paddingTop = 0;
                    _this.style.paddingBottom = 0;
                    _this.style.marginTop = 0;
                    _this.style.marginBottom = 0;
                }
                _this.seniorAttrs.animation = 'slideDown';

                var thisHeight = 0,
                    thisPaddingT = 0,
                    thisPaddingB = 0,
                    thisMarginB = 0,
                    thisMarginT = 0;
                if (!firstDisplayNone) {
                    thisHeight = getTheStyle(_this, 'height');
                    thisPaddingT = getTheStyle(_this, 'padding-top');
                    thisPaddingB = getTheStyle(_this, 'padding-bottom');
                    thisMarginT = getTheStyle(_this, 'margin-top');
                    thisMarginB = getTheStyle(_this, 'margin-bottom');
                }
                _this.style.overflow = 'hidden';
                if (getTheStyle(_this, 'display') == 'none') {
                    _this.style.removeProperty('display');
                    if (getTheStyle(_this, 'display') == 'none') {
                        _this.style.display = 'block';
                    }
                }
                Height = (Height == 0) ? 'auto' : Height;

                TweenLite.set(_this, {
                    height: Height,
                    paddingTop: paddingT,
                    paddingBottom: paddingB,
                    marginTop: marginTop,
                    marginBottom: marginBottom,
                });
                TweenLite.from(_this, time, {
                    height: thisHeight,
                    paddingTop: thisPaddingT,
                    paddingBottom: thisPaddingB,
                    marginTop: thisMarginT,
                    marginBottom: thisMarginB,
                    onComplete: function() {
                        this.target.style.removeProperty('overflow');
                        this.target.style.height = 'auto';
                        if (callback != null) callback(this.target);
                    },
                    ease: Easing
                });
            } else {
                _this.setAttribute('data-ptr', 'visible');
                return _this;
            }
        } else if ((ifNullAttr === 'invisible') || (getTheStyle(_this, 'display') == 'none')) {
            TweenLite.killTweensOf(_this, true);
            if (parseInt(getTheStyle(_this, 'height')) == 0) {
                _this.style.height = 'auto';
            }
            if (_this.seniorAttrs != null) {
                if ((_this.seniorAttrs.animation == 'fadeIn') || (_this.seniorAttrs.animation == 'fadeOut')) {
                    _this.style.removeProperty('opacity');
                }
            }
            if (getTheStyle(_this, 'opacity') == 0) {
                _this.style.opacity = 1;
            }

            var paddingT = 0,
                paddingB = 0,
                marginTop = 0,
                marginBottom = 0,
                Height = 0,
                display = '';
            if (_this.seniorAttrs == null) {
                display = (getTheStyle(_this, 'display') == 'none') ? 'block' : getTheStyle(_this, 'display');
                _this.style.display = display;
                paddingT = parseInt(getTheStyle(_this, 'padding-top'));
                paddingB = parseInt(getTheStyle(_this, 'padding-bottom'));
                marginTop = parseInt(getTheStyle(_this, 'margin-top'));
                marginBottom = parseInt(getTheStyle(_this, 'margin-bottom'));
                if (getTheStyle(_this, 'box-sizing') === 'content-box') {
                    Height = _this.offsetHeight - paddingT - paddingB;
                } else {
                    Height = _this.offsetHeight;
                }

                _this.seniorAttrs = {
                    paddingTop: paddingT,
                    paddingBottom: paddingB,
                    marginTop: marginTop,
                    marginBottom: marginBottom,
                    display: display,
                    height: Height,
                }
            } else {
                var seniorAttrs = _this.seniorAttrs;
                display = (seniorAttrs.display == 'none') ? ((getTheStyle(_this, 'display') == 'none') ? 'block' : getTheStyle(_this, 'display')) : seniorAttrs.display;
                _this.style.display = display;
                paddingT = seniorAttrs.paddingTop;
                paddingB = seniorAttrs.paddingBottom;
                marginTop = seniorAttrs.marginTop;
                marginBottom = seniorAttrs.marginBottom;
                Height = seniorAttrs.height;
            }
            if (_this.seniorAttrs.animation == 'fadeOut') {
                _this.style.removeProperty('opacity');
                if (getTheStyle(_this, 'opacity') == 0) {
                    _this.style.opacity = 1;
                }
                _this.style.height = 0;
                _this.style.paddingTop = 0;
                _this.style.paddingBottom = 0;
                _this.style.marginTop = 0;
                _this.style.marginBottom = 0;
            }
            _this.seniorAttrs.animation = 'slideDown';

            var thisHeight = 0,
                thisPaddingT = 0,
                thisPaddingB = 0,
                thisMarginB = 0,
                thisMarginT = 0;
            if (!firstDisplayNone) {
                thisHeight = getTheStyle(_this, 'height');
                thisPaddingT = getTheStyle(_this, 'padding-top');
                thisPaddingB = getTheStyle(_this, 'padding-bottom');
                thisMarginT = getTheStyle(_this, 'margin-top');
                thisMarginB = getTheStyle(_this, 'margin-bottom');
            }
            _this.style.overflow = 'hidden';
            if (getTheStyle(_this, 'display') == 'none') {
                _this.style.removeProperty('display');
                if (getTheStyle(_this, 'display') == 'none') {
                    _this.style.display = 'block';
                }
            }
            Height = (Height == 0) ? 'auto' : Height;

            TweenLite.set(_this, {
                height: Height,
                paddingTop: paddingT,
                paddingBottom: paddingB,
                marginTop: marginTop,
                marginBottom: marginBottom,
            });
            TweenLite.from(_this, time, {
                height: thisHeight,
                paddingTop: thisPaddingT,
                paddingBottom: thisPaddingB,
                marginTop: thisMarginT,
                marginBottom: thisMarginB,
                onComplete: function() {
                    this.target.style.removeProperty('overflow');
                    this.target.style.height = 'auto';
                    if (callback != null) callback(this.target);
                },
                ease: Easing
            });
        }
    } else if (thisAttr === 'invisible') {
        TweenLite.killTweensOf(_this, true);
        if (_this.seniorAttrs != null) {
            if ((_this.seniorAttrs.animation == 'fadeIn') || (_this.seniorAttrs.animation == 'fadeOut')) {
                _this.style.removeProperty('opacity');
            }
        }
        if (getTheStyle(_this, 'opacity') == 0) {
            _this.style.opacity = 1;
        }
        _this.style.overflow = 'hidden';
        var paddingT = 0,
            paddingB = 0,
            marginTop = 0,
            marginBottom = 0,
            Height = 0,
            display = '';
        if (_this.seniorAttrs == null) {
            paddingT = parseInt(getTheStyle(_this, 'padding-top'));
            paddingB = parseInt(getTheStyle(_this, 'padding-bottom'));
            marginTop = parseInt(getTheStyle(_this, 'margin-top'));
            marginBottom = parseInt(getTheStyle(_this, 'margin-bottom'));
            if (getTheStyle(_this, 'box-sizing') === 'content-box') {
                Height = _this.offsetHeight - paddingT - paddingB;
            } else {
                Height = _this.offsetHeight;
            }
            if (getTheStyle(_this, 'display') == 'none') {
                display = 'block';
            } else {
                display = getTheStyle(_this, 'display');
            }

            _this.seniorAttrs = {
                paddingTop: paddingT,
                paddingBottom: paddingB,
                marginTop: marginTop,
                marginBottom: marginBottom,
                display: display,
                height: Height,
            }
        } else {
            var seniorAttrs = _this.seniorAttrs;
            paddingT = seniorAttrs.paddingTop;
            paddingB = seniorAttrs.paddingBottom;
            marginTop = seniorAttrs.marginTop;
            marginBottom = seniorAttrs.marginBottom;
            display = seniorAttrs.display;
            Height = seniorAttrs.height;
        }
        _this.seniorAttrs.animation = 'slideUp';
        _this.style.removeProperty('height');

        TweenLite.to(_this, time, {
            height: 0,
            paddingTop: 0,
            paddingBottom: 0,
            marginTop: 0,
            marginBottom: 0,
            onComplete: function() {
                this.target.style.display = 'none';
                this.target.style.removeProperty('overflow');
                if (callback != null) callback(this.target);
            },
            ease: Easing
        });
    }

    return _this;
}
//	Append or Prepend el to another DOM Element
//	outerEl.prepend(innerEl);
Array.prototype.prepend = function(el) {
    if (this.length >= 0)
        for (var i = 0; i < this.length; i++)
            this[i].insertBefore(el, this[i].childNodes[0]);
    return this;
}
HTMLElement.prototype.prepend = function(el) {
    this.insertBefore(el, this.childNodes[0]);
    return this;
}
//	outerEl.append(innerEl);
Array.prototype.append = function(el) {
    if (this.length >= 0)
        for (var i = 0; i < this.length; i++)
            this[i].appendChild(el);
    return this;
}
HTMLElement.prototype.append = function(el) {
    this.appendChild(el);
    return this;
}
//	$('.el').html('String: (text and html tags)');
Array.prototype.html = function(theString) {
    if ((theString === null) || (typeof theString === 'undefined')) {
        if (this.length >= 0)
            for (var i = 0; i < this.length; i++)
                return this[i].innerHTML;
        return this;
    } else {
        if (this.length >= 0)
            for (var i = 0; i < this.length; i++)
                this[i].innerHTML = theString;
        return this;
    }
}
HTMLElement.prototype.html = function(theString) {
    if ((theString === null) || (typeof theString === 'undefined')) {
        return this.innerHTML;
    } else {
        this.innerHTML = theString;
        return this;
    }
}
//	$('.el').text('String');
Array.prototype.text = function(theString) {
    if ((theString === null) || (typeof theString === 'undefined')) {
        if (this.length >= 0)
            for (var i = 0; i < this.length; i++)
                return this[i].innerText;
        return this;
    } else {
        if (this.length >= 0)
            for (var i = 0; i < this.length; i++)
                this[i].innerText = theString;
        return this;
    }
}
HTMLElement.prototype.text = function(theString) {
    if ((theString === null) || (typeof theString === 'undefined')) {
        return this.innerText;
    } else {
        this.innerText = theString;
        return this;
    }
}
//	$('.el').html('String: (text and html tags)');
Array.prototype.html = function(theString) {
    if ((theString === null) || (typeof theString === 'undefined')) {
        if (this.length >= 0)
            for (var i = 0; i < this.length; i++)
                return this[i].innerHTML;
        return this;
    } else {
        if (this.length >= 0)
            for (var i = 0; i < this.length; i++)
                this[i].innerHTML = theString;
        return this;
    }
}
HTMLElement.prototype.html = function(theString) {
    if ((theString === null) || (typeof theString === 'undefined')) {
        return this.innerHTML;
    } else {
        this.innerHTML = theString;
        return this;
    }
}
//	$('.el').html('String: (text and html tags)');
Array.prototype.val = function(theString) {
    if ((theString === null) || (typeof theString === 'undefined')) {
        if (this.length >= 0)
            for (var i = 0; i < this.length; i++)
                return this[i].value;
        return this;
    } else {
        if (this.length >= 0)
            for (var i = 0; i < this.length; i++)
                this[i].value = theString;
        return this;
    }
}
HTMLElement.prototype.val = function(theString) {
    if ((theString === null) || (typeof theString === 'undefined')) {
        return this.value;
    } else {
        this.value = theString;
        return this;
    }
}
// var p = document.createElement("p"); p.innerHTML = 'OK'; p.clone(true)
HTMLElement.prototype.clone = function(deep) {
    return this.cloneNode(deep);
}

//	----------------------- Process Array ---------------------
//	arrayName.max2();
Array.prototype.max2 = function() {
    return Math.max.apply(Math, this.map(function(o) {
        return o;
    }))
};
//	arrayName.min2();
Array.prototype.min2 = function() {
    return Math.min.apply(Math, this.map(function(o) {
        return o;
    }))
};
//	$('#ts1').on('click', function(e){ do this;});
Array.prototype.on = function(event, callback) {
    if (this.length >= 0)
        for (var i = 0; i < this.length; i++)
            this[i].addEventListener(event, callback, this[i]);
}
HTMLElement.prototype.on = function(event, callback) {
    if (this == undefined)
        return this;
    this.addEventListener(event, callback, this);
}
// $(SELECTOR).one('click', function(e){ do this;});
Array.prototype.one = function(event, callback) {
    var tempFunc = function(e) {
        callback(e);
        e.target.removeEventListener(event, tempFunc);
    }
    if (this.length > 0) {
        for (var i = 0; i < this.length; i++) {
            this[i].addEventListener(event, tempFunc, this[i]);
        }
    }
}
HTMLElement.prototype.one = function(event, callback) {
    var tempFunc = function(e) {
        callback(e);
        e.target.removeEventListener(event, tempFunc);
    }
    if (this == undefined)
        return this;
    this[i].addEventListener(event, tempFunc, this[i]);
}
//	$('#ts1').hover(enterCallback, outCallback);
Array.prototype.hover = function(enter, out) {
    var enter = (enter != null) ? enter : false,
        out = (out != null) ? out : false;
    if (this.length >= 0)
        for (var i = 0; i < this.length; i++) {
            if (enter !== false)
                this[i].addEventListener("mouseenter", enter);
            if (out !== false)
                this[i].addEventListener("mouseleave", out);
        }
}
HTMLElement.prototype.hover = function(enter, out) {
    var enter = (enter != null) ? enter : false,
        out = (out != null) ? out : false;
    if (this == undefined)
        return this;

    if (enter !== false)
        this.addEventListener("mouseenter", enter);
    if (out !== false)
        this.addEventListener("mouseleave", out);

    return this;
}
//	isNumber(659)
function isNumber(n) {
    return !isNaN(parseFloat(n)) && isFinite(n);
}

//	------------------- Chart Library Class & Methods by pA ---------------------------

//	getTheStyle(this,'display')
function getTheStyle(el, prop) {
    return window.getComputedStyle(el, null).getPropertyValue(prop);
}
//	ptrVisibility( _this, _this.getAttribute('data-ptr') );
function ptrVisibility(el, field) {
    if (field === 'visible') {
        el.setAttribute('data-ptr', 'invisible');
    } else if (field === 'invisible') {
        el.setAttribute('data-ptr', 'visible');
    } else {
        el.setAttribute('data-ptr', 'visible');
    }
    return el.getAttribute('data-ptr');
}
//	setCookie('dragged', 'true');
function setCookie(cName, cValue, exDays) {
    var d = new Date();
    d.setTime(d.getTime() + (exDays * 24 * 60 * 60 * 1000));
    var expires = "expires=" + d.toUTCString();
    if (exDays != null) {
        document.cookie = cName + "=" + cValue + ";" + expires + ";path=/";
    } else {
        document.cookie = cName + "=" + cValue + ";path=/";
    }
}
//	deleteCookie('dragged');
function deleteCookie(cName) {
    document.cookie = cName + '=; expires=Thu, 01-Jan-70 00:00:01 GMT;path=/';
}
//	getCookie('dragged')
function getCookie(cName) {
    var name = cName + "=";
    var decodedCookie = decodeURIComponent(document.cookie);
    var ca = decodedCookie.split(';');
    for (var i = 0; i < ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0) == ' ') {
            c = c.substring(1);
        }
        if (c.indexOf(name) == 0) {
            return c.substring(name.length, c.length);
        }
    }
    return "";
}
//------- Max and Min of arrays -------------------------------
Array.prototype.max = function() {
    return Math.max.apply(Math, this.map(function(o) {
        if (typeof o === 'undefined' || typeof o.y === 'undefined') {
            return ((typeof lastMaxYtemp === 'undefined') ? 0 : lastMaxYtemp);
        } else {
            return o.y;
        }
    }))
};
Array.prototype.min = function() {
    return Math.min.apply(Math, this.map(function(o) {
        if (typeof o === 'undefined' || typeof o.y === 'undefined') {
            return ((typeof lastMinYtemp === 'undefined') ? 0 : lastMinYtemp);
        } else {
            return o.y;
        }
    }))
};

function getChartPriceRange(chartPrices) {
    if (!Array.isArray(chartPrices)) {
        return null;
    }

    var values = chartPrices.reduce(function(result, point) {
        var value = Number(point && point.y);
        if (Number.isFinite(value)) {
            result.push(value);
        }
        return result;
    }, []);

    if (values.length === 0) {
        return null;
    }

    return {
        min: Math.min.apply(Math, values),
        max: Math.max.apply(Math, values)
    };
}


//----------------------------- START: Added to Lib ------------------------------
//var seniorJs = function (el) {
//	var elements = document.querySelectorAll(el);
//	var result = [];
//	for( var x in elements) {
//		if (elements[x].nodeType === 1) {
//			result.push(elements[x]);
//		}
//	}
//	return result;
//}

//	$.ajax('POST', URL, data[Object], callback);
//seniorJs.ajax = function(Method, URL, data, callback){
//	var xmlhttp = new XMLHttpRequest();
//	xmlhttp.open(Method, URL);
//	xmlhttp.setRequestHeader('Content-Type', 'application/json');
//	xmlhttp.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
//	xmlhttp.send(JSON.stringify(data));
//	xmlhttp.onreadystatechange = function() {
//		var statusSuccess = xmlhttp.status >= 200 && xmlhttp.status < 300 || xmlhttp.status === 304;
//		var status = statusSuccess? 'success': 'unsuccess';
//		if (xmlhttp.readyState == 4 && statusSuccess == true) {
//			var response = JSON.parse(xmlhttp.responseText);
//			callback(response, status);
//		}
//		return;
//	}
//};

//----------------------------- END: Added to Lib   ------------------------------
//var $$ = seniorJs;
//var URL = $$('[name="URL"]')[0].value;
//$$.ajax('POST', URL + 'getCustom',
//	{
//		_token: $$('[name="_token"]')[0].value
//	},
//	function(data, status){
//		console.log(data, status);
//	});














var $ = Sizzle;

var Location = window.location.href;
var sockL = '';
var socket = {};
if ((localStorage.debug !== 'null') && (typeof localStorage.debug !== 'undefined')) {
    localStorage.debug = null;
    location.reload(true);
}
localStorage.debug = null;
localStorage.cblogging = 'false';
if (Location.indexOf('closeoption.com') >= 0) {
    sockL = $('input[name="mainURL"]')[0].value + ':8443';
    socket = io.connect(sockL, {
        secure: true
    });
} else {
    sockL = $('input[name="mainURL"]')[0].value + ':8000';
    socket = io.connect(sockL);
}

//----------- visible page (browser) -------------------
var hidden, visibilityChange;
if (typeof document.hidden !== 'undefined') {
    hidden = "hidden";
    visibilityChange = "visibilitychange";
} else if (typeof document.mozHidden !== 'undefined') {
    hidden = "mozHidden";
    visibilityChange = "mozvisibilitychange";
} else if (typeof document.msHidden !== 'undefined') {
    hidden = "msHidden";
    visibilityChange = "msvisibilitychange";
} else if (typeof document.webkitHidden !== 'undefined') {
    hidden = "webkitHidden";
    visibilityChange = "webkitvisibilitychange";
}

//-------------------- define global variables -----------------------
var imgSrollLeft = 0,
    valTrans = 60,
    URLname = $('[name="URL"]')[0].value,
    URLname2 = $('[name="URL2"]')[0].value,
    tokenPage = $('[name="_token"]')[0].value,
    pairNames = [],
    accountType = $('.acountName .accountType')[0].innerHTML,
    accType = $('[name="accType"]')[0].value,
    contestStartBalance = parseFloat($('[name="contestStartBalance"]')[0].value),
    contestRechargeLimit = parseFloat($('[name="contestRechargeLimit"]')[0].value),
    accountColor = '',
    stroke1 = 'rgba(255, 255, 255, 0.12)',
    stroke2 = 'rgba(255, 255, 255, 0.12)',
    stroke3 = 'rgba(255, 255, 255, 0.05)',
    Now = new Date(),
    prices = [],
    T = 0,
    netLowCounter = 0,
    firstRequest30minCount = 0,
    firstRequest30min, firstRequest30minBool = true,
    firstRequest30minCounter = 0,
    PublicCode = $('[name="publicCode"]')[0].value,
    HiddenCode = $('[name="hiddenCode"]')[0].value,
    buyAudio = document.getElementById('buyAudio'),
    sellAudio = document.getElementById('sellAudio'),
    closeAudio = document.getElementById('closeAudio'),
    coinLuck = document.getElementById('coinLuck'),
    mainCharts = [],
    ifLoadedNewChart = false,
    assetTimes = 0,
    ChangedPair = false,
    againConnect = false,
    changePairCount = 0,
    changePairAllow = true,
    refreshFor30minRes = {
        No: 0,
        val: $('[name="selectedPair"]')[0].getAttribute('value')
    },
    getPairsPayoutsCounter = 0,
    animateDelay = 150,
    animateDelayPlus = 800,
    sendGetMe = false,
    maximumTrade = 1000,
    reClosedOrders = [],
    closeOrderRetryTimers = {};
var activePairRequestPair = '',
    pairLoadTimeout = null;
var MAX_30_MIN_RANGE_SECONDS = 2400,
    MAX_30_MIN_POINTS = 5000,
    MAX_OPEN_ORDERS_IN_PAYLOAD = 1000;
var canvasTempG = document.createElement("canvas"),
    contextTemp = canvasTempG.getContext('2d'),
    blurPCDesktop = true,
    circleProgressArray = [],
    circleProgressDestroyed = [],
    circleProgDrawing = true,
    theLatestPrice = {},
    varShowFirstSellOrder = false,
    ContestType = $('[name="contestType"]')[0].value,
    posAlertMaxClicked = false,
    startDrawingTools = {
        'bool': false,
        'second': false,
        'type': '',
        'wrapID': ''
    },
    reDrawingTools = {
        'bool': false,
        'wrapID': '',
        el: {}
    },
    txtToolIDCounter = 1,
    NotRegisteredOrders = 0,
    countAddToTempOpenOrders = 0,
    arrayAddToTempOpenOrders = [],
    showOrderHover = 'none';

if ((accType == 'contest') || (accType == 'demo')) {
    maximumTrade = 5000;
}

if (accountType === 'demo') {
    accountColor = '#00c853';
} else if (accountType === 'contest') {
    accountColor = '#FF1744';
} else if (accountType === 'real') {
    accountColor = '#bf4b27';
}

if (isThisMobile) {
    animateDelay = 500;
}


//------------ VueJs start ------------------------------------
Vue.component('open-orders', {
    props: {
        'item': Object,
        'index': Number,
        'thisnowtime': String,
        'thisnowprice': [Number, String],
        'styleWidth': {
            type: Object,
            default: function() {
                return {
                    'transition': '0',
                    'width': parseInt((1 - (((parseInt(this.item.deadTime) - parseInt(this.item.openTime)) - (parseInt(this.item.deadTime) - parseInt(this.thisnowtime))) / (parseInt(this.item.deadTime) - parseInt(this.item.openTime)))) * 100) + '%',
                }
            }
        }
    },
    data: function() {
        let cId = 'C12' + this.item.orderID;
        pushCircleProgressArray(cId);
        return {
            timeDate: moment.unix(this.item.openTime).format('MMM DD'),
            timeHours: moment.unix(this.item.openTime).format('HH:mm:ss'),
            profit: '',
            profitType: '',
            closing: false,
            amount: parseFloat(this.item.amount).toFixed(2),
            tPeriod: (((this.item.deadTime - this.item.openTime) > 86400) ? (Math.round((this.item.deadTime - this.item.openTime) / 86400) + 'd') : ((this.item.deadTime - this.item.openTime) > 3600) ? (Math.round((this.item.deadTime - this.item.openTime) / 3600) + 'h') : ((this.item.deadTime - this.item.openTime) > 60) ? (Math.round((this.item.deadTime - this.item.openTime) / 60) + 'm') : ((this.item.deadTime - this.item.openTime) + 's')),
            orderType: (this.item.orderType === 'buy') ? 'Call' : 'Put',
            leftPeriod: ((this.item.deadTime - parseInt(this.thisnowtime)) > 86400) ? (Math.round((this.item.deadTime - parseInt(this.thisnowtime)) / 86400) + 'd') : ((this.item.deadTime - parseInt(this.thisnowtime)) > 3600) ? (Math.round((this.item.deadTime - parseInt(this.thisnowtime)) / 3600) + 'h') : ((this.item.deadTime - parseInt(this.thisnowtime)) > 60) ? (Math.round((this.item.deadTime - parseInt(this.thisnowtime)) / 60) + 'm') : ((this.item.deadTime - parseInt(this.thisnowtime)) + 's'),
            thePair: ((findIndexFromValue(pairNames, 'pairCode', this.item.pair)) < 0) ? this.item.pair : pairNames[(findIndexFromValue(pairNames, 'pairCode', this.item.pair))].pairName,
        }
    },
    beforeCreate: function() {
        var refs = clApp.$refs,
            openOrders = refs.openorders;
        if (typeof openOrders != 'undefined') {
            for (var i = 0; i < openOrders.length; i++) {
                openOrders[i].$el.classList.remove('firstEl', 'newAdded');
            }
            circleProgDrawing = false;
            $('.orderResProg canvas').fadeOut(0);
        }
    },
    created: function() {
        var refs = clApp.$refs,
            openOrders = refs.openorders;
        if (typeof openOrders != 'undefined') {
            if (typeof openOrders[0] != 'undefined') {
                openOrders[0].$el.classList.add('firstEl');
                setTimeout(function() {
                    openOrders[0].$el.classList.add('newAdded');
                    circleProgDrawing = true;
                }, animateDelay);
                setTimeout(function() {
                    $('.orderResProg canvas').fadeIn(0.2);
                }, animateDelayPlus);
            }
        }
        // calculate the order progress width
        var tempRemained = parseInt(this.item.deadTime) - parseInt(this.thisnowtime);
        if (tempRemained > 0) {
            this.closing = false;
        }
        //		let cId = 'C12' + this.item.orderID;
        //		console.log('created: ', cId);
    },
    updated: function() {
        circleProgDrawing = true;
    },
    destroyed: function() {
        let cId = 'C12' + this.item.orderID;
        popCircleProgressArray(cId);
        //		console.log('destroyed: ', cId, circleProgressArray);
    },
    watch: {
        thisnowtime: function() {
            for (let i = 0; i < mainCharts.length; i++) {
                let wrapID = mainCharts[i];

                if ((this.item.pair.replace('XBT', 'BTC') === window[wrapID].exchangeName) || (this.item.pair.replace('XBT', 'BTC') === window[wrapID].Exchange.split(':')[0].replace('/', '-')) || (this.item.pair === window[wrapID].selectedAsset)) {
                    if (parseFloat(this.thisnowprice) > parseFloat(this.item.openPrice)) {
                        if (this.item.orderType === 'buy') {
                            this.profitType = 'Profit';
                            this.profit = parseFloat(parseFloat(this.item.amount) + (parseFloat(this.item.amount) * parseFloat(this.item.payOut) / 100)).toFixed(2);
                        } else {
                            this.profitType = 'damage';
                            this.profit = 0;
                        }
                    } else if (parseFloat(this.thisnowprice) === parseFloat(this.item.openPrice)) {
                        this.profitType = '';
                        this.profit = parseFloat(parseFloat(this.item.amount) * parseFloat(this.item.payOut) / 100).toFixed(2);
                    } else {
                        if (this.item.orderType === 'buy') {
                            this.profitType = 'damage';
                            this.profit = 0;
                        } else {
                            this.profitType = 'Profit';
                            this.profit = parseFloat(parseFloat(this.item.amount) + (parseFloat(this.item.amount) * parseFloat(this.item.payOut) / 100)).toFixed(2);
                        }
                    }
                } else {
                    this.profitType = '';
                    this.profit = '--';
                }

                if (moment(Now).diff(window[wrapID].momentAgo, 's') >= 0) {
                    // the order left time
                    this.leftPeriod = ((this.item.deadTime - parseInt(this.thisnowtime)) > 86400) ? (Math.round((this.item.deadTime - parseInt(this.thisnowtime)) / 86400) + 'd') : ((this.item.deadTime - parseInt(this.thisnowtime)) > 3600) ? (Math.round((this.item.deadTime - parseInt(this.thisnowtime)) / 3600) + 'h') : ((this.item.deadTime - parseInt(this.thisnowtime)) > 60) ? (Math.round((this.item.deadTime - parseInt(this.thisnowtime)) / 60) + 'm') : ((this.item.deadTime - parseInt(this.thisnowtime)) > 0) ? ((this.item.deadTime - parseInt(this.thisnowtime)) + 's') : 0;
                    // calculate the order progress width
                    if (this.item.reCloseDead === undefined || this.item.reCloseDead === null) {
                        var tempAllTime = parseInt(this.item.deadTime) - parseInt(this.item.openTime),
                            tempRemained = parseInt(this.item.deadTime) - parseInt(this.thisnowtime);
                        if (tempRemained > 0) {
                            this.closing = false;
                            this.styleWidth.width = parseInt((1 - ((tempAllTime - tempRemained) / tempAllTime)) * 100) + '%';
                            this.styleWidth.transition = '0.3s';
                        } else {
                            this.styleWidth.width = 0;
                            this.styleWidth.transition = '0';
                            if (this.item.result !== 'isClosing') {
                                this.item.result = 'isClosing';
                                this.closing = true;
                                let orderDetForSend = [this.item.orderID, this.item.accType, this.item.deadTime, this.item.pairCode];
                                setTimeout(function() {
                                    checkOrders(orderDetForSend[0], orderDetForSend[1], orderDetForSend[2], orderDetForSend[3]);
                                }, 2000);
                            }
                        }
                    } else {
                        let tempRemained = parseInt(this.item.reCloseDead) - parseInt(this.thisnowtime);
                        if (tempRemained <= 0) {
                            this.styleWidth.width = 0;
                            this.styleWidth.transition = '0';
                            if (this.item.result !== 'isClosing') {
                                this.item.result = 'isClosing';
                                this.closing = true;
                                let orderDetForSend = {
                                    orderID: this.item.orderID,
                                    accType: this.item.accType,
                                    deadTime: this.item.deadTime,
                                    pair: this.item.pairCode
                                };
                                reClosedOrders.push(orderDetForSend);
                                setTimeout(function() {
                                    checkOrders(orderDetForSend.orderID, orderDetForSend.accType, orderDetForSend.deadTime, orderDetForSend.pair);
                                }, 100);
                            }
                        }
                    }
                }
            }
        },
        item: function() {
            this.timeDate = moment.unix(this.item.openTime).format('MMM DD');
            this.timeHours = moment.unix(this.item.openTime).format('HH:mm:ss');
            this.orderType = (this.item.orderType === 'buy') ? 'Call' : 'Put';
            // the order left time
            this.leftPeriod = ((this.item.deadTime - parseInt(this.thisnowtime)) > 86400) ? (Math.round((this.item.deadTime - parseInt(this.thisnowtime)) / 86400) + 'd') : ((this.item.deadTime - parseInt(this.thisnowtime)) > 3600) ? (Math.round((this.item.deadTime - parseInt(this.thisnowtime)) / 3600) + 'h') : ((this.item.deadTime - parseInt(this.thisnowtime)) > 60) ? (Math.round((this.item.deadTime - parseInt(this.thisnowtime)) / 60) + 'm') : ((this.item.deadTime - parseInt(this.thisnowtime)) > 0) ? ((this.item.deadTime - parseInt(this.thisnowtime)) + 's') : 0;
            this.tPeriod = ((this.item.deadTime - this.item.openTime) > 86400) ? (Math.round((this.item.deadTime - this.item.openTime) / 86400) + 'd') : ((this.item.deadTime - this.item.openTime) > 3600) ? (Math.round((this.item.deadTime - this.item.openTime) / 3600) + 'h') : ((this.item.deadTime - this.item.openTime) > 60) ? (Math.round((this.item.deadTime - this.item.openTime) / 60) + 'm') : ((this.item.deadTime - this.item.openTime) + 's');
            var thisIndex = findIndexFromValue(pairNames, 'pairCode', this.item.pair);
            this.thePair = (thisIndex < 0) ? this.item.pair : pairNames[thisIndex].pairName;
            this.amount = parseFloat(this.item.amount).toFixed(2);

            var tempAllTime = parseInt(this.item.deadTime) - parseInt(this.item.openTime),
                tempRemained = parseInt(this.item.deadTime) - parseInt(this.thisnowtime);
            if (tempRemained >= 0) {
                this.styleWidth.width = parseInt((1 - ((tempAllTime - tempRemained) / tempAllTime)) * 100) + '%';
            } else {
                this.styleWidth.width = 0;
            }
            this.styleWidth.transition = '0s';
            let cId = 'C12' + this.item.orderID;
            pushCircleProgressArray(cId);
        }
    },
    methods: {
        closeTheOrder: function() {
            if (accType === 'contest') {
                clApp.sellOrderBool = true;
                clApp.sellOrderLB = {
                    pair: this.item.pair,
                    pairCode: this.item.pairCode,
                    type: this.item.accType,
                    amount: this.item.amount,
                    payOut: this.item.payOut,
                    IdCode: this.item.IdCode,
                    orderType: (this.item.orderType === 'buy') ? 'Call' : 'Put',
                    openTime: moment(parseInt(this.item.openTime) * 1000).format('MMM DD, YYYY - H:mm:ss'),
                    openTimeF: this.item.openTime,
                    deadTimeF: this.item.deadTime,
                    deadTime: moment(parseInt(this.item.deadTime) * 1000).format('MMM DD, YYYY - H:mm:ss'),
                    openPrice: this.item.openPrice,
                    closePrice: 'Reciving',
                    profit: 'Calculating',
                    profitType: '',
                    duration: ((this.item.deadTime - parseInt(this.item.openTime)) >= 86400) ? (Math.round((this.item.deadTime - parseInt(this.item.openTime)) / 86400) + ' days') : ((this.item.deadTime - parseInt(this.item.openTime)) >= 3600) ? (Math.round((this.item.deadTime - parseInt(this.item.openTime)) / 3600) + ' hours') : ((this.item.deadTime - parseInt(this.item.openTime)) >= 60) ? (Math.round((this.item.deadTime - parseInt(this.item.openTime)) / 60) + ' minutes') : ((this.item.deadTime - parseInt(this.item.openTime)) + ' seconds')
                };
                clApp.sellOrderClose = [this.item.orderID, this.item.accType, this.item.deadTime, this.item.pairCode];
            }
        }
    },
    template: `<li :class="['isClosing']" :data-id="item.orderID" :data-acctype="item.accType" :data-opentime="item.openTime" :data-deadtime="item.deadTime" :data-openprice="item.openPrice" :data-closeprice="item.closePrice"><div class="divIn">
					<div :class="[ (closing === true)? 'isClosingInner': '', (accType === 'contest')? 'contestClosing': '', 'Closing']" v-on:click="closeTheOrder()"></div>
					<div class="Top">
						<span class="date center">{{ timeDate }} - {{ timeHours }}</span>
						<span class="clock right">{{ tPeriod }}</span>
						<span class="pair left">
							<img v-if="(item.orderType === 'buy')" src="/front-files/media/img/traderoom/trade/arrow-call-colorful.svg" class="orTpIcon" height="18">
							<img v-else src="/front-files/media/img/traderoom/trade/arrow-put-colorful.svg" class="orTpIcon" height="18">
							<span>[{{ thePair.replace('XBT', 'BTC') }}]</span>
						</span>
					</div>
					<div class="Bottom">
						<div class="orderResProg">
							<span class="date center">{{ leftPeriod }}</span>
							<canvas width="38" height="38" class="circleProgress"></canvas>
						</div>
						<div class="left">
							<span class="disBlock">Amount</span>
							<span class="traded"><span class="goldMon">$</span> {{ amount }}</span>
						</div>
						<div class="center">
							<span class="disBlock">Payback</span>
							<span :class="[ profitType, 'result']">$ {{ profit }}</span>
						</div>
						<div class="right">
							<span class="disBlock">Option</span>
							<span :class="[ (orderType == 'Call')? 'Profit' : 'damage', 'type']">{{ orderType }}</span>
						</div>
					</div>

				</div></li>`
});

Vue.component('close-orders', {
    props: {
        'item': Object,
        'index': Number,
    },
    data: function() {
        return {
            profit: (parseFloat(this.item.profit) > 0) ? parseFloat(this.item.profit).toFixed(2) : this.item.profit,
            firstEl: '',
            timeDate: moment.unix(this.item.openTime).format('MMM DD'),
            timeHours: moment.unix(this.item.openTime).format('HH:mm:ss'),
            amount: parseFloat(this.item.amount).toFixed(2),
            itemResult: this.item.result,
            orderType: (this.item.orderType === 'buy') ? 'Call' : 'Put',
            profitType: (this.item.result === 'profit') ? 'Profit' : (this.item.result === 'loss') ? 'damage' : (this.item.result === 'selling option' && this.item.sellingResult === 'profit') ? 'Profit' : (this.item.result === 'selling option' && this.item.sellingResult === 'loss') ? 'damage' : '',
            thePair: ((findIndexFromValue(pairNames, 'pairCode', this.item.pair)) < 0) ? this.item.pair : pairNames[(findIndexFromValue(pairNames, 'pairCode', this.item.pair))].pairName,
        }
    },
    beforeCreate: function() {
        var refs = clApp.$refs,
            closeOrders = refs.closeorders;
        if (typeof closeOrders != 'undefined') {
            for (var i = 0; i < closeOrders.length; i++) {
                closeOrders[i].$el.classList.remove('newAdded');
            }
        }
    },
    created: function() {
        var refs = clApp.$refs,
            closeOrders = refs.closeorders;
        if (typeof closeOrders != 'undefined') {
            if (typeof closeOrders[0] != 'undefined') {
                setTimeout(function() {
                    closeOrders[0].$el.classList.add('newAdded');
                }, animateDelay);
            }
        }
    },
    watch: {
        item: function() {
            this.profit = parseFloat(this.item.profit);
            this.profit = (this.profit > 0) ? (this.profit).toFixed(2) : this.profit;
            this.timeDate = moment.unix(this.item.openTime).format('MMM DD');
            this.timeHours = moment.unix(this.item.openTime).format('HH:mm:ss');
            this.itemResult = this.item.result;
            this.profitType = (this.item.result === 'profit') ? 'Profit' : (this.item.result === 'loss') ? 'damage' : (this.item.result === 'selling option' && this.item.sellingResult === 'profit') ? 'Profit' : (this.item.result === 'selling option' && this.item.sellingResult === 'loss') ? 'damage' : '';
            this.orderType = (this.item.orderType === 'buy') ? 'Call' : 'Put';
            var thisIndex = findIndexFromValue(pairNames, 'pairCode', this.item.pair);
            this.thePair = (thisIndex < 0) ? this.item.pair : pairNames[thisIndex].pairName;
            this.amount = parseFloat(this.item.amount).toFixed(2);
            this.firstEl = (this.index === 0) ? 'firstEl' : '';
            var refs = clApp.$refs,
                closeOrders = refs.closeorders;
            if (typeof closeOrders != 'undefined') {
                if (typeof closeOrders[0] != 'undefined') {
                    setTimeout(function() {
                        closeOrders[0].$el.classList.add('newAdded');
                    }, animateDelay);
                }
            }
        }
    },
    methods: {
        closeOrderClick: function(e) {
            clApp.closeOrderBool = true;
            clApp.closeOrderLB.pair = this.thePair;
            clApp.closeOrderLB.type = this.orderType;
            clApp.closeOrderLB.profit = (parseFloat(this.profit) > 0) ? parseFloat(this.profit).toFixed(2) : this.profit;
            clApp.closeOrderLB.amount = this.amount;
            clApp.closeOrderLB.openTime = moment(parseInt(this.item.openTime) * 1000).format('MMM DD, YYYY - H:mm:ss');
            clApp.closeOrderLB.deadTime = (this.item.result === 'selling option') ? moment(parseInt(this.item.sellingAt) * 1000).format('MMM DD, YYYY - H:mm:ss') : moment(parseInt(this.item.deadTime) * 1000).format('MMM DD, YYYY - H:mm:ss');
            clApp.closeOrderLB.openPrice = this.item.openPrice;
            clApp.closeOrderLB.closePrice = this.item.closePrice;
            clApp.closeOrderLB.profitType = (this.item.result === 'profit') ? 'profitH' : (this.item.result === 'loss') ? 'lossH' : (this.item.result === 'selling option' && this.item.sellingResult === 'profit') ? 'profitH' : (this.item.result === 'selling option' && this.item.sellingResult === 'loss') ? 'lossH' : '';
            clApp.closeOrderLB.duration = ((this.item.deadTime - parseInt(this.item.openTime)) >= 86400) ? (Math.round((this.item.deadTime - parseInt(this.item.openTime)) / 86400) + ' days') : ((this.item.deadTime - parseInt(this.item.openTime)) >= 3600) ? (Math.round((this.item.deadTime - parseInt(this.item.openTime)) / 3600) + ' hours') : ((this.item.deadTime - parseInt(this.item.openTime)) >= 60) ? (Math.round((this.item.deadTime - parseInt(this.item.openTime)) / 60) + ' minutes') : ((this.item.deadTime - parseInt(this.item.openTime)) + ' seconds');
            clApp.closeOrderLB.accType = this.item.accType;
            clApp.closeOrderLB.orderID = this.item.orderID;
            clApp.closeOrderLB.IdCode = this.item.IdCode;
        }
    },
    template: `<li :class="[ firstEl, 'isClosing']" :data-id="item.orderID" :data-opentime="item.openTime" :data-deadtime="item.deadTime" :data-openprice="item.openPrice" :data-closeprice="item.closePrice" v-on:click="closeOrderClick()"><div class="divIn">
					<div class="Top">
						<span class="date center">{{ timeDate }}</span>
						<span class="clock right">{{ timeHours }}</span>
						<span class="pair left">
							<img v-if="(item.orderType === 'buy')" src="/front-files/media/img/traderoom/trade/arrow-call-colorful.svg" class="orTpIcon" height="18">
							<img v-else src="/front-files/media/img/traderoom/trade/arrow-put-colorful.svg" class="orTpIcon" height="18">
							<span>[{{ thePair.replace('XBT', 'BTC') }}]</span>
						</span>
					</div>
					<div class="Bottom">
						<div class="orderResProg ">
							<span :class="[ profitType, 'result', (itemResult === 'selling option')? 'material-icons' : '']" :title="(itemResult === 'selling option') ? ((profitType === 'Profit')? 'Result: Win' : (profitType === 'damage')? 'Result: Loss' : 'Result: Draw') : ''">{{ (itemResult === 'selling option')? 'title' : (profitType === 'Profit')? 'Win' : (profitType === 'damage')? 'Loss' : 'Draw' }}</span>
						</div>
						<div class="left">
							<span class="disBlock">Amount</span>
							<span class="traded"><span class="goldMon">$</span> {{ amount }}</span>
						</div>
						<div class="center">
							<span class="disBlock">Payback</span>
							<span class="result"><span class="goldMon">$</span> {{ profit }}</span>
						</div>
						<div class="right">
							<span class="disBlock">Option</span>
							<span :class="[ (orderType == 'Call')? 'Profit' : 'damage', 'type']">{{ orderType }}</span>
						</div>
					</div>
				</div></li>`
});

Vue.component('top-trader', {
    props: {
        'item': Object,
        'index': Number
    },
    data: function() {
        return {
            date: moment(parseFloat(this.item.time) * 1000).format('DD MMM'),
            time: moment(parseFloat(this.item.time) * 1000).format('HH:mm:ss'),
            typeClass: (this.item.type == 'call') ? 'Profit' : 'damage'
        }
    },
    watch: {
        item: function() {
            this.date = moment(parseFloat(this.item.time) * 1000).format('DD MMM');
            this.time = moment(parseFloat(this.item.time) * 1000).format('HH:mm:ss');
            this.typeClass = (this.item.type == 'call') ? 'Profit' : 'damage';
        }
    },
    template: `<li><div class="divIn">
					<div class="TopT clearfix">
						<span class="avatar left">
							<img :src="item.avatar" alt="avatar">
						</span>
						<span class="userName right">{{ item.username }}</span>
					</div>
					<div class="Top clearfix">
						<span class="pair left">{{ item.pair }}</span>
						<span class="date center">{{ date }}</span>
						<span class="clock right">{{ time }}</span>
					</div>
					<div class="Bottom clearfix">
						<div class="left">
							<span class="disBlock">Trade Size</span>
							<span class="traded">$ {{ item.amount }}</span>
						</div>
						<div class="center">
							<span class="disBlock">Profit</span>
							<span class="result Profit">$ {{ item.profit }}</span>
						</div>
						<div class="right">
							<span class="disBlock">Option</span>
							<span :class="[typeClass, 'type']">{{ item.type }}</span>
						</div>
					</div>
				</div></li>`
});

Vue.component('contest-rank', {
    props: {
        'item': Object,
        'index': Number
    },
    data: function() {
        return {
            theIndex: this.index + 1
        }
    },
    watch: {
        item: function() {
            this.theIndex = this.index + 1
        }
    },
    template: `<li class="animate3D"><div class="divIn">
					<span class="No">{{ theIndex }}</span>
					<div class="NP">
						<span class="name">{{ item.memberName }}</span>
						<span class="profit">{{ item.balance }}</span>
					</div>
					<span class="country">
						<img :src="item.avatar" alt="country" width="30" height="30">
					</span>
				</div></li>`
});

Vue.component('trade-chart', {
    props: {
        'item': Object,
        'index': Number
    },
    data: function() {
        return {
            thisExchangeName: '',
            thisExchangePercent: '',
            speedednessAlBool: $('input[name="contestType"]')[0].value == 'Speeded'
        }
    },
    mounted: function() {
        for (let i = 0; i < clApp.tradeCharts.length; i++) {
            let wrapID = clApp.tradeCharts[i].id;

            defineNewChart(wrapID);

            window[wrapID].chart.querySelector('.mousePos').addEventListener("wheel", function(e) {
                if (e.deltaY > 0) {
                    window[wrapID].chart.querySelector('.Arrows .zoomOut').click();
                } else {
                    if (window[wrapID].timeInterval > 50 && window[wrapID].clickAllow) {
                        window[wrapID].chart.querySelector('.Arrows .zoomIn').click();
                    }
                }
            });
            var mouseLRUnit = parseInt(getTheStyle(window[wrapID].chart, 'width')) / 60;
            if (isThisMobile) {
                window[wrapID].chart.querySelector('.mousePos').mobileTouch(wrapID, parseInt(mouseLRUnit));
            } else {
                window[wrapID].chart.querySelector('.mousePos').mouseTouch(wrapID, parseInt(mouseLRUnit / 2));
            }
            window[wrapID].mainBtns.seniorDraggable({
                handle: window[wrapID].chart.querySelector('.mainBtns .handler'),
                wrapper: window[wrapID].chart,
                onUpdate: function() {
                    clApp.clickTBtnCondition = false;
                },
                onComplete: function(O) {
                    setCookie('dragged', 'true');
                    setCookie('uiPosX', O.X);
                    setCookie('uiPosY', O.Y);
                    setTimeout(function() {
                        clApp.clickTBtnCondition = true;
                    }, 100);
                }
            });

            let thIndx = ((findIndexFromValue(pairNames, 'pairCode', clApp.preSelectedPair)) >= 0) ? (findIndexFromValue(pairNames, 'pairCode', clApp.preSelectedPair)) : (findIndexFromValue(pairNames, 'pairName', clApp.preSelectedPair));
            if ((pairNames.length > 0) && (thIndx >= 0)) {
                this.thisExchangeName = pairNames[thIndx].pairName;
                this.thisExchangePercent = pairNames[thIndx].percent;
            }
            setTimeout(function() {
                clApp.AnalysisToolsArray.map(function(el, i) {
                    if (el.type === 'text' && el.pairName == clApp.selectedPair[0]) {
                        let srt2 = el.theID;
                        let srtVal = el.caption;
                        let txtToolIDCounterTemp = parseInt(srt2.split("txtTool").pop()) + 1;
                        txtToolIDCounter = (txtToolIDCounterTemp > txtToolIDCounter) ? txtToolIDCounterTemp : txtToolIDCounter;
                        var txtTool = document.createElement("div");
                        txtTool.setAttribute('class', 'toolsTxt');
                        txtTool.setAttribute('id', el.theID);
                        txtTool.html('<input class="inner" maxlength="22" placeholder="Write some thing here" value="' + srtVal + '">');

                        $('#' + wrapID).append(txtTool);
                        txtTool.addEventListener('keyup', function(e) {
                            let theVal = e.target.value;
                            let theEl = e.target.parentNode.getAttribute('id');
                            let index = -1;
                            clApp.AnalysisToolsArray.map(function(element, i) {
                                if (theEl === element.theID) index = i;
                            });
                            clApp.AnalysisToolsArray[index].caption = theVal;
                            setCookie('AnalysisToolsArray', JSON.stringify(clApp.AnalysisToolsArray), 2);
                        });
                    }
                });
            }, 3000);
        }
    },
    watch: {
        item: function() {
            let wrapID = this.item.id;

            let thIndx = ((findIndexFromValue(pairNames, 'pairCode', clApp.preSelectedPair)) >= 0) ? (findIndexFromValue(pairNames, 'pairCode', clApp.preSelectedPair)) : (findIndexFromValue(pairNames, 'pairName', clApp.preSelectedPair));
            if (thIndx >= 0) {
                this.thisExchangeName = pairNames[thIndx].pairName;
                this.thisExchangePercent = pairNames[thIndx].percent;
            }
            setTimeout(function() {

                defineNewChart(wrapID);

                if (window.innerWidth <= 991) {
                    resizeChart(wrapID, 0);
                    makeHandlePos(wrapID, -1);
                }

                window[wrapID].chart.querySelector('.mousePos').addEventListener("wheel", function(e) {
                    if (e.deltaY > 0) {
                        window[wrapID].chart.querySelector('.Arrows .zoomOut').click();
                    } else {
                        if (window[wrapID].timeInterval > 50 && window[wrapID].clickAllow) {
                            window[wrapID].chart.querySelector('.Arrows .zoomIn').click();
                        }
                    }
                });
                var mouseLRUnit = parseInt(getTheStyle(window[wrapID].chart, 'width')) / 60;
                if (isThisMobile) {
                    window[wrapID].chart.querySelector('.mousePos').mobileTouch(wrapID, parseInt(mouseLRUnit));
                } else {
                    window[wrapID].chart.querySelector('.mousePos').mouseTouch(wrapID, parseInt(mouseLRUnit / 2));
                }
                window[wrapID].mainBtns.seniorDraggable({
                    handle: window[wrapID].chart.querySelector('.mainBtns .handler'),
                    wrapper: window[wrapID].chart,
                    onUpdate: function() {
                        clApp.clickTBtnCondition = false;
                    },
                    onComplete: function(O) {
                        setCookie('dragged', 'true');
                        setCookie('uiPosX', O.X);
                        setCookie('uiPosY', O.Y);
                        setTimeout(function() {
                            clApp.clickTBtnCondition = true;
                        }, 100);
                    }
                });
            }, 200);

            // ----------- all analysis text tolls -------------
            $('.toolsTxt').map(function(el, i) {
                el.remove();
            });
            setTimeout(function() {
                clApp.AnalysisToolsArray.map(function(el, i) {
                    if (el.type === 'text' && el.pairName == clApp.selectedPair[0]) {
                        let srt2 = el.theID;
                        let srtVal = el.caption;
                        let txtToolIDCounterTemp = parseInt(srt2.split("txtTool").pop()) + 1;
                        txtToolIDCounter = (txtToolIDCounterTemp > txtToolIDCounter) ? txtToolIDCounterTemp : txtToolIDCounter;
                        var txtTool = document.createElement("div");
                        txtTool.setAttribute('class', 'toolsTxt');
                        txtTool.setAttribute('id', el.theID);
                        txtTool.html('<input class="inner" maxlength="22" placeholder="Write some thing here" value="' + srtVal + '">');

                        $('#' + wrapID).append(txtTool);
                        txtTool.addEventListener('keyup', function(e) {
                            let theVal = e.target.value;
                            let theEl = e.target.parentNode.getAttribute('id');
                            let index = -1;
                            clApp.AnalysisToolsArray.map(function(element, i) {
                                if (theEl === element.theID) index = i;
                            });
                            clApp.AnalysisToolsArray[index].caption = theVal;
                            setCookie('AnalysisToolsArray', JSON.stringify(clApp.AnalysisToolsArray), 2);
                        });
                    }
                });
            }, 3000);
        }
    },
    methods: {
        speedednessAlClick: function(e) {
            if (e) e.preventDefault();
            if (window.innerWidth >= 992) {
                $('.mainSide li #topContests')[0].click();
            } else {
                $('.footerBtnSMob .historyInTouch')[0].click();
                setTimeout(() => {
                    $('.mobileRightHam .mobileHamUl #topContests')[0].click();
                }, 300);
            }
        },
    },
    template: `<div :id="item.id" class="chart">
					<div class="beforeOut">
						<div class="before"></div>
						<div class="before2"></div>
					</div>
					<canvas width="1000" height="600" class="bcCanvas"></canvas>
					<canvas width="1000" height="600" class="chart1"></canvas>
					<canvas width="1000" height="600" class="xAxes"></canvas>
					<canvas width="1000" height="600" class="yAxes"></canvas>
					<canvas width="1000" height="600" class="lineInChart"></canvas>
					<canvas width="1000" height="600" class="currChart"></canvas>
					<canvas width="1000" height="600" class="toolsCnv"></canvas>
					<transition name="fade">
						<div v-if="clApp.showBackgroundLoding" v-bind:style="{ width: clApp.widthBackgroundLoding + 'px', left: clApp.leftBackgroundLoding + 'px' }" class="backgroundLoding">
							<div class="backgroundLodingInner">
								<div class="isLoadingAnimateO">
									<div class="isLoadingAnimate assetBg">
										<span class="ripple assetBg"></span>
										<span class="ripple assetBg"></span>
										<span class="ripple assetBg"></span>
									</div>
								</div>
								<span :class="[(clApp.showInnerLoding)? 'active' : '', 'Txt']">Is Loading ...</span>
							</div>
						</div>
					</transition>
					<canvas width="1000" height="600" class="mousePos" v-on:mousemove="clApp.mousePosMouseMove($event, item.id)" v-on:mouseout="clApp.mousePosMouseOut(item.id)"></canvas>
					<div :class="['Arrows', clApp.expandSide? 'expandedSidebar': '']">
						<button class="goLeft" v-on:click="clApp.goLeftClick(item.id)"></button>
						<button class="zoomOut" v-on:click="clApp.zoomOutClick(item.id)"></button>
						<button class="focusOn" v-on:click="clApp.focusOnClick(item.id)"></button>
						<button class="zoomIn" v-on:click="clApp.zoomInClick(item.id)"></button>
						<button class="goRight" v-on:click="clApp.goRightClick(item.id)"></button>
					</div>
					<div class="currenciesWrap" v-on:click="clApp.pairsToggleAction()">
						<span class="currenciesName currPairName"></span>
						<span class="plusIcnCurr icon-plus9"></span>
					</div>
					<div class="chartsBx">
						<button class="pBtn fullBtnS" v-on:click="clApp.fullScreen" style="padding: 4px 5px; font-size: 14px;">
							<i v-if="!clApp.fullScreenMode" class="icon-maximize2"></i>
							<i v-if="clApp.fullScreenMode" class="icon-minimize"></i>
						</button>
						<button class="pBtn" v-on:click="clApp.showAnalysisToolsFunc(item.id)" style="padding: 4px 5px; font-size: 14px;" title="Analysis Tools">
							<i class="icon-pencil3"></i>
						</button>
						<button :class="[(clApp.chartType == 'Area')? 'active' : '', 'areaChart', 'pBtn']" v-on:click="clApp.chartToArea(item.id)" title="Area Chart">
							<img class="icn1" src="/front-files/media/img/icons/traderoom/smallccc/Area.png">
							<img class="icn2" src="/front-files/media/img/icons/traderoom/small333/Area.png">
						</button>
						<button :class="[(clApp.chartType == 'Line')? 'active' : '', 'areaChart', 'pBtn']" v-on:click="clApp.chartToLine(item.id)" title="Line Chart">
							<img class="icn1" src="/front-files/media/img/icons/traderoom/smallccc/Line.png">
							<img class="icn2" src="/front-files/media/img/icons/traderoom/small333/Line.png">
						</button>
						<button :class="[(clApp.chartType == 'CandleSticks')? 'active' : '', 'CandleChart', 'pBtn']" v-on:click="clApp.chartToCandle(item.id)" title="CandleStick Chart">
							<img class="icn1" src="/front-files/media/img/icons/traderoom/smallccc/candlesticks.png">
							<img class="icn2" src="/front-files/media/img/icons/traderoom/small333/candlesticks.png">
						</button>
						<button :class="[(clApp.chartType == 'Bars')? 'active' : '', 'CandleChart', 'pBtn']" v-on:click="clApp.chartToBars(item.id)" title="Bar Chart">
							<img class="icn1" src="/front-files/media/img/icons/traderoom/smallccc/Bars.png">
							<img class="icn2" src="/front-files/media/img/icons/traderoom/small333/Bars.png">
						</button>
						<transition name="fade">
							<button :class="[(clApp.chartType == 'Area' || clApp.chartType == 'Line')?'disable':'','changePeriodTime','pBtn','Time']" v-on:click="clApp.showPeriodTime()" title="Time Interval">
								<i class="icon-access_time"></i>
								<span>{{ (clApp.periodTime >= 60)? (clApp.periodTime/60) : clApp.periodTime }}{{(clApp.periodTime >= 60)? 'm' : 's'}}</span>
							</button>
						</transition>
						<transition name="scaleT">
							<div class="chartsBxInner" v-if="clApp.showPeriodTimeBool">
								<button :class="[(clApp.periodTime == 5)?'active':'', 'areaChart', 'pBtn']" v-on:click="clApp.changePeriodTime(item.id, 5)" title="Time Interval: 5s">5s</button>
								<button :class="[(clApp.periodTime == 10)?'active':'', 'areaChart', 'pBtn']" v-on:click="clApp.changePeriodTime(item.id, 10)" title="Time Interval: 10s">10s</button>
								<button :class="[(clApp.periodTime == 30)?'active':'', 'areaChart', 'pBtn']" v-on:click="clApp.changePeriodTime(item.id, 30)" title="Time Interval: 30s">30s</button>
								<button :class="[(clApp.periodTime == 60)?'active':'', 'areaChart', 'pBtn']" v-on:click="clApp.changePeriodTime(item.id, 60)" title="Time Interval: 1 minute">1m</button>
							</div>
						</transition>
					</div>

                    <transition name="fade">
                        <div class="speedednessAlert" v-if="speedednessAlBool && clApp.speededEliminationRun" v-on:click="speedednessAlClick()">
                            <i class="icon-info_outline Icon"></i>
                            <p>Time to elimination: {{clApp.speedednessTime.H}}h: {{clApp.speedednessTime.M}}m: {{clApp.speedednessTime.S}}s</p>
                            <i class="close icon-close3" v-on:click="speedednessAlBool = false"></i>
                        </div>
                    </transition>

					<div id="mainBtns" v-bind:class="[clApp.changeTBtnCondition? 'changeTBtnCondition': '', clApp.tooltip1Time? 'tooltip1TimeBtns': '', 'mainBtns']">
						<button class="Sell" v-on:click="clApp.sellClick" v-on:mouseenter="clApp.orderBtnEnter(item.id, 'sell')" v-on:mouseleave="clApp.orderBtnLeave(item.id, 'sell')">
							<span class="Text">Put</span>
							<span class="Txt">Sell</span>
							<img class="icnAr" src="/front-files/media/img/traderoom/trade/arrow-put.svg" width="26" height="26">
						</button>
						<button class="Buy" v-on:click="clApp.buyClick" v-on:mouseenter="clApp.orderBtnEnter(item.id, 'buy')" v-on:mouseleave="clApp.orderBtnLeave(item.id, 'buy')">
							<span class="Text">Call</span>
							<span class="Txt">Buy</span>
							<img class="icnAr" src="/front-files/media/img/traderoom/trade/arrow-call.svg" width="26" height="26">
						</button>
						<span class="handler" v-on:click="clApp.changeTradeBtn">
		                    <span class="inner"></span>
		                    <span v-bind:class="['rotateIcon', 'icon-reload3', clApp.tooltip1Time? 'showRBtn':'']"></span>
		                </span>
						<span class="canNotClick"></span>
						<transition name="fade">
							<span class="tooltip1Time" v-if="clApp.tooltip1Time">
								<span class="CloseTooltip1Time icon-close2" v-if="clApp.tooltip1Time" v-on:click="clApp.CloseTooltip"></span>
								<span class="Txt">Click <span class="icon-reload3 Icon"></span> to change or drag the buttons.</span>
							</span>
						</transition>
					</div>
					<span class="bgLeft"></span>
					<transition name="fade">
						<div class="loaderBg" id="changingPairLoader" v-if="clApp.changingPairLoader">
							<div class="Inner">
								<p class="Text">{{ thisExchangeName }}</p>
								<p class="Text2">{{ thisExchangePercent }}</p>
				                <p class="Text">Receiving data from bank</p>
				                <div class="loading-bar">
				                    <div class="loading-dash"></div>
				                    <div class="loading-dash"></div>
				                    <div class="loading-dash"></div>
				                </div>
				            </div>
						</div>
					</transition>
				</div>`
});

var clApp = new Vue({
    el: '#clApp',
    data: {
        balance: 0,
        xMainBalance: document.getElementById('xMainBalance').value,
        rechargeRotate: false,
        openMenu: false,
        fullScreenMode: false,
        openOrder: [],
        closeOrder: [],
        topTraders: [],
        contestRank: [],
        tradeCharts: [],
        chartWrapId: 'chart',
        chartWrapCounter: 1,
        NowTime: 0,
        NowPrice: 0,
        chartType: 'CandleSticks', //chartType : 'Area', 'Line', 'CandleSticks', 'Bars'
        refreshingResult: '',
        refreshContestsRankCount: 0,
        subAccountCondition: false,
        rechargeHover: false,
        pairsToggle: false,
        settingsToggleBool: false,
        periodTime: 5,
        periodTimeHandled: 5,
        showPeriodTimeBool: false,
        balanceInfoWall: false,
        balanceInfoLoading: false,
        receivingBankLoader: true,
        loadingChart: true,
        changingPairLoader: false,
        changePairAllow: true,
        selectedPair: [$('[name="selectedPair"]')[0].getAttribute('value')],
        //		selectedPair: ['EUR/USD:AFX'],
        preSelectedPair: '',
        closeOrderBool: false,
        closeOrderLB: {
            pair: '',
            type: '',
            profit: '',
            amount: '',
            openTime: '',
            deadTime: '',
            openPrice: '',
            closePrice: '',
            profitType: '',
            duration: '',
        },
        sellOrderBool: false,
        sellOrderClose: false,
        sellOrderAllow: false,
        sellOrderLB: {
            pair: '',
            pairCode: '',
            type: '',
            profit: '',
            amount: '',
            openTime: '',
            openTimeF: '',
            deadTime: '',
            deadTimeF: '',
            openPrice: '',
            closePrice: '',
            profitType: '',
            IdCode: '',
            duration: '',
            openSellingTime: 0,
            closeSellingTime: 0,
        },
        sideTradeHistory: false,
        sideOddsMob: false,
        contestResult: false,
        successfulTraders: false,
        suggestIdea: false,
        AlertOk: false,
        AlertNOk: false,
        AlertOkStr: '',
        AlertNOkStr: '',
        showSettingsMob: false,
        //		Start ------ move to new version ---------
        activatedOdds: 0,
        showActivatedOdds: 0,
        chanceAgainOdds: {
            condition: 0,
            text: ''
        },
        showFirstSellOrder: false,
        coinTypeOdds: '',
        beforeflipping: false,
        flipping: false,
        flippingCoin: false,
        resultFlipping: false,
        oddsChoice: '-',
        oddsUserSelected: '-',
        moneyBack: '-',
        oddsMoneyBack: '-',
        showActivatedOddsTxt: '',
        deactivatedOddsTxt: $('[name="contestOddsContents"]')[0].value,
        accType: $('[name="accType"]')[0].value,
        oddsTime: 0,
        oddsResult: 'none',
        oddsResultTxt: '-',
        rechargeTimes: ($('.refreshCountInput')[0] === undefined) ? 1 : $('.refreshCountInput')[0].value,
        closeCreditBool: false,
        LoaderCredits: false,
        zoomBal: false,
        changeTBtnCondition: false,
        clickTBtnCondition: true,
        tooltip1Time: false,
        //		End ------ move to new version ---------
        expandSide: false,
        soundOk: true,
        showBackgroundLoding: false,
        leftBackgroundLoding: 0,
        widthBackgroundLoding: 0,
        ContestType: ContestType,
        speededEliminationRun: ContestType == 'Speeded',
        speedednessTime: {
            H: '--',
            M: '--',
            S: '--',
            main: $('[name="speededNextEliminationTime"]')[0].value
        },
        speedednessMinRank: $('[name="speededNextEliminationRank"]')[0].value,
        speededNextEliminationKicked: parseInt($('[name="speededNextEliminationKicked"]')[0].value),
        showAnalysisTools: false,
        openAnalysisToolsBool: true,
        AnalysisToolsArray: [],
        AnalysisToolsImageSrc: {
            'line': URLname2 + 'front-files/media/img/traderoom/analysis-tools/48-white/Line48x48.png',
            'trend_line': URLname2 + 'front-files/media/img/traderoom/analysis-tools/48-white/Trendline48x48.png',
            'horizontal_line': URLname2 + 'front-files/media/img/traderoom/analysis-tools/48-white/Horizontalline48x48.png',
            'vertical_line': URLname2 + 'front-files/media/img/traderoom/analysis-tools/48-white/VerticalLine48x48.png',
            'fibonacci_lines': URLname2 + 'front-files/media/img/traderoom/analysis-tools/48-white/Fibonacciline48x48.png',
            'text': URLname2 + 'front-files/media/img/traderoom/analysis-tools/48-white/Caption48x48.png',
        },
        demoAllChance: (this.accType === 'demo') ? $('.demoAllChance')[0].value : 0,
        TRNotification: {
            show: false,
            title: '',
            msg: ''
        },
        oddsForReal: JSON.parse($('[name="oddsConditionForReal"]')[0].value),
        updatesIntro: {
            show: false
        },
        footContestA: true,
        virtualBalance: JSON.parse($('[name="virtualBalance"]')[0].value),
        useVirtualBalance: true
    },
    mounted: function() {
        this.rechargeTimes = ($('.refreshCountInput')[0] === undefined) ? 1 : $('.refreshCountInput')[0].value;
        this.changeTradeChart();
        var _this = this;
        _this.refreshContestsRank();
        //		if ( accountType != 'contest' ) {
        //			_this.getTop10Score();
        //			setInterval(function(){
        //				_this.getTop10Score();
        //			},30000);
        //		}
        if (getCookie('chartType') === 'Area') {
            this.chartType = 'Area';
        } else if (getCookie('chartType') === 'Line') {
            this.chartType = 'Line';
        } else if (getCookie('chartType') === 'CandleSticks') {
            this.chartType = 'CandleSticks';
        } else if (getCookie('chartType') === 'Bars') {
            this.chartType = 'Bars';
        }
        var theCookie = document.cookie
        if (theCookie.indexOf('periodTime') >= 0) {
            this.periodTime = getCookie('periodTime');
            this.periodTimeHandled = getCookie('periodTime');
        }
        this.balanceToggle();
        if (getCookie('changeTBtnCondition') == 'true') {
            this.changeTBtnCondition = true;
        };
        if (getCookie('tooltip1Time') !== 'false') {
            this.tooltip1Time = true;
            setCookie('tooltip1Time', 'false');
        }
        let AnalysisToolsCoockie = getCookie('AnalysisToolsArray');
        if (AnalysisToolsCoockie) {
            AnalysisToolsCoockie = JSON.parse(AnalysisToolsCoockie);
            AnalysisToolsCoockie.map(function(el, i) {
                if (moment().format('X') - parseInt(el.id) > 172800) {
                    AnalysisToolsCoockie.splice(i, 1);
                }
            });
            setCookie('AnalysisToolsArray', JSON.stringify(AnalysisToolsCoockie), 2);
            _this.AnalysisToolsArray = AnalysisToolsCoockie;
        }
        $('.couplePairsModal .selectAsInner .assest').map(function(el, i) {
            let selectAsIName = el.findByClass('Name');
            if (selectAsIName.html().indexOf('XBT') >= 0) {
                selectAsIName.html(selectAsIName.html().replace('XBT', 'BTC'));
            }
        });
        if (this.oddsForReal.hasChance > 0) {
            this.activatedOdds = 1;
            this.showActivatedOdds = 1;
            this.showActivatedOddsTxt = this.oddsForReal.msg
        }
        if (getCookie('closeUpdatesIntro') !== 'true') {
            this.updatesIntro.show = true;
        }
    },
    watch: {
        NowTime: function() {
            if (circleProgDrawing && (circleProgressArray.length > 0)) drawCircleProgress();
        }
    },
    methods: {
        increasePayoutForm: function(e, formUrl) {
            let _this = this;
            if (e) e.preventDefault();
            let theForm = e.target.closestByClass('increasePayoutForm')[0];
            let theData = new URLSearchParams(new FormData(theForm)).toString();

            let url = formUrl;

            let xmlhttp = new XMLHttpRequest();
            xmlhttp.open('POST', url);
            xmlhttp.setRequestHeader('Content-Type', 'application/json');
            xmlhttp.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
            xmlhttp.setRequestHeader('X-CSRF-TOKEN', $('[name="_token"]')[0].value);
            xmlhttp.send(JSON.stringify(theData));
            xmlhttp.onreadystatechange = function() {
                if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
                    let data = JSON.parse(xmlhttp.responseText);
                    if (data.done) {
                        _this.TRNotification = {
                            show: true,
                            title: data.head,
                            msg: data.msg
                        };
                        $('.profitBx .BtmM .Right .Text').html(data.new_payout);
                        var profitRes = $('.profitBx .Inner .Btm')[0];
                        var tAmount = parseFloat($('.amountBx.hBox1 .hBody .Text')[0].value);
                        if (isNumber(tAmount)) {
                            profitRes.html((parseFloat(data.new_payout) * tAmount / 100).toFixed(2));
                        } else {
                            profitRes.html('__');
                        }
                        $('.showPayoutIncreased .increasePayoutTxt').html(data.msg);
                        $('.showPayoutIncreased .increasePayoutForm').slideUp();
                    } else {
                        _this.TRNotification = {
                            show: true,
                            title: data.head,
                            msg: data.msg
                        };
                    }
                }
            }
        },
        menuBarClick: function(e) {
            if (e) e.preventDefault();
            this.openMenu = (this.openMenu == true) ? false : true;
        },
        rechargeClick: function(e) {
            if (e) e.preventDefault();
            var _this = this,
                thisI = 0;
            _this.rechargeRotate = true;
            if (_this.balance < contestRechargeLimit) {
                reChargeDF(_this, thisI, accountType);
            } else {
                _this.rechargeRotate = false;
            }
        },
        chartToArea: function(wrapID) {
            if (this.chartType !== 'Area') {
                window[wrapID].clearLastC = true;
                setTimeout(function() {
                    window[wrapID].clearLastC = false;
                }, 1000);
                this.chartType = 'Area';
                window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
                window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
                window[wrapID].toolTimeline.clear();
                drawUpdateC(wrapID, true);
                this.showPeriodTimeBool = false;
                setCookie('chartType', 'Area');
            }
        },
        chartToLine: function(wrapID) {
            if (this.chartType !== 'Line') {
                window[wrapID].clearLastC = true;
                setTimeout(function() {
                    window[wrapID].clearLastC = false;
                }, 1000);
                this.chartType = 'Line';
                window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
                window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
                window[wrapID].toolTimeline.clear();
                drawUpdateC(wrapID, true);
                this.showPeriodTimeBool = false;
                setCookie('chartType', 'Line');
            }
        },
        chartToCandle: function(wrapID) {
            if (this.chartType !== 'CandleSticks') {
                this.chartType = 'CandleSticks';
                window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
                window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
                window[wrapID].toolTimeline.clear();
                drawUpdateC(wrapID, true);
                setCookie('chartType', 'CandleSticks');
            }
        },
        chartToBars: function(wrapID) {
            if (this.chartType !== 'Bars') {
                this.chartType = 'Bars';
                window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
                window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
                window[wrapID].toolTimeline.clear();
                drawUpdateC(wrapID, true);
                setCookie('chartType', 'Bars');
            }
        },
        showPeriodTime: function(e) {
            if (e) e.preventDefault();
            if (this.chartType !== 'Area' && this.chartType !== 'Line') {
                this.showPeriodTimeBool = !this.showPeriodTimeBool;
            }
        },
        changePeriodTime: function(wrapID, t) {
            this.showPeriodTime();
            if (this.chartType !== 'Area' && this.chartType !== 'Line') {
                this.periodTime = t;
                this.periodTimeHandled = t;
                window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
                drawUpdateC(wrapID, true);
                setCookie('periodTime', t);
            }
        },
        fullScreen: function(e) {
            if (e) e.preventDefault();
            if (this.fullScreenMode) {
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                } else if (document.webkitExitFullscreen) {
                    document.webkitExitFullscreen();
                } else if (document.mozCancelFullScreen) {
                    document.mozCancelFullScreen();
                } else if (document.msExitFullscreen) {
                    document.msExitFullscreen();
                }
            } else {
                // go full-screen
                var i = document.documentElement;
                if (i.requestFullscreen) {
                    i.requestFullscreen();
                } else if (i.webkitRequestFullscreen) {
                    i.webkitRequestFullscreen();
                } else if (i.mozRequestFullScreen) {
                    i.mozRequestFullScreen();
                } else if (i.msRequestFullscreen) {
                    i.msRequestFullscreen();
                }
            }
            this.fullScreenMode = this.fullScreenMode ? false : true;
        },
        refreshContestsRank: function(e) {
            if (e) e.preventDefault();
            var _this = this;
            _this.refreshingResult = 'refreshingResult';
            $('.updatingContestRank').slideDown(0.3);

            var rechargURL = URLname + 'refreshContestRank?contestType=' + $('[name="contestType"]')[0].value;

            var xmlhttp = new XMLHttpRequest();
            xmlhttp.open('GET', rechargURL);
            xmlhttp.setRequestHeader('Content-Type', 'application/json');
            xmlhttp.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
            xmlhttp.send();
            xmlhttp.onreadystatechange = function() {
                if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
                    _this.refreshContestsRankCount = 0;
                    var data = JSON.parse(xmlhttp.responseText);
                    if (data.members.length > 0) {
                        _this.contestRank = data.members;
                    }
                    setTimeout(function() {
                        _this.refreshingResult = '';
                        $('.updatingContestRank').slideUp(0.3);
                    }, 500);
                } else if ((xmlhttp.readyState != 2 || xmlhttp.readyState != 4) && xmlhttp.status != 200 && _this.refreshContestsRankCount++ < 5) {
                    _this.refreshContestsRank();
                }
            }
        },
        getTop10Score: function(e) {
            if (e) e.preventDefault();
            var _this = this;
            var Last10Profits = URLname + "getTopTraders";
            $('.updatingTopTrader').slideDown(0.3);
            var xmlhttp = new XMLHttpRequest();
            xmlhttp.onreadystatechange = function() {
                if (xmlhttp.readyState === 4 && xmlhttp.status === 200) {
                    if (xmlhttp.responseText.indexOf('<') < 0 || xmlhttp.responseText.indexOf('>') < 0) {
                        _this.topTraders = JSON.parse(xmlhttp.responseText);
                        $('.updatingTopTrader').slideUp(0.3);
                    }
                }
            }
            xmlhttp.open('GET', Last10Profits, true);
            xmlhttp.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
            xmlhttp.send();
        },
        subAccountToggle: function(e) {
            if (e) e.preventDefault();
            this.subAccountCondition = !this.subAccountCondition
        },
        pairsToggleAction: function(e) {
            if (e) e.preventDefault();
            this.pairsToggle = !this.pairsToggle;

            getPairsPayouts();
        },
        balanceToggle: function(e) {
            if (e) e.preventDefault();
            this.balanceInfoWall = true;
            this.balanceInfoLoading = true;
            var req30URL = URLname + "getBonusCondition",
                data = {
                    _token: $('[name="_token"]')[0].value
                };

            var xmlhttp = new XMLHttpRequest();
            xmlhttp.open('POST', req30URL);
            xmlhttp.setRequestHeader('Content-Type', 'application/json');
            xmlhttp.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
            xmlhttp.send(JSON.stringify(data));
            xmlhttp.onreadystatechange = function() {
                if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
                    var data = JSON.parse(xmlhttp.responseText);
                    if ($('.balanceDD').hasClass('open')) {
                        for (var i in data) {
                            $('.balanceDD [data-val=' + i + ']')[0].innerHTML = data[i];
                        }
                    }
                    clApp.balanceInfoLoading = false;
                }
            }
        },
        sellClick: function(e) {
            if (e) e.preventDefault();
            if (this.soundOk) sellAudio.play();
            NotRegisteredOrders++;
            // let jOCount = 0;
            // for (let i=0; i<clApp.openOrder.length; i++) {
            // 	if (clApp.openOrder[i].pair === clApp.selectedPair[0]) {
            // 		jOCount++;
            // 	}
            // }
            // if ( ((clApp.openOrder.length + NotRegisteredOrders) <= 50) && (jOCount <= 20) ) {
            if ((clApp.openOrder.length + NotRegisteredOrders) <= 50) {
                let setOrderDelay = 1000;
                if (accType == "contest") {
                    setOrderDelay = 0;
                    let openOrdersAmount = 0;
                    this.openOrder.map((el, i) => {
                        openOrdersAmount += parseInt(el.amount);
                    });

                    if (openOrdersAmount >= 45000) {
                        posAlertMaxClicked = true;
                        var tmpTxt = $('#positionsError')[0].innerHTML;
                        cloAlert(tmpTxt);

                        return;
                    }
                }
                let wrapID = mainCharts[mainCharts.length - 1];
                let varAddToTempOpenOrders = {
                    timeIntervals: $('.OuterM .curTime')[0].value,
                    amount: parseInt($('.amountBx .hBody input')[0].value),
                    orderType: 'sell',
                    orderInnerType: 'before apply',
                    pairCode: clApp.selectedPair[0],
                    pair: clApp.selectedPair[0],
                    tempID: countAddToTempOpenOrders++,
                    openTime: parseInt(moment(Now).format('X')),
                    openPrice: window[wrapID].currPrice
                }
                arrayAddToTempOpenOrders.push(varAddToTempOpenOrders);

                let clonedNode = $('.orderMainIcon')[0].cloneNode();
                clonedNode.setAttribute('id', 'tempID' + varAddToTempOpenOrders.tempID);
                $('#' + wrapID).append(clonedNode);

                drawBSlines(wrapID, clApp.openOrder);

                setTimeout(function() {
                    socket.emit('setOrder', {
                        _token: $('[name="_token"]')[0].value,
                        timeIntervals: $('.OuterM .curTime')[0].value,
                        amount: $('.amountBx .hBody input')[0].value,
                        orderType: 'sell',
                        publicCode: PublicCode,
                        hiddenCode: HiddenCode,
                        accType: $('[name="accType"]')[0].value,
                        pair: clApp.selectedPair[0],
                        contestType: ContestType,
                        tempID: varAddToTempOpenOrders.tempID,
                        openTime: varAddToTempOpenOrders.openTime
                    });
                }, setOrderDelay);
            } else {
                NotRegisteredOrders--;
                if (!posAlertMaxClicked) {
                    posAlertMaxClicked = true;
                    var tmpTxt = $('#positionsError')[0].innerHTML;
                    cloAlert(tmpTxt);
                }
            }
            this.showFirstSellOrder = varShowFirstSellOrder ? true : false;
        },
        buyClick: function(e) {
            if (e) e.preventDefault();
            if (this.soundOk) buyAudio.play();
            NotRegisteredOrders++;
            // let jOCount = 0;
            // for (let i=0; i<clApp.openOrder.length; i++) {
            // 	if (clApp.openOrder[i].pair === clApp.selectedPair[0]) {
            // 		jOCount++;
            // 	}
            // }
            // if ( ((clApp.openOrder.length + NotRegisteredOrders) <= 50) && (jOCount <= 20) ) {
            if ((clApp.openOrder.length + NotRegisteredOrders) <= 50) {
                let setOrderDelay = 1000;
                if (accType == "contest") {
                    setOrderDelay = 0;
                    let openOrdersAmount = 0;
                    this.openOrder.map((el, i) => {
                        openOrdersAmount += parseInt(el.amount);
                    });

                    if (openOrdersAmount >= 45000) {
                        posAlertMaxClicked = true;
                        var tmpTxt = $('#positionsError')[0].innerHTML;
                        cloAlert(tmpTxt);

                        return;
                    }
                }
                let wrapID = mainCharts[mainCharts.length - 1];
                let varAddToTempOpenOrders = {
                    timeIntervals: $('.OuterM .curTime')[0].value,
                    amount: parseInt($('.amountBx .hBody input')[0].value),
                    orderType: 'buy',
                    orderInnerType: 'before apply',
                    pairCode: clApp.selectedPair[0],
                    pair: clApp.selectedPair[0],
                    tempID: countAddToTempOpenOrders++,
                    openTime: parseInt(moment(Now).format('X')),
                    openPrice: window[wrapID].currPrice
                }
                arrayAddToTempOpenOrders.push(varAddToTempOpenOrders);

                let clonedNode = $('.orderMainIcon')[0].cloneNode();
                clonedNode.setAttribute('id', 'tempID' + varAddToTempOpenOrders.tempID);
                $('#' + wrapID).append(clonedNode);

                drawBSlines(wrapID, clApp.openOrder);

                setTimeout(function() {
                    socket.emit('setOrder', {
                        _token: $('[name="_token"]')[0].value,
                        timeIntervals: $('.OuterM .curTime')[0].value,
                        amount: $('.amountBx .hBody input')[0].value,
                        orderType: 'buy',
                        publicCode: PublicCode,
                        hiddenCode: HiddenCode,
                        accType: $('[name="accType"]')[0].value,
                        pair: clApp.selectedPair[0],
                        contestType: ContestType,
                        tempID: varAddToTempOpenOrders.tempID,
                        openTime: varAddToTempOpenOrders.openTime
                    });
                }, setOrderDelay);
            } else {
                NotRegisteredOrders--;
                if (!posAlertMaxClicked) {
                    posAlertMaxClicked = true;
                    var tmpTxt = $('#positionsError')[0].innerHTML;
                    cloAlert(tmpTxt);
                }
            }
            this.showFirstSellOrder = varShowFirstSellOrder ? true : false;
        },
        orderBtnEnter: function(wrapID, type) {
            showOrderHover = type;

            if (!isThisMobile) {
                let sideTempW = 0;
                if (blurPCDesktop) {
                    sideTempW = parseInt(getTheStyle($('.mainSide')[0], 'width'));
                }
                var loc = {
                    x: sideTempW,
                    y: parseInt(getPosY(wrapID, window[wrapID].currPrice))
                }
                printCurrTime(wrapID, loc);
            }
        },
        orderBtnLeave: function(wrapID, type) {
            showOrderHover = 'none';
            window[wrapID].c2.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        },
        zoomOutClick: function(wrapID) {
            zoomOutFunc(wrapID)
        },
        zoomInClick: function(wrapID) {
            zoomInFunc(wrapID)
        },
        focusOnClick: function(wrapID) {
            if (window[wrapID].clickAllow) {
                window[wrapID].clickAllow = false;
                window[wrapID].Focused = true;
                setTimeout(function() {
                    window[wrapID].clickAllow = true
                }, 1000);
            }
        },
        goLeftClick: function(wrapID) {
            goLeftFunc(wrapID, 2, false, 1);
        },
        goRightClick: function(wrapID) {
            goRightFunc(wrapID, 2, false, 1);
        },
        mousePosMouseMove: function(e, wrapID) {
            if (!startDrawingTools.bool && !startDrawingTools.second) {
                var rect = window[wrapID].canvas.getBoundingClientRect();
                var loc = {
                    x: (e.clientX - rect.left + .5),
                    y: e.clientY - rect.top + .5
                }
                printCurrTime(wrapID, loc);
            }
        },
        mousePosMouseOut: function(wrapID) {
            window[wrapID].c2.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        },
        changeTradePair: function() {
            return (this.chartWrapId + this.chartWrapCounter++);
        },
        readyFor30minVue: function(Exchange) {
            if (this.changePairAllow) {
                refreshFor30minRes.val = Exchange;
                this.changePairAllow = false;
                setTimeout(function() {
                    clApp.changePairAllow = true;
                }, 3000);
                ifLoadedNewChart = true;
                this.changeTradeChart();
                firstRequest30minCount = 0;
                ChangedPair = true;
                readyFor30min(Exchange, true);
                changePairClick(Exchange);
            }
        },
        changeTradeChart: function() {
            let wrapID = this.changeTradePair();
            TweenMax.killAll(false, true, false);
            for (let i = 0; i < mainCharts.length; i++) {
                window[mainCharts[i]].toolTimeline.clear();
            }
            this.tradeCharts = [];
            mainCharts = [];
            mainCharts.push(wrapID);
            this.tradeCharts.push({
                id: wrapID
            });
        },
        bgImgPrev: function() {
            if (imgSrollLeft <= 0) {
                return;
            }
            imgSrollLeft -= 300;
            TweenLite.to($('.bgImgCarousel .Inner'), 0.5, {
                scrollTo: {
                    x: imgSrollLeft,
                    y: 0
                },
                ease: Power2.easeInOut
            });
        },
        bgImgNext: function() {
            var imgWrapWidth = 100 * $('.bgImgCarousel .Inner img').length;
            if ((imgSrollLeft - 300) > (imgWrapWidth - $('.bgImgCarousel .Inner')[0].clientWidth)) {
                return;
            }
            imgSrollLeft += 300;
            TweenLite.to($('.bgImgCarousel .Inner'), 0.5, {
                scrollTo: {
                    x: imgSrollLeft,
                    y: 0
                },
                ease: Power2.easeInOut
            });
        },
        bgImgCarouselClick: function(bgImg) {
            let imageBg = 'url("' + bgImg + '")';
            window[mainCharts[0]].chart.css({
                'background-image': imageBg
            });
            let nightModeVar = false;
            if ($('.nightMode .R .checkbx')[0].getAttribute('checked') == 'checked') {
                nightModeVar = true;
            }
            //		var trSend = isNumber( $('.settingsBg .displaySet .showOpacity')[0].getAttribute('data-tr') )? $('.settingsBg .displaySet .showOpacity')[0].getAttribute('data-tr') : 60;
            const TempURL = URLname + "setCustom",
                setting = {
                    nightMode: nightModeVar,
                    tr: $('#sliderTransparency')[0].getAttribute('data-tr'),
                    bg: imageBg
                };
            setCustom(TempURL, setting);
        },
        historyTradesToggle: function() {
            this.showSettingsMob = !this.showSettingsMob;
            this.contestResult = false;
            this.successfulTraders = false;
            this.suggestIdea = false;
            this.sideOddsMob = false;
            this.sideTradeHistory = true;
        },
        hamClick: function(activeTab) {
            this.sideTradeHistory = false;
            this.contestResult = false;
            this.successfulTraders = false;
            this.suggestIdea = false;
            this.sideOddsMob = false;
            clApp[activeTab] = true;
        },
        alertOkClick: function(e) {
            e.preventDefault();
            this.AlertOk = false;
            this.AlertOkStr = '';
        },
        alertNOkClick: function(e) {
            e.preventDefault();
            this.AlertNOk = false;
            this.AlertNOkStr = '';
        },
        submitSuggestion: function(e) {
            e.preventDefault();
            var Form = document.getElementById('suggestMob');
            var sMessage = Form.find('textarea')[0].value;
            if (sMessage.indexOf('<') >= 0 || sMessage.indexOf('>') >= 0) {
                clApp.AlertOk = false;
                clApp.AlertNOk = true;
                clApp.AlertNOkStr = 'Dear ' + $('.acountName .Text')[0].innerHTML + ', You entered invalid characters, please check it and try again.';
                return;
            }
            var url = URLname2 + 'saveSuggest',
                data = {
                    id: Form.getAttribute('data-id'),
                    massage: Form.find('textarea')[0].value
                };

            var xmlhttp = new XMLHttpRequest();
            xmlhttp.open('POST', url);
            xmlhttp.setRequestHeader('Content-Type', 'application/json');
            xmlhttp.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
            xmlhttp.setRequestHeader('X-CSRF-TOKEN', $('[name="_token"]')[0].value);
            xmlhttp.send(JSON.stringify(data));
            xmlhttp.onreadystatechange = function() {
                if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
                    var data = JSON.parse(xmlhttp.responseText);
                    if (data === 'saved') {
                        Form.find('textarea')[0].value = '';
                        clApp.AlertOk = true;
                        clApp.AlertNOk = false;
                        clApp.AlertOkStr = 'Thank you,\nYour suggestion has been submitted successfully!';
                    }
                }
            }
        },
        //		Start ------ move to new version ---------
        flipCoin: function(selected) {
            let _this = this;
            _this.beforeflipping = true;
            _this.oddsUserSelected = selected;
            _this.showActivatedOdds = 0;
            _this.oddsResultTxt = '-';
            _this.moneyBack = '-';

            if (accType == 'real') {
                $('.oddsBody .deactivated').slideUp();
            }
            // Set an ajax request to server for receive required data

            var url = URLname + 'coin-flipping/process',
                data = {
                    accType: accType,
                    coinType: _this.coinTypeOdds,
                    coinFace: selected,
                    contestType: ContestType
                };

            var xmlhttp = new XMLHttpRequest();
            xmlhttp.open('POST', url);
            xmlhttp.setRequestHeader('Content-Type', 'application/json');
            xmlhttp.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
            xmlhttp.setRequestHeader('X-CSRF-TOKEN', $('[name="_token"]')[0].value);
            xmlhttp.send(JSON.stringify(data));
            xmlhttp.onreadystatechange = function() {
                if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
                    var data = JSON.parse(xmlhttp.responseText);

                    if (data[0] == true) {
                        let response = {
                            faceOfCoin: data[2].faceOfCoin, // Head || Tail
                            result: data[2].result, // lost || win
                            moneyBack: data[2].moneyBack, // String: '$22' || '20%'
                            time: moment(parseFloat(data[2].time) * 1000).format('HH:mm:ss'), // timeStamp
                        }

                        setTimeout(function() {
                            _this.activatedOdds = -1;
                            _this.beforeflipping = false;
                            _this.flipping = true;
                            _this.flippingCoin = true;
                            _this.oddsTime = response.time;
                            setTimeout(function() {
                                _this.oddsChoice = response.faceOfCoin;
                                _this.oddsResult = response.result;
                                _this.moneyBack = '$' + response.moneyBack;
                                _this.oddsResultTxt = (response.result === 'win') ? 'You won' : 'You lost';
                                _this.oddsMoneyBack = (_this.coinTypeOdds === 'chance') ? 'Awesome! You won a free recharge package and your balance increased.' : 'Congratulations, your balance was doubled!';
                                if (_this.accType == 'real') {
                                    _this.oddsMoneyBack = _this.oddsForReal.successMsg;
                                }
                                _this.flippingCoin = false;
                                _this.flipping = false;
                                _this.resultFlipping = true;
                                _this.balance = parseFloat(data[2].balance).toFixed(2);

                                if ((accType === 'contest') && (data[3] != false)) {
                                    _this.chanceAgainOdds.condition = 1;
                                    _this.chanceAgainOdds.text = data[3]['msg'];
                                }
                            }, 3750);
                        }, 1000);
                    } else {
                        cloAlert(data[1]);
                    }
                }
            }
        },
        makeNewCoin: function() {
            this.chanceAgainOdds.condition = 0;
            this.showActivatedOdds = 1;
            this.activatedOdds = 1;
            this.resultFlipping = false;
            this.oddsResultTxt = '-';
            this.moneyBack = '-';
        },
        expandToggle: function() {
            this.expandSide = !this.expandSide;
            let wrapID = clApp.tradeCharts[0].id;
            $('.sideMenuDesktop .historyBx').fadeOut(0.3).removeClass('active');
            $('.mainSide ul .MSLi .MSBtn').removeClass('active');
            let counterToggle = 0;
            let expandToggleInterval = setInterval(function() {
                drawUpdateC(wrapID, false);

                let sideTempW = (window.innerWidth >= 992) ? parseInt(getTheStyle($('.mainSide')[0], 'width')) : 0;
                $('.chartsBx').animate({
                    'left': (sideTempW + 10) + 'px'
                }, 0.3);
                $('.currenciesWrap').animate({
                    'left': (sideTempW + 270) + 'px'
                }, 0.3);
                if (window[wrapID].isLoadingNewPrice) {
                    clApp.leftBackgroundLoding = sideTempW;
                }

                if (counterToggle++ > 10) {
                    clearInterval(expandToggleInterval);
                    //	------- set buttons possition -----------------
                    setTimeout(function() {
                        let sideTempW = (window.innerWidth >= 992) ? parseInt(getTheStyle($('.mainSide')[0], 'width')) : 0;
                        $('.chartsBx').animate({
                            'left': (sideTempW + 10) + 'px'
                        }, 0.3);
                        $('.currenciesWrap').animate({
                            'left': (sideTempW + 270) + 'px'
                        }, 0.3);
                        if (window[wrapID].isLoadingNewPrice) {
                            clApp.leftBackgroundLoding = sideTempW;
                        }
                    }, 400);
                }
            }, 32);
            if (this.expandSide) {
                $('.MSLi [data-href="#sideTradeHistory"]')[0].click();
            }
        },
        reChargeContest: function() {
            this.closeCreditBool = true;
            let this_ = this;
            setTimeout(function() {
                if (this_.useVirtualBalance === false) return;
                const els = document.querySelectorAll('[data-pay-val]');

                const min = Math.min(
                    ...Array.from(els, el => Number(el.dataset.payVal))
                );

                if (!isNaN(min) && this_.virtualBalance >= min) {
                    this_.useVirtualBalance = true;
                } else {
                    this_.useVirtualBalance = false;
                }
            }, 100)
        },
        useVirtualBalanceCheck: function(e) {
            this.useVirtualBalance = e.target.checked;
            document.querySelectorAll('input[name="rechargePackageId"]').forEach(r => {
                r.checked = false;
            });
        },
        rechargePackageIdChange: function(e) {
            const payVal = Number(e.target.dataset.payVal);
            if (this.useVirtualBalance) {
                if (payVal > this.virtualBalance) {
                    e.preventDefault();
                    this.showInlineToast(e.target.closest('label'), "Not enough virtual balance.")
                }
            }
        },
        showInlineToast(anchorEl, message) {
            if (anchorEl._vbTipEl) anchorEl._vbTipEl.remove();

            const tip = document.createElement("div");
            tip.className = "vb-tooltip";
            tip.textContent = message;
            document.body.appendChild(tip);

            const pad = 12;
            const gapY = 4;
            const offsetX = 14;

            const a = anchorEl.getBoundingClientRect();

            let top = a.bottom + gapY;
            let left = a.left + offsetX;

            const tw = tip.offsetWidth;
            const th = tip.offsetHeight;

            let placedAbove = false;
            if (top + th > window.innerHeight - pad) {
                placedAbove = true;
                top = a.top - gapY - th;
            }

            left = Math.max(pad, Math.min(left, window.innerWidth - pad - tw));
            top = Math.max(pad, Math.min(top, window.innerHeight - pad - th));

            tip.style.left = `${left}px`;
            tip.style.top = `${top}px`;

            const anchorCenterX = a.left + Math.min(26, a.width);
            let arrowX = anchorCenterX - left;
            arrowX = Math.max(16, Math.min(arrowX, tw - 16));
            tip.style.setProperty("--vb-arrow-x", `${arrowX}px`);

            if (placedAbove) {
                tip.style.setProperty("--vb-arrow-x", `${arrowX}px`);
                tip.style.transform = "translateY(-4px)";
                tip.style.transition = "opacity .15s ease, transform .15s ease";
                tip.style.setProperty("--vb-arrow-y", "bottom");

                tip.classList.add("vb-tip-above");
            } else {
                tip.classList.remove("vb-tip-above");
            }

            requestAnimationFrame(() => tip.classList.add("is-show"));

            anchorEl._vbTipEl = tip;
            clearTimeout(anchorEl._vbTipTimer);
            anchorEl._vbTipTimer = setTimeout(() => {
                tip.classList.remove("is-show");
                setTimeout(() => tip.remove(), 200);
                anchorEl._vbTipEl = null;
            }, 2200);
        },
        CrSubmitClick: function(e) {
            let CreditsSer = serialize(document.getElementById('Credits'));
            if (CreditsSer === '') {
                cloAlert('You can choose your desired item and click on “Apply”.');
                return;
            }
            clApp.LoaderCredits = true;
            e.target.setAttribute('disabled', 'disabled');
            let CreditsSerHash = CreditsSer.split('=')[1];
            let isRechargeFreePack = false;


            if ($('.rechargeFreePack:checked').length > 0) {
                isRechargeFreePack = true;
            }

            let payMode = this.useVirtualBalance ? 'virtual' : 'real';

            var rechargURL = URLname + "contestRechargePay",
                data = {
                    _token: tokenPage,
                    rechargePackageId: CreditsSerHash,
                    contestType: ContestType,
                    rechargeFreePack: isRechargeFreePack,
                    payMode: payMode
                };

            var xmlhttp = new XMLHttpRequest();
            xmlhttp.open('POST', rechargURL);
            xmlhttp.setRequestHeader('Content-Type', 'application/json');
            xmlhttp.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
            xmlhttp.send(JSON.stringify(data));
            xmlhttp.onreadystatechange = function() {
                e.target.removeAttribute('disabled');
                clApp.LoaderCredits = false;
                if (xmlhttp.readyState === 4 && xmlhttp.status === 200) {
                    var Data = JSON.parse(xmlhttp.responseText);
                    if (Data.done == '1') {
                        clApp.balance = Data.contestBalance;
                        clApp.xMainBalance = Data.realBalance;
                        clApp.closeCreditBool = false;
                        clApp.zoomBal = false;
                        setTimeout(function() {
                            clApp.zoomBal = true;
                        }, 300);
                    } else {
                        cloAlert(Data.msg);
                    }
                } else if (xmlhttp.status !== 200) {
                    cloAlert('A problem was occurred in sending data, please try again.');
                }
            }

        },
        changeTradeBtn: function() {
            if (this.clickTBtnCondition) {
                this.changeTBtnCondition = !this.changeTBtnCondition;
                setCookie('changeTBtnCondition', this.changeTBtnCondition);
            }
        },
        CloseTooltip: function() {
            this.tooltip1Time = false;
            setCookie('tooltip1Time', 'false');
        },
        muteClick: function() {
            this.soundOk = !this.soundOk;
            if (this.soundOk)
                setCookie('muted', 'true');
            else
                setCookie('muted', 'false');
        },
        sellOrderCloseClick: function() {
            checkOrders(this.sellOrderClose[0], this.sellOrderClose[1], this.sellOrderClose[2], this.sellOrderClose[3]);
        },
        showAnalysisToolsFunc: function(ID) {
            startDrawingTools.wrapID = ID;
            this.showAnalysisTools = true;
        },
        analysisToolsClick: function(type) {
            this.showAnalysisTools = false;
            startDrawingTools.bool = true;
            startDrawingTools.type = type;
            window[startDrawingTools.wrapID].mousePos.css({
                'cursor': 'crosshair'
            });
        },
        analysisToolsShowFunc: function(i, showBool) {
            let _this = this;
            _this.AnalysisToolsArray[i].show = showBool;
            setCookie('AnalysisToolsArray', JSON.stringify(_this.AnalysisToolsArray), 2);

            for (let i = 0; i < mainCharts.length; i++) {
                let wrapID = mainCharts[i];
                window[wrapID].toolsCtx.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
                clApp.AnalysisToolsArray.map(function(el, i) {
                    if (el.pairName === clApp.selectedPair[0]) {
                        if (el.type === 'line') {
                            drawLineTools(wrapID, el);
                        } else if (el.type === 'horizontal_line') {
                            drawHLineTools(wrapID, el);
                        } else if (el.type === 'vertical_line') {
                            drawVLineTools(wrapID, el);
                        } else if (el.type === 'trend_line') {
                            drawTrendLineTools(wrapID, el);
                        } else if (el.type === 'fibonacci_lines') {
                            drawFLinesTools(wrapID, el);
                        } else if (el.type === 'text') {
                            if (showBool) {
                                document.getElementById(_this.AnalysisToolsArray[i].theID).css({
                                    'display': 'block'
                                });
                            } else {
                                document.getElementById(_this.AnalysisToolsArray[i].theID).css({
                                    'display': 'none'
                                });
                            }
                        }
                    }
                });
            }
        },
        analysisToolsRemoveFunc: function(i) {
            let _this = this;
            if (_this.AnalysisToolsArray[i].type === 'text') {
                if (document.getElementById(_this.AnalysisToolsArray[i].theID)) document.getElementById(_this.AnalysisToolsArray[i].theID).remove();
            }
            _this.AnalysisToolsArray.splice(i, 1);
            setCookie('AnalysisToolsArray', JSON.stringify(_this.AnalysisToolsArray), 2);
        },
        closeUpdatesIntro: function() {
            this.updatesIntro.show = false;
            setCookie('closeUpdatesIntro', 'true');
        }
    }
});

$('.selectAsInner .assest').map(function(el, i) {
    var thisObj = {
        'pairCode': el.find('.Name')[0].getAttribute('data-name'),
        'pairName': el.find('.Name')[0].innerHTML,
        'percent': el.find('.profit')[0].innerHTML
    };
    pairNames.push(thisObj);
});





function drawCircleProgress() {
    for (let i = 0; i < circleProgressArray.length; i++) {
        let dataIDOrder = circleProgressArray[i].substring(3, circleProgressArray[i].length);
        if (window.innerWidth >= 992) {
            dataIDOrder = $('[data-id="' + dataIDOrder + '"]')[0];
        } else {
            if (!clApp.showSettingsMob) return;
            dataIDOrder = $('[data-id="' + dataIDOrder + '"]')[1];
        }
        let tempAllTime = parseInt(dataIDOrder.getAttribute('data-deadtime')) - parseInt(dataIDOrder.getAttribute('data-opentime')),
            tempRemained = parseInt(dataIDOrder.getAttribute('data-deadtime')) - parseInt(clApp.NowTime);
        let dataOrderEndT = 0;
        if (tempRemained >= 0) {
            dataOrderEndT = parseInt((1 - ((tempAllTime - tempRemained) / tempAllTime)) * 100);
        }

        let cCP = dataIDOrder.querySelectorAll('.circleProgress')[0];
        if (!(cCP)) {
            popCircleProgressArray(circleProgressArray[i]);
            return;
        }
        let ctxCP = cCP.getContext("2d");
        ctxCP.clearRect(0, 0, 38, 38);
        ctxCP.strokeStyle = '#616161';
        ctxCP.save();
        ctxCP.beginPath();
        ctxCP.lineWidth = 2;
        ctxCP.arc(19, 19, 16, 0, 2 * Math.PI);
        ctxCP.stroke();
        ctxCP.closePath();
        ctxCP.restore();
        ctxCP.save();
        ctxCP.beginPath();
        ctxCP.strokeStyle = '#009688';
        ctxCP.lineWidth = 4;
        ctxCP.arc(19, 19, 16, -0.5 * Math.PI, (2 * Math.PI * (dataOrderEndT / 100)) - (0.5 * Math.PI));
        ctxCP.stroke();
        ctxCP.closePath();
        ctxCP.restore();
    }
}

function pushCircleProgressArray(cId) {
    //	let destroyCheck = false;
    //	for (let i=0; i<circleProgressDestroyed.length; i++) {
    //		if ( circleProgressDestroyed[i] === cId ) {
    //			destroyCheck = true;
    //		}
    //	}
    //	if (destroyCheck) {
    //		return false;
    //	}

    let boolCheck = true;
    for (let i = 0; i < circleProgressArray.length; i++) {
        if (circleProgressArray[i] === cId) {
            boolCheck = false;
        }
    }
    if (boolCheck) {
        circleProgressArray.push(cId);
    }
}

function popCircleProgressArray(cId) {
    circleProgressDestroyed.push(cId);
    for (let i = 0; i < circleProgressArray.length; i++) {
        if (circleProgressArray[i] === cId) {
            circleProgressArray.splice(i, 1);
        }
    }
}

//----------- main chartjs start --------------------
function defineNewChart(wrapID) {
    //------------ main variables (canvases) ------------------------------------
    let chart = document.getElementById(wrapID);
    window[wrapID] = {
        chart: document.getElementById(wrapID),
        bcCanvas: chart.querySelector('.bcCanvas'),
        bcCanvasDraw: true,
        canvas: chart.querySelector('.chart1'),
        xCanvas: chart.querySelector('.xAxes'),
        yCanvas: chart.querySelector('.yAxes'),
        lineInChart: chart.querySelector('.lineInChart'),
        toolsCnv: chart.querySelector('.toolsCnv'),
        currChart: chart.querySelector('.currChart'),
        currDraw: true,
        mousePos: chart.querySelector('.mousePos'),
        zoomIn: chart.querySelector('.zoomIn'),
        zoomOut: chart.querySelector('.zoomOut'),
        focusOn: chart.querySelector('.focusOn'),
        goLeft: chart.querySelector('.goLeft'),
        goRight: chart.querySelector('.goRight'),
        c: chart.querySelector('.chart1').getContext('2d'),
        c2: chart.querySelector('.mousePos').getContext('2d'),
        ctxCurr: chart.querySelector('.currChart').getContext('2d'),
        buySellLine: chart.querySelector('.lineInChart').getContext('2d'),
        toolsCtx: chart.querySelector('.toolsCnv').getContext('2d'),
        xAxes: chart.querySelector('.xAxes').getContext('2d'),
        yAxes: chart.querySelector('.yAxes').getContext('2d'),
        ctxBC: chart.querySelector('.bcCanvas').getContext('2d'),
        mainBtns: chart.querySelector('.mainBtns'),
        lastPrice: 0,
        currPrice: 0,
        currPriceN: 0,
        lRMinTime: 0,
        lRMaxTime: 0,
        minY: 0,
        maxY: 0,
        minYtemp: 0,
        maxYtemp: 0,
        lastMinYtemp: 0,
        lastMaxYtemp: 0,
        partX: 5,
        partY: 5,
        timeInterval: 60,
        startTime: moment(Now).add(-30, 'm'),
        TemMaxT: 0,
        minTime: moment(Now).add(-(5 / 2 * 60), 's'),
        maxTime: moment(Now).add((5 / 2 * 60) - (60 / 2), 's'),
        minX: moment(Now).add(-(5 / 2 * 60), 's').format('HH:mm:ss'),
        maxX: moment(Now).add((5 / 2 * 60), 's').format('HH:mm:ss'),
        miniPrices: [],
        firstStartStop: {},
        firstLRArr: {},
        leftRightArr: {},
        focusAnimArr: {},
        firstFocusArr: {},
        vertices: [],
        points: [],
        drawAnimBc: true,
        ifGmax: false,
        ifLmin: false,
        clickAllow: true,
        goRbool: false,
        zoomInOut: true,
        selectedAsset: clApp.selectedPair[0],
        firstTime: 0,
        lastVertices: 0,
        points3: 0,
        latestChildTime: 0,
        latTime2: 0,
        currTime2: 0,
        momentAgo: 0,
        latTime3: 0,
        nowStamp: 0,
        T: 0,
        miniCandlePrices: [],
        toolTimeline: new TimelineMax(),
        Focused: true,
        clearLastC: false,
        drawChartB: true,
        forFirstDrawChart: 0,
        isLoadingNewPrice: false,
        historicalTickCounter: 1,
        prices0atLoding: {}
    };
    // ------------------- define the room variables ---------------------
    window[wrapID].Exchange = clApp.selectedPair;
    let selectedPairCode = $('[name="selectedPair"]')[0].getAttribute('value');
    refreshFor30minRes.val = selectedPairCode;
    window[wrapID].exchangeName = $('.CrBody .selectAsInner [data-name="' + selectedPairCode + '"]')[0].innerHTML;
    $('.currPairName').map(function(el, i) {
        el.innerHTML = window[wrapID].exchangeName;
    });
    //------------ size window --------------------------------------------------
    let WIDTH = window.innerWidth + 'px';
    let HEIGHT2 = window.innerHeight - 84 + 'px';
    window[wrapID].WIDTHInner = window.innerWidth;
    window[wrapID].HEIGHTInner = (window[wrapID].WIDTHInner <= 660) ? window.innerHeight - 176 : window.innerHeight - 130;
    chart.style.width = WIDTH;
    chart.style.height = HEIGHT2;
    window[wrapID].chart.width = window[wrapID].canvas.width = window[wrapID].mousePos.width = window[wrapID].currChart.width = window[wrapID].lineInChart.width = window[wrapID].toolsCnv.width = window[wrapID].bcCanvas.width = window[wrapID].xCanvas.width = window[wrapID].yCanvas.width = window[wrapID].WIDTHInner;
    window[wrapID].chart.height = window[wrapID].canvas.height = window[wrapID].mousePos.height = window[wrapID].currChart.height = window[wrapID].lineInChart.height = window[wrapID].toolsCnv.height = window[wrapID].bcCanvas.height = window[wrapID].xCanvas.height = window[wrapID].yCanvas.height = window[wrapID].HEIGHTInner, cStrokeColorDark = '#b6b6b6', cStrokeColorLight = 'rgba(31,31,31, 0.7)', cFillColorDark = '#02080d', cFillColorLight = 'rgba(233,233,233,0.4)';
    //------- main and Global variable -------------------------------
    window[wrapID].c2.lineWidth = 0.5;
    window[wrapID].c2.strokeStyle = '#444';
    window[wrapID].c2.font = (window[wrapID].WIDTHInner <= 717) ? '10px Vazir' : '12px Vazir';
    window[wrapID].c2.textAlign = 'center';
    window[wrapID].ctxCurr.lineWidth = 0.5;
    window[wrapID].ctxCurr.strokeStyle = '#666';
    window[wrapID].ctxCurr.font = (window[wrapID].WIDTHInner <= 717) ? '10px Vazir' : '12px Vazir';
    window[wrapID].ctxCurr.textAlign = 'center';
    window[wrapID].ctx = {
        w: window[wrapID].canvas.width,
        h: window[wrapID].canvas.height
    };
    window[wrapID].partYH = window[wrapID].ctx.h / (window[wrapID].partY + 1);
    //	window[wrapID].grd = window[wrapID].c.createLinearGradient(0, 0, 0, window[wrapID].canvas.height);
    //	window[wrapID].grd.addColorStop(0, 'rgba(140, 140, 140, 0.3)');
    //	window[wrapID].grd.addColorStop(1, 'rgba(140, 140, 140, 0)');
    window[wrapID].c2.lineWidth = 0.5;

    //------- Draw chart first time -------------------------------
    window[wrapID].c.font = (window[wrapID].WIDTHInner <= 717) ? '10px Vazir' : '12px Vazir';
    window[wrapID].c.textAlign = 'center';
    //------- Draw first lines function -------------------------------
    window[wrapID].ctxBC.lineWidth = 2;
    //------- Repeat any second function and reDraw chart -------------------------------
    if ($('html')[0].hasClass('lightMode')) {
        window[wrapID].c.fillStyle = cFillColorLight;
        window[wrapID].ctxBC.fillStyle = cFillColorLight;
        window[wrapID].c.strokeStyle = cStrokeColorLight;
    } else {
        window[wrapID].c.fillStyle = cFillColorDark;
        window[wrapID].ctxBC.fillStyle = cFillColorDark;
        window[wrapID].c.strokeStyle = cStrokeColorDark;
    }
    window[wrapID].c.lineWidth = 2;
    window[wrapID].zoomInOut = false;
    //------- ANIMATE function : a function for draw chart in every seconds and repeat it -------------------------
    window[wrapID].ctxBC.lineWidth = 2;

    //	--------- if this mobile func -------------------
    //	if (window.innerWidth <= 991) {
    //		resizeChart(wrapID, 0);
    //		makeHandlePos(wrapID, -1);
    //	}

}











//-------- Resize and reDraw --------------------------------------
function resizeAndModals() {
    if (window.innerWidth > 767) {
        $('.couplePairsModal').addClass('maxHM').find('.Inner').css({
            'maxHeight': (window.innerHeight - 90 + 'px')
        });
    } else {
        $('.couplePairsModal').removeClass('maxHM');
    }
}
resizeAndModals();
window.addEventListener('resize', function() {
    if (window.innerWidth <= 991) {
        for (let i = 0; i < mainCharts.length; i++) {
            let wrapID = mainCharts[i];
            resizeChart(wrapID, 0);
            makeHandlePos(wrapID, -1);
        }
    } else {
        for (let i = 0; i < mainCharts.length; i++) {
            let wrapID = mainCharts[i];
            resizeChart(wrapID, 0);
            makeHandlePos(wrapID, -1);
        }
    }
    resizeAndModals();
});

// ------ Start socket price ----------------------------------
socket.on('connect', function() {
    let settingsE = {
        publicCode: PublicCode,
        hiddenCode: HiddenCode
    };
    socket.emit('startConnection', settingsE);
});
socket.on('readyForSend', function(data) {
    if (data.code == 'CLO-200') {
        let Exchange = clApp.selectedPair[0];
        if (T < 1) {
            readyFor30min(Exchange, false);
        } else {
            //			clApp.selectedPair = ['EUR/USD:AFX'];
            window[mainCharts[0]].Exchange = clApp.selectedPair;
            //			let settingsE = { publicCode: PublicCode, hiddenCode: HiddenCode, pair: clApp.selectedPair, requestChangingPair: ChangedPair };
            //			socket.emit('getMe', settingsE);
            sendGetMe = true;
        }
    } else {
        cloAlert(data.head + ' Code: ' + data.code);
        console.log('head:', data.head, 'code', data.code);
    }
    if (data.code == 'CLO-500') {
        setTimeout(function() {
            location.reload();
        }, 10000);
    }
});

socket.on('reloadRequest', function(data) {
    if (data.head == 'reload') {
        cloAlert(data.msg);
        setTimeout(() => {
            location.reload();
        }, 30000);
    }
});

socket.on('priceData', function(data) {
    if (!sendGetMe) {
        return;
    }
    var PRICE = data.price[clApp.selectedPair];
    theLatestPrice = data.price;
    var toTimestamp = data.time;
    if ((typeof PRICE !== 'undefined' && PRICE !== null) && (!ifLoadedNewChart)) {
        for (let i = 0; i < mainCharts.length; i++) {
            let wrapID = mainCharts[i];
            window[wrapID].c.setTransform(1, 0, 0, 1, 0, 0);

            window[wrapID].currTime2 = moment.unix(toTimestamp);
            window[wrapID].momentAgo = window[wrapID].latTime3;
            window[wrapID].nowStamp = moment(window[wrapID].momentAgo).format('X');
            window[wrapID].lastPrice = window[wrapID].currPrice;
            window[wrapID].currPriceN = PRICE.mainPrice;
            window[wrapID].currPrice = !(isNaN(window[wrapID].currPriceN) || (typeof window[wrapID].currPriceN === 'undefined')) ? parseFloat(parseFloat(window[wrapID].currPriceN).toFixed(6)) : parseFloat(window[wrapID].currPrice);
            window[wrapID].latTime2 = !(typeof window[wrapID].currTime2 === 'undefined') ? window[wrapID].currTime2 : Now;
            window[wrapID].latTime3 = window[wrapID].latTime2;
            Now = window[wrapID].latTime3;
            clApp.NowTime = moment(Now).format('X');
            clApp.NowPrice = PRICE.mainPrice;

            for (let i = 0; i < arrayAddToTempOpenOrders.length; i++) {
                if (parseInt(arrayAddToTempOpenOrders[i].openTime) === parseInt(clApp.NowTime)) {
                    arrayAddToTempOpenOrders[i].openPrice = clApp.NowPrice;
                }
            }

            var differenceTime = moment(window[wrapID].latTime2).diff(window[wrapID].momentAgo, 's');
            //	var differenceFirstTime = moment(latTime2).diff(firstTime, 's');
            if (differenceTime === 0) {
                if (window[wrapID].lastPrice != window[wrapID].currPrice) {
                    prices[prices.length - 1].y = window[wrapID].currPrice;
                    ifDiffTimeEqualO(wrapID);
                }
            }
            //	if (differenceTime > 1 && differenceFirstTime > 1) {
            else if (differenceTime > 1) {
                window[wrapID].latTime3 = !(typeof window[wrapID].currTime2 === 'undefined') ? window[wrapID].currTime2 : Now;
                momentGone(wrapID, differenceTime);
            }
            //	else if ( (findindexTime(latTime2) < 0) && (differenceTime == 1) && (differenceFirstTime > 1) ) {
            else if ((findindexTime(window[wrapID].latTime2) < 0) && (differenceTime === 1)) {
                window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
                window[wrapID].c.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);

                //					window[wrapID].clickAllow = false;
                let helpTimeInterval = window[wrapID].timeInterval;
                let helpMinTime = window[wrapID].minTime;
                let helpMaxTime = moment(window[wrapID].maxTime).add(1 + helpTimeInterval / 2, 's');
                let tempRMTime = (findindexTime(helpMaxTime) < 0) ? prices.length : findindexTime(helpMaxTime);
                window[wrapID].firstStartStop = {
                    s: findindexTime(helpMinTime),
                    e: tempRMTime,
                    interval: helpTimeInterval
                };
                let start = Math.floor(window[wrapID].firstStartStop.s);
                let end = Math.floor(window[wrapID].firstStartStop.e);
                window[wrapID].timeInterval = Math.floor(window[wrapID].firstStartStop.interval);
                start = (start < 0) ? 0 : start;
                end = (end < (start + window[wrapID].partX * window[wrapID].timeInterval)) ? prices.length : end;
                window[wrapID].minTime = moment(prices[start].x);
                window[wrapID].maxTime = moment(prices[start].x).add((window[wrapID].partX * window[wrapID].timeInterval) - (window[wrapID].timeInterval / 2), 's');
                window[wrapID].miniPrices = [];
                for (let iI = start, j = 0; iI < end; iI++, j++) {
                    window[wrapID].miniPrices[j] = prices[iI];
                }
                window[wrapID].lastMaxYtemp = window[wrapID].maxYtemp = (typeof window[wrapID].miniPrices.max() === 'undefined') ? window[wrapID].lastMaxYtemp : window[wrapID].miniPrices.max();
                window[wrapID].lastMinYtemp = window[wrapID].minYtemp = (typeof window[wrapID].miniPrices.min() === 'undefined') ? window[wrapID].lastMinYtemp : window[wrapID].miniPrices.min();
                let tempMaxMinYY = (window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY);
                window[wrapID].maxY = parseFloat(window[wrapID].maxYtemp) + parseFloat(tempMaxMinYY);
                window[wrapID].minY = parseFloat(window[wrapID].minYtemp) - parseFloat(tempMaxMinYY);
                if (window[wrapID].minY === window[wrapID].maxY) {
                    window[wrapID].maxY = window[wrapID].maxY + 0.0003;
                    window[wrapID].minY = window[wrapID].minY - 0.0003;
                }

                drawUpdateC(wrapID, true);
                ifDiffTimeEqual1(wrapID);
            }
        }

        if (clApp.sellOrderBool && (data.price[clApp.sellOrderLB.pairCode] != undefined)) {
            let theLatestPriceIn = theLatestPrice[clApp.sellOrderLB.pairCode].mainPrice;
            let theLatestResult = '';
            if (clApp.sellOrderLB.orderType == 'Call') {
                theLatestResult = (theLatestPriceIn > clApp.sellOrderLB.openPrice) ? 'profit' : ((theLatestPriceIn < clApp.sellOrderLB.openPrice) ? 'loss' : '');
            } else {
                theLatestResult = (theLatestPriceIn < clApp.sellOrderLB.openPrice) ? 'profit' : ((theLatestPriceIn > clApp.sellOrderLB.openPrice) ? 'loss' : '');
            }
            clApp.sellOrderLB.closePrice = theLatestPriceIn;
            clApp.sellOrderLB.profitType = (theLatestResult === 'profit') ? 'profitH' : (theLatestResult === 'loss') ? 'lossH' : '';

            clApp.sellOrderLB.nowTimeF = parseInt(Date.now() / 1000);
            let closeSellingTime = (clApp.sellOrderLB.deadTimeF - clApp.sellOrderLB.openTimeF) - ((clApp.sellOrderLB.deadTimeF - clApp.sellOrderLB.openTimeF) / 10);
            let closeTimePercent = (clApp.sellOrderLB.nowTimeF - clApp.sellOrderLB.openTimeF) / closeSellingTime;
            let sellOrderPO = clApp.sellOrderLB.payOut * clApp.sellOrderLB.amount / 100;
            let sellOrderLBProfit = 0;
            if (theLatestResult == 'profit') {
                sellOrderLBProfit = (sellOrderPO / 2) + (sellOrderPO - (sellOrderPO / 2)) * closeTimePercent;
            } else if (theLatestResult == 'loss') {
                sellOrderLBProfit = (sellOrderPO / 2) + ((sellOrderPO / 4) - (sellOrderPO / 2)) * closeTimePercent;
            } else {
                sellOrderLBProfit = (sellOrderPO / 2);
            }
            clApp.sellOrderLB.profit = parseFloat(sellOrderLBProfit).toFixed(2);
            clApp.sellOrderLB.openSellingTime = clApp.sellOrderLB.openTimeF + ((clApp.sellOrderLB.deadTimeF - clApp.sellOrderLB.openTimeF) / 10);
            clApp.sellOrderLB.closeSellingTime = clApp.sellOrderLB.deadTimeF - ((clApp.sellOrderLB.deadTimeF - clApp.sellOrderLB.openTimeF) / 10);
            // console.log(clApp.sellOrderLB.openTimeF, ((clApp.sellOrderLB.deadTimeF - clApp.sellOrderLB.openTimeF) / 10), clApp.sellOrderLB.deadTimeF, clApp.sellOrderLB.openSellingTime, clApp.sellOrderLB.nowTimeF, clApp.sellOrderLB.closeSellingTime)
            if ((clApp.sellOrderLB.nowTimeF > clApp.sellOrderLB.openSellingTime) && (clApp.sellOrderLB.nowTimeF < clApp.sellOrderLB.closeSellingTime)) {
                clApp.sellOrderAllow = true;
            } else {
                clApp.sellOrderAllow = false;
            }
        }
    }
});
// if user added new order by click buy/sell button
function removeFromTempOpenOrdersArray(wrapID, currentOrder) {
    arrayAddToTempOpenOrders.map(function(el, i) {
        if (el.tempID === currentOrder.tempID) {
            arrayAddToTempOpenOrders.splice(i, 1);

            $('#tempID' + el.tempID)[0].remove();
        }
    });
    drawBSlines(wrapID, clApp.openOrder);
}

socket.on('setOrderResult', function(data) {
    NotRegisteredOrders--;
    if (data.code === 'CLO-402' || data.code === 'CLO-403' || data.code === 'CLO-404' || data.code === 'CLO-512') {
        setTimeout(function() {
            location.reload();
        }, 5000);
    }

    let currentOrder = data;
    let wrapID = mainCharts[mainCharts.length - 1];

    if (data.code === 'CLO-200') {
        $('.profitBx .Right .Text').html(parseFloat(currentOrder.payOut));
        currentOrder.openPrice = parseFloat(parseFloat(currentOrder.openPrice).toFixed(6));
        addToOpenOrders(currentOrder);

        removeFromTempOpenOrdersArray(wrapID, currentOrder);

        var profitRes = $('.profitBx .Inner .Btm')[0];
        var tAmount = parseFloat($('.amountBx.hBox1 .hBody .Text')[0].value);
        if (isNumber(tAmount)) {
            profitRes.html((parseFloat($('.profitBx .Right .Text')[0].innerHTML) * tAmount / 100).toFixed(2));
        } else {
            profitRes.html('__');
        }
    } else {
        removeFromTempOpenOrdersArray(wrapID, currentOrder);
        cloAlert(data.head + ' Code: ' + data.code);
        console.log('head:', data.head, 'code', data.code);
    }
});
socket.on('closeOrderResult', function(data) {
    if (data.code === 'CLO-200') {
        clApp.sellOrderBool = false;
        var Order = data.order;
        clearCloseOrderRetry(Order.orderID, Order.accType);
        if (Order.profit != 0) {
            Order.profit = parseFloat(Order.profit).toFixed(2);
        }
        setTimeout(function() {
            if (clApp.soundOk) closeAudio.play();
        }, 1);
        let thisIndexID = findIndexFromOrderID(clApp.openOrder, Order.orderID);
        if (thisIndexID > -1) {
            clApp.closeOrder.splice(0, 0, Order);
            clApp.openOrder.splice(thisIndexID, 1);
        }

        if (isNumber(data.balance)) {
            clApp.balance = parseFloat(data.balance).toFixed(2);
            if (accType === "contest" || accType === "real") {
                checkForOdds(false);
            }
        }
        if (isNumber(data.bonusBalance)) {
            //					console.warn('please search this : bonusBalanceB');
            $('.Balance .bonusBalanceB.Btm')[0].innerHTML = parseFloat(data.bonusBalance).toFixed(2);
        }
    } else {
        if (data.code !== 'CLO-202') {
            cloAlert(data.head + ' Code: ' + data.code);
        }
        console.log('head:', data.head, 'code', data.code);
        if (data.code === 'CLO-202' && data.order) {
            scheduleCheckOrders(data.order.orderId, data.order.orderType, data.order.closeTime, data.order.pair, 10000);
        }
        if (data.code !== 'CLO-202' && data.code !== 'CLO-600') {
            var resetOrder = data.order || data;
            var resetOrderID = resetOrder.orderId || resetOrder.orderID || data.orderId;
            var resetOrderType = resetOrder.orderType || resetOrder.accType || data.orderType;
            clearCloseOrderRetry(resetOrderID, resetOrderType);
            resetClosingOrder(resetOrderID, resetOrderType);
        }
        if (data.code === "CLO-402") {
            // $('#currentTrades [data-id=' + data.orderID + ']')[0].setAttribute('data-deadtime', data.deadTime);
            // $('#currentTrades [data-id=' + data.orderID + ']')[0].addClass('isClosing');
        }
        if (data.code === 'CLO-510' || data.code === 'CLO-401') {
            var returnedOrder = data.order;
            if (returnedOrder) {
                scheduleCheckOrders(returnedOrder.orderId, returnedOrder.orderType, returnedOrder.closeTime, returnedOrder.pair, 5000);
            }
        }
        if (data.code === 'CLO-600') {
            var reCloseDelay = Math.max(100, (parseInt(data.reClose) - parseInt(Date.now() / 1000)) * 1000);
            scheduleCheckOrders(data.orderId, data.orderType, data.closeTime, data.pair, reCloseDelay);
            setTimeout(function() {
                for (let i = 0; i < clApp.openOrder.length; i++) {
                    if (String(data.orderId) === String(clApp.openOrder[i]['orderID']) && String(data.orderType) === String(clApp.openOrder[i]['accType'])) {
                        clApp.openOrder[i]['reCloseDead'] = data.reClose;
                        clApp.openOrder[i]['result'] = 'isOpened';
                    }
                }
            }, 100);
        }
    }
});

socket.on('changedPair', function(data) {
    if (data.status == true)
        ChangedPair = false;
});

function finishPairLoading(errorMessage) {
    clearTimeout(pairLoadTimeout);
    clearInterval(firstRequest30min);
    pairLoadTimeout = null;
    firstRequest30minBool = false;
    clApp.changingPairLoader = false;
    clApp.loadingChart = false;
    clApp.receivingBankLoader = false;
    clApp.changePairAllow = true;
    if (errorMessage) {
        console.error(errorMessage);
        cloAlert(errorMessage);
    }
}

function prepare30MinPayload(data) {
    if (!data || !data.startTimeStopTime || !Array.isArray(data.price) || data.price.length === 0) {
        throw new Error('Invalid chart data received. Please try changing the pair again.');
    }
    var startTime = Number(data.startTimeStopTime.startTime);
    var stopTime = Number(data.startTimeStopTime.stopTime);
    if (!Number.isFinite(startTime) || !Number.isFinite(stopTime) || stopTime <= startTime || stopTime - startTime > MAX_30_MIN_RANGE_SECONDS) {
        throw new Error('Invalid chart time range received. The chart load was stopped safely.');
    }

    var validPrices = data.price.filter(function(price) {
        var timeStamp = Number(price && price.timeStamp);
        var value = Number(price && price.value);
        return Number.isFinite(timeStamp) && Number.isFinite(value) && timeStamp >= startTime && timeStamp <= stopTime;
    }).sort(function(a, b) {
        return Number(a.timeStamp) - Number(b.timeStamp);
    });

    if (validPrices.length === 0) {
        throw new Error('No valid chart prices were received. Please try again.');
    }

    data.price = validPrices.filter(function(price, index, pricesList) {
        return index === pricesList.length - 1 || Number(price.timeStamp) !== Number(pricesList[index + 1].timeStamp);
    });

    if (data.price.length > MAX_30_MIN_POINTS) {
        throw new Error('Too many chart points received. The chart load was stopped safely.');
    }

    if (data.openOrders != null && !Array.isArray(data.openOrders)) {
        throw new Error('Invalid open orders data received.');
    }
    if (data.openOrders && data.openOrders.length > MAX_OPEN_ORDERS_IN_PAYLOAD) {
        throw new Error('Too many open orders were received. The chart load was stopped safely.');
    }
    data.openOrders = data.openOrders || [];
    data.closeOrders = Array.isArray(data.closeOrders) ? data.closeOrders : [];

    return data;
}

socket.on('get30MinResult', function(data) {
    if (data && data.pair && activePairRequestPair && data.pair !== activePairRequestPair) {
        return;
    }

    if (data && data.code === 'CLO-200') {
        try {
            data = prepare30MinPayload(data);
        } catch (error) {
            finishPairLoading(error.message || 'The chart could not be loaded.');
            return;
        }
    }

    var tempExchange = data.pair;

    if (data.openOrders) {
        data.openOrders.map(function(el, i) {
            if (data.openOrders[i].result === "isClosing") {
                data.openOrders[i].result = "null";
            }
        });
    }

    if (data.code === 'CLO-200') {
        refreshFor30minRes.No = 0;
        clApp.receivingBankLoader = false;
        firstRequest30minBool = false;
        clearInterval(firstRequest30min);
        if (firstRequest30minCount++ < 1) {
            ifLoadedNewChart = false;
            prices = [];
            //			socket.emit('getMe', { publicCode: PublicCode, hiddenCode: HiddenCode, pair: clApp.selectedPair, requestChangingPair: ChangedPair });
            sendGetMe = true;
            try {
                draw30minChart(data);
                clearTimeout(pairLoadTimeout);
                pairLoadTimeout = null;
            } catch (error) {
                finishPairLoading(error.message || 'The chart could not be loaded.');
                return;
            }
            if (!againConnect) {
                //	clApp.selectedPair = ['EUR/USD:AFX'];
                clApp.selectedPair = [tempExchange];
                window[mainCharts[0]].Exchange = $('[name="selectedPair"]')[0].value;
                refreshFor30minRes.val = $('[name="selectedPair"]')[0].value;
                clApp.selectedPair = [$('[name="selectedPair"]')[0].getAttribute('value')];
            }
        }
    } else {
        finishPairLoading();
        cloAlert(data.head + ' Code: ' + data.code);
        console.log('data.head: ', data.head, ' - data.code: ', data.code);
    }
    if (data.code === 'CLO-420' || data.code === 'CLO-421' || data.code === 'CLO-422') {
        setTimeout(function() {
            // location.reload();
        }, 10000);
    }
    if (data.code === 'CLO-503') {
        refreshFor30minRes.No = refreshFor30minRes.No + 1;
        if (refreshFor30minRes.No < 3) {
            clApp.changePairAllow = true;
            clApp.readyFor30minVue(refreshFor30minRes.val);
        } else {
            refreshFor30minRes.val = 'EUR/USD:AFX';
            $('[name="selectedPair"]')[0].value = refreshFor30minRes.val;
            clApp.selectedPair = [$('[name="selectedPair"]')[0].getAttribute('value')];
            changePairAuto(refreshFor30minRes.val, function() {
                // location.reload();
            });
        }
    }
});

function changePairAuto(Exchange, callback) {
    clApp.preSelectedPair = Exchange;
    clApp.changingPairLoader = true;
    clApp.pairsToggle = false;
    var TempURL = URLname + "setpair",
        data = {
            _token: $('[name="_token"]')[0].value,
            accType: $('[name="accType"]')[0].value,
            pair: Exchange,
            ajax: 'fromPA'
        };

    var xmlhttp = new XMLHttpRequest();
    xmlhttp.open('POST', TempURL);
    xmlhttp.timeout = 15000;
    xmlhttp.setRequestHeader('Content-Type', 'application/json');
    xmlhttp.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
    xmlhttp.send(JSON.stringify(data));
    xmlhttp.onreadystatechange = function() {
        if (xmlhttp.readyState !== 4) {
            return;
        }
        if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
            changePairCount = 0;
            $('[name="selectedPair"]')[0].value = Exchange;
            clApp.selectedPair = [Exchange];

            refreshFor30minRes.val = Exchange;
            callback();
        } else {
            changePairCount++;
            if (changePairAllow) {
                changePairAllow = false;
                if (changePairCount <= 10) {
                    changePairAuto(Exchange);
                } else {
                    setTimeout(function() {
                        location.reload();
                    }, 10000);
                }
            }
        }
    }

    xmlhttp.onerror = xmlhttp.ontimeout = function() {
        finishPairLoading('Saving the selected pair failed. Please try again.');
    };
}

function checkForOdds(firstTime) {
    clAppBalance = parseFloat(clApp.balance);
    if (accType === "contest") {
        if (clAppBalance >= 2 * contestStartBalance) {
            clApp.activatedOdds = 0;
            clApp.showActivatedOdds = 0;
            clApp.beforeflipping = false;
            clApp.flipping = false;
            clApp.flippingCoin = false;
            clApp.resultFlipping = false;
            clApp.coinTypeOdds = "accelerator";
            checkForOddsRequest(firstTime);
        } else if (clAppBalance < contestRechargeLimit) {
            clApp.activatedOdds = 0;
            clApp.showActivatedOdds = 0;
            clApp.beforeflipping = false;
            clApp.flipping = false;
            clApp.flippingCoin = false;
            clApp.resultFlipping = false;
            clApp.coinTypeOdds = "chance";
            checkForOddsRequest(firstTime);
        }
    } else if (accType === "real") {
        if (clAppBalance < clApp.oddsForReal.minBalance) {
            clApp.activatedOdds = 0;
            clApp.showActivatedOdds = 0;
            clApp.beforeflipping = false;
            clApp.flipping = false;
            clApp.flippingCoin = false;
            clApp.resultFlipping = false;
            clApp.coinTypeOdds = "realChance";
            checkForOddsRequest(firstTime);
        }
    }
}

function checkForOddsRequest(firstTime) {
    var url = URLname + 'coin-flipping/check',
        data = {
            accType: accType,
            coinType: clApp.coinTypeOdds,
            contestType: ContestType
        };

    var xmlhttp = new XMLHttpRequest();
    xmlhttp.open('POST', url);
    xmlhttp.setRequestHeader('Content-Type', 'application/json');
    xmlhttp.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
    xmlhttp.setRequestHeader('X-CSRF-TOKEN', $('[name="_token"]')[0].value);
    xmlhttp.send(JSON.stringify(data));
    xmlhttp.onreadystatechange = function() {
        if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
            var data = JSON.parse(xmlhttp.responseText);

            if (data[0] == true) {
                clApp.activatedOdds = 1;
                clApp.showActivatedOdds = 1;
                if (clApp.soundOk) coinLuck.play();
                if (accType === 'contest') {
                    clApp.showActivatedOddsTxt = data[1];
                } else if (accType == 'real') {
                    clApp.showActivatedOddsTxt = data[1];
                    clApp.oddsForReal.msg = data[1];
                }
            } else {
                clApp.deactivatedOddsTxt = data[1];
                clApp.oddsForReal.msg = data[1];
                if (clApp.openOrder.length == 0) {
                    if (accType === 'contest' && firstTime) {
                        return;
                    } else {
                        cloAlert(data[1]);
                    }
                }
            }
        }
    }
}
//------- window events (blur or focus) -------------------------------
window.addEventListener('focus', function() {
    for (let i = 0; i < mainCharts.length; i++) {
        let wrapID = mainCharts[i];
        window[wrapID].toolTimeline.clear();
        // window[wrapID].Focused = true;
    }
});
//------- Do actions after loading the page-------------------------------
window.onload = function() {

    if (window.innerWidth > 991) {
        blurPCDesktop = true;
    } else {
        blurPCDesktop = false;
    }
    let tempURL = URLname + "getCustom";
    getCustom(tempURL);
    if (getCookie('closedHistory') === 'true') {
        $('.sideMenuDesktop .historyBx').fadeOut(0).removeClass('active');
        $('.historyBx ul li').removeClass('animate3D');
        $('.historyBx.active ul li').addClass('animate3D');
        var delay = 0;
        $('.historyBx.active ul li').map(function(el) {
            el.getElementsByClassName('divIn')[0].style.animationDelay = delay + 's';
            delay += 0.05;
        });
        $('.mainSide ul .MSBtn').removeClass('active');
    }
    if (getCookie('showFirstSellOrder') !== 'hadShow') {
        varShowFirstSellOrder = true;
    }
    if (getCookie('dragged') === 'true' && window.innerWidth > 991) {
        var uiPosX = parseInt(getCookie('uiPosX')),
            uiPosY = parseInt(getCookie('uiPosY'));
        if (uiPosX <= window[mainCharts[0]].WIDTHInner - 150) {
            for (let ki = 0; ki < mainCharts.length; ki++) {
                let wrapID = mainCharts[ki];
                window[wrapID].mainBtns.style.left = uiPosX + 'px';
                window[wrapID].mainBtns.style.top = uiPosY + 'px';
            }
        } else {
            for (let ki = 0; ki < mainCharts.length; ki++) {
                let wrapID = mainCharts[ki];
                window[wrapID].mainBtns.style.left = 'auto';
                window[wrapID].mainBtns.style.right = '210px';
                window[wrapID].mainBtns.style.top = '7px';
            }
        }
    }
    var newNow,
        contestDeadTimeStamp = $('[name="contestDeadTimeStamp"]')[0],
        ifRunContest = (contestDeadTimeStamp.value !== 'NoContest'),
        timeToEndContest, dateNow, timeNow;
    setInterval(function() {
        newNow = Now;
        if (ifRunContest) {
            //			$('.footerTrade .fDate').addClass('contestModeC');
            //			$('.footerTrade .fDate .Top')[0].innerHTML = $('#timeEndContest')[0].innerHTML;
            $('.footerTrade .fDate .txt')[0].innerHTML = 'Time to End';
            let endContestTS = parseInt(contestDeadTimeStamp.value);
            if (typeof window[clApp.tradeCharts[0].id].nowStamp != 'undefined') {
                timeToEndContest = (endContestTS - window[clApp.tradeCharts[0].id].nowStamp);
                if (!(isNaN(timeToEndContest))) {
                    var ddd = parseInt(timeToEndContest / 86400).toString(),
                        hhh = parseInt((timeToEndContest % 86400) / 3600).toString(),
                        mmm = parseInt((timeToEndContest % 3600) / 60).toString(),
                        sss = parseInt((timeToEndContest % 60)).toString();
                    ddd = (ddd.length == 1) ? ('0' + ddd) : ddd;
                    hhh = (hhh.length == 1) ? ('0' + hhh) : hhh;
                    mmm = (mmm.length == 1) ? ('0' + mmm) : mmm;
                    sss = (sss.length == 1) ? ('0' + sss) : sss;
                    timeNow = ddd + ' <span class="Tt">Days</span> : ' + hhh + '<span class="Tt">hours</span> : ' + mmm + '<span class="Tt">m</span> : ' + sss + '<span class="Tt">s</span>';
                    $('.fDate .Btm')[0].innerHTML = timeNow;
                    if (timeToEndContest <= 0) {
                        $('.contestModeC').fadeOut(0.3);
                    }
                }
            }
        } else {
            dateNow = moment(newNow).format('MMM DD, YYYY');
            timeNow = moment(newNow).format('HH:mm:ss');
            $('.fDate .Top')[0].innerHTML = dateNow;
            $('.fDate .Btm')[0].innerHTML = timeNow;
        }

        if (ContestType == 'Speeded') {
            if (clApp.speedednessTime.main == false) {
                clApp.speededEliminationRun = false;
            } else {
                datum = moment().unix() * 1000;
                let lastSpeededMain = moment.unix(clApp.speedednessTime.main);
                let timeToEndSpeeded = lastSpeededMain.diff(datum, 'seconds');
                if (!(isNaN(timeToEndSpeeded)) && timeToEndSpeeded >= 0) {
                    let ddd = parseInt(timeToEndSpeeded / 86400),
                        hhh = parseInt((timeToEndSpeeded % 86400) / 3600),
                        mmm = parseInt((timeToEndSpeeded % 3600) / 60).toString(),
                        sss = parseInt((timeToEndSpeeded % 60)).toString();
                    hhh += ddd * 24;
                    hhh = parseInt(hhh).toString();
                    clApp.speedednessTime.H = (hhh.length == 1) ? ('0' + hhh) : hhh;
                    clApp.speedednessTime.M = (mmm.length == 1) ? ('0' + mmm) : mmm;
                    clApp.speedednessTime.S = (sss.length == 1) ? ('0' + sss) : sss;
                } else {
                    var TempURL = URLname + "speededContest";

                    var xmlhttp = new XMLHttpRequest();
                    xmlhttp.open('GET', TempURL);
                    xmlhttp.setRequestHeader('Content-Type', 'application/json');
                    xmlhttp.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
                    xmlhttp.send();
                    xmlhttp.onreadystatechange = function() {
                        if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
                            var data = JSON.parse(xmlhttp.responseText);
                            $('[name="speededNextEliminationKicked"]')[0].value = data.speededNextEliminationKicked;
                            clApp.speededNextEliminationKicked = data.speededNextEliminationKicked;
                            $('[name="speededNextEliminationRank"]')[0].value = data.speededNextEliminationRank;
                            clApp.speedednessMinRank = data.speededNextEliminationRank;
                            $('[name="speededNextEliminationTime"]')[0].value = data.speededNextEliminationTime;
                            clApp.speedednessTime.main = data.speededNextEliminationTime;
                            if (data.this_member_kicked) {
                                cloAlert('You was removed!');
                                setTimeout(() => {
                                    location.reload();
                                }, 3000);
                            }
                        }
                    }
                }
            }
        }
    }, 1000);
    $('.pa-select ul li').on('click', function() {
        $('.pa-select .selectTime')[0].innerHTML = this.innerHTML;
        $('.pa-select .curTime')[0].value = this.getAttribute('data-val');
    });
    // Reminder End
    window.addEventListener('click', function(e) {
        var _target = e.target;
        if (_target.hasClass('selectTime'))
            $('.pa-select-slide').toggleClass('open');
        else
            $('.pa-select-slide').removeClass('open');
    }, true);

    $('.chartsOut')[0].oncontextmenu = function() {
        return false;
    }
    $('.hBox1.amountBx .hBody input')[0].onkeydown = function(e) {
        if ([46, 8, 9, 27, 13, 190].indexOf(e.keyCode) !== -1 || (e.keyCode == 65 && (e.ctrlKey === true || e.metaKey === true)) || (e.keyCode >= 35 && e.keyCode <= 40)) {
            return;
        }
        if ((e.shiftKey || (e.keyCode < 48 || e.keyCode > 57)) && (e.keyCode < 96 || e.keyCode > 105)) {
            e.preventDefault();
        }
    };
    $('#noBg').on('click', function(e) {
        e.preventDefault();
        window[mainCharts[0]].chart.style.backgroundImage = 'none';
        if ($('.nightMode .R .checkbx')[0].getAttribute('checked') == 'checked') {
            var nightModeVar = true;

        } else {
            var nightModeVar = false;
        }
        //		var trSend = isNumber( $('.settingsBg .displaySet .showOpacity')[0].getAttribute('data-tr') )? $('.settingsBg .displaySet .showOpacity')[0].getAttribute('data-tr') : 60;
        var TempURL = URLname + "setCustom",
            setting = {
                nightMode: nightModeVar,
                tr: $('#sliderTransparency')[0].getAttribute('data-tr'),
                bg: getTheStyle(window[mainCharts[0]].chart, 'backgroundImage')
            };
        setCustom(TempURL, setting);
    });

    if (isThisMobile) {
        $('#sliderTransparency')[0].addEventListener("touchstart", function() {
            $('.settingsBg .displaySet .showOpacity')[0].fadeIn(0.3);
        }, true);
        $('#sliderTransparency')[0].addEventListener("touchend", function() {
            $('.settingsBg .displaySet .showOpacity')[0].fadeOut(0.2);
        }, false);
        $('#sliderTransparency')[0].addEventListener("touchcancel", function() {
            $('.settingsBg .displaySet .showOpacity')[0].fadeOut(0.2);
        }, false);
    } else {
        $('#sliderTransparency').on('mousedown', function() {
            $('.settingsBg .displaySet .showOpacity')[0].fadeIn(0.3);
        });
        $('#sliderTransparency').on('mouseup', function() {
            $('.settingsBg .displaySet .showOpacity')[0].fadeOut(0.2);
        });
    }

    // $('.bgImgCarousel img').on('click', function () {
    // 	var imageBg = 'url("' + this.getAttribute('data-main') + '")';
    //     console.log(window[mainCharts[0]].chart, imageBg);
    // 	window[mainCharts[0]].chart.style.backgroundImage = imageBg;
    // 	if ($('.nightMode .R .checkbx')[0].getAttribute('checked') == 'checked') {
    // 		var nightModeVar = true;
    // 	}
    // 	else if ($('.nightMode .R .checkbx')[0].getAttribute('checked') != 'checked') {
    // 		var nightModeVar = false;
    // 	}
    // 	//		var trSend = isNumber( $('.settingsBg .displaySet .showOpacity')[0].getAttribute('data-tr') )? $('.settingsBg .displaySet .showOpacity')[0].getAttribute('data-tr') : 60;
    // 	var TempURL = URLname + "setCustom", setting = {nightMode: nightModeVar, tr: $('#sliderTransparency')[0].getAttribute('data-tr'), bg: imageBg};
    // 	setCustom(TempURL, setting);
    // });

    var imgWrapWidth = 100 * $('.bgImgCarousel .Inner img').length;
    let settingBoxWidth = (window.innerWidth > 767) ? 570 : window.innerWidth - 60;
    if (imgWrapWidth < settingBoxWidth) {
        $('.bgImgCarousel .next,.bgImgCarousel .prev').fadeOut(0);
    }


    $('#RESET').on('click', function(e) {
        e.preventDefault();
        var TempURL = URLname + "setCustom";
        var setting = 'default';
        setCustom(TempURL, setting);
        var imgURL = 'url(' + $('input[name="mainURL"]')[0].value + '/front-files/media/img/backgrounds/traderoom/traderoom-bg1.jpg)';
        window[mainCharts[0]].chart.style.backgroundImage = imgURL;
        deleteCookie('dragged');
        deleteCookie('closedHistory');
        $('.sideMenuDesktop .historyBx').fadeOut(0).removeClass('active');
        $('.historyBx ul li').removeClass('animate3D');
        $('.historyBx.active ul li').addClass('animate3D');
        var delay = 0;
        $('.historyBx.active ul li').map(function(el) {
            el.getElementsByClassName('divIn')[0].style.animationDelay = delay + 's';
            delay += 0.05;
        });
        $('.mainSide ul .MSBtn').removeClass('active');
        $('.historyToggleSidebar')[0].click();
        if ($('.nightMode .R .checkbx')[0].getAttribute('checked') != 'checked') {
            $('.nightMode .R .checkbx')[0].click();
        }
        if (window.innerWidth > 991) {
            window[mainCharts[0]].mainBtns.style.left = 'auto';
            window[mainCharts[0]].mainBtns.style.right = '210px';
            window[mainCharts[0]].mainBtns.style.top = '7px';
        }
        var bgTransparency = 60;
        if ($('html')[0].hasClass('lightMode')) {
            var colorBg = 'rgba(255,255,255,' + bgTransparency / 100 + ')';
            stroke1 = 'rgba(255, 255, 255, 0.12)';
            stroke2 = 'rgba(2, 8, 13, 0.22)';
        } else {
            var colorBg = 'rgba(2,8,13,' + bgTransparency / 100 + ')';
            stroke1 = 'rgba(255, 255, 255, 0.12)';
            stroke2 = 'rgba(2, 8, 13, 0.4)';
        }
        window[mainCharts[0]].chart.querySelector('.before').style.backgroundColor = colorBg;
        for (let ki = 0; ki < mainCharts.length; ki++) {
            let wrapID = mainCharts[ki];
            setXvlaues(wrapID);
            setYvlaues(wrapID);
        }
        $('.settingsBg .displaySet .showOpacity')[0].innerHTML = bgTransparency + '%';
        $('.settingsBg .displaySet .showOpacity')[0].setAttribute('data-tr', bgTransparency);
        $("#sliderTransparency").slider({
            range: "min",
            value: bgTransparency,
            min: 60,
            max: 99
        });
    });
    var tAmount = parseFloat($('.amountBx.hBox1 .hBody .Text')[0].value);
    var profitRes = $('.profitBx .Inner .Btm')[0];
    $('.amountBx.hBox1 .hBody .Text').on('blur', function() {
        var amountTemp = parseFloat(this.value);
        if (amountTemp < 1 || isNaN(amountTemp)) {
            this.value = 1;
            tAmount = parseFloat($('.amountBx.hBox1 .hBody .Text')[0].value);
            profitRes.innerHTML = (parseFloat($('.profitBx .Right .Text')[0].innerHTML) * tAmount / 100).toFixed(2);
        }
    });
    profitRes.innerHTML = (parseFloat($('.profitBx .Right .Text')[0].innerHTML) * tAmount / 100).toFixed(2);
    $('.amountBx.hBox1 .hBody .Text').on('keyup', function() {
        var tAmount = parseFloat(this.value);
        var inputVal = this.value;
        if (parseInt(inputVal) >= maximumTrade) {
            this.value = maximumTrade;
            tAmount = parseFloat(this.value);
        }
        if (isNumber(parseFloat(inputVal))) {
            profitRes.innerHTML = (parseFloat($('.profitBx .Right .Text')[0].innerHTML) * tAmount / 100).toFixed(2);
        } else {
            profitRes.innerHTML = '__';
        }
    });
    $('.amountBx .IconP').on('click', function() {
        var amountTemp = parseFloat($('.amountBx .hBody .Text')[0].value);
        if (amountTemp >= maximumTrade) {
            $('.amountBx .hBody .Text')[0].value = maximumTrade;
            return false;
        }
        $('.amountBx .hBody .Text')[0].value = ++amountTemp;
        var tAmount = parseFloat($('.amountBx.hBox1 .hBody .Text')[0].value);
        $('.profitBx .Inner .Btm')[0].innerHTML = (parseFloat($('.profitBx .Right .Text')[0].innerHTML) * tAmount / 100).toFixed(2);
    });
    $('.amountBx .IconM').on('click', function() {
        var amountTemp = parseFloat($('.amountBx .hBody .Text')[0].value);
        if (amountTemp < 2) {
            $('.amountBx .hBody .Text')[0].value = 1;
            return false;
        }
        $('.amountBx .hBody .Text')[0].value = --amountTemp;
        var tAmount = parseFloat($('.amountBx.hBox1 .hBody .Text')[0].value);
        $('.profitBx .Inner .Btm')[0].innerHTML = parseFloat($('.profitBx .Right .Text')[0].innerHTML) * tAmount / 100;
    });
    $('.nightMode .R .checkbx').on('change', function() {
        if (this.getAttribute('checked') == 'checked') {
            $('.nightMode .R .checkbx').map(function(el, i) {
                el.removeAttribute('checked');
            });
            $('html')[0].addClass('lightMode');
            var nightModeVar = false;
        } else {
            $('.nightMode .R .checkbx').map(function(el, i) {
                el.setAttribute('checked', 'checked');
            });
            $('html')[0].removeClass('lightMode');
            var nightModeVar = true;
        }
        //		var trSend = isNumber( $('.settingsBg .displaySet .showOpacity')[0].getAttribute('data-tr') )? $('.settingsBg .displaySet .showOpacity')[0].getAttribute('data-tr') : 60;
        var TempURL = URLname + "setCustom",
            setting = {
                nightMode: nightModeVar,
                tr: $('#sliderTransparency')[0].getAttribute('data-tr'),
                bg: getTheStyle(window[mainCharts[0]].chart, 'background-image')
            };
        setCustom(TempURL, setting);
        let sliderTransparency = $('.showOpacity')[0].getAttribute('data-tr');
        bgTransparency = (typeof sliderTransparency != 'undefined') ? sliderTransparency : 60;

        if ($('html')[0].hasClass('lightMode')) {
            var colorBg = 'rgba(255,255,255,' + bgTransparency / 100 + ')';
            stroke1 = 'rgba(255, 255, 255, 0.12)';
            stroke2 = 'rgba(2, 8, 13, 0.22)';
        } else {
            var colorBg = 'rgba(2,8,13,' + bgTransparency / 100 + ')';
            stroke1 = 'rgba(255, 255, 255, 0.12)';
            stroke2 = 'rgba(2, 8, 13, 0.4)';
        }
        window[mainCharts[0]].chart.querySelector('.before').style.backgroundColor = colorBg;
        for (let ki = 0; ki < mainCharts.length; ki++) {
            let wrapID = mainCharts[ki];
            setXvlaues(wrapID);
            setYvlaues(wrapID);
        }
        $('.settingsBg .displaySet .showOpacity')[0].innerHTML = bgTransparency + '%';
        $('.settingsBg .displaySet .showOpacity')[0].setAttribute('data-tr', bgTransparency);
    });
    $('.historyToggle').on('click', function(e) {
        e.preventDefault();
        this.closestByClass('historyBx').fadeToggle(0.3).toggleClass('active');
        $('.mainSide ul .MSBtn').removeClass('active');
        setCookie('closedHistory', 'true');
        $('.mainSide .historyBx ul li').map(function(el, i) {
            el.removeClass('animate3D');
        });
    });
    $('.mainSide ul .MSLi .MSBtn').map(function(el, i) {
        el.addEventListener('click', function(e) {
            e.preventDefault();
            clApp.expandSide = (clApp.expandSide === false) ? true : clApp.expandSide;
            deleteCookie('closedHistory');
            $('.mainSide .historyBx').map(function(jl, j) {
                if (i !== j)
                    $('.mainSide .historyBx')[j].fadeOut(0.3).removeClass('active');
            });
            $('.mainSide .historyBx')[i].fadeIn(0.3).addClass('active');
            $('.mainSide ul .MSLi .MSBtn').map(function(jl, j) {
                if (i !== j)
                    $('.mainSide ul .MSLi .MSBtn')[j].removeClass('active');
            });
            el.addClass('active');

            if (el.hasClass('active')) {
                setCookie('closedHistory', 'false');
            } else {
                setCookie('closedHistory', 'true');
            }
            $('.mainSide .historyBx ul li').removeClass('animate3D');
            $('.mainSide .historyBx.active ul li').addClass('animate3D');
            var delay = 0;
            $('.mainSide .historyBx.active ul li').map(function(el) {
                el.getElementsByClassName('divIn')[0].style.animationDelay = delay + 's';
                delay += 0.05;
            });
            //			-----------------------------
            let counterToggle = 0;
            let wrapID = clApp.tradeCharts[0].id;
            let expandToggleInterval = setInterval(function() {
                drawUpdateC(wrapID, false);

                let sideTempW = (window.innerWidth >= 992) ? parseInt(getTheStyle($('.mainSide')[0], 'width')) : 0;
                $('.chartsBx').animate({
                    'left': (sideTempW + 10) + 'px'
                }, 0.3);
                $('.currenciesWrap').animate({
                    'left': (sideTempW + 270) + 'px'
                }, 0.3);
                if (window[wrapID].isLoadingNewPrice) {
                    clApp.leftBackgroundLoding = sideTempW;
                }

                if (counterToggle++ > 10) {
                    clearInterval(expandToggleInterval);
                    //	------- set buttons possition -----------------
                    setTimeout(function() {
                        let sideTempW = (window.innerWidth >= 992) ? parseInt(getTheStyle($('.mainSide')[0], 'width')) : 0;
                        $('.chartsBx').animate({
                            'left': (sideTempW + 10) + 'px'
                        }, 0.3);
                        $('.currenciesWrap').animate({
                            'left': (sideTempW + 270) + 'px'
                        }, 0.3);
                        if (window[wrapID].isLoadingNewPrice) {
                            clApp.leftBackgroundLoding = sideTempW;
                        }
                    }, 400);
                }
            }, 32);
        })
    });

    $('.AlertOk .CLOSE').on('click', function(e) {
        e.preventDefault();
        var _this = this;
        _this.closestByClass('AlertOk').slideUp(0.3, null, function() {
            _this.closestByClass('AlertOk').find('.Txt')[0].innerHTML = '';
        });
    });
    $('.AlertNOk .CLOSE').on('click', function(e) {
        e.preventDefault();
        var _this = this;
        _this.closestByClass('AlertNOk').slideUp(0.3, null, function() {
            _this.closestByClass('AlertNOk').find('.Txt')[0].innerHTML = ''
        });
    });
    $('.suggestForm button').on('click', function(e) {
        e.preventDefault();
        var Form = this.closestByClass('suggestForm')[0];
        var sMessage = Form.find('textarea')[0].value;
        if (sMessage.indexOf('<') >= 0 || sMessage.indexOf('>') >= 0) {
            $('#suggestIdea .AlertOk, #suggestIdea .AlertNOk').slideUp(0.3);
            $('#suggestIdea .AlertNOk').map(function(el, i) {
                el.find('.Txt')[0].innerHTML = 'Dear ' + $('.acountName .Text')[0].innerHTML + ', You entered invalid characters, please check it and try again.';
            });
            $('#suggestIdea .AlertNOk').slideDown(0.3);
            return;
        }
        var url = URLname2 + 'saveSuggest',
            data = {
                id: Form.getAttribute('data-id'),
                massage: Form.find('textarea')[0].value
            };

        var xmlhttp = new XMLHttpRequest();
        xmlhttp.open('POST', url);
        xmlhttp.setRequestHeader('Content-Type', 'application/json');
        xmlhttp.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
        xmlhttp.setRequestHeader('X-CSRF-TOKEN', $('[name="_token"]')[0].value);
        xmlhttp.send(JSON.stringify(data));
        xmlhttp.onreadystatechange = function() {
            if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
                var data = JSON.parse(xmlhttp.responseText);
                if (data === 'saved') {
                    Form.find('textarea')[0].value = '';
                    $('#suggestIdea .AlertOk, #suggestIdea .AlertNOk').slideUp(0.3);
                    $('#suggestIdea .AlertOk').map(function(el, i) {
                        el.find('.Txt')[0].innerHTML = 'Thank you,\nYour suggestion has been submitted successfully!';
                    });
                    $('#suggestIdea .AlertOk').slideDown(0.3);
                }
            }
        }
    });

    $('.toggledSideWrap .historyBx').fadeOut(0);
    //	setTimeout(function(){
    //		showWelcome10();
    //	}, 10000);
    if (getCookie('muted') === 'false') {
        clApp.soundOk = false;
    };

    setTimeout(() => {
        cloAlert('To improve the quality of the trading room, the page will be reloaded and then you will be redirected to the TradeRoom page.');
        setTimeout(() => {
            location.reload();
        }, 9000);
    }, 21600000);
};



// ------ Ready For Send ------------------------------
function changePairClick(Exchange) {
    clApp.preSelectedPair = Exchange;
    clApp.changingPairLoader = true;
    clApp.pairsToggle = false;
    var TempURL = URLname + "setpair",
        data = {
            _token: $('[name="_token"]')[0].value,
            accType: $('[name="accType"]')[0].value,
            pair: Exchange,
            ajax: 'fromPA'
        };

    var xmlhttp = new XMLHttpRequest();
    xmlhttp.open('POST', TempURL);
    xmlhttp.timeout = 15000;
    xmlhttp.setRequestHeader('Content-Type', 'application/json');
    xmlhttp.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
    xmlhttp.send(JSON.stringify(data));
    xmlhttp.onreadystatechange = function() {
        if (xmlhttp.readyState !== 4) {
            return;
        }
        if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
            changePairCount = 0;
            changePairAllow = false;
            let wrapID = mainCharts[0];
            $('[name="selectedPair"]')[0].value = Exchange;
            clApp.selectedPair = [Exchange];

            refreshFor30minRes.val = Exchange;
            clApp.selectedPair = [Exchange];
            window[wrapID].Exchange = Exchange;
            window[wrapID].selectedAsset = Exchange;

            let tempPair = Exchange;
            tempPair = tempPair.split(':');
            window[wrapID].exchangeName = tempPair[0];

            $('.CrBody .selectAsInner .assest').map(function(el, i) {
                if (el.find('.Name')[0].getAttribute('data-name') === Exchange) {
                    window[wrapID].exchangeName = el.find('.Name')[0].innerHTML;
                    $('.currPairName').map(function(elem) {
                        elem.innerHTML = window[wrapID].exchangeName;
                    });
                }
            });

            let thIndx = ((findIndexFromValue(pairNames, 'pairCode', window[wrapID].exchangeName)) >= 0) ? (findIndexFromValue(pairNames, 'pairCode', window[wrapID].exchangeName)) : (findIndexFromValue(pairNames, 'pairName', window[wrapID].exchangeName));
            if ((pairNames.length > 0) && (thIndx >= 0)) {
                $('header .profitBx .Right .Text')[0].innerHTML = parseFloat(pairNames[thIndx].percent);
            }
            var tAmount = parseFloat($('.amountBx.hBox1 .hBody .Text')[0].value);
            $('.profitBx .Inner .Btm')[0].innerHTML = (parseFloat($('.profitBx .Right .Text')[0].innerHTML) * tAmount / 100).toFixed(2);

            assetTimes = 0;
        } else {
            changePairCount++;
            if (changePairAllow) {
                changePairAllow = false;
                if (changePairCount <= 5) {
                    changePairClick(Exchange);
                } else {
                    setTimeout(function() {
                        location.reload();
                    }, 10000);
                }
                setTimeout(function() {
                    changePairAllow = true;
                }, 3000);
            }
        }
    }
    xmlhttp.onerror = xmlhttp.ontimeout = function() {
        finishPairLoading('Saving the selected pair failed. Please try again.');
    };
}

function readyFor30min(Exchange, againConnectBool) {
    againConnect = againConnectBool;
    clearInterval(firstRequest30min);
    clearTimeout(pairLoadTimeout);
    firstRequest30minBool = true;
    firstRequest30minCounter = 0;
    activePairRequestPair = Exchange;

    function emit30MinRequest() {
        if (Exchange !== activePairRequestPair) {
            return;
        }
        socket.emit('get30Min', {
            _token: $('[name="_token"]')[0].value,
            psType: '30min',
            publicCode: PublicCode,
            hiddenCode: HiddenCode,
            accType: $('[name="accType"]')[0].value,
            pair: Exchange,
            contestType: ContestType
        });
    }

    //	Exchange = 'EUR/USD:AFX';
    setTimeout(function() {
        emit30MinRequest();
    }, 100);

    pairLoadTimeout = setTimeout(function() {
        if (Exchange === activePairRequestPair) {
            finishPairLoading('Receiving chart data timed out. Please try changing the pair again.');
        }
    }, 35000);

    firstRequest30min = setInterval(firstR30minFunc, 15000);

    function firstR30minFunc() {
        if (firstRequest30minCounter++ > 3) {
            firstRequest30minBool = false;
            clearInterval(firstRequest30min);
        }
        if (firstRequest30minBool) {
            emit30MinRequest();
        }
    }
}

//--------- Get pairs payouts before change pair ------------------
function getPairsPayouts() {
    if (clApp.pairsToggle) {
        var TempURL = URLname + 'pairsList?accountType=' + $('[name="accType"]')[0].value;

        var xmlhttp = new XMLHttpRequest();
        xmlhttp.open('GET', TempURL);
        xmlhttp.setRequestHeader('Content-Type', 'application/json');
        xmlhttp.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
        xmlhttp.send();
        xmlhttp.onreadystatechange = function() {
            if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
                var data = JSON.parse(xmlhttp.responseText);
                data.forEach(function(x) {
                    var xi = '.CrBody .selectAsInner .Name[data-name="' + x.pair_name_dxfeed + '"] ~ .profit';
                    if (x.for_market_closed == 1) {
                        $(xi).html(x.payout + '%');
                    } else {
                        $(xi).html('Available on monday');
                    }
                });

                var activePayOut = parseFloat($('.CrBody .selectAsInner .assest.active .profit').html());
                $('.profitBx .Right .Text')[0].innerHTML = activePayOut;

                var profitRes = $('.profitBx .Inner .Btm')[0];
                var tAmount = parseFloat($('.amountBx.hBox1 .hBody .Text')[0].value);
                if (isNumber(tAmount)) {
                    profitRes.html((parseFloat(activePayOut) * tAmount / 100).toFixed(2));
                } else {
                    profitRes.html('__');
                }

                getPairsPayoutsCounter = 0;
            } else if ((xmlhttp.readyState != 2 || xmlhttp.readyState != 4) && xmlhttp.status != 200) {
                getPairsPayoutsCounter++;
                if (getPairsPayoutsCounter < 5) {
                    getPairsPayouts();
                }
            }
        }
    }
}
//------- zoom function -------------------------------
function drawZoom(wrapID) {
    window[wrapID].points = 0;
    window[wrapID].bcCanvasDraw = false;
    window[wrapID].currDraw = false;
    window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
    window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
    var start = Math.floor(window[wrapID].firstStartStop.s);
    var end = Math.floor(window[wrapID].firstStartStop.e);
    window[wrapID].timeInterval = Math.floor(window[wrapID].firstStartStop.interval);
    start = (start < 0) ? 0 : start;
    end = (end < (start + window[wrapID].partX * window[wrapID].timeInterval)) ? prices.length : end;
    window[wrapID].minTime = moment(prices[start].x);
    window[wrapID].maxTime = moment(prices[start].x).add((window[wrapID].partX * window[wrapID].timeInterval) - (window[wrapID].timeInterval / 2), 's');
    window[wrapID].miniPrices = [];
    for (var i = start, j = 0; i < end; i++, j++) {
        window[wrapID].miniPrices[j] = prices[i];
    }
    window[wrapID].lastMaxYtemp = window[wrapID].maxYtemp = (typeof window[wrapID].miniPrices.max() === 'undefined') ? window[wrapID].lastMaxYtemp : window[wrapID].miniPrices.max();
    window[wrapID].lastMinYtemp = window[wrapID].minYtemp = (typeof window[wrapID].miniPrices.min() === 'undefined') ? window[wrapID].lastMinYtemp : window[wrapID].miniPrices.min();
    window[wrapID].maxY = parseFloat(window[wrapID].maxYtemp) + parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
    window[wrapID].minY = parseFloat(window[wrapID].minYtemp) - parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
    if (window[wrapID].minY === window[wrapID].maxY) {
        window[wrapID].maxY = window[wrapID].maxY + 0.0003;
        window[wrapID].minY = window[wrapID].minY - 0.0003;
    }
    setXvlaues(wrapID);
    drawUpdateC(wrapID, true);
}

function endDrawZoom(wrapID) {
    window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
    window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
    window[wrapID].clickAllow = true;
    window[wrapID].zoomInOut = true;
    drawUpdateC(wrapID, true);
    makeHandlePos(wrapID, -1);
}
//------- Left Right Function : a function for left and right click -------------------------------
function drawLR(wrapID) {
    window[wrapID].points = 0;
    var start = Math.floor(window[wrapID].firstLRArr.s);
    var end = Math.floor(window[wrapID].firstLRArr.e);
    start = (start < 0) ? 0 : start;
    end = (end < (start + window[wrapID].partX * window[wrapID].timeInterval)) ? prices.length : end;
    window[wrapID].minTime = moment(prices[start].x);
    window[wrapID].maxTime = moment(prices[start].x).add((window[wrapID].partX * window[wrapID].timeInterval) - (window[wrapID].timeInterval / 2), 's');

    var sign = window[wrapID].goRbool ? 1 : -1;
    window[wrapID].TemMaxT = moment(window[wrapID].maxTime).add(sign * window[wrapID].timeInterval * 3 / 2, 's');
    window[wrapID].miniPrices = [];
    for (var i = start, j = 0; i < end; i++, j++) {
        window[wrapID].miniPrices[j] = prices[i];
    }
    window[wrapID].lastMaxYtemp = window[wrapID].maxYtemp = (typeof window[wrapID].miniPrices.max() === 'undefined') ? window[wrapID].lastMaxYtemp : window[wrapID].miniPrices.max();
    window[wrapID].lastMinYtemp = window[wrapID].minYtemp = (typeof window[wrapID].miniPrices.min() === 'undefined') ? window[wrapID].lastMinYtemp : window[wrapID].miniPrices.min();
    window[wrapID].maxY = parseFloat(window[wrapID].maxYtemp) + parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
    window[wrapID].minY = parseFloat(window[wrapID].minYtemp) - parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
    if (window[wrapID].minY === window[wrapID].maxY) {
        window[wrapID].maxY = window[wrapID].maxY + 0.0003;
        window[wrapID].minY = window[wrapID].minY - 0.0003;
    }
    window[wrapID].bcCanvasDraw = false;
    window[wrapID].currDraw = false;
    window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
    window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
    setXvlaues(wrapID);
    drawUpdateC(wrapID, false);
    if (moment(Now).isBefore(window[wrapID].TemMaxT) && window[wrapID].goRbool) {
        window[wrapID].Focused = true;
    }
}

function endDrawLR(wrapID) {
    window[wrapID].bcCanvasDraw = true;
    window[wrapID].currDraw = true;
    window[wrapID].clickAllow = true;
    setXvlaues(wrapID);
    drawUpdateC(wrapID, true);
    if (moment(Now).isBefore(window[wrapID].TemMaxT) && window[wrapID].goRbool) {
        window[wrapID].Focused = true;
    }
}



//------- go Right & Left functions -------------------------------
function goLeftFunc(wrapID, unit, clickOneMore, xUnit) {
    window[wrapID].startTime = prices[0].x;
    var tempT = moment(window[wrapID].minTime).add(-(window[wrapID].timeInterval), 's');
    var rep = prices.length - (window[wrapID].miniPrices.length + window[wrapID].timeInterval);
    var goClickAllow = window[wrapID].clickAllow || clickOneMore;

    let startTimeTempTime = moment(window[wrapID].startTime).add(window[wrapID].timeInterval * 2, 's');
    if (moment(startTimeTempTime).isAfter(tempT)) {
        if (!window[wrapID].isLoadingNewPrice && window[wrapID].historicalTickCounter < 25) {
            startMoreLoadingData(wrapID);
            window[wrapID].startTime = prices[0].x;
            tempT = moment(window[wrapID].minTime).add(-(window[wrapID].timeInterval), 's');
        }
    }

    if (moment(tempT).isAfter(window[wrapID].startTime) && (rep > 0) && goClickAllow) {
        window[wrapID].clickAllow = false;
        window[wrapID].Focused = false;
        window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        window[wrapID].lRMinTime = window[wrapID].minTime;
        window[wrapID].lRMaxTime = moment(window[wrapID].maxTime).add(1 + window[wrapID].timeInterval / 2, 's');
        window[wrapID].goRbool = false;

        var sign = window[wrapID].goRbool ? 1 : -1;
        var min = window[wrapID].lRMinTime,
            max = window[wrapID].lRMaxTime;
        var tempRMTime = (findindexTime(max) < 0) ? prices.length : findindexTime(max);
        window[wrapID].firstLRArr = {
            s: findindexTime(min),
            e: tempRMTime
        };
        min = moment(window[wrapID].lRMinTime).add(sign * unit * xUnit * (window[wrapID].timeInterval), 's');
        max = moment(window[wrapID].lRMaxTime).add(sign * unit * xUnit * (window[wrapID].timeInterval), 's');
        tempRMTime = (findindexTime(max) < 0) ? prices.length : findindexTime(max);
        min = (findindexTime(min) < 1) ? 1 : findindexTime(min);
        window[wrapID].leftRightArr = {
            s: min,
            e: tempRMTime
        };

        TweenLite.lagSmoothing(0);
        TweenLite.ticker.useRAF(false);
        TweenLite.ticker.fps(20);
        TweenLite.killTweensOf(this, true);
        xUnit = (xUnit >= 2) ? xUnit / 2 : xUnit;
        window[wrapID].points = 0;
        window[wrapID].bcCanvasDraw = false;
        window[wrapID].currDraw = false;
        window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        window[wrapID].clearLastC = true;
        TweenLite.to(window[wrapID].firstLRArr, 0.5 * xUnit, {
            s: window[wrapID].leftRightArr.s,
            e: window[wrapID].leftRightArr.e,
            onUpdate: drawLR,
            onComplete: endDrawLR,
            onUpdateParams: [wrapID],
            onCompleteParams: [wrapID],
            ease: Power1.easeOut
        });
        setTimeout(function() {
            window[wrapID].clearLastC = false;
        }, 1000);
    }
}

function goRightFunc(wrapID, unit, clickOneMore, xUnit) {
    var tempT = moment(window[wrapID].maxTime);
    var goClickAllow = window[wrapID].clickAllow || clickOneMore;
    if (moment(Now).isAfter(tempT) && goClickAllow) {
        window[wrapID].clickAllow = false;
        window[wrapID].Focused = false;
        window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        window[wrapID].lRMinTime = window[wrapID].minTime;
        window[wrapID].lRMaxTime = moment(window[wrapID].maxTime).add(1 + window[wrapID].timeInterval / 2, 's');
        window[wrapID].goRbool = true;

        var tempRMTime = (findindexTime(window[wrapID].lRMaxTime) < 0) ? prices.length : findindexTime(window[wrapID].lRMaxTime);
        var sign = window[wrapID].goRbool ? 1 : -1;
        window[wrapID].firstLRArr = {
            s: findindexTime(window[wrapID].lRMinTime),
            e: tempRMTime
        };
        var max = moment(window[wrapID].lRMaxTime).add(sign * unit * xUnit * window[wrapID].timeInterval, 's');
        tempRMTime = (findindexTime(max) < 0) ? prices.length : findindexTime(max);
        var tempRMMin = (findindexTime(max) < 0) ? parseInt(tempRMTime - 2.5 * window[wrapID].timeInterval) : (tempRMTime - window[wrapID].partX * window[wrapID].timeInterval);
        window[wrapID].leftRightArr = {
            s: tempRMMin,
            e: tempRMTime
        };

        TweenLite.lagSmoothing(0);
        TweenLite.ticker.useRAF(false);
        TweenLite.ticker.fps(20);
        TweenLite.killTweensOf(this, true);
        xUnit = (xUnit >= 2) ? xUnit / 2 : xUnit;
        window[wrapID].points = 0;
        window[wrapID].bcCanvasDraw = false;
        window[wrapID].currDraw = false;
        window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        TweenLite.to(window[wrapID].firstLRArr, 0.5 * xUnit, {
            s: window[wrapID].leftRightArr.s,
            e: window[wrapID].leftRightArr.e,
            onUpdate: drawLR,
            onComplete: endDrawLR,
            onUpdateParams: [wrapID],
            onCompleteParams: [wrapID],
            ease: Power1.easeOut
        });
    }
}
//------- goDrawLiveChart -------------------------------
//function goDrawLiveChart() {
//	setMainInterval = setInterval(function () {
//		var tIT = $('.OuterM .curTime')[0].value,
//			tempX = 0;
//		for (var inX in orders){
//			tempX++;
//		}
//		if (setOrder === 'true' && tempX > 0) {
//			socket.emit( 'setOrder', {
//				_token       : $( '[name="_token"]' )[0].value,
//				psType       : 'price',
//				setOrder     : setOrder,
//				orders       : orders,
//				timeIntervals: tIT,
//				amount       : $( '.amountBx .hBody input' )[0].value,
//				publicCode   : PublicCode,
//				hiddenCode   : HiddenCode,
//				accType      : $( '[name="accType"]' )[0].value,
//				pair         : clApp.selectedPair
//			});
//		}
//		if (setOrder === 'true') {
//			setOrder = 'false';
//			orders = [];
//		}
//	}, 1000);
//}
//------- write x Axes -------------------------------
function setXvlaues(wrapID) {
    window[wrapID].xAxes.beginPath();
    window[wrapID].xAxes.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
    window[wrapID].xAxes.lineWidth = 0;
    window[wrapID].xAxes.font = (window[wrapID].WIDTHInner <= 717) ? '10px Vazir' : '12px Vazir';
    window[wrapID].xAxes.textAlign = 'center';
    window[wrapID].xAxes.textBaseline = 'bottom';
    window[wrapID].xAxes.fillStyle = '#777';

    let timePeriod = window[wrapID].timeInterval;
    if (timePeriod > 60) {
        timePeriod = (Math.ceil(timePeriod / 60)) * 60;
        coefficientTimePeriod = ((timePeriod / 60) > 30) ? 60 : ((timePeriod / 60) > 20) ? 30 : ((timePeriod / 60) > 12) ? 20 : ((timePeriod / 60) > 6) ? 12 : ((timePeriod / 60) > 3) ? 6 : 3;
        timePeriod = ((timePeriod / 60) % coefficientTimePeriod != 0) ? timePeriod + (coefficientTimePeriod - ((timePeriod / 60) % coefficientTimePeriod)) * 60 : timePeriod;
    }
    let minToMax = 5;
    if (isThisMobile) {
        minToMax = 4;
    }
    let minTimeSec = parseInt(timePeriod - moment(window[wrapID].minTime).format('s'));

    let momentMinTime = moment(window[wrapID].minTime).add(minTimeSec, 's');
    let valueX1Temp = (moment(momentMinTime).format('m') % (Math.ceil(timePeriod / 60))) * 60;
    let parseValueX1TempBefore = (moment(momentMinTime).format('s')) % 60 + valueX1Temp;
    let parseValueX1Temp = moment(momentMinTime).add(-1 * parseValueX1TempBefore, 's');

    window[wrapID].xAxes.save();
    window[wrapID].xAxes.strokeStyle = stroke3;
    window[wrapID].xAxes.lineWidth = 0.5;
    for (let j = 1; j < 5; j++) {
        window[wrapID].xAxes.beginPath();
        valueX2 = getPosX(wrapID, moment(parseValueX1Temp).add(-1 * (j * (timePeriod) / 5), 's'));
        window[wrapID].xAxes.moveTo(parseInt(valueX2), 0);
        window[wrapID].xAxes.lineTo(parseInt(valueX2), window[wrapID].ctx.h);
        window[wrapID].xAxes.stroke();
        window[wrapID].xAxes.closePath();
    }
    window[wrapID].xAxes.restore();

    for (let i = 0; i <= minToMax; i++) {
        let valueXLess60 = moment(window[wrapID].minTime).add(i * timePeriod + minTimeSec, 's');

        let parseValueX1TempInner = moment(parseValueX1Temp).add(i * (timePeriod), 's');

        let valueX = (timePeriod <= 60) ? getPosX(wrapID, valueXLess60) : getPosX(wrapID, parseValueX1TempInner),
            valueXX = (timePeriod <= 60) ? moment(valueXLess60).format('HH:mm:ss') : moment(parseValueX1TempInner).format('HH:mm:ss');

        window[wrapID].xAxes.save();
        window[wrapID].xAxes.fillText(valueXX, valueX, window[wrapID].ctx.h - 5);
        window[wrapID].xAxes.beginPath();
        window[wrapID].xAxes.strokeStyle = stroke1;
        window[wrapID].xAxes.lineWidth = 0.5;

        window[wrapID].xAxes.moveTo(parseInt(valueX), 0);
        window[wrapID].xAxes.lineTo(parseInt(valueX), window[wrapID].ctx.h - 26);
        window[wrapID].xAxes.stroke();
        window[wrapID].xAxes.closePath();

        window[wrapID].xAxes.strokeStyle = stroke3;
        for (let j = 1; j < 5; j++) {
            window[wrapID].xAxes.beginPath();
            xValSub = getPosX(wrapID, moment(parseValueX1TempInner).add((j * (timePeriod) / 5), 's'));
            window[wrapID].xAxes.moveTo(parseInt(xValSub), 0);
            window[wrapID].xAxes.lineTo(parseInt(xValSub), window[wrapID].ctx.h);
            window[wrapID].xAxes.stroke();
            window[wrapID].xAxes.closePath();
        }
        window[wrapID].xAxes.restore();
    }
}
//------- write y Axes -------------------------------
function setYvlaues(wrapID) {
    window[wrapID].yAxes.beginPath();
    window[wrapID].yAxes.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
    window[wrapID].yAxes.lineWidth = 0;
    window[wrapID].yAxes.font = (window[wrapID].WIDTHInner <= 717) ? '10px Vazir' : '12px Vazir';
    window[wrapID].yAxes.textAlign = 'right';
    window[wrapID].yAxes.textBaseline = 'middle';
    window[wrapID].yAxes.fillStyle = '#777';

    let yPeriod = Math.ceil(parseFloat(window[wrapID].maxY - window[wrapID].minY).toFixed(4) * 10000),
        minRoundY = Math.ceil(parseFloat(window[wrapID].minY).toFixed(4) * 10000),
        thisi = (Math.ceil(parseFloat(window[wrapID].minY).toFixed(5) * 10000) === Math.round(parseFloat(window[wrapID].minY).toFixed(5) * 10000)) ? 0 : 1,
        thisei = (yPeriod > 1000000) ? 1000000 : (yPeriod > 100000) ? 100000 : (yPeriod > 10000) ? 10000 : (yPeriod > 1000) ? 1000 : (yPeriod > 300) ? 100 : (yPeriod > 100) ? 50 : (yPeriod > 60) ? 20 : (yPeriod > 40) ? 10 : (yPeriod > 20) ? 5 : (yPeriod > 10) ? 2 : (yPeriod > 2) ? 1 : 0.5;

    //	for (let j=1; j<5; j++) {
    //		let yValSub = getPosY(wrapID, (parseFloat(minRoundY + thisi + (j * thisei/5))/10000).toFixed(6));
    //		window[wrapID].yAxes.strokeStyle = stroke3;
    //		window[wrapID].yAxes.moveTo(0, yValSub);
    //		window[wrapID].yAxes.lineTo(window[wrapID].ctx.w, yValSub );
    //	}

    for (let i = -1 * thisi; i <= yPeriod + 1; i += thisei) {
        let valueY = (parseFloat(minRoundY + i) / 10000),
            valueY1 = getPosY(wrapID, valueY);

        let theCurrentCurrPriceLength = valueY.toString().split('.')[0].length;
        let theCurrentCurrPrice = (theCurrentCurrPriceLength > 4) ? valueY.toFixed(3) : (theCurrentCurrPriceLength > 3) ? valueY.toFixed(4) : valueY.toFixed(6);

        window[wrapID].yAxes.fillText(theCurrentCurrPrice, window[wrapID].ctx.w - 5, valueY1);

        window[wrapID].yAxes.save();
        window[wrapID].yAxes.beginPath();
        window[wrapID].yAxes.strokeStyle = stroke1;
        window[wrapID].yAxes.lineWidth = 0.5;
        window[wrapID].yAxes.moveTo(0, valueY1);
        window[wrapID].yAxes.lineTo(window[wrapID].ctx.w - 66, valueY1);
        window[wrapID].yAxes.stroke();
        window[wrapID].yAxes.closePath();
        for (let j = 1; j < 5; j++) {
            window[wrapID].yAxes.beginPath();
            let yValSub = getPosY(wrapID, (parseFloat(minRoundY + i + (j * thisei / 5)) / 10000).toFixed(6));
            window[wrapID].yAxes.strokeStyle = stroke3;
            window[wrapID].yAxes.moveTo(0, yValSub);
            window[wrapID].yAxes.lineTo(window[wrapID].ctx.w, yValSub);
            window[wrapID].yAxes.stroke();
            window[wrapID].yAxes.closePath();
        }
        window[wrapID].yAxes.restore();
    }
}
//------- get time from position x (for example mouse position) -------------------------------
function getTimeFposX(wrapID, loc) {
    var timeX = loc.x / window[wrapID].ctx.w * window[wrapID].partX,
        timeAll = timeX * window[wrapID].timeInterval,
        timeLeft = moment(window[wrapID].minTime).add(timeAll, 's').format('MMM DD - HH:mm:ss');
    return timeLeft;
}

function getTimestampFposX(wrapID, loc) {
    var timeX = loc.x / window[wrapID].ctx.w * window[wrapID].partX,
        timeAll = timeX * window[wrapID].timeInterval,
        timeLeft = moment(window[wrapID].minTime).add(timeAll, 's').format('X');
    return timeLeft;
}
//------- get position X from time -------------------------------
function getPosX(wrapID, Time) { // Time format should be has this format : 14520001552 : miliseconds :)
    var partXW = window[wrapID].ctx.w / window[wrapID].partX,
        secondW = partXW / window[wrapID].timeInterval,
        a = moment(window[wrapID].minTime),
        b = moment(Time),
        result = b.diff(a, 'seconds');
    return (result * secondW).toFixed();
}
//------- get Price form positionY (for example mouse pos or any numbers) -------------------------------
function getPriceFposY(wrapID, loc) {
    let distanceBtn = parseFloat(window[wrapID].ctx.h - loc.y);
    let partAmount = (window[wrapID].maxY - window[wrapID].minY) / window[wrapID].partY;
    let getYH = parseFloat(distanceBtn - (window[wrapID].partYH / 2)) / window[wrapID].partYH;
    let getPrice = parseFloat((getYH * partAmount) + window[wrapID].minY);

    let theCurrentCurrPriceLength = getPrice.toString().split('.')[0].length;
    let theCurrentCurrPrice = (theCurrentCurrPriceLength > 4) ? getPrice.toFixed(3) : (theCurrentCurrPriceLength > 3) ? getPrice.toFixed(4) : getPrice.toFixed(6);

    return theCurrentCurrPrice;
}
//------- get position Y from price -------------------------------
function getPosY(wrapID, price1) { //price1 : is a number
    let amountH = parseFloat(window[wrapID].partY * (window[wrapID].maxY - price1) / (window[wrapID].maxY - window[wrapID].minY));
    let getH = parseFloat((amountH + 0.5) * window[wrapID].partYH);
    return getH.toFixed();
}
//------- Print current time on canvas.mousePos -------------------------------
function printCurrTime(wrapID, loc) {
    if ((showOrderHover === 'sell') || (showOrderHover === 'buy')) {
        window[wrapID].c2.save();

        window[wrapID].c2.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        window[wrapID].c2.beginPath();
        if (showOrderHover === 'sell') {
            let tempGrd = window[wrapID].c2.createLinearGradient(loc.x, loc.y + 1, loc.x, window[wrapID].ctx.h);
            tempGrd.addColorStop(0, 'rgba(231, 76, 60, 0.4)');
            tempGrd.addColorStop(1, 'rgba(231, 76, 60, 0.04)');
            window[wrapID].c2.fillStyle = tempGrd;
            window[wrapID].c2.moveTo(loc.x, loc.y + 1);
            window[wrapID].c2.lineTo(window[wrapID].ctx.w, loc.y + 1);
            window[wrapID].c2.lineTo(window[wrapID].ctx.w, window[wrapID].ctx.h);
            window[wrapID].c2.lineTo(loc.x, window[wrapID].ctx.h);
        } else {
            let tempGrd = window[wrapID].c2.createLinearGradient(loc.x, 0, loc.x, loc.y);
            tempGrd.addColorStop(0, 'rgba(46, 204, 113, 0.04)');
            tempGrd.addColorStop(1, 'rgba(46, 204, 113, 0.4)');
            window[wrapID].c2.fillStyle = tempGrd;
            window[wrapID].c2.moveTo(loc.x, loc.y);
            window[wrapID].c2.lineTo(window[wrapID].ctx.w, loc.y);
            window[wrapID].c2.lineTo(window[wrapID].ctx.w, 0);
            window[wrapID].c2.lineTo(loc.x, 0);
        }
        window[wrapID].c2.closePath();
        window[wrapID].c2.fill();

        window[wrapID].c2.restore();
    } else {
        window[wrapID].c2.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        window[wrapID].c2.beginPath();
        window[wrapID].c2.moveTo(loc.x, 0);
        window[wrapID].c2.lineTo(loc.x, window[wrapID].ctx.h);
        let sideTempW = 0;
        if (blurPCDesktop) {
            sideTempW = parseInt(getTheStyle($('.mainSide')[0], 'width'));
        }
        window[wrapID].c2.moveTo(sideTempW, loc.y);
        window[wrapID].c2.lineTo(window[wrapID].ctx.w, loc.y);
        window[wrapID].c2.stroke();
        window[wrapID].c2.save();
        window[wrapID].c2.translate(loc.x, window[wrapID].ctx.h);
        window[wrapID].c2.fillStyle = 'rgba(51, 51, 51, 0.85)';
        if (window[wrapID].WIDTHInner <= 717) {
            window[wrapID].c2.fillRect(-50, -24, 105, 24);
        } else {
            window[wrapID].c2.fillRect(-55, -24, 110, 24);
        }
        window[wrapID].c2.fillStyle = '#ddd';
        window[wrapID].c2.fillText(getTimeFposX(wrapID, loc), 0, -9);
        window[wrapID].c2.restore();
        window[wrapID].c2.save();
        window[wrapID].c2.textBaseline = 'middle';
        window[wrapID].c2.translate(window[wrapID].ctx.w, loc.y);
        window[wrapID].c2.fillStyle = 'rgba(51, 51, 51, 0.85)';
        if (window[wrapID].WIDTHInner <= 717) {
            window[wrapID].c2.fillRect(-75, -12, 75, 24);
        } else {
            window[wrapID].c2.fillRect(-80, -12, 80, 24);
        }
        window[wrapID].c2.fillStyle = '#ddd';
        window[wrapID].c2.fillText(getPriceFposY(wrapID, loc), -40, 2);
        window[wrapID].c2.restore();
    }
}

function checkOrders(ID, accType, deadTime, pairOrder) {
    if (typeof ID === 'undefined' || ID === null || typeof accType === 'undefined' || accType === null) {
        return;
    }

    let nowStamp = moment(Now).format('X');

    for (let i = reClosedOrders.length - 1; i >= 0; i--) {
        if (String(ID) === String(reClosedOrders[i]['orderID']) && String(accType) === String(reClosedOrders[i]['accType'])) {
            reClosedOrders.splice(i, 1);
        }
    }

    socket.emit('closeOrder', {
        orderId: ID,
        orderType: accType,
        closeTime: deadTime,
        timeStamp: nowStamp,
        ourselves: false
    });
    scheduleCheckOrders(ID, accType, deadTime, pairOrder, 15000);
}

function getCloseOrderRetryKey(ID, accType) {
    return String(accType) + ':' + String(ID);
}

function clearCloseOrderRetry(ID, accType) {
    let retryKey = getCloseOrderRetryKey(ID, accType);
    if (closeOrderRetryTimers[retryKey]) {
        clearTimeout(closeOrderRetryTimers[retryKey]);
        delete closeOrderRetryTimers[retryKey];
    }
}

function scheduleCheckOrders(ID, accType, deadTime, pairOrder, delay) {
    if (typeof ID === 'undefined' || ID === null || typeof accType === 'undefined' || accType === null) {
        return;
    }

    let retryKey = getCloseOrderRetryKey(ID, accType);
    clearCloseOrderRetry(ID, accType);
    closeOrderRetryTimers[retryKey] = setTimeout(function() {
        delete closeOrderRetryTimers[retryKey];
        checkOrders(ID, accType, deadTime, pairOrder);
    }, delay);
}
//------- Draw update chart : this happen when (now > maxtime) and updating was free -------------------------
function drawUpdateC(wrapID, latestDrawC) {
    //	window[wrapID].grd = window[wrapID].c.createLinearGradient(0, 0, 0, window[wrapID].canvas.height);
    //	window[wrapID].grd.addColorStop(0, 'rgba(140, 140, 140, 0.3)');
    //	window[wrapID].grd.addColorStop(1, 'rgba(140, 140, 140, 0)');
    window[wrapID].c2.lineWidth = 0.5;
    if ($('html')[0].hasClass('lightMode')) {
        window[wrapID].c.fillStyle = cFillColorLight;
        window[wrapID].ctxBC.fillStyle = cFillColorLight;
    } else {
        window[wrapID].c.fillStyle = cFillColorDark;
        window[wrapID].ctxBC.fillStyle = cFillColorDark;
    }
    window[wrapID].c.lineWidth = 2;
    var N = Math.floor(window[wrapID].timeInterval / 60) > 1 ? Math.floor(window[wrapID].timeInterval / 60) : 1;
    if ((typeof window[wrapID].miniPrices === 'undefined') || (typeof window[wrapID].miniPrices.length === 'undefined')) {
        //		console.warn('undefined-first, drawUpdateC');
        //		drawUpdateC(true);
        return;
    } else {
        window[wrapID].c.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        var latestChild = latestDrawC ? (window[wrapID].miniPrices.length) : (window[wrapID].miniPrices.length - 1);

        if (window[wrapID].isLoadingNewPrice) {
            let sideTempW = (window.innerWidth >= 992) ? parseInt(getTheStyle($('.mainSide')[0], 'width')) : 0;
            let prices0XPos = getPosX(wrapID, window[wrapID].prices0atLoding.x)
            let prices0XWidth = (prices0XPos < 100 + sideTempW) ? 100 : (prices0XPos < 204 + sideTempW) ? 204 : (prices0XPos - sideTempW);

            clApp.leftBackgroundLoding = sideTempW;
            clApp.widthBackgroundLoding = prices0XWidth;
            clApp.showBackgroundLoding = true;
            clApp.showInnerLoding = (prices0XPos >= 100 + sideTempW) ? true : false;
        } else {
            clApp.showBackgroundLoding = false;
            clApp.showInnerLoding = false;
        }

        if (clApp.chartType === 'Area') {
            window[wrapID].c.save();
            window[wrapID].c.beginPath();
            if ($('html')[0].hasClass('lightMode')) {
                window[wrapID].c.fillStyle = cFillColorLight;
                window[wrapID].ctxBC.fillStyle = cFillColorLight;
            } else {
                window[wrapID].c.fillStyle = cFillColorDark;
                window[wrapID].ctxBC.fillStyle = cFillColorDark;
            }
            let posX1 = getPosX(wrapID, window[wrapID].miniPrices[0].x);
            let posX2 = 0;
            window[wrapID].c.moveTo(posX1, window[wrapID].ctx.h);
            window[wrapID].c.lineTo(posX1, getPosY(wrapID, window[wrapID].miniPrices[0].y));

            for (var i = 0; i < latestChild; i += N) {
                if ((typeof window[wrapID].miniPrices === 'undefined') || (typeof window[wrapID].miniPrices[i] === 'undefined') || (typeof window[wrapID].miniPrices[i].x === 'undefined') || (typeof window[wrapID].miniPrices[i].y === 'undefined')) {
                    i += N;
                    break;
                } else {
                    var ithCh = (i >= latestChild - N) ? window[wrapID].miniPrices[latestChild - 1] : window[wrapID].miniPrices[i + N];
                    if ((typeof window[wrapID].miniPrices[i + N] == 'undefined') || (typeof window[wrapID].miniPrices[i + N].x == 'undefined') || (typeof window[wrapID].miniPrices[i + N].y == 'undefined')) {
                        ithCh = window[wrapID].miniPrices[latestChild - 1];
                    }
                    if (ithCh !== undefined) {
                        posX2 = getPosX(wrapID, ithCh.x);
                        window[wrapID].c.lineTo(posX2, getPosY(wrapID, ithCh.y));
                    }
                }
            }

            window[wrapID].c.lineTo(posX2, window[wrapID].ctx.h);
            window[wrapID].c.closePath();
            window[wrapID].c.fill();
            window[wrapID].c.restore();
        }
        if (clApp.chartType === 'Area' || clApp.chartType === 'Line') {
            window[wrapID].c.beginPath();
            window[wrapID].c.save();
            window[wrapID].c.moveTo(getPosX(wrapID, window[wrapID].miniPrices[0].x), getPosY(wrapID, window[wrapID].miniPrices[0].y));
            if ($('html')[0].hasClass('lightMode')) {
                window[wrapID].c.strokeStyle = cStrokeColorLight;
            } else {
                window[wrapID].c.strokeStyle = cStrokeColorDark;
            }
            window[wrapID].ctxBC.lineWidth = 2;
            for (var i = 0; i < latestChild; i += N) {
                if ((typeof window[wrapID].miniPrices === 'undefined') || (typeof window[wrapID].miniPrices[i] === 'undefined') || (typeof window[wrapID].miniPrices[i].x === 'undefined') || (typeof window[wrapID].miniPrices[i].y === 'undefined')) {
                    //					console.warn('undefined, drawUpdateC');
                    i += N;
                    break;
                } else {
                    var ithCh = (i >= latestChild - N) ? window[wrapID].miniPrices[latestChild - 1] : window[wrapID].miniPrices[i + N];
                    if ((typeof window[wrapID].miniPrices[i + N] == 'undefined') || (typeof window[wrapID].miniPrices[i + N].x == 'undefined') || (typeof window[wrapID].miniPrices[i + N].y == 'undefined')) {
                        ithCh = window[wrapID].miniPrices[latestChild - 1];
                    }
                    if (ithCh !== undefined) {
                        window[wrapID].c.lineTo(getPosX(wrapID, ithCh.x), getPosY(wrapID, ithCh.y));
                    }
                }
            }
            window[wrapID].c.stroke();
            window[wrapID].c.closePath();
            window[wrapID].c.restore();
        } else if (clApp.chartType === 'CandleSticks') {
            var lastCdlFirst = false,
                cdlLast = false,
                cdlMin = false,
                cdlMax = false;
            if (window[wrapID].timeInterval > 1500) {
                if (clApp.periodTimeHandled <= 60) clApp.periodTime = 60;
            } else if (window[wrapID].timeInterval > 500) {
                if (clApp.periodTimeHandled <= 30) clApp.periodTime = 30;
            } else if (window[wrapID].timeInterval > 150) {
                if (clApp.periodTimeHandled <= 10) clApp.periodTime = 10;
            } else {
                if (clApp.periodTimeHandled <= 5) clApp.periodTime = 5;
            }

            for (var i = 1, j = 0; i < latestChild; i++) {
                if (parseInt(moment(window[wrapID].miniPrices[i].x).format('s')) % clApp.periodTime === 0) {
                    window[wrapID].miniCandlePrices[j] = [];
                    var z = 0;
                    i--;
                    for (z = 0;
                        (z <= clApp.periodTime) && (i < latestChild); z++, i++) {
                        window[wrapID].miniCandlePrices[j][z] = window[wrapID].miniPrices[i];
                    }
                    cdlLast = window[wrapID].miniCandlePrices[j][z - 1].y;
                    if (lastCdlFirst === false) {
                        lastCdlFirst = window[wrapID].miniCandlePrices[j][0].y;
                    }
                    cdlMin = window[wrapID].miniCandlePrices[j].min();
                    cdlMax = window[wrapID].miniCandlePrices[j].max();
                    var thisFill = (cdlLast >= lastCdlFirst) ? '#2ecc71' : '#e74c3c';

                    // draw here
                    window[wrapID].c.save();
                    window[wrapID].c.beginPath();
                    var firstPeriod = parseInt(clApp.periodTime / 3),
                        lastPeriod = parseInt(2 * clApp.periodTime / 3),
                        x1 = moment(window[wrapID].miniCandlePrices[j][1].x).add(firstPeriod, 's'),
                        x3 = moment(window[wrapID].miniCandlePrices[j][1].x).add(lastPeriod, 's'),
                        posX1 = parseInt(getPosX(wrapID, x1)),
                        posX2 = parseInt(getPosX(wrapID, x3)),
                        x2 = posX1 + parseInt((posX2 - posX1) / 2) + 0.5;
                    if (Number.isInteger((posX2 - posX1) / 2)) {
                        posX2 += 1;
                    }

                    var lastCdlFirstPos = parseInt(getPosY(wrapID, lastCdlFirst)),
                        cdlLastPos = parseInt(getPosY(wrapID, cdlLast));

                    window[wrapID].c.moveTo(x2, getPosY(wrapID, cdlMin));
                    window[wrapID].c.strokeStyle = thisFill;
                    window[wrapID].c.lineWidth = 1;
                    window[wrapID].c.lineTo(x2, getPosY(wrapID, cdlMax));
                    window[wrapID].c.stroke();
                    window[wrapID].c.closePath();
                    window[wrapID].c.restore();

                    window[wrapID].c.save();
                    window[wrapID].c.beginPath();
                    if (cdlLast >= lastCdlFirst) {
                        window[wrapID].c.moveTo(posX1, lastCdlFirstPos + 1);
                        window[wrapID].c.lineTo(posX2, lastCdlFirstPos + 1);
                        window[wrapID].c.lineTo(posX2, cdlLastPos);
                        window[wrapID].c.lineTo(posX1, cdlLastPos);
                    } else {
                        window[wrapID].c.moveTo(posX1, lastCdlFirstPos);
                        window[wrapID].c.lineTo(posX2, lastCdlFirstPos);
                        window[wrapID].c.lineTo(posX2, cdlLastPos + 1);
                        window[wrapID].c.lineTo(posX1, cdlLastPos + 1);
                    }
                    window[wrapID].c.closePath();
                    window[wrapID].c.fillStyle = thisFill;
                    window[wrapID].c.fill();
                    window[wrapID].c.restore();
                    // end draw

                    i--;
                    j++;
                    lastCdlFirst = cdlLast;
                }
            }
        } else if (clApp.chartType === 'Bars') {
            var lastCdlFirst = false,
                cdlLast = false,
                cdlMin = false,
                cdlMax = false;
            if (window[wrapID].timeInterval > 1500) {
                if (clApp.periodTimeHandled <= 60) clApp.periodTime = 60;
            } else if (window[wrapID].timeInterval > 500) {
                if (clApp.periodTimeHandled <= 30) clApp.periodTime = 30;
            } else if (window[wrapID].timeInterval > 150) {
                if (clApp.periodTimeHandled <= 10) clApp.periodTime = 10;
            } else {
                if (clApp.periodTimeHandled <= 5) clApp.periodTime = 5;
            }

            for (var i = 1, j = 0; i < latestChild; i++) {
                if (parseInt(moment(window[wrapID].miniPrices[i].x).format('s')) % clApp.periodTime === 0) {
                    window[wrapID].miniCandlePrices[j] = [];
                    var z = 0;
                    i--;
                    for (z = 0;
                        (z <= clApp.periodTime) && (i < latestChild); z++, i++) {
                        window[wrapID].miniCandlePrices[j][z] = window[wrapID].miniPrices[i];
                    }
                    cdlLast = window[wrapID].miniCandlePrices[j][z - 1].y;
                    if (lastCdlFirst === false) {
                        lastCdlFirst = window[wrapID].miniCandlePrices[j][0].y;
                    }
                    cdlMin = window[wrapID].miniCandlePrices[j].min();
                    cdlMax = window[wrapID].miniCandlePrices[j].max();
                    var thisFill = (cdlLast >= lastCdlFirst) ? '#2ecc71' : '#e74c3c';

                    // draw here
                    var firstPeriod = parseInt(clApp.periodTime / 4),
                        lastPeriod = parseInt(2 * clApp.periodTime / 4),
                        x1 = moment(window[wrapID].miniCandlePrices[j][1].x).add(firstPeriod, 's'),
                        x3 = moment(window[wrapID].miniCandlePrices[j][1].x).add(lastPeriod, 's'),
                        posX1 = parseInt(getPosX(wrapID, x1)),
                        posX2 = parseInt(getPosX(wrapID, x3)),
                        x2 = 2 * parseInt((posX2 - posX1) / 3) + 0.5;
                    if (x2 < 1) {
                        x2 = 1
                    }
                    if (Number.isInteger((posX2 - posX1) / 2)) {
                        posX2 += 1;
                    }

                    var cdlMinPos = parseInt(getPosY(wrapID, cdlMin)),
                        cdlMaxPos = parseInt(getPosY(wrapID, cdlMax)),
                        lastCdlFirstPos = parseInt(getPosY(wrapID, lastCdlFirst)),
                        cdlLastPos = parseInt(getPosY(wrapID, cdlLast));



                    window[wrapID].c.save();
                    window[wrapID].c.beginPath();
                    window[wrapID].c.moveTo(posX1, cdlMinPos + x2 / 2);
                    // --------- 1
                    window[wrapID].c.lineTo(posX1, lastCdlFirstPos + x2 / 2);
                    // --------- 2
                    window[wrapID].c.lineTo((posX1 - x2), lastCdlFirstPos + x2 / 2);
                    // --------- 3
                    window[wrapID].c.lineTo((posX1 - x2), (lastCdlFirstPos - x2 / 2));
                    // --------- 4
                    window[wrapID].c.lineTo(posX1, (lastCdlFirstPos - x2 / 2));
                    // --------- 5
                    window[wrapID].c.lineTo(posX1, cdlMaxPos - x2 / 2);
                    // --------- 6
                    window[wrapID].c.lineTo(posX2, cdlMaxPos - x2 / 2);
                    // --------- 7
                    window[wrapID].c.lineTo(posX2, (cdlLastPos - x2 / 2));
                    // --------- 8
                    window[wrapID].c.lineTo((posX2 + x2), (cdlLastPos - x2 / 2));
                    // --------- 9
                    window[wrapID].c.lineTo((posX2 + x2), cdlLastPos + x2 / 2);
                    // --------- 10
                    window[wrapID].c.lineTo(posX2, cdlLastPos + x2 / 2);
                    // --------- 11
                    window[wrapID].c.lineTo(posX2, cdlMinPos + x2 / 2);

                    window[wrapID].c.closePath();
                    window[wrapID].c.fillStyle = thisFill;
                    window[wrapID].c.fill();
                    window[wrapID].c.restore();



                    // window[wrapID].c.save();
                    // window[wrapID].c.beginPath();
                    // window[wrapID].c.moveTo( posX1, cdlMinPos + x2/2 );
                    // window[wrapID].c.lineTo( posX2, cdlMinPos + x2/2 );
                    // window[wrapID].c.lineTo(posX2, cdlMaxPos - x2/2);
                    // window[wrapID].c.lineTo(posX1, cdlMaxPos - x2/2);
                    // window[wrapID].c.closePath();
                    // window[wrapID].c.fillStyle = thisFill;
                    // window[wrapID].c.fill();
                    // window[wrapID].c.restore();

                    // window[wrapID].c.save();
                    // window[wrapID].c.beginPath();
                    // window[wrapID].c.moveTo( (posX1 - x2), lastCdlFirstPos + x2/2 );
                    // window[wrapID].c.lineTo( posX1, lastCdlFirstPos + x2/2 );
                    // window[wrapID].c.lineTo(posX1, ( lastCdlFirstPos - x2/2 ));
                    // window[wrapID].c.lineTo((posX1 - x2), ( lastCdlFirstPos - x2/2 ));
                    // window[wrapID].c.closePath();
                    // window[wrapID].c.fillStyle = thisFill;
                    // window[wrapID].c.fill();

                    // window[wrapID].c.beginPath();
                    // window[wrapID].c.closePath();
                    // window[wrapID].c.fillStyle = thisFill;
                    // window[wrapID].c.fill();
                    // window[wrapID].c.restore();
                    // end draw

                    i--;
                    j++;
                    lastCdlFirst = cdlLast;
                }
            }
        }

        drawAllTools(wrapID);

        setYvlaues(wrapID);
        drawBSlines(wrapID, clApp.openOrder);

        //	draw blur -----------
        if (blurPCDesktop) {
            drawBlur(wrapID);
        }
    }
}

function drawAllTools(wrapID) {
    window[wrapID].toolsCtx.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
    clApp.AnalysisToolsArray.map(function(el, i) {
        if (el.pairName === clApp.selectedPair[0]) {
            if (el.type === 'line') {
                drawLineTools(wrapID, el);
            } else if (el.type === 'horizontal_line') {
                drawHLineTools(wrapID, el);
            } else if (el.type === 'vertical_line') {
                drawVLineTools(wrapID, el);
            } else if (el.type === 'trend_line') {
                drawTrendLineTools(wrapID, el);
            } else if (el.type === 'fibonacci_lines') {
                drawFLinesTools(wrapID, el);
            } else if (el.type === 'text') {
                drawTextTools(wrapID, el);
            }
        }
    });
}

function drawLineTools(wrapID, el) {
    if (!el.show) return;
    let sweepStart = {
        x: parseInt(getPosX(wrapID, el.start.x * 1000)),
        y: parseInt(getPosY(wrapID, el.start.y))
    };
    let sweepEnd = {
        x: parseInt(getPosX(wrapID, el.end.x * 1000)),
        y: parseInt(getPosY(wrapID, el.end.y))
    };

    if ((sweepStart.x < sweepEnd.x) && ((sweepStart.x > window[wrapID].ctx.w) || (sweepEnd.x < 0))) return;
    else if ((sweepStart.x > sweepEnd.x) && ((sweepStart.x < 0) || (sweepEnd.x > window[wrapID].ctx.w))) return;

    let ctx = window[wrapID].toolsCtx;
    ctx.save();
    ctx.strokeStyle = '#3498db';
    ctx.fillStyle = '#3498db';
    ctx.lineWidth = 1.5;

    // console.log(sweepStart.x, sweepStart.y);

    ctx.beginPath();
    ctx.arc(sweepStart.x, sweepStart.y, 3, 0, 2 * Math.PI);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.arc(sweepEnd.x, sweepEnd.y, 3, 0, 2 * Math.PI);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(sweepStart.x, sweepStart.y);
    ctx.lineTo(sweepEnd.x, sweepEnd.y);
    ctx.stroke();
    ctx.restore();
}

function drawHLineTools(wrapID, el) {
    if (!el.show) return;
    let sweepEnd = {
        x: parseInt(getPosX(wrapID, el.end.x * 1000)),
        y: parseInt(getPosY(wrapID, el.end.y))
    };

    if ((sweepEnd.y < 0) || (sweepEnd.y > window[wrapID].ctx.h)) return;

    let ctx = window[wrapID].toolsCtx;
    ctx.save();
    ctx.strokeStyle = '#3498db';
    ctx.fillStyle = '#3498db';
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.arc(sweepEnd.x, sweepEnd.y, 3, 0, 2 * Math.PI);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, sweepEnd.y);
    ctx.lineTo(window[wrapID].ctx.w, sweepEnd.y);
    ctx.stroke();
    ctx.restore();
}

function drawVLineTools(wrapID, el) {
    if (!el.show) return;
    let sweepEnd = {
        x: parseInt(getPosX(wrapID, el.end.x * 1000)),
        y: parseInt(getPosY(wrapID, el.end.y))
    };

    if ((sweepEnd.x < 0) || (sweepEnd.x > window[wrapID].ctx.w)) return;

    let ctx = window[wrapID].toolsCtx;
    ctx.save();
    ctx.strokeStyle = '#3498db';
    ctx.fillStyle = '#3498db';
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.arc(sweepEnd.x, sweepEnd.y, 3, 0, 2 * Math.PI);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(sweepEnd.x, 0);
    ctx.lineTo(sweepEnd.x, window[wrapID].ctx.h);
    ctx.stroke();
    ctx.restore();
}

function drawTrendLineTools(wrapID, el) {
    if (!el.show) return;
    let sweepStart = {
        x: parseInt(getPosX(wrapID, el.start.x * 1000)),
        y: parseInt(getPosY(wrapID, el.start.y))
    };
    let sweepEnd = {
        x: parseInt(getPosX(wrapID, el.end.x * 1000)),
        y: parseInt(getPosY(wrapID, el.end.y))
    };

    let ctx = window[wrapID].toolsCtx;
    // ctx.beginPath();
    // ctx.arc(sweepStart.x, sweepStart.y, 3, 0, 2 * Math.PI);
    // ctx.closePath();
    // ctx.fillStyle = '#3498db';
    // ctx.lineWidth = 1.5;
    // ctx.fill();

    let Area = 0;
    let radiansC = 0;
    let radiansBC = 0;
    let deltaX = sweepEnd.x - sweepStart.x;
    let deltaY = sweepEnd.y - sweepStart.y;
    let radians = Math.atan2(deltaY, deltaX);

    let drawCondition = 'X';
    if (radians > -1.6 && radians < 0) { // 3
        Area = 3;
        cornerPoint = [window[wrapID].ctx.w, 0];
        deltaXC = window[wrapID].ctx.w - sweepStart.x;
        deltaYC = 0 - sweepStart.y;
        radiansC = Math.atan2(deltaYC, deltaXC);
        if (sweepStart.x < 0) {
            radiansBC = Math.atan2(deltaYC, 0 - sweepStart.x);
            if ((radians > radiansBC) && (radians < radiansC)) drawCondition = 'Y';
            else if (radians < radiansBC) return;
        } else if (sweepStart.x > window[wrapID].ctx.w) {
            return;
        } else if (radians < radiansC) {
            drawCondition = 'Y';
        } else if (radians > Math.atan2(window[wrapID].ctx.h - sweepStart.y, deltaXC)) {
            return;
        }
    } else if (radians > 0 && radians < 1.6) { // 1
        Area = 1;
        cornerPoint = [window[wrapID].ctx.w, window[wrapID].ctx.h];
        deltaXC = window[wrapID].ctx.w - sweepStart.x;
        deltaYC = window[wrapID].ctx.h - sweepStart.y;
        radiansC = Math.atan2(deltaYC, deltaXC);
        if (sweepStart.x < 0) {
            radiansBC = Math.atan2(deltaYC, 0 - sweepStart.x);
            if ((radians < radiansBC) && (radians > radiansC)) drawCondition = 'Y';
            else if (radians > radiansBC) return;
        } else if (sweepStart.x > window[wrapID].ctx.w) {
            return;
        } else if (radians > radiansC) {
            drawCondition = 'Y';
        } else if (radians < Math.atan2(0 - sweepStart.y, deltaXC)) {
            return;
        }
    } else if (radians > 1.6) { // 2
        Area = 2;
        cornerPoint = [0, window[wrapID].ctx.h];
        deltaXC = 0 - sweepStart.x;
        deltaYC = window[wrapID].ctx.h - sweepStart.y;
        radiansC = Math.atan2(deltaYC, deltaXC);
        if (sweepStart.x > window[wrapID].ctx.w) {
            radiansBC = Math.atan2(deltaYC, window[wrapID].ctx.w - sweepStart.x);
            if ((radians > radiansBC) && (radians < radiansC)) drawCondition = 'Y';
            else if (radians < radiansBC) return;
        } else if (sweepStart.x < 0) {
            return;
        } else if (radians < radiansC) {
            drawCondition = 'Y';
        }
        // else if (radians > Math.atan2(0 - sweepStart.y, deltaXC)) {
        // 	return;
        // }
    } else { // 4
        Area = 4;
        cornerPoint = [0, 0];
        deltaXC = 0 - sweepStart.x;
        deltaYC = 0 - sweepStart.y;
        radiansC = Math.atan2(deltaYC, deltaXC);
        if (sweepStart.x > window[wrapID].ctx.w) {
            radiansBC = Math.atan2(deltaYC, window[wrapID].ctx.w - sweepStart.x);
            if ((radians < radiansBC) && (radians > radiansC)) drawCondition = 'Y';
            else if (radians > radiansBC) return
        } else if (sweepStart.x < 0) {
            return;
        } else if (radians > radiansC) {
            drawCondition = 'Y';
        }
        // else if (radians < Math.atan2(window[wrapID].ctx.h - sweepStart.y, deltaXC)) {
        // 	return;
        // }
    }

    if (drawCondition === 'X') {
        let x = 0;
        if (radians < 1.6 && radians > -1.6) {
            x = window[wrapID].ctx.w;
        }
        let radius = Math.round(Math.abs((x - sweepStart.x) / Math.cos(radians)));
        let y2y = Math.round(sweepStart.y + (radius * Math.sin(radians)));
        ctx.save();

        ctx.beginPath();
        ctx.arc(sweepStart.x, sweepStart.y, 3, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.fillStyle = '#3498db';
        ctx.strokeStyle = '#3498db';
        ctx.lineWidth = 1.5;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(sweepEnd.x, sweepEnd.y, 3, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(sweepStart.x, sweepStart.y);
        ctx.lineTo(x, y2y);
        ctx.stroke();
        ctx.restore();
    } else {
        let y = 0;
        if (radians > 0) {
            y = window[wrapID].ctx.h;
        }
        let radius = Math.round(Math.abs((y - sweepStart.y) / Math.sin(radians)));
        let x2x = Math.round(sweepStart.x + (radius * Math.cos(radians)));
        ctx.save();

        ctx.beginPath();
        ctx.arc(sweepStart.x, sweepStart.y, 3, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.fillStyle = '#3498db';
        ctx.strokeStyle = '#3498db';
        ctx.lineWidth = 1.5;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(sweepEnd.x, sweepEnd.y, 3, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(sweepStart.x, sweepStart.y);
        ctx.lineTo(x2x, y);
        ctx.stroke();
        ctx.restore();
    }
}

function drawFLinesTools(wrapID, el) {
    if (!el.show) return;
    let sweepStart = {
        x: parseInt(getPosX(wrapID, el.start.x * 1000)),
        y: parseInt(getPosY(wrapID, el.start.y))
    };
    let sweepEnd = {
        x: parseInt(getPosX(wrapID, el.end.x * 1000)),
        y: parseInt(getPosY(wrapID, el.end.y))
    };

    // if ((sweepStart.x < sweepEnd.x) && ((sweepStart.x > window[wrapID].ctx.w) || (sweepEnd.x < 0))) return;
    // else if ((sweepStart.x > sweepEnd.x) && ((sweepStart.x < 0) || (sweepEnd.x > window[wrapID].ctx.w))) return;

    let ctx = window[wrapID].toolsCtx;
    ctx.save();
    ctx.fillStyle = '#3498db';
    ctx.strokeStyle = '#3498db';
    ctx.lineWidth = 1.5;


    ctx.beginPath();
    ctx.arc(sweepStart.x, sweepStart.y, 3, 0, 2 * Math.PI);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.arc(sweepEnd.x, sweepEnd.y, 3, 0, 2 * Math.PI);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(sweepStart.x, sweepStart.y);
    ctx.lineTo(sweepEnd.x, sweepEnd.y);
    ctx.stroke();
    ctx.closePath();
    ctx.restore();

    let percentFib = (sweepEnd.y - sweepStart.y) / 100;

    ctx.save();
    ctx.strokeStyle = '#3498db';
    ctx.font = (window[wrapID].WIDTHInner <= 717) ? '10px Vazir' : '12px Vazir';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#888';
    let fibArray = [0, 14.6, 23.6, 38.2, 61.8, 100, 161.8, 261.8, 423.6, 685.4]

    if (sweepEnd.x >= sweepStart.x) {
        ctx.textAlign = 'right';
        for (let i = 0; i < fibArray.length; i++) {
            ctx.lineWidth = 1;
            ctx.moveTo(sweepEnd.x, sweepEnd.y - (fibArray[i] * percentFib));
            ctx.lineTo(window[wrapID].ctx.w, sweepEnd.y - (fibArray[i] * percentFib));
            ctx.stroke();
            ctx.fillText(fibArray[i], sweepEnd.x - 5, sweepEnd.y - (fibArray[i] * percentFib));
        }
    } else {
        ctx.textAlign = 'left';
        for (let i = 0; i < fibArray.length; i++) {
            ctx.lineWidth = 1;
            ctx.moveTo(sweepEnd.x, sweepEnd.y - (fibArray[i] * percentFib));
            ctx.lineTo(0, sweepEnd.y - (fibArray[i] * percentFib));
            ctx.stroke();
            ctx.fillText(fibArray[i], sweepEnd.x + 5, sweepEnd.y - (fibArray[i] * percentFib));
        }
    }

    ctx.restore();
}

function drawTextTools(wrapID, el) {
    if (!el.show) return;
    let sweepEnd = {
        x: parseInt(getPosX(wrapID, el.end.x * 1000)),
        y: parseInt(getPosY(wrapID, el.end.y))
    };

    if (document.getElementById(el.theID)) {
        let ctx = window[wrapID].toolsCtx;
        ctx.save();
        ctx.fillStyle = '#3498db';
        ctx.strokeStyle = '#3498db';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(sweepEnd.x, sweepEnd.y, 3, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        document.getElementById(el.theID).css({
            'left': (sweepEnd.x - 103) + 'px',
            'top': (sweepEnd.y - 54) + 'px'
        });
    }
}

// ------------ Draw blur ----------------------------------------------
function drawBlur(wrapID) {
    let sideTempW = parseInt(getTheStyle($('.mainSide')[0], 'width'));
    contextTemp.clearRect(0, 0, sideTempW, window[wrapID].ctx.h);

    canvasTempG.width = sideTempW;
    canvasTempG.style.width = sideTempW + 'px';
    canvasTempG.height = window[wrapID].ctx.h;
    canvasTempG.style.height = window[wrapID].ctx.h + 'px';

    contextTemp.clearRect(0, 0, sideTempW, window[wrapID].ctx.h);
    contextTemp.filter = 'blur(6px)';
    if (clApp.chartType === 'CandleSticks' || clApp.chartType === 'Bars') contextTemp.filter = 'blur(12px)';
    contextTemp.drawImage(window[wrapID].canvas, 0, 0, sideTempW, window[wrapID].ctx.h, 0, 0, sideTempW, window[wrapID].ctx.h);
    window[wrapID].c.clearRect(0, 0, sideTempW, window[wrapID].ctx.h);
    window[wrapID].c.drawImage(canvasTempG, 0, 0, sideTempW, window[wrapID].ctx.h, 0, 0, sideTempW, window[wrapID].ctx.h);

    contextTemp.clearRect(0, 0, sideTempW, window[wrapID].ctx.h);
    contextTemp.filter = 'blur(6px)';
    contextTemp.drawImage(window[wrapID].xCanvas, 0, 0, sideTempW, window[wrapID].ctx.h, 0, 0, sideTempW, window[wrapID].ctx.h);
    window[wrapID].xAxes.clearRect(0, 0, sideTempW, window[wrapID].ctx.h);
    window[wrapID].xAxes.drawImage(canvasTempG, 0, 0, sideTempW, window[wrapID].ctx.h, 0, 0, sideTempW, window[wrapID].ctx.h);

    contextTemp.clearRect(0, 0, sideTempW, window[wrapID].ctx.h);
    contextTemp.filter = 'blur(6px)';
    contextTemp.drawImage(window[wrapID].yCanvas, 0, 0, sideTempW, window[wrapID].ctx.h, 0, 0, sideTempW, window[wrapID].ctx.h);
    window[wrapID].yAxes.clearRect(0, 0, sideTempW, window[wrapID].ctx.h);
    window[wrapID].yAxes.drawImage(canvasTempG, 0, 0, sideTempW, window[wrapID].ctx.h, 0, 0, sideTempW, window[wrapID].ctx.h);

    contextTemp.clearRect(0, 0, sideTempW, window[wrapID].ctx.h);
    contextTemp.filter = 'blur(6px)';
    contextTemp.drawImage(window[wrapID].lineInChart, 0, 0, sideTempW, window[wrapID].ctx.h, 0, 0, sideTempW, window[wrapID].ctx.h);
    window[wrapID].buySellLine.clearRect(0, 0, sideTempW, window[wrapID].ctx.h);
    window[wrapID].buySellLine.drawImage(canvasTempG, 0, 0, sideTempW, window[wrapID].ctx.h, 0, 0, sideTempW, window[wrapID].ctx.h);

    contextTemp.clearRect(0, 0, sideTempW, window[wrapID].ctx.h);
    contextTemp.filter = 'blur(6px)';
    contextTemp.drawImage(window[wrapID].toolsCnv, 0, 0, sideTempW, window[wrapID].ctx.h, 0, 0, sideTempW, window[wrapID].ctx.h);
    window[wrapID].toolsCtx.clearRect(0, 0, sideTempW, window[wrapID].ctx.h);
    window[wrapID].toolsCtx.drawImage(canvasTempG, 0, 0, sideTempW, window[wrapID].ctx.h, 0, 0, sideTempW, window[wrapID].ctx.h);
}
//------- Empty prices[] for not use the RAM means garbage collection :) -------------------------------
function emptyPrices(Now) {
    var a = moment(Now),
        b = moment(Now).add(-30, 'm'),
        result = a.diff(b, 'seconds'),
        result = prices.length - result;
    prices.splice(0, result);
    window[mainCharts[0]].historicalTickCounter = 1;
}
//------- find index of time in price array -------------------------------
function findindexTime(time) {
    var elementPos = prices.map(function(x) {
        return x.s;
    }).indexOf(moment(time).toString());
    return elementPos;
}
//------- find index from orderID -------------------------------
function findIndexFromOrderID(orders, ID) {
    var elementPos = orders.map(function(x) {
        return String(x.orderID);
    }).indexOf(String(ID));
    return elementPos;
}
//------- reset closing state when backend could not close the order -------------------------------
function resetClosingOrder(orderID, accType) {
    if (typeof orderID === 'undefined' || orderID === null || typeof clApp === 'undefined' || !clApp.openOrder) {
        return;
    }

    for (var i = 0; i < clApp.openOrder.length; i++) {
        if (String(clApp.openOrder[i].orderID) === String(orderID) && (typeof accType === 'undefined' || String(clApp.openOrder[i].accType) === String(accType))) {
            if (clApp.openOrder[i].result === 'isClosing') {
                clApp.openOrder[i].result = 'null';
            }
            delete clApp.openOrder[i].reCloseDead;
        }
    }

    var openOrders = (clApp.$refs && clApp.$refs.openorders) ? clApp.$refs.openorders : [];
    for (var j = 0; j < openOrders.length; j++) {
        if (openOrders[j].item && String(openOrders[j].item.orderID) === String(orderID) && (typeof accType === 'undefined' || String(openOrders[j].item.accType) === String(accType))) {
            openOrders[j].closing = false;
        }
    }
}
//------- find index of Array with any value -------------------------------
function findIndexFromValue(theArray, indexName, value) {
    var elementPos = theArray.map(function(x) {
        return x[indexName];
    }).indexOf(value);
    return elementPos;
}

function resizeChart(wrapID, xLessWidth) {
    window[wrapID].points = 0;
    window[wrapID].drawChartB = false;
    var WIDTHInner = window.innerWidth - xLessWidth;
    var HEIGHTInner = (WIDTHInner <= (660 - xLessWidth)) ? window.innerHeight - 176 : window.innerHeight - 130;
    window[wrapID].WIDTHInner = WIDTHInner;
    window[wrapID].HEIGHTInner = HEIGHTInner;
    window[wrapID].chart.width = WIDTHInner;
    window[wrapID].chart.height = HEIGHTInner;
    window[wrapID].canvas.width = WIDTHInner;
    window[wrapID].canvas.height = HEIGHTInner;
    window[wrapID].mousePos.width = WIDTHInner;
    window[wrapID].mousePos.height = HEIGHTInner;
    window[wrapID].currChart.width = WIDTHInner;
    window[wrapID].currChart.height = HEIGHTInner;
    window[wrapID].lineInChart.width = WIDTHInner;
    window[wrapID].lineInChart.height = HEIGHTInner;
    window[wrapID].toolsCnv.width = WIDTHInner;
    window[wrapID].toolsCnv.height = HEIGHTInner;
    window[wrapID].bcCanvas.width = WIDTHInner;
    window[wrapID].bcCanvas.height = HEIGHTInner;
    window[wrapID].xCanvas.width = WIDTHInner;
    window[wrapID].yCanvas.width = WIDTHInner;
    window[wrapID].xCanvas.height = HEIGHTInner;
    window[wrapID].yCanvas.height = HEIGHTInner;
    var WIDTH = window.innerWidth - xLessWidth + 'px';
    var HEIGHT2 = window.innerHeight - 84 + 'px';
    window[wrapID].chart.style.width = WIDTH;
    window[wrapID].chart.style.height = HEIGHT2;
    window[wrapID].ctx = {
        w: window[wrapID].canvas.width,
        h: window[wrapID].canvas.height
    };
    window[wrapID].partYH = window[wrapID].ctx.h / (window[wrapID].partY + 1);
    window[wrapID].c2.lineWidth = 0.5;
    window[wrapID].c2.strokeStyle = '#444';
    window[wrapID].c2.font = (WIDTHInner <= (767 - xLessWidth)) ? '10px Vazir' : '12px Vazir';
    window[wrapID].c2.textAlign = 'center';
    window[wrapID].ctxCurr.lineWidth = 0.5;
    window[wrapID].ctxCurr.strokeStyle = '#666';
    window[wrapID].ctxCurr.font = (WIDTHInner <= (767 - xLessWidth)) ? '10px Vazir' : '12px Vazir';
    window[wrapID].ctxCurr.textAlign = 'center';
    if ($('html')[0].hasClass('lightMode')) {
        window[wrapID].c.strokeStyle = cStrokeColorLight;
    } else {
        window[wrapID].c.strokeStyle = cStrokeColorDark;
    }
    setXvlaues(wrapID);
    //	setYvlaues(wrapID);
    drawUpdateC(wrapID, true);
    var TOP = (WIDTHInner <= (991 - xLessWidth)) ? 'auto' : 7 + 'px';
    var BTTM = (WIDTHInner <= (991 - xLessWidth)) ? ((WIDTHInner <= (420 - xLessWidth)) ? 46 + 'px' : 2 + 'px') : 'auto';
    var RIGHT = (WIDTHInner <= (991 - xLessWidth)) ? '50%' : 210 + 'px';
    window[wrapID].mainBtns.style.bottom = BTTM;
    window[wrapID].mainBtns.style.top = TOP;
    window[wrapID].mainBtns.style.left = 'auto';
    window[wrapID].mainBtns.style.right = RIGHT;
    if (window.innerWidth > 991) {
        blurPCDesktop = true;
    } else {
        blurPCDesktop = false;
    }
}

function drawBSlines(wrapID, openOrder) {
    window[wrapID].buySellLine.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
    window[wrapID].buySellLine.textAlign = 'center';
    window[wrapID].buySellLine.textBaseline = "middle";
    window[wrapID].buySellLine.font = "12px Vazir";
    let ptxOrder = {};
    for (let i = 0; i < openOrder.length; i++) {
        ptxOrder = openOrder[i];
        if ((ptxOrder.pair === window[wrapID].selectedAsset || ptxOrder.pairCode === window[wrapID].selectedAsset) && isNumber(ptxOrder.orderID)) {
            bsLinesInner(wrapID, ptxOrder);
            if (ptxOrder.result === 'isClosing') {
                bsClosingOrder(wrapID, ptxOrder);
            }
        }
    }
    for (let i = 0; i < arrayAddToTempOpenOrders.length; i++) {
        ptxOrder = arrayAddToTempOpenOrders[i];
        if ((ptxOrder.pair === window[wrapID].selectedAsset || ptxOrder.pairCode === window[wrapID].selectedAsset)) {
            bsLinesInner(wrapID, ptxOrder);
        }
    }
}

function bsLinesInner(wrapID, ptxOrder) {
    var temAmount = ptxOrder.amount,
        temOpenTime = parseFloat(ptxOrder.openTime) * 1000,
        temOpenPrice = parseFloat(ptxOrder.openPrice),
        temOrderType = ptxOrder.orderType,
        x2 = 0,
        lineWd = 1;

    var periodDivideOn = (clApp.chartType === 'Bars') ? 4 : 3;

    if (clApp.chartType === 'Area' || clApp.chartType === 'Line') {
        x2 = parseInt(getPosX(wrapID, temOpenTime));
    }
    // else if (clApp.chartType === 'CandleSticks') {
    else {
        var firstTimeBox = -1 * (moment(temOpenTime).format('s') % clApp.periodTime),
            firstTimeBox = moment(temOpenTime).add(firstTimeBox, 's'),
            firstPeriod = parseInt(clApp.periodTime / periodDivideOn),
            lastPeriod = parseInt(2 * clApp.periodTime / periodDivideOn),
            x1 = moment(firstTimeBox).add(firstPeriod, 's'),
            x3 = moment(firstTimeBox).add(lastPeriod, 's'),
            posX1 = parseInt(getPosX(wrapID, x1)),
            posX3 = parseInt(getPosX(wrapID, x3));
        x2 = posX1 + parseInt((posX3 - posX1) / 2) + 0.5;
    }
    // else if (clApp.chartType === 'Bars') {
    // 	var firstTimeBox = -1 * (moment(temOpenTime).format('s') % clApp.periodTime ),
    // 		firstTimeBox = moment(temOpenTime).add(firstTimeBox,'s'),
    // 		firstPeriod = parseInt(clApp.periodTime/4),
    // 		lastPeriod = parseInt(2*clApp.periodTime/4),
    // 		x1 = moment(firstTimeBox).add(firstPeriod,'s'),
    // 		x3 = moment(firstTimeBox).add(lastPeriod,'s'),
    // 		posX1 = parseInt(getPosX(wrapID, x1)),
    // 		posX3 = parseInt(getPosX(wrapID, x3));
    // 	x2 = posX1 + parseInt( ( posX3 - posX1 )/2 ) + 0.5;
    // }

    if (temOrderType === 'buy') {
        window[wrapID].buySellLine.fillStyle = 'rgba(46, 204, 113, 0.65)';
        window[wrapID].buySellLine.save();
        window[wrapID].buySellLine.beginPath();
        window[wrapID].buySellLine.lineWidth = lineWd;
        window[wrapID].buySellLine.strokeStyle = 'rgba(46, 204, 113, 0.26)';
        var tempXl = x2,
            tempYl = parseInt(getPosY(wrapID, temOpenPrice));
        window[wrapID].buySellLine.moveTo(0, tempYl - .5);
        window[wrapID].buySellLine.lineTo(window[wrapID].ctx.w, tempYl - .5);
        window[wrapID].buySellLine.stroke();

        window[wrapID].buySellLine.arc(tempXl, tempYl - .5, 4, 0, 2 * Math.PI, false);
        window[wrapID].buySellLine.fill();
        window[wrapID].buySellLine.beginPath();
        window[wrapID].buySellLine.strokeStyle = 'rgba(240, 240, 240, 0.4)';
        window[wrapID].buySellLine.arc(tempXl, tempYl - .5, 4, 0, 2 * Math.PI, false);
        window[wrapID].buySellLine.stroke();

        window[wrapID].buySellLine.setTransform(1, 0, 0, 1, 0, 0);
        window[wrapID].buySellLine.beginPath();
        window[wrapID].buySellLine.moveTo(tempXl - 15, tempYl + 12);

        window[wrapID].buySellLine.lineTo(tempXl - 5.5, tempYl + 12);
        window[wrapID].buySellLine.lineTo(tempXl, tempYl + 6);
        window[wrapID].buySellLine.lineTo(tempXl + 4.5, tempYl + 12);

        window[wrapID].buySellLine.lineTo(tempXl + 15, tempYl + 12);
        window[wrapID].buySellLine.bezierCurveTo(tempXl + 15, tempYl + 12, tempXl + 18, tempYl + 12, tempXl + 18, tempYl + 15);
        window[wrapID].buySellLine.lineTo(tempXl + 18, tempYl + 28);
        window[wrapID].buySellLine.bezierCurveTo(tempXl + 18, tempYl + 28, tempXl + 18, tempYl + 31, tempXl + 15, tempYl + 31);
        window[wrapID].buySellLine.lineTo(tempXl - 15, tempYl + 31);
        window[wrapID].buySellLine.bezierCurveTo(tempXl - 15, tempYl + 31, tempXl - 18, tempYl + 31, tempXl - 18, tempYl + 28);
        window[wrapID].buySellLine.lineTo(tempXl - 18, tempYl + 15);
        window[wrapID].buySellLine.bezierCurveTo(tempXl - 18, tempYl + 15, tempXl - 18, tempYl + 12, tempXl - 15, tempYl + 12);
        window[wrapID].buySellLine.closePath();
        window[wrapID].buySellLine.fill();
        window[wrapID].buySellLine.lineWidth = lineWd;
        window[wrapID].buySellLine.strokeStyle = 'rgba(240, 240, 240, 0.4)';
        window[wrapID].buySellLine.stroke();
        //		buySellLine.fillRect(tempXl - 18, tempYl + 12, 34, 19);
        window[wrapID].buySellLine.fillStyle = 'rgba(255, 255, 255, 0.8)';

        if (ptxOrder.orderInnerType === 'before apply') {
            window[wrapID].buySellLine.font = "8px Vazir";
            window[wrapID].buySellLine.fillText('$' + parseInt(temAmount), tempXl, tempYl + 23);

            $('#tempID' + ptxOrder.tempID)[0].css({
                'display': 'inline-block',
                'left': tempXl + 'px',
                'top': tempYl + 'px',
                'margin-left': '-8px',
                'margin-top': '12px'
            });
        } else {
            window[wrapID].buySellLine.fillText('$' + parseInt(temAmount), tempXl, tempYl + 23);
        }

        window[wrapID].buySellLine.closePath();
        window[wrapID].buySellLine.restore();
    } else if (temOrderType === 'sell') {
        window[wrapID].buySellLine.fillStyle = 'rgba(231, 76, 60, 0.65)';
        window[wrapID].buySellLine.save();
        window[wrapID].buySellLine.beginPath();
        window[wrapID].buySellLine.lineWidth = lineWd;
        window[wrapID].buySellLine.strokeStyle = 'rgba(231, 76, 60, 0.3)';
        var tempXl = x2,
            tempYl = parseInt(getPosY(wrapID, temOpenPrice));
        window[wrapID].buySellLine.moveTo(0, tempYl - .5);
        window[wrapID].buySellLine.lineTo(window[wrapID].ctx.w, tempYl - .5);
        window[wrapID].buySellLine.stroke();

        window[wrapID].buySellLine.arc(tempXl, tempYl - .5, 4, 0, 2 * Math.PI, false);
        window[wrapID].buySellLine.fill();
        window[wrapID].buySellLine.beginPath();
        window[wrapID].buySellLine.strokeStyle = 'rgba(240, 240, 240, 0.5)';
        window[wrapID].buySellLine.arc(tempXl, tempYl - .5, 4, 0, 2 * Math.PI, false);
        window[wrapID].buySellLine.stroke();

        window[wrapID].buySellLine.setTransform(1, 0, 0, 1, 0, 0);
        window[wrapID].buySellLine.beginPath();
        window[wrapID].buySellLine.moveTo(tempXl - 15, tempYl - 31);
        window[wrapID].buySellLine.lineTo(tempXl + 15, tempYl - 31);
        window[wrapID].buySellLine.bezierCurveTo(tempXl + 15, tempYl - 31, tempXl + 18, tempYl - 31, tempXl + 18, tempYl - 28);
        window[wrapID].buySellLine.lineTo(tempXl + 18, tempYl - 15);
        window[wrapID].buySellLine.bezierCurveTo(tempXl + 18, tempYl - 15, tempXl + 18, tempYl - 12, tempXl + 15, tempYl - 12);

        window[wrapID].buySellLine.lineTo(tempXl + 4.5, tempYl - 12);
        window[wrapID].buySellLine.lineTo(tempXl, tempYl - 6);
        window[wrapID].buySellLine.lineTo(tempXl - 5.5, tempYl - 12);

        window[wrapID].buySellLine.lineTo(tempXl - 15, tempYl - 12);
        window[wrapID].buySellLine.bezierCurveTo(tempXl - 15, tempYl - 12, tempXl - 18, tempYl - 12, tempXl - 18, tempYl - 15);
        window[wrapID].buySellLine.lineTo(tempXl - 18, tempYl - 28);
        window[wrapID].buySellLine.bezierCurveTo(tempXl - 18, tempYl - 28, tempXl - 18, tempYl - 31, tempXl - 15, tempYl - 31);
        window[wrapID].buySellLine.closePath();
        window[wrapID].buySellLine.fill();
        window[wrapID].buySellLine.lineWidth = lineWd;
        window[wrapID].buySellLine.strokeStyle = 'rgba(240, 240, 240, 0.5)';
        window[wrapID].buySellLine.stroke();
        //		buySellLine.fillRect(tempXl - 18, tempYl - 31, 34, 19);
        window[wrapID].buySellLine.fillStyle = 'rgba(255, 255, 255, 0.8)';

        if (ptxOrder.orderInnerType === 'before apply') {
            window[wrapID].buySellLine.font = "8px Vazir";

            $('#tempID' + ptxOrder.tempID)[0].css({
                'display': 'inline-block',
                'left': tempXl + 'px',
                'top': tempYl + 'px',
                'margin-left': '-8px',
                'margin-top': '-30px'
            });
        }
        window[wrapID].buySellLine.fillText('$' + parseInt(temAmount), tempXl, tempYl - 19.5);

        window[wrapID].buySellLine.closePath();
        window[wrapID].buySellLine.restore();
    }
}

function bsClosingOrder(wrapID, ptxOrder) {
    var temCloseTime = parseFloat(ptxOrder.deadTime) * 1000,
        temClosePriceIndex = parseFloat(findindexTime(temCloseTime)),
        temOrderType = ptxOrder.orderType,
        x2 = 0;
    if (typeof prices[temClosePriceIndex] !== 'undefined') {
        var temClosePrice = prices[temClosePriceIndex].y;

        var periodDivideOn = (clApp.chartType === 'Bars') ? 4 : 3;

        if (clApp.chartType === 'Area' || clApp.chartType === 'Line') {
            x2 = parseInt(getPosX(wrapID, temCloseTime));
        }
        // else if (clApp.chartType === 'CandleSticks') {
        else {
            var firstTimeBox = -1 * (moment(temCloseTime).format('s') % clApp.periodTime),
                firstTimeBox = moment(temCloseTime).add(firstTimeBox, 's'),
                firstPeriod = parseInt(clApp.periodTime / periodDivideOn),
                lastPeriod = parseInt(2 * clApp.periodTime / periodDivideOn),
                x1 = moment(firstTimeBox).add(firstPeriod, 's'),
                x3 = moment(firstTimeBox).add(lastPeriod, 's'),
                posX1 = parseInt(getPosX(wrapID, x1)),
                posX3 = parseInt(getPosX(wrapID, x3));
            x2 = posX1 + parseInt((posX3 - posX1) / 2) + 0.5;
        }
        // else if (clApp.chartType === 'Bars') {
        // 	var firstTimeBox = -1 * (moment(temCloseTime).format('s') % clApp.periodTime ),
        // 		firstTimeBox = moment(temCloseTime).add(firstTimeBox,'s'),
        // 		firstPeriod = parseInt(clApp.periodTime/4),
        // 		lastPeriod = parseInt(2*clApp.periodTime/4),
        // 		x1 = moment(firstTimeBox).add(firstPeriod,'s'),
        // 		x3 = moment(firstTimeBox).add(lastPeriod,'s'),
        // 		posX1 = parseInt(getPosX(wrapID, x1)),
        // 		posX3 = parseInt(getPosX(wrapID, x3));
        // 	x2 = posX1 + parseInt( ( posX3 - posX1 )/2 ) + 0.5;
        // }

        if (temOrderType === 'buy') {
            window[wrapID].buySellLine.fillStyle = 'rgba(255, 255, 255, 0.1)';
            window[wrapID].buySellLine.save();
            window[wrapID].buySellLine.beginPath();
            window[wrapID].buySellLine.lineWidth = 0.5;
            window[wrapID].buySellLine.strokeStyle = 'rgba(46, 204, 113, 0.3)';
            var tempXl = x2,
                tempYl = parseInt(getPosY(wrapID, temClosePrice));
            window[wrapID].buySellLine.moveTo(0, tempYl - .5);
            window[wrapID].buySellLine.lineTo(window[wrapID].ctx.w, tempYl - .5);
            window[wrapID].buySellLine.stroke();
            window[wrapID].buySellLine.restore();

            window[wrapID].buySellLine.save();
            window[wrapID].buySellLine.arc(tempXl, tempYl - .5, 4, 0, 2 * Math.PI, false);
            window[wrapID].buySellLine.fill();
            window[wrapID].buySellLine.beginPath();
            window[wrapID].buySellLine.strokeStyle = 'rgba(46, 204, 113, 0.3)';
            window[wrapID].buySellLine.arc(tempXl, tempYl - .5, 4, 0, 2 * Math.PI, false);
            window[wrapID].buySellLine.stroke();
            window[wrapID].buySellLine.restore();

            window[wrapID].buySellLine.setTransform(1, 0, 0, 1, 0, 0);
            window[wrapID].buySellLine.beginPath();
            window[wrapID].buySellLine.moveTo(tempXl - 25, tempYl + 12);

            window[wrapID].buySellLine.lineTo(tempXl - 5.5, tempYl + 12);
            window[wrapID].buySellLine.lineTo(tempXl, tempYl + 6);
            window[wrapID].buySellLine.lineTo(tempXl + 4.5, tempYl + 12);

            window[wrapID].buySellLine.lineTo(tempXl + 25, tempYl + 12);
            window[wrapID].buySellLine.bezierCurveTo(tempXl + 25, tempYl + 12, tempXl + 28, tempYl + 12, tempXl + 28, tempYl + 15);
            window[wrapID].buySellLine.lineTo(tempXl + 28, tempYl + 28);
            window[wrapID].buySellLine.bezierCurveTo(tempXl + 28, tempYl + 28, tempXl + 28, tempYl + 31, tempXl + 25, tempYl + 31);
            window[wrapID].buySellLine.lineTo(tempXl - 25, tempYl + 31);
            window[wrapID].buySellLine.bezierCurveTo(tempXl - 25, tempYl + 31, tempXl - 28, tempYl + 31, tempXl - 28, tempYl + 28);
            window[wrapID].buySellLine.lineTo(tempXl - 28, tempYl + 15);
            window[wrapID].buySellLine.bezierCurveTo(tempXl - 28, tempYl + 15, tempXl - 28, tempYl + 12, tempXl - 25, tempYl + 12);
            window[wrapID].buySellLine.closePath();
            window[wrapID].buySellLine.fill();
            window[wrapID].buySellLine.lineWidth = 1;
            window[wrapID].buySellLine.strokeStyle = 'rgba(46, 204, 113, 0.3)';
            window[wrapID].buySellLine.stroke();
            //		buySellLine.fillRect(tempXl - 18, tempYl + 12, 34, 19);
            window[wrapID].buySellLine.fillStyle = 'rgba(46, 204, 113, 0.8)';
            window[wrapID].buySellLine.fillText('is closing', tempXl, tempYl + 21);
            window[wrapID].buySellLine.closePath();
        } else if (temOrderType === 'sell') {
            window[wrapID].buySellLine.fillStyle = 'rgba(255, 255, 255, 0.1)';
            window[wrapID].buySellLine.save();
            window[wrapID].buySellLine.beginPath();
            window[wrapID].buySellLine.lineWidth = 1;
            window[wrapID].buySellLine.strokeStyle = 'rgba(231, 76, 60, 0.4)';
            var tempXl = x2,
                tempYl = parseInt(getPosY(wrapID, temClosePrice));
            window[wrapID].buySellLine.moveTo(0, tempYl - .5);
            window[wrapID].buySellLine.lineTo(window[wrapID].ctx.w, tempYl - .5);
            window[wrapID].buySellLine.stroke();
            window[wrapID].buySellLine.restore();

            window[wrapID].buySellLine.save();
            window[wrapID].buySellLine.arc(tempXl, tempYl - .5, 4, 0, 2 * Math.PI, false);
            window[wrapID].buySellLine.fill();
            window[wrapID].buySellLine.beginPath();
            window[wrapID].buySellLine.strokeStyle = 'rgba(231, 76, 60, 0.4)';
            window[wrapID].buySellLine.arc(tempXl, tempYl - .5, 4, 0, 2 * Math.PI, false);
            window[wrapID].buySellLine.stroke();
            window[wrapID].buySellLine.restore();

            window[wrapID].buySellLine.setTransform(1, 0, 0, 1, 0, 0);
            window[wrapID].buySellLine.beginPath();
            window[wrapID].buySellLine.moveTo(tempXl - 25, tempYl - 31);
            window[wrapID].buySellLine.lineTo(tempXl + 25, tempYl - 31);
            window[wrapID].buySellLine.bezierCurveTo(tempXl + 25, tempYl - 31, tempXl + 28, tempYl - 31, tempXl + 28, tempYl - 28);
            window[wrapID].buySellLine.lineTo(tempXl + 28, tempYl - 15);
            window[wrapID].buySellLine.bezierCurveTo(tempXl + 28, tempYl - 15, tempXl + 28, tempYl - 12, tempXl + 25, tempYl - 12);

            window[wrapID].buySellLine.lineTo(tempXl + 4.5, tempYl - 12);
            window[wrapID].buySellLine.lineTo(tempXl, tempYl - 6);
            window[wrapID].buySellLine.lineTo(tempXl - 5.5, tempYl - 12);

            window[wrapID].buySellLine.lineTo(tempXl - 25, tempYl - 12);
            window[wrapID].buySellLine.bezierCurveTo(tempXl - 25, tempYl - 12, tempXl - 28, tempYl - 12, tempXl - 28, tempYl - 15);
            window[wrapID].buySellLine.lineTo(tempXl - 28, tempYl - 28);
            window[wrapID].buySellLine.bezierCurveTo(tempXl - 28, tempYl - 28, tempXl - 28, tempYl - 31, tempXl - 25, tempYl - 31);
            window[wrapID].buySellLine.closePath();
            window[wrapID].buySellLine.fill();
            window[wrapID].buySellLine.lineWidth = 1;
            window[wrapID].buySellLine.strokeStyle = 'rgba(231, 76, 60, 0.4)';
            window[wrapID].buySellLine.stroke();
            //		buySellLine.fillRect(tempXl - 18, tempYl - 31, 34, 19);
            window[wrapID].buySellLine.fillStyle = 'rgba(231, 76, 60, 0.9)';
            window[wrapID].buySellLine.fillText('is closing', tempXl, tempYl - 22);
            window[wrapID].buySellLine.closePath();
        }
    }
}

function addToOpenOrders(currentOrder) {
    var thisPair = (currentOrder.pair === clApp.selectedPair[0]) ? window[mainCharts[0]].exchangeName : currentOrder.pair;
    if (typeof thisPair !== 'undefined' || tPeriod !== 'NaNs') {
        clApp.balance = parseFloat(currentOrder.balance).toFixed(2);
        if (isNumber(currentOrder.bonusBalance)) {
            //			console.warn('please search this : bonusBalanceB');
            $('.Balance .bonusBalanceB.Btm').innerHTML = parseFloat(currentOrder.bonusBalance).toFixed(2);
        }
        clApp.openOrder.splice(0, 0, currentOrder);
    }
}

function draw30minChart(data) {
    var PRICE = data.price;
    var startStopTime = data.startTimeStopTime;

    if (!Array.isArray(PRICE) || PRICE.length === 0) {
        throw new Error('No chart prices are available for this pair.');
    }

    if (PRICE[0].timeStamp > startStopTime.startTime) {
        let tempObj = PRICE[0];
        let timeCount = startStopTime.startTime - tempObj.timeStamp;
        for (let i = -1; i > timeCount; i--) {
            let tempAdd = tempObj;
            let tempTimeStamp = tempAdd.timeStamp + i;
            PRICE.unshift({
                timeStamp: tempTimeStamp,
                value: tempAdd.value
            });
        }
    }

    if (PRICE[PRICE.length - 1].timeStamp < startStopTime.stopTime) {
        let tempObj = PRICE[PRICE.length - 1];
        let timeCount = startStopTime.stopTime - tempObj.timeStamp;
        for (let i = 1; i <= timeCount; i++) {
            let tempAdd = tempObj;
            let tempTimeStamp = tempAdd.timeStamp + i;
            PRICE.push({
                timeStamp: tempTimeStamp,
                value: tempAdd.value
            });
        }
    }

    let temPricing = parseFloat(PRICE[0].value);
    let toTimestamp = PRICE[0].timeStamp;
    let X = moment.unix(toTimestamp);
    prices.push({
        x: X,
        y: temPricing,
        s: moment(X).toString()
    });
    clApp.balance = parseFloat(data.userBalance).toFixed(2);
    if (accType === "contest") {
        checkForOdds(true);
    }
    if (isNumber(data.bonusBalance)) {
        //			console.warn('please search this : bonusBalanceB');
        $('.Balance .bonusBalanceB.Btm')[0].innerHTML = parseFloat(data.bonusBalance).toFixed(2);
    }
    clApp.openOrder = data.openOrders;
    //		clApp.openOrder = [];
    //	clApp.openOrder.reverse();
    clApp.closeOrder = data.closeOrders;
    //		clApp.closeOrder = [];
    let bgAreaChart = cFillColorDark;
    if ($('html')[0].hasClass('lightMode')) {
        bgAreaChart = cFillColorLight;
    }

    for (let prIndex = 1; prIndex < PRICE.length; prIndex++) {
        temPricing = parseFloat(PRICE[prIndex].value);
        toTimestamp = PRICE[prIndex].timeStamp;
        let difference = (toTimestamp - PRICE[prIndex - 1].timeStamp);
        if (difference === 0) {
            prices[prices.length - 1].y = temPricing;
            continue;
        } else if (difference > 1) {
            for (let xi = difference - 1; xi >= 1; xi--) {
                let temPricing = prices[prices.length - 1].y;
                let toTimestamp2 = toTimestamp - xi;
                X = moment.unix(toTimestamp2);
                prices.push({
                    x: X,
                    y: temPricing,
                    s: moment(X).toString()
                });
            }
        }
        X = moment.unix(toTimestamp);
        prices.push({
            x: X,
            y: temPricing,
            s: moment(X).toString()
        });
    }

    Now = moment.unix(startStopTime.stopTime);
    clApp.NowTime = moment(Now).format('X');

    for (let ki = 0; ki < mainCharts.length; ki++) {
        let wrapID = mainCharts[ki];
        if (!wrapID || !window[wrapID]) {
            throw new Error('The chart is not ready. Please try changing the pair again.');
        }
        window[wrapID].firstTime = moment.unix(startStopTime.startTime);
        window[wrapID].nowStamp = moment(Now).format('X');
        T = 1;
        window[wrapID].T = 1;
        window[wrapID].latTime3 = Now;
        let timeInterval = window[wrapID].timeInterval,
            partX = window[wrapID].partX;

        window[wrapID].startTime = moment(Now).add(-30, 'm');
        window[wrapID].minTime = moment(Now).add(-(partX / 2 * timeInterval), 's');
        window[wrapID].maxTime = moment(Now).add((partX / 2 * timeInterval) - (timeInterval / 2), 's');
        window[wrapID].minX = moment(Now).add(-(partX / 2 * timeInterval), 's').format('HH:mm:ss');
        window[wrapID].maxX = moment(Now).add((partX / 2 * timeInterval), 's').format('HH:mm:ss');
        let b = moment(Now),
            cT = moment(window[wrapID].minTime),
            minToNow = b.diff(cT, 'seconds');
        let requiredPriceCount = Math.max(1, Math.floor(partX * timeInterval / 2));
        let firstMiniPriceIndex = Math.max(0, prices.length - requiredPriceCount);
        window[wrapID].miniPrices = [];
        window[wrapID].miniCandlePrices = [];
        for (let i = prices.length - 1; i >= firstMiniPriceIndex; i--) {
            if (prices[i] && Number.isFinite(Number(prices[i].y))) {
                window[wrapID].miniPrices.push(prices[i]);
            }
        }
        let miniPrices = window[wrapID].miniPrices;
        let miniPriceRange = getChartPriceRange(miniPrices);
        if (!miniPriceRange) {
            throw new Error('The received prices cannot be drawn. Please try changing the pair again.');
        }
        window[wrapID].lastMaxYtemp = window[wrapID].maxYtemp = miniPriceRange.max;
        window[wrapID].lastMinYtemp = window[wrapID].minYtemp = miniPriceRange.min;
        window[wrapID].maxY = parseFloat(window[wrapID].maxYtemp) + parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
        window[wrapID].minY = parseFloat(window[wrapID].minYtemp) - parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
        if (window[wrapID].minY === window[wrapID].maxY) {
            window[wrapID].maxY = window[wrapID].maxY + 0.0003;
            window[wrapID].minY = window[wrapID].minY - 0.0003;
        }
        window[wrapID].c.lineJoin = 'round';
        window[wrapID].c2.lineJoin = 'round';
        window[wrapID].ctxCurr.lineJoin = 'round';
        window[wrapID].buySellLine.lineJoin = 'round';
        window[wrapID].xAxes.lineJoin = 'round';
        window[wrapID].yAxes.lineJoin = 'round';
        window[wrapID].ctxBC.lineJoin = 'round';
        window[wrapID].c.lineCap = 'round';
        let firstVisiblePriceIndex = Math.max(0, Math.min(prices.length - 1, prices.length - minToNow));
        window[wrapID].c.moveTo(0, getPosY(wrapID, prices[firstVisiblePriceIndex].y));
        var currentTime = window[wrapID].minTime;
        var N = Math.floor(timeInterval / 60) > 1 ? Math.floor(timeInterval / 60) : 1;
        var latestCh = false;
        if (clApp.chartType === 'Area' || clApp.chartType === 'Line') {
            for (let i = firstVisiblePriceIndex; i < prices.length - 1; i += N) {
                if (i >= prices.length - N) {
                    latestCh = true;
                }
                let ithCh = latestCh ? prices[prices.length - 1] : prices[i + N];
                window[wrapID].c.beginPath();
                window[wrapID].c.save();
                window[wrapID].c.moveTo(getPosX(wrapID, currentTime), getPosY(wrapID, prices[i].y));
                if ($('html')[0].hasClass('lightMode')) {
                    window[wrapID].c.strokeStyle = cStrokeColorLight;
                } else {
                    window[wrapID].c.strokeStyle = cStrokeColorDark;
                }
                window[wrapID].c.lineWidth = 2;
                currentTime = moment(currentTime).add(N, 's');
                window[wrapID].c.lineTo(getPosX(wrapID, currentTime), getPosY(wrapID, ithCh.y));
                window[wrapID].lastPrice = getPosY(wrapID, ithCh.y);
                window[wrapID].c.stroke();
                window[wrapID].c.closePath();
                window[wrapID].c.restore();
                if (clApp.chartType !== 'Line') {
                    window[wrapID].c.save();
                    window[wrapID].c.beginPath();
                    let posX1 = getPosX(wrapID, moment(currentTime).add(-N, 's'));
                    let posX2 = getPosX(wrapID, currentTime);
                    window[wrapID].c.moveTo(posX1, window[wrapID].ctx.h);
                    window[wrapID].c.lineTo(posX1, getPosY(wrapID, prices[i].y));
                    window[wrapID].c.lineTo(posX2, getPosY(wrapID, ithCh.y));
                    window[wrapID].c.lineTo(posX2, window[wrapID].ctx.h);
                    window[wrapID].c.closePath();
                    window[wrapID].c.fillStyle = bgAreaChart;
                    window[wrapID].c.fill();
                    window[wrapID].c.restore();
                }
            }
        } else if (clApp.chartType === 'CandleSticks') {
            miniPrices.reverse();
            var lastCdlFirst = false,
                cdlLast = false,
                cdlMin = false,
                cdlMax = false;
            for (let i = 0, j = 0; i < miniPrices.length; i++) {
                if (parseInt(moment(miniPrices[i].x).format('s')) % clApp.periodTime === 0) {
                    window[wrapID].miniCandlePrices[j] = [];
                    let z = 0;
                    for (z = 0; z < clApp.periodTime; z++, i++) {
                        if (i < miniPrices.length && miniPrices[i] && Number.isFinite(Number(miniPrices[i].y)))
                            window[wrapID].miniCandlePrices[j][z] = miniPrices[i];
                        else
                            break;
                    }

                    let candlePrices = window[wrapID].miniCandlePrices[j].filter(function(point) {
                        return point && Number.isFinite(Number(point.y));
                    });
                    let candleRange = getChartPriceRange(candlePrices);
                    if (!candleRange) {
                        break;
                    }
                    window[wrapID].miniCandlePrices[j] = candlePrices;
                    cdlLast = candlePrices[candlePrices.length - 1].y;
                    if (lastCdlFirst === false) {
                        lastCdlFirst = candlePrices[0].y;
                    }
                    cdlMin = candleRange.min;
                    cdlMax = candleRange.max;
                    var thisFill = (cdlLast >= lastCdlFirst) ? '#2ecc71' : '#e74c3c'

                    // draw here
                    window[wrapID].c.beginPath();
                    window[wrapID].c.save();
                    let firstPeriod = parseInt(clApp.periodTime / 3),
                        lastPeriod = parseInt(2 * clApp.periodTime / 3),
                        x1 = moment(window[wrapID].miniCandlePrices[j][0].x).add(firstPeriod, 's'),
                        x3 = moment(window[wrapID].miniCandlePrices[j][0].x).add(lastPeriod, 's'),
                        posX1 = parseInt(getPosX(wrapID, x1)),
                        posX2 = parseInt(getPosX(wrapID, x3)),
                        x2 = posX1 + parseInt((posX2 - posX1) / 2) + 0.5;
                    if (Number.isInteger((posX2 - posX1) / 2)) {
                        posX2 += 1;
                    }

                    var lastCdlFirstPos = parseInt(getPosY(wrapID, lastCdlFirst)),
                        cdlLastPos = parseInt(getPosY(wrapID, cdlLast));

                    window[wrapID].c.moveTo(x2, getPosY(wrapID, cdlMin));
                    window[wrapID].c.strokeStyle = thisFill;
                    window[wrapID].c.lineWidth = 1;
                    window[wrapID].c.lineTo(x2, getPosY(wrapID, cdlMax));
                    window[wrapID].c.stroke();
                    window[wrapID].c.closePath();
                    window[wrapID].c.restore();

                    window[wrapID].c.save();
                    window[wrapID].c.beginPath();
                    if (cdlLast >= lastCdlFirst) {
                        window[wrapID].c.moveTo(posX1, lastCdlFirstPos + 1);
                        window[wrapID].c.lineTo(posX2, lastCdlFirstPos + 1);
                        window[wrapID].c.lineTo(posX2, cdlLastPos);
                        window[wrapID].c.lineTo(posX1, cdlLastPos);
                    } else {
                        window[wrapID].c.moveTo(posX1, lastCdlFirstPos);
                        window[wrapID].c.lineTo(posX2, lastCdlFirstPos);
                        window[wrapID].c.lineTo(posX2, cdlLastPos + 1);
                        window[wrapID].c.lineTo(posX1, cdlLastPos + 1);
                    }
                    window[wrapID].c.closePath();
                    window[wrapID].c.fillStyle = thisFill;
                    window[wrapID].c.fill();
                    window[wrapID].c.restore();
                    // end draw

                    i -= 1;
                    j++;
                    lastCdlFirst = cdlLast;
                }
            }
        } else if (clApp.chartType === 'Bars') {
            miniPrices.reverse();
            var lastCdlFirst = false,
                cdlLast = false,
                cdlMin = false,
                cdlMax = false;
            for (let i = 0, j = 0; i < miniPrices.length; i++) {
                if (parseInt(moment(miniPrices[i].x).format('s')) % clApp.periodTime === 0) {
                    window[wrapID].miniCandlePrices[j] = [];
                    var z = 0;
                    for (z = 0; z < clApp.periodTime; z++, i++) {
                        if (i < miniPrices.length && miniPrices[i] && Number.isFinite(Number(miniPrices[i].y)))
                            window[wrapID].miniCandlePrices[j][z] = miniPrices[i];
                        else
                            break;
                    }

                    let barPrices = window[wrapID].miniCandlePrices[j].filter(function(point) {
                        return point && Number.isFinite(Number(point.y));
                    });
                    let barRange = getChartPriceRange(barPrices);
                    if (!barRange) {
                        break;
                    }
                    window[wrapID].miniCandlePrices[j] = barPrices;
                    cdlLast = barPrices[barPrices.length - 1].y;
                    if (lastCdlFirst === false) {
                        lastCdlFirst = barPrices[0].y;
                    }
                    cdlMin = barRange.min;
                    cdlMax = barRange.max;
                    var thisFill = (cdlLast >= lastCdlFirst) ? '#2ecc71' : '#e74c3c'

                    // draw here
                    var firstPeriod = parseInt(clApp.periodTime / 4),
                        lastPeriod = parseInt(2 * clApp.periodTime / 4),
                        x1 = moment(window[wrapID].miniCandlePrices[j][0].x).add(firstPeriod, 's'),
                        x3 = moment(window[wrapID].miniCandlePrices[j][0].x).add(lastPeriod, 's'),
                        posX1 = parseInt(getPosX(wrapID, x1)),
                        posX2 = parseInt(getPosX(wrapID, x3)),
                        x2 = 2 * (posX2 - posX1) / 3;
                    x2 = (x2 < 1) ? 1 : x2;
                    if (Number.isInteger((posX2 - posX1) / 2)) {
                        posX2 += 1;
                    }
                    if (cdlLast >= lastCdlFirst) {
                        cdlMin = (cdlMin > lastCdlFirst) ? lastCdlFirst : cdlMin;
                    } else {
                        cdlMax = (cdlMax < lastCdlFirst) ? lastCdlFirst : cdlMax;
                    }

                    var cdlMinPos = parseInt(getPosY(wrapID, cdlMin)),
                        cdlMaxPos = parseInt(getPosY(wrapID, cdlMax)),
                        lastCdlFirstPos = parseInt(getPosY(wrapID, lastCdlFirst)),
                        cdlLastPos = parseInt(getPosY(wrapID, cdlLast));


                    window[wrapID].c.save();
                    window[wrapID].c.beginPath();
                    window[wrapID].c.moveTo(posX1, cdlMinPos + x2 / 2);
                    // --------- 1
                    window[wrapID].c.lineTo(posX1, lastCdlFirstPos + x2 / 2);
                    // --------- 2
                    window[wrapID].c.lineTo((posX1 - x2), lastCdlFirstPos + x2 / 2);
                    // --------- 3
                    window[wrapID].c.lineTo((posX1 - x2), (lastCdlFirstPos - x2 / 2));
                    // --------- 4
                    window[wrapID].c.lineTo(posX1, (lastCdlFirstPos - x2 / 2));
                    // --------- 5
                    window[wrapID].c.lineTo(posX1, cdlMaxPos - x2 / 2);
                    // --------- 6
                    window[wrapID].c.lineTo(posX2, cdlMaxPos - x2 / 2);
                    // --------- 7
                    window[wrapID].c.lineTo(posX2, (cdlLastPos - x2 / 2));
                    // --------- 8
                    window[wrapID].c.lineTo((posX2 + x2), (cdlLastPos - x2 / 2));
                    // --------- 9
                    window[wrapID].c.lineTo((posX2 + x2), cdlLastPos + x2 / 2);
                    // --------- 10
                    window[wrapID].c.lineTo(posX2, cdlLastPos + x2 / 2);
                    // --------- 11
                    window[wrapID].c.lineTo(posX2, cdlMinPos + x2 / 2);

                    window[wrapID].c.closePath();
                    window[wrapID].c.fillStyle = thisFill;
                    window[wrapID].c.fill();
                    window[wrapID].c.restore();

                    // window[wrapID].c.save();
                    // window[wrapID].c.beginPath();
                    // window[wrapID].c.moveTo( posX1, cdlMinPos + x2/2 );
                    // window[wrapID].c.lineTo( posX2, cdlMinPos + x2/2 );
                    // window[wrapID].c.lineTo(posX2, cdlMaxPos - x2/2);
                    // window[wrapID].c.lineTo(posX1, cdlMaxPos - x2/2);
                    // window[wrapID].c.closePath();
                    // window[wrapID].c.fillStyle = thisFill;
                    // window[wrapID].c.fill();
                    // window[wrapID].c.restore();

                    // window[wrapID].c.save();
                    // window[wrapID].c.beginPath();
                    // window[wrapID].c.moveTo( (posX1 - x2), lastCdlFirstPos + x2/2 );
                    // window[wrapID].c.lineTo( posX1, lastCdlFirstPos + x2/2 );
                    // window[wrapID].c.lineTo(posX1, ( lastCdlFirstPos - x2/2 ));
                    // window[wrapID].c.lineTo((posX1 - x2), ( lastCdlFirstPos - x2/2 ));
                    // window[wrapID].c.closePath();
                    // window[wrapID].c.fillStyle = thisFill;
                    // window[wrapID].c.fill();

                    // window[wrapID].c.beginPath();
                    // window[wrapID].c.moveTo( (posX2 + x2), cdlLastPos + x2/2 );
                    // window[wrapID].c.lineTo( posX2, cdlLastPos + x2/2 );
                    // window[wrapID].c.lineTo(posX2, ( cdlLastPos - x2/2 ));
                    // window[wrapID].c.lineTo((posX2 + x2), ( cdlLastPos - x2/2 ));
                    // window[wrapID].c.closePath();
                    // window[wrapID].c.fillStyle = thisFill;
                    // window[wrapID].c.fill();
                    // window[wrapID].c.restore();
                    // end draw

                    i -= 1;
                    j++;
                    lastCdlFirst = cdlLast;
                }
            }
        }

        window[wrapID].toolsCtx.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        clApp.AnalysisToolsArray.map(function(el, i) {
            if (el.pairName === clApp.selectedPair[0]) {
                if (el.type === 'line') {
                    drawLineTools(wrapID, el);
                } else if (el.type === 'horizontal_line') {
                    drawHLineTools(wrapID, el);
                } else if (el.type === 'vertical_line') {
                    drawVLineTools(wrapID, el);
                } else if (el.type === 'trend_line') {
                    drawTrendLineTools(wrapID, el);
                } else if (el.type === 'fibonacci_lines') {
                    drawFLinesTools(wrapID, el);
                } else if (el.type === 'text') {
                    drawTextTools(wrapID, el);
                }
            }
        });

        setXvlaues(wrapID);
        setYvlaues(wrapID);
    }

    let wrapID = mainCharts[0];
    window[wrapID].currPriceN = prices[prices.length - 1].y;
    window[wrapID].lastPrice = prices[prices.length - 1].y;
    window[wrapID].currPrice = window[wrapID].lastPrice;
    window[wrapID].latTime3 = window[wrapID].latTime2 = moment(Now);
    clApp.changePairAllow = true;
}

function momentGone(wrapID, differenceTime) {
    clApp.loadingChart = false;
    clApp.changingPairLoader = false;
    window[wrapID].points = 0;
    window[wrapID].drawChartB = true;
    window[wrapID].chart.removeClass('afterLoad');
    window[wrapID].zoomInOut = false;
    for (let i = 0;
        (i <= differenceTime && window[wrapID].latTime2.diff(window[wrapID].momentAgo, 'seconds') >= 0); i++) {
        let Index = (findindexTime(window[wrapID].momentAgo) < 0) ? (prices.length - 1) : findindexTime(window[wrapID].momentAgo);
        let differenceSecondTime = moment(prices[Index].x).diff(window[wrapID].firstTime, 's');
        if (findindexTime(window[wrapID].momentAgo) < 0 && differenceSecondTime > 1) {
            window[wrapID].ifGmax = window[wrapID].ifLmin = false;
            let myPrice = prices[Index].y;
            var myCurrPrice = prices[Index].y;
            if (window[wrapID].latTime2.diff(window[wrapID].momentAgo, 'seconds') == 0) {
                myCurrPrice = window[wrapID].currPrice;
            }
            vertices = [{
                x: parseFloat(getPosX(wrapID, moment(window[wrapID].momentAgo).add(-1, 's'))),
                y: parseFloat(getPosY(wrapID, myPrice))
            }, {
                x: parseFloat(getPosX(wrapID, window[wrapID].momentAgo)),
                y: parseFloat(getPosY(wrapID, myCurrPrice))
            }];
            if (findindexTime(window[wrapID].momentAgo) < 0) {
                prices.push({
                    x: window[wrapID].momentAgo,
                    y: myCurrPrice,
                    s: window[wrapID].momentAgo.toString()
                });
            }
            if (window[wrapID].latTime2.diff(window[wrapID].momentAgo, 'seconds') == 0) {
                window[wrapID].bcCanvasDraw = true;
                window[wrapID].currDraw = true;
                window[wrapID].nowStamp = moment(window[wrapID].momentAgo).format('X');
                if (window[wrapID].ifGmax || window[wrapID].ifLmin) {
                    window[wrapID].c.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
                    drawUpdateC(wrapID, true);
                }
                window[wrapID].zoomInOut = true;
            }
            window[wrapID].lastPrice = myCurrPrice;
        }
        window[wrapID].momentAgo = moment(window[wrapID].momentAgo).add(1, 's');
    }
    var startMaxTime = moment(window[wrapID].maxTime).add(1 + window[wrapID].timeInterval / 2, 's'),
        endRMTime = (findindexTime(startMaxTime) < 0) ? prices.length : findindexTime(startMaxTime),
        start = findindexTime(window[wrapID].minTime),
        end = endRMTime;
    start = (start < 0) ? 0 : start;
    end = (end < (start + window[wrapID].partX * window[wrapID].timeInterval)) ? prices.length : end;
    window[wrapID].miniPrices = [];
    for (let i = start, j = 0; i < end; i++, j++) {
        window[wrapID].miniPrices[j] = prices[i];
    }

    let tempifGmax = (typeof window[wrapID].miniPrices.max() === 'undefined') ? window[wrapID].lastMaxYtemp : window[wrapID].miniPrices.max();
    let tempifLmin = (typeof window[wrapID].miniPrices.min() === 'undefined') ? window[wrapID].lastMinYtemp : window[wrapID].miniPrices.min();
    window[wrapID].ifGmax = (window[wrapID].lastMaxYtemp <= tempifGmax);
    window[wrapID].ifLmin = (window[wrapID].lastMinYtemp >= tempifLmin);
    if (window[wrapID].ifGmax) {
        window[wrapID].lastMaxYtemp = tempifGmax;
        window[wrapID].maxYtemp = tempifGmax;
        window[wrapID].minY = parseFloat(window[wrapID].minYtemp) - parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
        window[wrapID].maxY = parseFloat(window[wrapID].maxYtemp) + parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
        //		setYvlaues(wrapID);
        if (window[wrapID].minY === window[wrapID].maxY) {
            window[wrapID].maxY = window[wrapID].maxY + 0.0003;
            window[wrapID].minY = window[wrapID].maxY - 0.0003;
        }
    }
    if (window[wrapID].ifLmin) {
        window[wrapID].lastMinYtemp = tempifLmin;
        window[wrapID].minYtemp = tempifLmin;
        window[wrapID].minY = parseFloat(window[wrapID].minYtemp) - parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
        window[wrapID].maxY = parseFloat(window[wrapID].maxYtemp) + parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
        //		setYvlaues(wrapID);
        if (window[wrapID].minY === window[wrapID].maxY) {
            window[wrapID].maxY = window[wrapID].maxY + 0.0003;
            window[wrapID].minY = window[wrapID].maxY - 0.0003;
        }
    }

    window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
    window[wrapID].c.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
    drawUpdateC(wrapID, true);

    window[wrapID].momentAgo = window[wrapID].latTime3;
    window[wrapID].bcCanvasDraw = true;
    window[wrapID].currDraw = true;
    //	makeHandlePos(wrapID, -1);
    if (window[wrapID].currDraw === true) {
        window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        var Xh = prices[prices.length - 1].x,
            Yh = prices[prices.length - 1].y,
            posXh = 0,
            posYh = parseFloat(getPosY(wrapID, Yh));

        window[wrapID].ctxCurr.beginPath();
        window[wrapID].ctxCurr.save();
        let sideTempW = 0;
        if (blurPCDesktop) {
            sideTempW = parseInt(getTheStyle($('.mainSide')[0], 'width'));
        }
        window[wrapID].ctxCurr.moveTo(sideTempW, posYh + 1);
        window[wrapID].ctxCurr.lineTo(window[wrapID].ctx.w - 50, posYh);
        window[wrapID].ctxCurr.strokeStyle = '#666';
        window[wrapID].ctxCurr.stroke();
        window[wrapID].ctxCurr.textBaseline = 'middle';
        window[wrapID].ctxCurr.translate(window[wrapID].ctx.w, posYh);
        window[wrapID].ctxCurr.arc(-13, 0, 12, 0, 2 * Math.PI);
        window[wrapID].ctxCurr.fillStyle = '#333';
        window[wrapID].ctxCurr.fill();

        if (window[wrapID].WIDTHInner <= 717) {
            window[wrapID].ctxCurr.fillRect(-65, -12, 55, 24);
            window[wrapID].ctxCurr.moveTo(-75, 0);
            window[wrapID].ctxCurr.lineTo(-65, -12);
            window[wrapID].ctxCurr.lineTo(-65, 12);
        } else {
            window[wrapID].ctxCurr.fillRect(-75, -12, 65, 24);
            window[wrapID].ctxCurr.moveTo(-85, 0);
            window[wrapID].ctxCurr.lineTo(-75, -12);
            window[wrapID].ctxCurr.lineTo(-75, 12);
        }
        window[wrapID].ctxCurr.fill();
        window[wrapID].ctxCurr.fillStyle = '#fff';

        let theCurrentCurrPriceLength = parseFloat(window[wrapID].currPrice).toString().split('.')[0].length;
        let theCurrentCurrPrice = (theCurrentCurrPriceLength > 4) ? parseFloat(window[wrapID].currPrice).toFixed(3) : (theCurrentCurrPriceLength > 3) ? parseFloat(window[wrapID].currPrice).toFixed(4) : parseFloat(window[wrapID].currPrice).toFixed(6);

        if (window[wrapID].WIDTHInner <= 717) {
            window[wrapID].ctxCurr.fillText(theCurrentCurrPrice, -35, 2);
        } else {
            window[wrapID].ctxCurr.fillText(theCurrentCurrPrice, -40, 2);
        }
        window[wrapID].ctxCurr.closePath();
        window[wrapID].ctxCurr.restore();

        var periodDivideOn = (clApp.chartType === 'Bars') ? 4 : 3;

        var firstTimeBox = -1 * (moment(Xh).format('s') % clApp.periodTime),
            firstTimeBox = moment(Xh).add(firstTimeBox, 's'),
            firstPeriod = parseInt(clApp.periodTime / periodDivideOn),
            lastPeriod = parseInt(2 * clApp.periodTime / periodDivideOn),
            x1 = moment(firstTimeBox).add(firstPeriod, 's'),
            x3 = moment(firstTimeBox).add(lastPeriod, 's'),
            posX1 = parseInt(getPosX(wrapID, x1)),
            posX3 = parseInt(getPosX(wrapID, x3));
        if (clApp.chartType === 'Area' || clApp.chartType === 'Line') {
            posXh = parseFloat(getPosX(wrapID, Xh));
        }
        // else if (clApp.chartType === 'CandleSticks') {
        else {
            posXh = posX1 + parseInt((posX3 - posX1) / 2) + 0.5;
            if (Number.isInteger((posX3 - posX1) / 2)) {
                posX3 += 1;
            }
        }
        // else if (clApp.chartType === 'Bars') {
        // 	firstPeriod = parseInt(clApp.periodTime/4);
        // 	lastPeriod = parseInt(2*clApp.periodTime/4);
        // 	x1 = moment(firstTimeBox).add(firstPeriod,'s');
        // 	x3 = moment(firstTimeBox).add(lastPeriod,'s');
        // 	posX1 = parseInt(getPosX(wrapID, x1));
        // 	posX3 = parseInt(getPosX(wrapID, x3));
        // 	posXh = posX1 + parseInt( ( posX3 - posX1 )/2 ) + 0.5;
        // }

        window[wrapID].ctxCurr.save();
        window[wrapID].ctxCurr.beginPath();
        window[wrapID].ctxCurr.arc(posXh, posYh, 3, 0, 2 * Math.PI);
        window[wrapID].ctxCurr.fillStyle = '#2ECC71';
        window[wrapID].ctxCurr.fill();
        window[wrapID].ctxCurr.closePath();
        window[wrapID].ctxCurr.restore();
    }

    $('.canNotClick')[0].fadeOut(0);
    window[wrapID].zoomInOut = true;
    window[wrapID].clickAllow = true;
}

function ifDiffTimeEqualO(wrapID) {
    clApp.loadingChart = false;
    clApp.changingPairLoader = false;
    var latestmax = 0,
        latestmin = 0;
    //                ----------------- Do and paint ---------------------------------
    let momentMaxTime = moment(window[wrapID].maxTime).add(1 + window[wrapID].timeInterval / 2, 's');
    //	let momentMaxTime = window[wrapID].maxTime;
    if (moment(momentMaxTime).isAfter(window[wrapID].latTime2)) {

        let tempifGmax = (typeof window[wrapID].lastMaxYtemp !== 'undefined') ? window[wrapID].lastMaxYtemp : window[wrapID].miniPrices.max();
        let tempifLmin = (typeof window[wrapID].lastMinYtemp !== 'undefined') ? window[wrapID].lastMinYtemp : window[wrapID].miniPrices.min();
        window[wrapID].ifGmax = (window[wrapID].currPrice > tempifGmax);
        window[wrapID].ifLmin = (window[wrapID].currPrice < tempifLmin);
        if (window[wrapID].ifGmax === true) {
            window[wrapID].zoomInOut = false;
            window[wrapID].clickAllow = false;
            window[wrapID].maxYtemp = window[wrapID].currPrice;
            if (window[wrapID].minY === window[wrapID].maxY) {
                window[wrapID].maxY = window[wrapID].maxY + 0.0003;
                window[wrapID].minY = window[wrapID].minY - 0.0003;
            }
        }
        if (window[wrapID].ifLmin === true) {
            window[wrapID].zoomInOut = false;
            window[wrapID].clickAllow = false;
            window[wrapID].minYtemp = window[wrapID].currPrice;
            if (window[wrapID].minY === window[wrapID].maxY) {
                window[wrapID].maxY = window[wrapID].maxY + 0.0003;
                window[wrapID].minY = window[wrapID].minY - 0.0003;
            }
        }
    }
    var INDEX = prices.length - 2;
    var liveVertices = [{
        x: parseFloat(getPosX(wrapID, moment(window[wrapID].latTime2))),
        y: parseFloat(window[wrapID].lastPrice)
    }, {
        x: parseFloat(getPosX(wrapID, moment(window[wrapID].latTime2))),
        y: parseFloat(window[wrapID].currPrice)
    }, {
        x: parseFloat(getPosX(wrapID, moment(prices[INDEX].x))),
        y: parseFloat(prices[INDEX].y)
    }];
    window[wrapID].lastVertices = {
        x: parseFloat(getPosX(wrapID, moment(prices[INDEX].x))),
        y: parseFloat(prices[INDEX].y)
    };
    window[wrapID].vertices = liveVertices;
    window[wrapID].points = {
        x: parseFloat(getPosX(wrapID, moment(window[wrapID].latTime2))),
        y: parseFloat(window[wrapID].lastPrice)
    };
    window[wrapID].points3 = liveVertices[1];
    if (window[wrapID].ifGmax === true) {
        latestmin = window[wrapID].lastMinYtemp;
        latestmax = window[wrapID].currPrice;
        window[wrapID].points.min = window[wrapID].lastMinYtemp;
        window[wrapID].points.max = window[wrapID].lastMaxYtemp;
        window[wrapID].points3.max = latestmax;
        window[wrapID].lastMaxYtemp = latestmax;
    } else {
        latestmax = window[wrapID].lastMaxYtemp;
        window[wrapID].points.max = window[wrapID].lastMaxYtemp;
        window[wrapID].points3.max = window[wrapID].lastMaxYtemp;
    }
    if (window[wrapID].ifLmin === true) {
        latestmin = window[wrapID].currPrice;
        latestmax = window[wrapID].lastMaxYtemp;
        window[wrapID].points.max = window[wrapID].lastMaxYtemp;
        window[wrapID].points.min = window[wrapID].lastMinYtemp;
        window[wrapID].points3.min = latestmin;
        window[wrapID].lastMinYtemp = latestmin;
    } else {
        latestmin = window[wrapID].lastMinYtemp;
        window[wrapID].points.min = window[wrapID].lastMinYtemp;
        window[wrapID].points3.min = window[wrapID].lastMinYtemp;
    }
    window[wrapID].points.shadow = 0;
    window[wrapID].points3.shadow = 15;
    // ------------------- Default Variables --------------------
    window[wrapID].points.counter = 0;
    window[wrapID].points.lastCdlFirst = 0;
    window[wrapID].points.posX1 = parseInt(getPosX(wrapID, moment(Now)));
    window[wrapID].points.posX3 = window[wrapID].points.posX1;
    window[wrapID].points.x2 = window[wrapID].points.posX1;
    window[wrapID].points.x2 = 1;
    window[wrapID].points.x4 = 1;
    window[wrapID].points.cdlMin = prices[prices.length - 3];
    window[wrapID].points.cdlMax = prices[INDEX];

    //	prices[INDEX].y = window[wrapID].currPrice;

    var startMaxTime = moment(window[wrapID].maxTime).add(1 + window[wrapID].timeInterval / 2, 's'),
        endRMTime = (findindexTime(startMaxTime) < 0) ? (prices.length) : findindexTime(startMaxTime),
        start = findindexTime(window[wrapID].minTime),
        end = endRMTime;
    start = (start < 0) ? 0 : start;
    end = (end < (start + window[wrapID].partX * window[wrapID].timeInterval)) ? prices.length : end;
    window[wrapID].miniPrices = [];
    for (var i = start, j = 0; i < end; i++, j++) {
        window[wrapID].miniPrices[j] = prices[i];
    }

    window[wrapID].bcCanvasDraw = true;
    window[wrapID].currDraw = true;
    window[wrapID].nowStamp = moment(Now).format('X');

    window[wrapID].chart.removeClass('afterLoad');
    window[wrapID].drawAnimBc = (moment(window[wrapID].latestChildTime).isBefore(window[wrapID].latTime2)) ? true : false;

    // if (clApp.chartType === 'Area' || 'Line')
    if (clApp.chartType === 'Area' || clApp.chartType === 'Line') {
        window[wrapID].toolTimeline.clear();
        window[wrapID].toolTimeline.to(window[wrapID].points, 0.25, {
            x: liveVertices[1].x,
            y: liveVertices[1].y,
            min: latestmin,
            max: latestmax,
            shadow: 15,
            onUpdate: draw,
            onUpdateParams: [wrapID],
            ease: Power1.easeOut
        });
    }
    // if (clApp.chartType === 'CandleSticks')
    else if (clApp.chartType === 'CandleSticks') {
        window[wrapID].points.counter = 0;
        var firstTimeBox = -1 * (moment(Now).format('s') % clApp.periodTime),
            firstTimeBox = moment(Now).add(firstTimeBox, 's'),
            firstPeriod = parseInt(clApp.periodTime / 3),
            lastPeriod = parseInt(2 * clApp.periodTime / 3),
            x1 = moment(firstTimeBox).add(firstPeriod, 's'),
            x3 = moment(firstTimeBox).add(lastPeriod, 's');
        window[wrapID].points.posX1 = parseInt(getPosX(wrapID, x1));
        window[wrapID].points.posX3 = parseInt(getPosX(wrapID, x3));
        window[wrapID].points.x2 = parseFloat(window[wrapID].points.posX1 + parseInt((window[wrapID].points.posX3 - window[wrapID].points.posX1) / 2) + 0.5);
        if (Number.isInteger((window[wrapID].points.posX3 - window[wrapID].points.posX1) / 2)) {
            window[wrapID].points.posX3 += 1;
        }

        var tempRMTime = findindexTime(moment(firstTimeBox));
        tempRMTime = (tempRMTime < 0) ? prices.length : tempRMTime;
        var miniCandleDraw = [];
        for (var xz = 0, xi = tempRMTime - 1; xz < clApp.periodTime + 1; xz++, xi++) {
            if (xi < prices.length)
                miniCandleDraw[xz] = prices[xi];
            else
                break;
        }
        window[wrapID].points.lastCdlFirst = 0;
        if (prices[tempRMTime - 1] !== undefined) {
            window[wrapID].points.lastCdlFirst = prices[tempRMTime - 1].y;
        }
        window[wrapID].points.cdlMin = miniCandleDraw.min();
        window[wrapID].points.cdlMax = miniCandleDraw.max();
        window[wrapID].toolTimeline.clear();
        window[wrapID].toolTimeline.to(window[wrapID].points, 0.2, {
            x: liveVertices[1].x,
            y: liveVertices[1].y,
            min: latestmin,
            max: latestmax,
            shadow: 15,
            onUpdate: drawCandle,
            onUpdateParams: [wrapID],
            ease: Power1.easeOut
        });
    }
    // if (clApp.chartType === 'Bars')
    else if (clApp.chartType === 'Bars') {
        var firstTimeBox = -1 * (moment(Now).format('s') % clApp.periodTime),
            firstTimeBox = moment(Now).add(firstTimeBox, 's'),
            firstPeriod = parseInt(clApp.periodTime / 4),
            lastPeriod = parseInt(2 * clApp.periodTime / 4),
            x1 = moment(firstTimeBox).add(firstPeriod, 's'),
            x3 = moment(firstTimeBox).add(lastPeriod, 's');
        window[wrapID].points.counter = 0;
        window[wrapID].points.lastCdlFirst = 0;
        window[wrapID].points.posX1 = parseInt(getPosX(wrapID, x1));
        window[wrapID].points.posX3 = parseInt(getPosX(wrapID, x3));
        window[wrapID].points.x2 = parseFloat(window[wrapID].points.posX1 + parseInt((window[wrapID].points.posX3 - window[wrapID].points.posX1) / 2) + 0.5);
        let x4 = 2 * (window[wrapID].points.posX3 - window[wrapID].points.posX1) / 3;
        window[wrapID].points.x4 = (x4 < 1) ? 1 : x4;
        if (Number.isInteger((window[wrapID].points.posX3 - window[wrapID].points.posX1) / 2)) {
            window[wrapID].points.posX3 += 1;
        }

        var tempRMTime = findindexTime(moment(firstTimeBox));
        tempRMTime = (tempRMTime < 0) ? prices.length : tempRMTime;
        var miniCandleDraw = [];
        for (var xz = 0, xi = tempRMTime - 1; xz < clApp.periodTime + 1; xz++, xi++) {
            if (xi < prices.length)
                miniCandleDraw[xz] = prices[xi];
            else
                break;
        }
        if (prices[tempRMTime - 1] !== undefined) {
            window[wrapID].points.lastCdlFirst = prices[tempRMTime - 1].y;
        } else {}
        window[wrapID].points.cdlMin = miniCandleDraw.min();
        window[wrapID].points.cdlMax = miniCandleDraw.max();
        window[wrapID].toolTimeline.clear();
        window[wrapID].toolTimeline.to(window[wrapID].points, 0.2, {
            x: liveVertices[1].x,
            y: liveVertices[1].y,
            min: latestmin,
            max: latestmax,
            shadow: 15,
            onUpdate: drawBars,
            onUpdateParams: [wrapID],
            onCompleteParams: [wrapID],
            ease: Power1.easeOut
        });
    }
    //	}
}

function ifDiffTimeEqual1(wrapID) {
    clApp.loadingChart = false;
    clApp.changingPairLoader = false;
    window[wrapID].drawChartB = true;
    window[wrapID].latTime3 = !(typeof window[wrapID].currTime2 === 'undefined') ? window[wrapID].currTime2 : Now;
    var latestmax = 0,
        latestmin = 0;
    //                ----------------- Do and paint ---------------------------------
    let momentMaxTime = moment(window[wrapID].maxTime).add(1 + window[wrapID].timeInterval / 2, 's');
    if (moment(momentMaxTime).isAfter(window[wrapID].latTime2)) {
        let tempifGmax = (typeof window[wrapID].lastMaxYtemp !== 'undefined') ? window[wrapID].lastMaxYtemp : window[wrapID].miniPrices.max();
        let tempifLmin = (typeof window[wrapID].lastMinYtemp !== 'undefined') ? window[wrapID].lastMinYtemp : window[wrapID].miniPrices.min();
        window[wrapID].ifGmax = (window[wrapID].currPrice > tempifGmax);
        window[wrapID].ifLmin = (window[wrapID].currPrice < tempifLmin);
        if (window[wrapID].ifGmax) {
            window[wrapID].zoomInOut = false;
            window[wrapID].clickAllow = false;
            window[wrapID].maxYtemp = window[wrapID].currPrice;
            if (window[wrapID].minY === window[wrapID].maxY) {
                window[wrapID].maxY = window[wrapID].maxY + 0.0003;
                window[wrapID].minY = window[wrapID].minY - 0.0003;
            }
        }
        if (window[wrapID].ifLmin) {
            window[wrapID].zoomInOut = false;
            window[wrapID].clickAllow = false;
            window[wrapID].minYtemp = window[wrapID].currPrice;
            if (window[wrapID].minY === window[wrapID].maxY) {
                window[wrapID].maxY = window[wrapID].maxY + 0.0003;
                window[wrapID].minY = window[wrapID].minY - 0.0003;
            }
        }
    }
    var INDEX = prices.length - 1;
    var liveVertices = [{
        x: parseFloat(getPosX(wrapID, moment(window[wrapID].latTime2).add(-1, 's'))),
        y: parseFloat(prices[INDEX].y)
    }, {
        x: parseFloat(getPosX(wrapID, moment(window[wrapID].latTime2))),
        y: parseFloat(window[wrapID].currPrice)
    }];
    window[wrapID].lastVertices = {
        x: parseFloat(getPosX(wrapID, moment(window[wrapID].latTime2).add(-1, 's'))),
        y: parseFloat(prices[INDEX].y)
    };
    window[wrapID].vertices = liveVertices;
    if (window[wrapID].points != 0) {} else {
        window[wrapID].points = {
            x: parseFloat(getPosX(wrapID, moment(window[wrapID].latTime2).add(-1, 's'))),
            y: parseFloat(prices[INDEX].y)
        };
    }
    window[wrapID].points3 = liveVertices[1];

    if (window[wrapID].ifGmax) {
        latestmin = window[wrapID].lastMinYtemp;
        latestmax = window[wrapID].currPrice;
        window[wrapID].points.min = window[wrapID].lastMinYtemp;
        window[wrapID].points.max = window[wrapID].lastMaxYtemp;
        window[wrapID].points3.max = latestmax;
        window[wrapID].lastMaxYtemp = latestmax;
    } else {
        latestmax = window[wrapID].lastMaxYtemp;
        window[wrapID].points.max = window[wrapID].lastMaxYtemp;
        window[wrapID].points3.max = window[wrapID].lastMaxYtemp;
    }
    if (window[wrapID].ifLmin) {
        latestmin = window[wrapID].currPrice;
        latestmax = window[wrapID].lastMaxYtemp;
        window[wrapID].points.max = window[wrapID].lastMaxYtemp;
        window[wrapID].points.min = window[wrapID].lastMinYtemp;
        window[wrapID].points3.min = latestmin;
        window[wrapID].lastMinYtemp = latestmin;
    } else {
        latestmin = window[wrapID].lastMinYtemp;
        window[wrapID].points.min = window[wrapID].lastMinYtemp;
        window[wrapID].points3.min = window[wrapID].lastMinYtemp;
    }
    window[wrapID].points.shadow = 0;
    window[wrapID].points3.shadow = 25;
    // ------------------- Default Variables --------------------
    window[wrapID].points.counter = 0;
    window[wrapID].points.lastCdlFirst = 0;
    window[wrapID].points.posX1 = parseInt(getPosX(wrapID, moment(Now)));
    window[wrapID].points.posX3 = window[wrapID].points.posX1;
    window[wrapID].points.x2 = window[wrapID].points.posX1;
    window[wrapID].points.x2 = 1;
    window[wrapID].points.x4 = 1;
    window[wrapID].points.cdlMin = prices[prices.length - 2];
    window[wrapID].points.cdlMax = prices[prices.length - 1];

    var tempDiffTime = moment(window[wrapID].latTime2).diff(prices[prices.length - 1].x, 's');
    for (var i = 1; i < tempDiffTime; i++) {
        var tempM = moment(prices[prices.length - 1].x).add(1, 's');
        if (findindexTime(tempM) < 0) {
            prices.push({
                x: tempM,
                y: window[wrapID].lastPrice,
                s: moment(tempM).toString()
            });
        }
    }
    prices.push({
        x: window[wrapID].latTime2,
        y: window[wrapID].currPrice,
        s: moment(window[wrapID].latTime2).toString()
    });

    var startMaxTime = moment(window[wrapID].maxTime).add(1 + window[wrapID].timeInterval / 2, 's'),
        endRMTime = (findindexTime(startMaxTime) < 0) ? prices.length : findindexTime(startMaxTime),
        start = findindexTime(window[wrapID].minTime),
        end = endRMTime;
    start = (start < 0) ? 0 : start;
    end = (end < (start + window[wrapID].partX * window[wrapID].timeInterval)) ? prices.length : end;
    window[wrapID].miniPrices = [];
    for (var i = start, j = 0; i < end; i++, j++) {
        window[wrapID].miniPrices[j] = prices[i];
    }

    window[wrapID].bcCanvasDraw = true;
    window[wrapID].currDraw = true;
    window[wrapID].nowStamp = moment(Now).format('X');

    if (liveVertices[0].x > (window[wrapID].ctx.w - (window[wrapID].ctx.w / window[wrapID].partX) / 2) && window[wrapID].Focused && (!window[wrapID].isLoadingNewPrice)) {
        var minXT = Math.floor(window[wrapID].partX / 2 * window[wrapID].timeInterval);
        var minYT = Math.floor(window[wrapID].partX / 2 * window[wrapID].timeInterval - window[wrapID].timeInterval / 2);
        let min = moment(Now).add(-minXT, 's'),
            max = moment(Now).add(minYT, 's');

        tempRMTime = (findindexTime(window[wrapID].maxTime) < 0) ? prices.length : findindexTime(window[wrapID].maxTime);
        window[wrapID].firstFocusArr = {
            s: findindexTime(window[wrapID].minTime),
            e: tempRMTime
        }
        tempRMTime = (findindexTime(max) < 0) ? prices.length : findindexTime(max);
        window[wrapID].focusAnimArr = {
            s: findindexTime(min),
            e: tempRMTime
        }

        window[wrapID].zoomInOut = false;
        if (clApp.openOrder.length <= 30 && (!document[hidden])) {
            if (isThisMobile) {
                goFocusWOutAnimate(wrapID);
            } else {
                TweenLite.lagSmoothing(0);
                TweenLite.ticker.useRAF(false);
                TweenLite.ticker.fps(20);
                window[wrapID].points = 0;
                window[wrapID].drawChartB = false;
                window[wrapID].clearLastC = true;
                TweenLite.to(window[wrapID].firstFocusArr, 0.6, {
                    s: window[wrapID].focusAnimArr.s,
                    e: window[wrapID].focusAnimArr.e,
                    onUpdate: goFocus,
                    onComplete: endFocus,
                    onUpdateParams: [wrapID],
                    onCompleteParams: [wrapID],
                    ease: Power1.easeOut
                });
                setTimeout(function() {
                    window[wrapID].clearLastC = false;
                }, 1000);
            }
        } else if (clApp.openOrder.length > 30 && (!document[hidden])) {
            goFocusWOutAnimate(wrapID);
        }
    } else {
        window[wrapID].chart.removeClass('afterLoad');
        window[wrapID].drawAnimBc = (moment(window[wrapID].latestChildTime).isBefore(window[wrapID].latTime2)) ? true : false;

        window[wrapID].toolTimeline.clear();
        // if (clApp.chartType === 'Area' || 'Line')
        if (clApp.chartType === 'Area' || clApp.chartType === 'Line') {
            //			window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
            //			window[wrapID].c.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
            //			drawUpdateC(wrapID, false);
            window[wrapID].toolTimeline.to(window[wrapID].points, 0.4, {
                x: liveVertices[1].x,
                y: liveVertices[1].y,
                min: latestmin,
                max: latestmax,
                shadow: 25,
                onUpdate: draw,
                onComplete: endDraw,
                onUpdateParams: [wrapID, null],
                onCompleteParams: [wrapID],
                ease: Power1.easeOut
            });
        }
        // if (clApp.chartType === 'CandleSticks')
        else if (clApp.chartType === 'CandleSticks') {
            window[wrapID].points.counter = 0;
            var firstTimeBox = -1 * (moment(Now).format('s') % clApp.periodTime),
                firstTimeBox = moment(Now).add(firstTimeBox, 's'),
                firstPeriod = parseInt(clApp.periodTime / 3),
                lastPeriod = parseInt(2 * clApp.periodTime / 3),
                x1 = moment(firstTimeBox).add(firstPeriod, 's'),
                x3 = moment(firstTimeBox).add(lastPeriod, 's');
            window[wrapID].points.posX1 = parseInt(getPosX(wrapID, x1));
            window[wrapID].points.posX3 = parseInt(getPosX(wrapID, x3));
            window[wrapID].points.x2 = parseFloat(window[wrapID].points.posX1 + parseInt((window[wrapID].points.posX3 - window[wrapID].points.posX1) / 2) + 0.5);
            if (Number.isInteger((window[wrapID].points.posX3 - window[wrapID].points.posX1) / 2)) {
                window[wrapID].points.posX3 += 1;
            }

            var tempRMTime = findindexTime(moment(firstTimeBox));
            tempRMTime = (tempRMTime < 0) ? prices.length : tempRMTime;
            var miniCandleDraw = [];
            for (var xz = 0, xi = tempRMTime - 1; xz < clApp.periodTime + 1; xz++, xi++) {
                if (xi < prices.length)
                    miniCandleDraw[xz] = prices[xi];
                else
                    break;
            }
            window[wrapID].points.lastCdlFirst = 0;
            if (prices[tempRMTime - 1] !== undefined) {
                window[wrapID].points.lastCdlFirst = prices[tempRMTime - 1].y;
            }
            window[wrapID].points.cdlMin = miniCandleDraw.min();
            window[wrapID].points.cdlMax = miniCandleDraw.max();
            window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
            window[wrapID].c.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
            drawUpdateC(wrapID, false);
            window[wrapID].toolTimeline.to(window[wrapID].points, 0.5, {
                x: liveVertices[1].x,
                y: liveVertices[1].y,
                min: latestmin,
                max: latestmax,
                shadow: 25,
                onUpdate: drawCandle,
                onComplete: endDraw,
                onUpdateParams: [wrapID],
                onCompleteParams: [wrapID],
                ease: Power1.easeOut
            });
        }
        // if (clApp.chartType === 'Bars')
        else if (clApp.chartType === 'Bars') {
            var firstTimeBox = -1 * (moment(Now).format('s') % clApp.periodTime),
                firstTimeBox = moment(Now).add(firstTimeBox, 's'),
                firstPeriod = parseInt(clApp.periodTime / 4),
                lastPeriod = parseInt(2 * clApp.periodTime / 4),
                x1 = moment(firstTimeBox).add(firstPeriod, 's'),
                x3 = moment(firstTimeBox).add(lastPeriod, 's');
            window[wrapID].points.counter = 0;
            window[wrapID].points.lastCdlFirst = 0;
            window[wrapID].points.posX1 = parseInt(getPosX(wrapID, x1));
            window[wrapID].points.posX3 = parseInt(getPosX(wrapID, x3));
            window[wrapID].points.x2 = parseFloat(window[wrapID].points.posX1 + parseInt((window[wrapID].points.posX3 - window[wrapID].points.posX1) / 2) + 0.5);
            let x4 = 2 * (window[wrapID].points.posX3 - window[wrapID].points.posX1) / 3;
            window[wrapID].points.x4 = (x4 < 1) ? 1 : x4;
            if (Number.isInteger((window[wrapID].points.posX3 - window[wrapID].points.posX1) / 2)) {
                window[wrapID].points.posX3 += 1;
            }

            var tempRMTime = findindexTime(moment(firstTimeBox));
            tempRMTime = (tempRMTime < 0) ? prices.length : tempRMTime;
            var miniCandleDraw = [];
            for (var xz = 0, xi = tempRMTime - 1; xz < clApp.periodTime + 1; xz++, xi++) {
                if (xi < prices.length)
                    miniCandleDraw[xz] = prices[xi];
                else
                    break;
            }
            if (prices[tempRMTime - 1] !== undefined) {
                window[wrapID].points.lastCdlFirst = prices[tempRMTime - 1].y;
            } else {}
            window[wrapID].points.cdlMin = miniCandleDraw.min();
            window[wrapID].points.cdlMax = miniCandleDraw.max();
            window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
            window[wrapID].c.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
            drawUpdateC(wrapID, false);
            window[wrapID].toolTimeline.to(window[wrapID].points, 0.5, {
                x: liveVertices[1].x,
                y: liveVertices[1].y,
                min: latestmin,
                max: latestmax,
                shadow: 25,
                onUpdate: drawBars,
                onComplete: endDraw,
                onUpdateParams: [wrapID],
                onCompleteParams: [wrapID],
                ease: Power1.easeOut
            });
        }
    }
    window[wrapID].momentAgo = window[wrapID].latTime3;
    $('.canNotClick')[0].fadeOut();
}
//---- draw live animate ----------------------------
function draw(wrapID) {
    if (window[wrapID].points === 0) return;
    if (window[wrapID].drawChartB === false) return;
    var pointsY = 0;
    if (window[wrapID].ifGmax === true) {
        lastMaxYtemp = window[wrapID].points.max;
        window[wrapID].minYtemp = parseFloat(parseFloat(window[wrapID].points.min).toFixed(8));
        window[wrapID].maxYtemp = parseFloat(parseFloat(window[wrapID].points.max).toFixed(8));
        window[wrapID].minY = parseFloat(window[wrapID].minYtemp) - parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
        window[wrapID].maxY = parseFloat(window[wrapID].maxYtemp) + parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
        pointsY = (window[wrapID].points.y > window[wrapID].maxYtemp) ? parseFloat(getPosY(wrapID, window[wrapID].maxYtemp)) : parseFloat(getPosY(wrapID, window[wrapID].points.y));
    }
    if (window[wrapID].ifLmin === true) {
        window[wrapID].lastMinYtemp = parseFloat(parseFloat(window[wrapID].points.min).toFixed(8));
        window[wrapID].minYtemp = parseFloat(parseFloat(window[wrapID].points.min).toFixed(8));
        window[wrapID].maxYtemp = window[wrapID].points.max;
        window[wrapID].minY = parseFloat(window[wrapID].minYtemp) - parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
        window[wrapID].maxY = parseFloat(window[wrapID].maxYtemp) + parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
        pointsY = (window[wrapID].points.y < window[wrapID].minYtemp) ? parseFloat(getPosY(wrapID, window[wrapID].minYtemp)) : parseFloat(getPosY(wrapID, window[wrapID].points.y));
    } else if ((window[wrapID].ifGmax !== true) && (window[wrapID].ifLmin !== true)) {
        pointsY = parseFloat(getPosY(wrapID, window[wrapID].points.y));
    }

    window[wrapID].drawAnimBc = (moment(window[wrapID].latestChildTime).isBefore(window[wrapID].latTime2)) ? true : false;

    var theShadow = ((typeof window[wrapID].points.shadow === 'undefined') || (isNumber(window[wrapID].points.shadow) != true)) ? 0 : parseFloat(parseFloat(window[wrapID].points.shadow).toFixed(6));
    var x2 = ((typeof window[wrapID].points.x === 'undefined') || (isNumber(window[wrapID].points.x) != true)) ? -100 : parseFloat(window[wrapID].points.x);
    pointsY = ((typeof pointsY === 'undefined') || (isNumber(pointsY) != true)) ? -100 : parseFloat(pointsY);
    if ((window[wrapID].bcCanvasDraw === true) && (window[wrapID].currDraw === true)) {
        if (window[wrapID].clearLastC === true) {
            window[wrapID].c.clearRect(window[wrapID].lastVertices.x, 0, x2, window[wrapID].ctx.h);
        }
        window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        if ($('html')[0].hasClass('lightMode')) {
            window[wrapID].ctxBC.fillStyle = cFillColorLight;
        } else {
            window[wrapID].ctxBC.fillStyle = cFillColorDark;
        }
        if (window[wrapID].drawAnimBc && clApp.chartType === 'Area') {
            window[wrapID].ctxBC.beginPath();
            window[wrapID].ctxBC.save();
            window[wrapID].ctxBC.moveTo(window[wrapID].lastVertices.x, window[wrapID].ctx.h);
            window[wrapID].ctxBC.lineTo(window[wrapID].lastVertices.x, parseFloat(getPosY(wrapID, window[wrapID].lastVertices.y)));
            window[wrapID].ctxBC.lineTo(x2, pointsY);
            window[wrapID].ctxBC.lineTo(x2, window[wrapID].ctx.h);
            window[wrapID].ctxBC.closePath();
            window[wrapID].ctxBC.fill();
            window[wrapID].ctxBC.restore();
        }
        window[wrapID].ctxBC.save();
        window[wrapID].ctxBC.beginPath();
        window[wrapID].ctxBC.save();
        window[wrapID].ctxBC.lineWidth = 2;
        window[wrapID].ctxBC.moveTo(window[wrapID].lastVertices.x, parseFloat(getPosY(wrapID, window[wrapID].lastVertices.y)));
        if ($('html')[0].hasClass('lightMode')) {
            window[wrapID].ctxBC.strokeStyle = cStrokeColorLight;
        } else {
            window[wrapID].ctxBC.strokeStyle = cStrokeColorDark;
        }
        window[wrapID].ctxBC.lineTo(x2, pointsY);
        window[wrapID].ctxBC.stroke();
        window[wrapID].ctxBC.closePath();

        window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        window[wrapID].ctxCurr.save();
        window[wrapID].ctxCurr.beginPath();
        window[wrapID].ctxCurr.save();
        let sideTempW = 0;
        if (blurPCDesktop) {
            sideTempW = parseInt(getTheStyle($('.mainSide')[0], 'width'));
        }
        window[wrapID].ctxCurr.moveTo(sideTempW, pointsY + 1);
        window[wrapID].ctxCurr.lineTo(window[wrapID].ctx.w - 50, pointsY);
        // if ($('html')[0].hasClass('lightMode')) {
        // 	window[wrapID].ctxCurr.strokeStyle = cStrokeColorLight;
        // }
        // else {
        // 	window[wrapID].ctxCurr.strokeStyle = cStrokeColorDark;
        // }
        window[wrapID].ctxCurr.strokeStyle = '#666';
        window[wrapID].ctxCurr.stroke();
        window[wrapID].ctxCurr.restore();
        window[wrapID].ctxCurr.save();
        window[wrapID].ctxCurr.beginPath();
        var grdShadow = window[wrapID].ctxCurr.createRadialGradient(x2, pointsY, 3.5, x2, pointsY, theShadow);
        grdShadow.addColorStop(0, 'rgba(46, 204, 113, 0.5)');
        grdShadow.addColorStop(1, 'transparent');
        window[wrapID].ctxCurr.fillStyle = grdShadow;
        window[wrapID].ctxCurr.arc(x2, pointsY, theShadow, 0, 2 * Math.PI);
        window[wrapID].ctxCurr.fill();
        window[wrapID].ctxCurr.restore();
        window[wrapID].ctxCurr.save();
        window[wrapID].ctxCurr.beginPath();
        window[wrapID].ctxCurr.arc(x2, pointsY, 3, 0, 2 * Math.PI);
        window[wrapID].ctxCurr.fillStyle = '#2ECC71';
        window[wrapID].ctxCurr.fill();
        window[wrapID].ctxCurr.restore();

        window[wrapID].ctxCurr.beginPath();
        window[wrapID].ctxCurr.textBaseline = 'middle';
        window[wrapID].ctxCurr.translate(window[wrapID].ctx.w, pointsY);
        window[wrapID].ctxCurr.arc(-13, 0, 12, 0, 2 * Math.PI);
        window[wrapID].ctxCurr.fillStyle = '#333';
        window[wrapID].ctxCurr.fill();
        if (window[wrapID].WIDTHInner <= 717) {
            window[wrapID].ctxCurr.fillRect(-65, -12, 55, 24);
            window[wrapID].ctxCurr.moveTo(-75, 0);
            window[wrapID].ctxCurr.lineTo(-65, -12);
            window[wrapID].ctxCurr.lineTo(-65, 12);
        } else {
            window[wrapID].ctxCurr.fillRect(-75, -12, 65, 24);
            window[wrapID].ctxCurr.moveTo(-85, 0);
            window[wrapID].ctxCurr.lineTo(-75, -12);
            window[wrapID].ctxCurr.lineTo(-75, 12);
        }
        window[wrapID].ctxCurr.fill();
        window[wrapID].ctxCurr.fillStyle = '#fff';

        let theCurrentCurrPriceLength = parseFloat(window[wrapID].currPrice).toString().split('.')[0].length;
        let theCurrentCurrPrice = (theCurrentCurrPriceLength > 4) ? parseFloat(window[wrapID].currPrice).toFixed(3) : (theCurrentCurrPriceLength > 3) ? parseFloat(window[wrapID].currPrice).toFixed(4) : parseFloat(window[wrapID].currPrice).toFixed(6);

        if (window[wrapID].WIDTHInner <= 717) {
            window[wrapID].ctxCurr.fillText(theCurrentCurrPrice, -35, 2);
        } else {
            window[wrapID].ctxCurr.fillText(theCurrentCurrPrice, -40, 2);
        }
        window[wrapID].ctxCurr.restore();
    }
    if (window[wrapID].ifGmax || window[wrapID].ifLmin) {
        window[wrapID].c.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        drawUpdateC(wrapID, false);
    }

    if (arrayAddToTempOpenOrders.length > 0) {
        drawBSlines(wrapID, clApp.openOrder);
    }
    if (!isThisMobile && ((showOrderHover === 'sell') || (showOrderHover === 'buy'))) {
        let sideTempW = 0;
        if (blurPCDesktop) {
            sideTempW = parseInt(getTheStyle($('.mainSide')[0], 'width'));
        }
        var loc = {
            x: sideTempW,
            y: parseInt(pointsY)
        }
        printCurrTime(wrapID, loc);
    }
}

function drawCandle(wrapID) {
    if (window[wrapID].points === 0) return;
    if (window[wrapID].drawChartB === false) return;
    var pointsY = 0;
    if (window[wrapID].ifGmax) {
        window[wrapID].lastMaxYtemp = window[wrapID].points.max;
        window[wrapID].maxYtemp = window[wrapID].points.max;
        window[wrapID].minYtemp = window[wrapID].points.min;
        window[wrapID].minY = parseFloat(window[wrapID].minYtemp) - parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
        window[wrapID].maxY = parseFloat(window[wrapID].maxYtemp) + parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
        pointsY = (window[wrapID].points.y > window[wrapID].maxYtemp) ? parseFloat(getPosY(wrapID, window[wrapID].maxYtemp)) : parseFloat(getPosY(wrapID, window[wrapID].points.y));
    }
    if (window[wrapID].ifLmin) {
        window[wrapID].lastMinYtemp = window[wrapID].points.min;
        window[wrapID].maxYtemp = window[wrapID].points.max;
        window[wrapID].minYtemp = window[wrapID].points.min;
        window[wrapID].minY = parseFloat(window[wrapID].minYtemp) - parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
        window[wrapID].maxY = parseFloat(window[wrapID].maxYtemp) + parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
        pointsY = (window[wrapID].points.y < window[wrapID].minYtemp) ? parseFloat(getPosY(wrapID, window[wrapID].minYtemp)) : parseFloat(getPosY(wrapID, window[wrapID].points.y));
    } else if (!window[wrapID].ifGmax && !window[wrapID].ifLmin) {
        pointsY = parseFloat(getPosY(wrapID, window[wrapID].points.y));
    }
    var cdlLast = pointsY,
        cdlMin = getPosY(wrapID, window[wrapID].points.cdlMin),
        cdlMax = getPosY(wrapID, window[wrapID].points.cdlMax),
        lastCdlFirst = getPosY(wrapID, window[wrapID].points.lastCdlFirst);

    // start draw
    if (window[wrapID].points.counter++ == 0) {
        window[wrapID].c.clearRect(window[wrapID].points.posX1, 0, window[wrapID].points.posX3, window[wrapID].ctx.h);
        window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
    }

    var theShadow = ((typeof window[wrapID].points.shadow === 'undefined') || (isNumber(window[wrapID].points.shadow) != true)) ? 0 : parseFloat(parseFloat(window[wrapID].points.shadow).toFixed(6));
    var x2 = ((window[wrapID].points.x2 === 'undefined') || (isNumber(window[wrapID].points.x2) !== true)) ? -100 : parseFloat(window[wrapID].points.x2);
    pointsY = ((typeof pointsY === 'undefined') || (isNumber(pointsY) != true)) ? -100 : parseFloat(pointsY);
    if (window[wrapID].currDraw === true) {
        window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        var thisFill = (cdlLast <= lastCdlFirst) ? '#2ecc71' : '#e74c3c';

        window[wrapID].ctxCurr.save();
        window[wrapID].ctxCurr.beginPath();
        if (cdlLast <= lastCdlFirst) {
            window[wrapID].ctxCurr.moveTo(window[wrapID].points.posX1, parseFloat(lastCdlFirst) + 1);
            window[wrapID].ctxCurr.lineTo(window[wrapID].points.posX3, parseFloat(lastCdlFirst) + 1);
            window[wrapID].ctxCurr.lineTo(window[wrapID].points.posX3, pointsY);
            window[wrapID].ctxCurr.lineTo(window[wrapID].points.posX1, pointsY);
        } else {
            window[wrapID].ctxCurr.moveTo(window[wrapID].points.posX1, parseFloat(lastCdlFirst));
            window[wrapID].ctxCurr.lineTo(window[wrapID].points.posX3, parseFloat(lastCdlFirst));
            window[wrapID].ctxCurr.lineTo(window[wrapID].points.posX3, parseInt(pointsY) + 1);
            window[wrapID].ctxCurr.lineTo(window[wrapID].points.posX1, parseInt(pointsY) + 1);
        }
        window[wrapID].ctxCurr.closePath();
        window[wrapID].ctxCurr.fillStyle = thisFill;
        window[wrapID].ctxCurr.fill();

        window[wrapID].ctxCurr.beginPath();
        window[wrapID].ctxCurr.moveTo(x2, parseFloat(cdlMin) + 0.5);
        window[wrapID].ctxCurr.strokeStyle = thisFill;
        window[wrapID].ctxCurr.lineWidth = 1;
        window[wrapID].ctxCurr.lineTo(x2, parseFloat(cdlMax) - 0.5);
        window[wrapID].ctxCurr.stroke();
        window[wrapID].ctxCurr.closePath();
        window[wrapID].ctxCurr.restore();
        // end draw

        window[wrapID].ctxCurr.save();
        window[wrapID].ctxCurr.beginPath();
        window[wrapID].ctxCurr.save();
        let sideTempW = 0;
        if (blurPCDesktop) {
            sideTempW = parseInt(getTheStyle($('.mainSide')[0], 'width'));
        }
        window[wrapID].ctxCurr.moveTo(sideTempW, pointsY + 1);
        window[wrapID].ctxCurr.lineTo(window[wrapID].ctx.w - 50, pointsY);
        window[wrapID].ctxCurr.strokeStyle = '#666';
        window[wrapID].ctxCurr.stroke();
        window[wrapID].ctxCurr.restore();
        window[wrapID].ctxCurr.save();
        window[wrapID].ctxCurr.beginPath();
        var grdShadow = window[wrapID].ctxCurr.createRadialGradient(x2, pointsY, 3.5, x2, pointsY, theShadow);
        grdShadow.addColorStop(0, 'rgba(46, 204, 113, 0.5)');
        grdShadow.addColorStop(1, 'transparent');
        window[wrapID].ctxCurr.fillStyle = grdShadow;
        window[wrapID].ctxCurr.arc(x2, pointsY, theShadow, 0, 2 * Math.PI);
        window[wrapID].ctxCurr.fill();
        window[wrapID].ctxCurr.restore();
        window[wrapID].ctxCurr.save();
        window[wrapID].ctxCurr.beginPath();
        window[wrapID].ctxCurr.arc(x2, pointsY, 3, 0, 2 * Math.PI);
        window[wrapID].ctxCurr.fillStyle = '#2ECC71';
        window[wrapID].ctxCurr.fill();
        window[wrapID].ctxCurr.restore();

        window[wrapID].ctxCurr.beginPath();
        window[wrapID].ctxCurr.textBaseline = 'middle';
        window[wrapID].ctxCurr.translate(window[wrapID].ctx.w, pointsY);
        window[wrapID].ctxCurr.arc(-13, 0, 12, 0, 2 * Math.PI);
        window[wrapID].ctxCurr.fillStyle = '#333';
        window[wrapID].ctxCurr.fill();
        if (window[wrapID].WIDTHInner <= 717) {
            window[wrapID].ctxCurr.fillRect(-65, -12, 55, 24);
            window[wrapID].ctxCurr.moveTo(-75, 0);
            window[wrapID].ctxCurr.lineTo(-65, -12);
            window[wrapID].ctxCurr.lineTo(-65, 12);
        } else {
            window[wrapID].ctxCurr.fillRect(-75, -12, 65, 24);
            window[wrapID].ctxCurr.moveTo(-85, 0);
            window[wrapID].ctxCurr.lineTo(-75, -12);
            window[wrapID].ctxCurr.lineTo(-75, 12);
        }
        window[wrapID].ctxCurr.fill();
        window[wrapID].ctxCurr.fillStyle = '#fff';

        let theCurrentCurrPriceLength = parseFloat(window[wrapID].currPrice).toString().split('.')[0].length;
        let theCurrentCurrPrice = (theCurrentCurrPriceLength > 4) ? parseFloat(window[wrapID].currPrice).toFixed(3) : (theCurrentCurrPriceLength > 3) ? parseFloat(window[wrapID].currPrice).toFixed(4) : parseFloat(window[wrapID].currPrice).toFixed(6);

        if (window[wrapID].WIDTHInner <= 717) {
            window[wrapID].ctxCurr.fillText(theCurrentCurrPrice, -35, 2);
        } else {
            window[wrapID].ctxCurr.fillText(theCurrentCurrPrice, -40, 2);
        }
        window[wrapID].ctxCurr.restore();
    }
    if (window[wrapID].ifGmax || window[wrapID].ifLmin) {
        window[wrapID].c.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        drawUpdateC(wrapID, false);
        window[wrapID].c.clearRect(window[wrapID].points.posX1, 0, window[wrapID].points.posX3, window[wrapID].ctx.h);
    }
    if (arrayAddToTempOpenOrders.length > 0) {
        drawBSlines(wrapID, clApp.openOrder);
    }
    if (!isThisMobile && ((showOrderHover === 'sell') || (showOrderHover === 'buy'))) {
        let sideTempW = 0;
        if (blurPCDesktop) {
            sideTempW = parseInt(getTheStyle($('.mainSide')[0], 'width'));
        }
        var loc = {
            x: sideTempW,
            y: parseInt(pointsY)
        }
        printCurrTime(wrapID, loc);
    }
}

function drawBars(wrapID) {
    if (window[wrapID].points === 0) return;
    if (window[wrapID].drawChartB === false) return;
    var pointsY = 0;
    if (window[wrapID].ifGmax) {
        window[wrapID].lastMaxYtemp = window[wrapID].points.max;
        window[wrapID].maxYtemp = window[wrapID].points.max;
        window[wrapID].minYtemp = window[wrapID].points.min;
        window[wrapID].minY = parseFloat(window[wrapID].minYtemp) - parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
        window[wrapID].maxY = parseFloat(window[wrapID].maxYtemp) + parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
        pointsY = (window[wrapID].points.y > window[wrapID].maxYtemp) ? parseFloat(getPosY(wrapID, window[wrapID].maxYtemp)) : parseFloat(getPosY(wrapID, window[wrapID].points.y));
    }
    if (window[wrapID].ifLmin) {
        window[wrapID].lastMinYtemp = window[wrapID].points.min;
        window[wrapID].maxYtemp = window[wrapID].points.max;
        window[wrapID].minYtemp = window[wrapID].points.min;
        window[wrapID].minY = parseFloat(window[wrapID].minYtemp) - parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
        window[wrapID].maxY = parseFloat(window[wrapID].maxYtemp) + parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
        pointsY = (window[wrapID].points.y < window[wrapID].minYtemp) ? parseFloat(getPosY(wrapID, window[wrapID].minYtemp)) : parseFloat(getPosY(wrapID, window[wrapID].points.y));
    } else if (!window[wrapID].ifGmax && !window[wrapID].ifLmin) {
        pointsY = parseFloat(getPosY(wrapID, window[wrapID].points.y));
    }
    var cdlLast = pointsY;

    var lastCdlFirst = getPosY(wrapID, window[wrapID].points.lastCdlFirst),
        cdlMin = getPosY(wrapID, window[wrapID].points.cdlMin),
        cdlMax = getPosY(wrapID, window[wrapID].points.cdlMax);

    if (window[wrapID].points.counter++ == 0) {
        window[wrapID].c.clearRect(window[wrapID].points.posX1, 0, window[wrapID].points.posX3, window[wrapID].ctx.h);
        window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
    }

    var theShadow = ((typeof window[wrapID].points.shadow === 'undefined') || (isNumber(window[wrapID].points.shadow) != true)) ? 0 : parseFloat(parseFloat(window[wrapID].points.shadow).toFixed(6));
    var x2 = ((window[wrapID].points.x2 === 'undefined') || (isNumber(window[wrapID].points.x2) != true)) ? -100 : parseFloat(window[wrapID].points.x2);
    pointsY = ((typeof pointsY === 'undefined') || (isNumber(pointsY) != true)) ? -100 : parseFloat(pointsY);

    if (window[wrapID].currDraw === true) {
        window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        var thisFill = (cdlLast <= lastCdlFirst) ? '#2ecc71' : '#e74c3c';

        // start draw
        window[wrapID].ctxCurr.save();
        window[wrapID].ctxCurr.beginPath();
        window[wrapID].ctxCurr.moveTo(window[wrapID].points.posX1, parseInt(cdlMin) + window[wrapID].points.x4 / 2);
        // --------- 1
        window[wrapID].ctxCurr.lineTo(window[wrapID].points.posX1, parseInt(lastCdlFirst) + window[wrapID].points.x4 / 2);
        // --------- 2
        window[wrapID].ctxCurr.lineTo((window[wrapID].points.posX1 - window[wrapID].points.x4), parseInt(lastCdlFirst) + window[wrapID].points.x4 / 2);
        // --------- 3
        window[wrapID].ctxCurr.lineTo((window[wrapID].points.posX1 - window[wrapID].points.x4), (parseInt(lastCdlFirst) - window[wrapID].points.x4 / 2));
        // --------- 4
        window[wrapID].ctxCurr.lineTo(window[wrapID].points.posX1, (parseInt(lastCdlFirst) - window[wrapID].points.x4 / 2));
        // --------- 5
        window[wrapID].ctxCurr.lineTo(window[wrapID].points.posX1, parseInt(cdlMax) - window[wrapID].points.x4 / 2);
        // --------- 6
        window[wrapID].ctxCurr.lineTo(window[wrapID].points.posX3, parseInt(cdlMax) - window[wrapID].points.x4 / 2);
        // --------- 7
        window[wrapID].ctxCurr.lineTo(window[wrapID].points.posX3, (parseInt(cdlLast) - window[wrapID].points.x4 / 2));
        // --------- 8
        window[wrapID].ctxCurr.lineTo((window[wrapID].points.posX3 + window[wrapID].points.x4), (parseInt(cdlLast) - window[wrapID].points.x4 / 2));
        // --------- 9
        window[wrapID].ctxCurr.lineTo((window[wrapID].points.posX3 + window[wrapID].points.x4), parseInt(cdlLast) + window[wrapID].points.x4 / 2);
        // --------- 10
        window[wrapID].ctxCurr.lineTo(window[wrapID].points.posX3, parseInt(cdlLast) + window[wrapID].points.x4 / 2);
        // --------- 11
        window[wrapID].ctxCurr.lineTo(window[wrapID].points.posX3, parseInt(cdlMin) + window[wrapID].points.x4 / 2);

        window[wrapID].ctxCurr.closePath();
        window[wrapID].ctxCurr.fillStyle = thisFill;
        window[wrapID].ctxCurr.fill();
        window[wrapID].ctxCurr.restore();





        // window[wrapID].ctxCurr.save();
        // window[wrapID].ctxCurr.beginPath();
        // window[wrapID].ctxCurr.moveTo( window[wrapID].points.posX1, parseInt(cdlMin) + window[wrapID].points.x4/2 );
        // window[wrapID].ctxCurr.lineTo( window[wrapID].points.posX3, parseInt(cdlMin) + window[wrapID].points.x4/2 );
        // window[wrapID].ctxCurr.lineTo( window[wrapID].points.posX3, parseInt(cdlMax) - window[wrapID].points.x4/2 );
        // window[wrapID].ctxCurr.lineTo( window[wrapID].points.posX1, parseInt(cdlMax) - window[wrapID].points.x4/2 );
        // window[wrapID].ctxCurr.closePath();
        // window[wrapID].ctxCurr.fillStyle = thisFill;
        // window[wrapID].ctxCurr.fill();
        // window[wrapID].ctxCurr.restore();

        // window[wrapID].ctxCurr.save();
        // window[wrapID].ctxCurr.beginPath();
        // window[wrapID].ctxCurr.moveTo( (window[wrapID].points.posX1 - window[wrapID].points.x4), parseInt(lastCdlFirst) + window[wrapID].points.x4/2 );
        // window[wrapID].ctxCurr.lineTo( window[wrapID].points.posX1, parseInt(lastCdlFirst) + window[wrapID].points.x4/2 );
        // window[wrapID].ctxCurr.lineTo( window[wrapID].points.posX1, ( parseInt(lastCdlFirst) - window[wrapID].points.x4/2 ));
        // window[wrapID].ctxCurr.lineTo( (window[wrapID].points.posX1 - window[wrapID].points.x4), ( parseInt(lastCdlFirst) - window[wrapID].points.x4/2 ));
        // window[wrapID].ctxCurr.closePath();
        // window[wrapID].ctxCurr.fillStyle = thisFill;
        // window[wrapID].ctxCurr.fill();

        // window[wrapID].ctxCurr.beginPath();
        // window[wrapID].ctxCurr.moveTo( (window[wrapID].points.posX3 + window[wrapID].points.x4), parseInt(cdlLast) + window[wrapID].points.x4/2 );
        // window[wrapID].ctxCurr.lineTo( window[wrapID].points.posX3, parseInt(cdlLast) + window[wrapID].points.x4/2 );
        // window[wrapID].ctxCurr.lineTo( window[wrapID].points.posX3, ( parseInt(cdlLast) - window[wrapID].points.x4/2 ));
        // window[wrapID].ctxCurr.lineTo( (window[wrapID].points.posX3 + window[wrapID].points.x4), ( parseInt(cdlLast) - window[wrapID].points.x4/2 ));
        // window[wrapID].ctxCurr.closePath();
        // window[wrapID].ctxCurr.fillStyle = thisFill;
        // window[wrapID].ctxCurr.fill();
        // window[wrapID].ctxCurr.restore();
        // end draw

        window[wrapID].ctxCurr.save();
        window[wrapID].ctxCurr.beginPath();
        window[wrapID].ctxCurr.save();
        let sideTempW = 0;
        if (blurPCDesktop) {
            sideTempW = parseInt(getTheStyle($('.mainSide')[0], 'width'));
        }
        window[wrapID].ctxCurr.moveTo(sideTempW, pointsY + 1);
        window[wrapID].ctxCurr.lineTo(window[wrapID].ctx.w - 50, pointsY);
        window[wrapID].ctxCurr.strokeStyle = '#666';
        window[wrapID].ctxCurr.stroke();
        window[wrapID].ctxCurr.restore();
        window[wrapID].ctxCurr.save();
        window[wrapID].ctxCurr.beginPath();
        var grdShadow = window[wrapID].ctxCurr.createRadialGradient(x2, pointsY, 3.5, x2, pointsY, theShadow);
        grdShadow.addColorStop(0, 'rgba(46, 204, 113, 0.5)');
        grdShadow.addColorStop(1, 'transparent');
        window[wrapID].ctxCurr.fillStyle = grdShadow;
        window[wrapID].ctxCurr.arc(x2, pointsY, theShadow, 0, 2 * Math.PI);
        window[wrapID].ctxCurr.fill();
        window[wrapID].ctxCurr.restore();
        window[wrapID].ctxCurr.save();
        window[wrapID].ctxCurr.beginPath();
        window[wrapID].ctxCurr.arc(x2, pointsY, 3, 0, 2 * Math.PI);
        window[wrapID].ctxCurr.fillStyle = '#2ECC71';
        window[wrapID].ctxCurr.fill();
        window[wrapID].ctxCurr.restore();

        window[wrapID].ctxCurr.beginPath();
        window[wrapID].ctxCurr.textBaseline = 'middle';
        window[wrapID].ctxCurr.translate(window[wrapID].ctx.w, pointsY);
        window[wrapID].ctxCurr.arc(-13, 0, 12, 0, 2 * Math.PI);
        window[wrapID].ctxCurr.fillStyle = '#333';
        window[wrapID].ctxCurr.fill();
        if (window[wrapID].WIDTHInner <= 717) {
            window[wrapID].ctxCurr.fillRect(-65, -12, 55, 24);
            window[wrapID].ctxCurr.moveTo(-75, 0);
            window[wrapID].ctxCurr.lineTo(-65, -12);
            window[wrapID].ctxCurr.lineTo(-65, 12);
        } else {
            window[wrapID].ctxCurr.fillRect(-75, -12, 65, 24);
            window[wrapID].ctxCurr.moveTo(-85, 0);
            window[wrapID].ctxCurr.lineTo(-75, -12);
            window[wrapID].ctxCurr.lineTo(-75, 12);
        }
        window[wrapID].ctxCurr.fill();
        window[wrapID].ctxCurr.fillStyle = '#fff';

        let theCurrentCurrPriceLength = parseFloat(window[wrapID].currPrice).toString().split('.')[0].length;
        let theCurrentCurrPrice = (theCurrentCurrPriceLength > 4) ? parseFloat(window[wrapID].currPrice).toFixed(3) : (theCurrentCurrPriceLength > 3) ? parseFloat(window[wrapID].currPrice).toFixed(4) : parseFloat(window[wrapID].currPrice).toFixed(6);

        if (window[wrapID].WIDTHInner <= 717) {
            window[wrapID].ctxCurr.fillText(theCurrentCurrPrice, -35, 2);
        } else {
            window[wrapID].ctxCurr.fillText(theCurrentCurrPrice, -40, 2);
        }
        window[wrapID].ctxCurr.restore();
    }
    if (window[wrapID].ifGmax || window[wrapID].ifLmin) {
        window[wrapID].c.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        drawUpdateC(wrapID, false);
        window[wrapID].c.clearRect(window[wrapID].points.posX1, 0, window[wrapID].points.posX3, window[wrapID].ctx.h);
    }
    if (arrayAddToTempOpenOrders.length > 0) {
        drawBSlines(wrapID, clApp.openOrder);
    }
    if (!isThisMobile && ((showOrderHover === 'sell') || (showOrderHover === 'buy'))) {
        let sideTempW = 0;
        if (blurPCDesktop) {
            sideTempW = parseInt(getTheStyle($('.mainSide')[0], 'width'));
        }
        var loc = {
            x: sideTempW,
            y: parseInt(pointsY)
        }
        printCurrTime(wrapID, loc);
    }
}

function endDraw(wrapID) {
    if (window[wrapID].points === 0) return;
    if (window[wrapID].drawChartB === false) return;
    window[wrapID].ifGmax = false;
    window[wrapID].ifLmin = false;
    window[wrapID].drawAnimBc = true;
    window[wrapID].zoomInOut = true;
    window[wrapID].clickAllow = true;
    TweenLite.to(window[wrapID].points, 0.3, {
        x: window[wrapID].points3.x,
        y: window[wrapID].points3.y,
        min: window[wrapID].points3.min,
        max: window[wrapID].points3.max,
        shadow: 0,
        onUpdate: drawShadow,
        onUpdateParams: [wrapID],
        ease: Power1.easeOut
    });
    if (arrayAddToTempOpenOrders.length > 0) {
        drawBSlines(wrapID, clApp.openOrder);
    }
    if (!isThisMobile && ((showOrderHover === 'sell') || (showOrderHover === 'buy'))) {
        let sideTempW = 0;
        if (blurPCDesktop) {
            sideTempW = parseInt(getTheStyle($('.mainSide')[0], 'width'));
        }
        var loc = {
            x: sideTempW,
            y: parseInt(getPosY(wrapID, window[wrapID].currPrice))
        }
        printCurrTime(wrapID, loc);
    }
}

function drawShadow(wrapID) {
    if (window[wrapID].points === 0) return;
    if (window[wrapID].drawChartB === false) return;
    var pointsY = parseFloat(getPosY(wrapID, window[wrapID].points.y));
    pointsY = (isNumber(pointsY) === true) ? pointsY : -100;

    var periodDivideOn = (clApp.chartType === 'Bars') ? 4 : 3;

    var firstTimeBox = -1 * (moment(Now).format('s') % clApp.periodTime),
        firstTimeBox = moment(Now).add(firstTimeBox, 's'),
        firstPeriod = parseInt(clApp.periodTime / periodDivideOn),
        lastPeriod = parseInt(2 * clApp.periodTime / periodDivideOn),
        x1 = moment(firstTimeBox).add(firstPeriod, 's'),
        x3 = moment(firstTimeBox).add(lastPeriod, 's'),
        posX1 = parseInt(getPosX(wrapID, x1)),
        posX3 = parseInt(getPosX(wrapID, x3)),
        x2 = 0;

    if (clApp.chartType === 'Area' || clApp.chartType === 'Line') {
        x2 = window[wrapID].points.x;
    }
    // else if (clApp.chartType === 'CandleSticks') {
    else {
        x2 = posX1 + parseInt((posX3 - posX1) / 2) + 0.5;
    }
    // else if (clApp.chartType === 'Bars') {
    // 	firstPeriod = parseInt(clApp.periodTime/4);
    // 	lastPeriod = parseInt(2*clApp.periodTime/4);
    // 	x1 = moment(firstTimeBox).add(firstPeriod,'s');
    // 	x3 = moment(firstTimeBox).add(lastPeriod,'s');
    // 	posX1 = parseInt(getPosX(wrapID, x1));
    // 	posX3 = parseInt(getPosX(wrapID, x3));
    // 	x2 = posX1 + parseInt( ( posX3 - posX1 )/2 ) + 0.5;
    // }

    var theShadow = ((typeof window[wrapID].points.shadow === 'undefined') || (isNumber(window[wrapID].points.shadow) != true)) ? 0 : parseFloat(parseFloat(window[wrapID].points.shadow).toFixed(6));
    x2 = ((typeof x2 === 'undefined') || (isNumber(x2) != true)) ? -100 : parseFloat(x2);
    pointsY = ((typeof pointsY === 'undefined') || (isNumber(pointsY) != true)) ? -100 : parseFloat(pointsY);
    if (window[wrapID].currDraw === true) {
        window[wrapID].ctxCurr.save();
        window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        window[wrapID].ctxCurr.beginPath();
        window[wrapID].ctxCurr.save();
        let sideTempW = 0;
        if (blurPCDesktop) {
            sideTempW = parseInt(getTheStyle($('.mainSide')[0], 'width'));
        }
        window[wrapID].ctxCurr.moveTo(sideTempW, pointsY + 1);
        window[wrapID].ctxCurr.lineTo(window[wrapID].ctx.w - 50, pointsY);
        window[wrapID].ctxCurr.strokeStyle = '#666';
        window[wrapID].ctxCurr.stroke();
        window[wrapID].ctxCurr.restore();

        window[wrapID].ctxCurr.save();
        window[wrapID].ctxCurr.beginPath();
        var grdShadow = window[wrapID].ctxCurr.createRadialGradient(x2, pointsY, 3.5, x2, pointsY, theShadow);
        grdShadow.addColorStop(0, 'rgba(46, 204, 113, 0.5)');
        grdShadow.addColorStop(1, 'transparent');
        window[wrapID].ctxCurr.fillStyle = grdShadow;
        window[wrapID].ctxCurr.arc(x2, pointsY, theShadow, 0, 2 * Math.PI);
        window[wrapID].ctxCurr.fill();
        window[wrapID].ctxCurr.restore();

        window[wrapID].ctxCurr.save();
        window[wrapID].ctxCurr.beginPath();
        window[wrapID].ctxCurr.arc(x2, pointsY, 3, 0, 2 * Math.PI);
        window[wrapID].ctxCurr.fillStyle = '#2ECC71';
        window[wrapID].ctxCurr.fill();
        window[wrapID].ctxCurr.restore();

        window[wrapID].ctxCurr.beginPath();
        window[wrapID].ctxCurr.textBaseline = 'middle';
        window[wrapID].ctxCurr.translate(window[wrapID].ctx.w, pointsY);
        window[wrapID].ctxCurr.arc(-13, 0, 12, 0, 2 * Math.PI);
        window[wrapID].ctxCurr.fillStyle = '#333';
        window[wrapID].ctxCurr.fill();
        if (window[wrapID].WIDTHInner <= 717) {
            window[wrapID].ctxCurr.fillRect(-65, -12, 55, 24);
            window[wrapID].ctxCurr.moveTo(-75, 0);
            window[wrapID].ctxCurr.lineTo(-65, -12);
            window[wrapID].ctxCurr.lineTo(-65, 12);
        } else {
            window[wrapID].ctxCurr.fillRect(-75, -12, 65, 24);
            window[wrapID].ctxCurr.moveTo(-85, 0);
            window[wrapID].ctxCurr.lineTo(-75, -12);
            window[wrapID].ctxCurr.lineTo(-75, 12);
        }
        window[wrapID].ctxCurr.fill();
        window[wrapID].ctxCurr.fillStyle = '#fff';

        let theCurrentCurrPriceLength = parseFloat(window[wrapID].currPrice).toString().split('.')[0].length;
        let theCurrentCurrPrice = (theCurrentCurrPriceLength > 4) ? parseFloat(window[wrapID].currPrice).toFixed(3) : (theCurrentCurrPriceLength > 3) ? parseFloat(window[wrapID].currPrice).toFixed(4) : parseFloat(window[wrapID].currPrice).toFixed(6);

        if (window[wrapID].WIDTHInner <= 717) {
            window[wrapID].ctxCurr.fillText(theCurrentCurrPrice, -35, 2);
        } else {
            window[wrapID].ctxCurr.fillText(theCurrentCurrPrice, -40, 2);
        }
        window[wrapID].ctxCurr.restore();
    }
    if (clApp.chartType === 'CandleSticks' || clApp.chartType === 'Bars') {
        drawUpdateC(wrapID, true);
    }
    if (arrayAddToTempOpenOrders.length > 0) {
        drawBSlines(wrapID, clApp.openOrder);
    }
}
//---- for animate focus button ----------------------------
function goFocus(wrapID) {
    window[wrapID].points = 0;
    window[wrapID].bcCanvasDraw = false;
    window[wrapID].currDraw = false;
    window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
    window[wrapID].ctxBC.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
    setTimeout(function() {
        window[wrapID].clearLastC = false;
    }, 1000);
    window[wrapID].clearLastC = true;

    window[wrapID].c.save();
    window[wrapID].c.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
    window[wrapID].c.fillStyle = 'transparent';
    window[wrapID].c.lineWidth = 0;
    window[wrapID].c.restore();

    var start = Math.floor(window[wrapID].firstFocusArr.s);
    var end = Math.floor(window[wrapID].firstFocusArr.e);
    start = (start < 0) ? 0 : start;
    var tStart = Math.floor(prices.length - window[wrapID].partX / 2 * window[wrapID].timeInterval);
    start = (start >= tStart) ? tStart : start;
    end = (end < (start + window[wrapID].partX * window[wrapID].timeInterval)) ? prices.length : end;
    window[wrapID].minTime = moment(prices[start].x);
    window[wrapID].maxTime = moment(window[wrapID].minTime).add((window[wrapID].partX * window[wrapID].timeInterval) - (window[wrapID].timeInterval / 2), 's');

    window[wrapID].miniPrices = [];
    for (var i = start, j = 0; i < end; i++, j++) {
        window[wrapID].miniPrices[j] = prices[i];
    }
    window[wrapID].lastMaxYtemp = window[wrapID].maxYtemp = (typeof window[wrapID].miniPrices.max() === 'undefined') ? window[wrapID].lastMaxYtemp : window[wrapID].miniPrices.max();
    window[wrapID].lastMinYtemp = window[wrapID].minYtemp = (typeof window[wrapID].miniPrices.min() === 'undefined') ? window[wrapID].lastMinYtemp : window[wrapID].miniPrices.min();
    window[wrapID].maxY = parseFloat(window[wrapID].maxYtemp) + parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
    window[wrapID].minY = parseFloat(window[wrapID].minYtemp) - parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
    if (window[wrapID].minY === window[wrapID].maxY) {
        window[wrapID].maxY = window[wrapID].maxY + 0.0003;
        window[wrapID].minY = window[wrapID].minY - 0.0003;
    }
    setXvlaues(wrapID);
    //	setYvlaues(wrapID);
    if (window[wrapID].miniPrices[window[wrapID].miniPrices.length - 1] === undefined) {
        return;
        //		drawUpdateC(true);
    }
    if (isNumber(window[wrapID].miniPrices[window[wrapID].miniPrices.length - 1].y)) {
        drawUpdateC(wrapID, true);
    }
    makeHandlePos(wrapID, -1);
}

function endFocus(wrapID) {
    clickAllow = true;
    window[wrapID].c.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
    drawUpdateC(wrapID, true);
    makeHandlePos(wrapID, -1);
    window[wrapID].zoomInOut = true;
    // emptyPrices(Now);
    setXvlaues(wrapID);
    //	setYvlaues(wrapID);
}

function goFocusWOutAnimate(wrapID) {
    window[wrapID].c.save();
    window[wrapID].c.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
    window[wrapID].c.fillStyle = 'transparent';
    window[wrapID].c.lineWidth = 0;
    window[wrapID].c.restore();

    var start = Math.floor(window[wrapID].focusAnimArr.s);
    var end = Math.floor(window[wrapID].focusAnimArr.e);
    start = (start < 0) ? 0 : start;
    var tStart = Math.floor(prices.length - window[wrapID].partX / 2 * window[wrapID].timeInterval);
    start = (start >= tStart) ? tStart : start;
    end = (end < start) ? prices.length : end;
    window[wrapID].minTime = moment(prices[start].x);
    window[wrapID].maxTime = moment(prices[start].x).add((window[wrapID].partX * window[wrapID].timeInterval) - (window[wrapID].timeInterval / 2), 's');

    window[wrapID].miniPrices = [];
    for (var i = start, j = 0; i < end; i++, j++) {
        window[wrapID].miniPrices[j] = prices[i];
    }
    window[wrapID].lastMaxYtemp = window[wrapID].maxYtemp = (typeof window[wrapID].miniPrices.max() === 'undefined') ? window[wrapID].lastMaxYtemp : window[wrapID].miniPrices.max();
    window[wrapID].lastMinYtemp = window[wrapID].minYtemp = (typeof window[wrapID].miniPrices.min() === 'undefined') ? window[wrapID].lastMinYtemp : window[wrapID].miniPrices.min();
    window[wrapID].maxY = parseFloat(window[wrapID].maxYtemp) + parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
    window[wrapID].minY = parseFloat(window[wrapID].minYtemp) - parseFloat((window[wrapID].maxYtemp - window[wrapID].minYtemp) / (window[wrapID].partY));
    if (window[wrapID].minY === window[wrapID].maxY) {
        window[wrapID].maxY = window[wrapID].maxY + 0.0003;
        window[wrapID].minY = window[wrapID].minY - 0.0003;
    }
    setXvlaues(wrapID);
    //	setYvlaues(wrapID);
    drawUpdateC(wrapID, true);
    makeHandlePos(wrapID, -1);
    window[wrapID].zoomInOut = true;
    // emptyPrices(Now);
}


//---- draw on ctxCurr: point and live price ----------------------------
function makeHandlePos(wrapID, indexP) {
    if (window[wrapID].points === 0) return;
    if (window[wrapID].drawChartB === false) return;
    if (window[wrapID].currDraw === true) {
        window[wrapID].ctxCurr.clearRect(0, 0, window[wrapID].ctx.w, window[wrapID].ctx.h);
        var Xh = prices[prices.length + indexP].x,
            Yh = prices[prices.length + indexP].y,
            posXh = 0,
            posYh = parseFloat(getPosY(wrapID, Yh));

        window[wrapID].ctxCurr.beginPath();
        window[wrapID].ctxCurr.save();
        let sideTempW = 0;
        if (blurPCDesktop) {
            sideTempW = parseInt(getTheStyle($('.mainSide')[0], 'width'));
        }
        window[wrapID].ctxCurr.moveTo(sideTempW, posYh + 1);
        window[wrapID].ctxCurr.lineTo(window[wrapID].ctx.w - 50, posYh);
        window[wrapID].ctxCurr.strokeStyle = '#666';
        window[wrapID].ctxCurr.stroke();
        window[wrapID].ctxCurr.textBaseline = 'middle';
        window[wrapID].ctxCurr.translate(window[wrapID].ctx.w, posYh);
        window[wrapID].ctxCurr.arc(-13, 0, 12, 0, 2 * Math.PI);
        window[wrapID].ctxCurr.fillStyle = '#333';
        window[wrapID].ctxCurr.fill();

        if (window[wrapID].WIDTHInner <= 717) {
            window[wrapID].ctxCurr.fillRect(-65, -12, 55, 24);
            window[wrapID].ctxCurr.moveTo(-75, 0);
            window[wrapID].ctxCurr.lineTo(-65, -12);
            window[wrapID].ctxCurr.lineTo(-65, 12);
        } else {
            window[wrapID].ctxCurr.fillRect(-75, -12, 65, 24);
            window[wrapID].ctxCurr.moveTo(-85, 0);
            window[wrapID].ctxCurr.lineTo(-75, -12);
            window[wrapID].ctxCurr.lineTo(-75, 12);
        }
        window[wrapID].ctxCurr.fill();
        window[wrapID].ctxCurr.fillStyle = '#fff';

        let theCurrentCurrPriceLength = parseFloat(window[wrapID].currPrice).toString().split('.')[0].length;
        let theCurrentCurrPrice = (theCurrentCurrPriceLength > 4) ? parseFloat(window[wrapID].currPrice).toFixed(3) : (theCurrentCurrPriceLength > 3) ? parseFloat(window[wrapID].currPrice).toFixed(4) : parseFloat(window[wrapID].currPrice).toFixed(6);

        if (window[wrapID].WIDTHInner <= 717) {
            window[wrapID].ctxCurr.fillText(theCurrentCurrPrice, -35, 2);
        } else {
            window[wrapID].ctxCurr.fillText(theCurrentCurrPrice, -40, 2);
        }
        window[wrapID].ctxCurr.closePath();
        window[wrapID].ctxCurr.restore();

        var periodDivideOn = (clApp.chartType === 'Bars') ? 4 : 3;

        var firstTimeBox = -1 * (moment(Xh).format('s') % clApp.periodTime),
            firstTimeBox = moment(Xh).add(firstTimeBox, 's'),
            firstPeriod = parseInt(clApp.periodTime / periodDivideOn),
            lastPeriod = parseInt(2 * clApp.periodTime / periodDivideOn),
            x1 = moment(firstTimeBox).add(firstPeriod, 's'),
            x3 = moment(firstTimeBox).add(lastPeriod, 's'),
            posX1 = parseInt(getPosX(wrapID, x1)),
            posX3 = parseInt(getPosX(wrapID, x3));
        if (clApp.chartType === 'Area' || clApp.chartType === 'Line') {
            posXh = parseFloat(getPosX(wrapID, Xh));
        }
        // else if (clApp.chartType === 'CandleSticks') {
        else {
            posXh = posX1 + parseInt((posX3 - posX1) / 2) + 0.5;
            if (Number.isInteger((posX3 - posX1) / 2)) {
                posX3 += 1;
            }
        }
        // else if (clApp.chartType === 'Bars') {
        // 	firstPeriod = parseInt(clApp.periodTime/4);
        // 	lastPeriod = parseInt(2*clApp.periodTime/4);
        // 	x1 = moment(firstTimeBox).add(firstPeriod,'s');
        // 	x3 = moment(firstTimeBox).add(lastPeriod,'s');
        // 	posX1 = parseInt(getPosX(wrapID, x1));
        // 	posX3 = parseInt(getPosX(wrapID, x3));
        // 	posXh = posX1 + parseInt( ( posX3 - posX1 )/2 ) + 0.5;
        // }

        window[wrapID].ctxCurr.save();
        window[wrapID].ctxCurr.beginPath();
        window[wrapID].ctxCurr.arc(posXh, posYh, 3, 0, 2 * Math.PI);
        window[wrapID].ctxCurr.fillStyle = '#2ECC71';
        window[wrapID].ctxCurr.fill();
        window[wrapID].ctxCurr.closePath();
        window[wrapID].ctxCurr.restore();
    }
}
//------------------ Top Traders -----------------------------------

//-----------------------------------------------------------------------
function netLowPosition() {
    var netLowSpeedW = $('.netLowSpeed')[0].offsetWidth,
        netLowSpeedH = $('.netLowSpeed')[0].offsetHeight,
        windowW = window.innerWidth,
        windowH = window.innerHeight;
    if (windowW > netLowSpeedW) {
        $('.netLowSpeed')[0].style.left = (windowW - netLowSpeedW) / 2;
    } else {
        $('.netLowSpeed')[0].style.left = '5%';
    }
    if (windowH > netLowSpeedH) {
        $('.netLowSpeed')[0].style.top = (windowH - netLowSpeedH) / 2;
    } else {
        $('.netLowSpeed')[0].style.top = '20px';
    }
}
var msgBox = $('#messagesBox')[0];

function cloAlert(txt) {
    var alertMsg = document.createElement('div');
    alertMsg.addClass('myTempAlert');
    alertMsg.innerHTML = txt;
    msgBox.prepend(alertMsg);
    alertMsg.slideDown(0.25, function() {
        alertMsg.addClass('activeAlert');
    });
    setTimeout(function() {
        alertMsg.fadeOut(0.3, function() {
            alertMsg.remove();
            posAlertMaxClicked = false;
        });
    }, 10000);
}

//------------- functions ---------------------------------
function reChargeDF($this, $index, accountType) {
    var rechargURL = URLname + "rechargeAccount",
        data = {
            _token: tokenPage,
            acc: accountType,
            contestType: ContestType
        };

    var xmlhttp = new XMLHttpRequest();
    xmlhttp.open('POST', rechargURL);
    xmlhttp.setRequestHeader('Content-Type', 'application/json');
    xmlhttp.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
    xmlhttp.send(JSON.stringify(data));
    xmlhttp.onreadystatechange = function() {
        if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
            var data = JSON.parse(xmlhttp.responseText);
            $this.rechargeRotate = false;
            if (data.done === '1') {
                clApp.balance = parseFloat(data.amount).toFixed(2);
                clApp.rechargeTimes = (data.refreshCount === undefined) ? 1 : data.refreshCount;
                clApp.rechargeHover = false;
            } else {
                if (data.done === '-2') {
                    var expRefresh = moment(Now).add(data.refillRefresh, 's');
                    expRefreshDate = moment(expRefresh).format('YYYY-MM-DD');
                    expRefreshTime = moment(expRefresh).format('HH:mm');
                    data.msg += ' Your chances will be reset on ' + expRefreshDate + ', at ' + expRefreshTime;
                }
                clApp.rechargeTimes = (data.refreshCount === undefined) ? 1 : data.refreshCount;
                cloAlert(data.msg);
            }
        } else if ((xmlhttp.readyState != 2 || xmlhttp.readyState != 4) && xmlhttp.status != 200) {
            $index++;
            if ($index < 4) {
                reChargeDF($this, $index, accountType);
            }
        }
    }
}

function setCustom(tempURL, setting) {
    var data = {
        _token: $('[name="_token"]')[0].value,
        settings: setting
    };
    var xmlhttp = new XMLHttpRequest();
    xmlhttp.open('POST', tempURL);
    xmlhttp.setRequestHeader('Content-Type', 'application/json');
    xmlhttp.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
    xmlhttp.send(JSON.stringify(data));
    xmlhttp.onreadystatechange = function() {
        if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
            // console.log('Your setting was saved.');
        } else if ((xmlhttp.readyState != 2 || xmlhttp.readyState != 4) && xmlhttp.status != 200) {
            console.warn('Error 500 on saving settings. - setCustom');
        }
    }
}

function getCustom(tempURL) {
    var data = {
        _token: $('[name="_token"]')[0].value
    };
    var xmlhttp = new XMLHttpRequest();
    xmlhttp.open('POST', tempURL);
    xmlhttp.setRequestHeader('Content-Type', 'application/json');
    xmlhttp.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
    xmlhttp.send(JSON.stringify(data));
    xmlhttp.onreadystatechange = function() {
        if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
            if (xmlhttp.responseText === '') {
                var data = 'noData';
            } else {
                var data = JSON.parse(xmlhttp.responseText);
            }

            if (data === 'noData') {
                getCustomNoData();
            } else {
                getCustomHasData(data);
            }
        } else if ((xmlhttp.readyState != 2 || xmlhttp.readyState != 4) && xmlhttp.status != 200) {
            console.log('Error 500 on get settings. - getCustom');
        }
    }
}

function getCustomNoData() {
    var xmlhttp = new XMLHttpRequest();
    var URLDt = 'https://ipapi.co/json/'
    xmlhttp.open('GET', URLDt);
    xmlhttp.send();
    xmlhttp.onreadystatechange = function() {
        if (xmlhttp.readyState === 4 && xmlhttp.status === 200) {
            var Data = JSON.parse(xmlhttp.responseText);
            if (Data.country === 'US') {
                var imgURL = 'url(' + $('input[name="mainURL"]')[0].value + '/front-files/media/img/backgrounds/traderoom/traderoom-bg12.jpg)';
                for (let i = 0; i < mainCharts.length; i++) {
                    let wrapID = mainCharts[i];
                    window[wrapID].chart.style.backgroundImage = imgURL;
                }
            } else {
                var imgURL = 'url(' + $('input[name="mainURL"]')[0].value + '/front-files/media/img/backgrounds/traderoom/traderoom-bg1.jpg)';
                for (let i = 0; i < mainCharts.length; i++) {
                    let wrapID = mainCharts[i];
                    window[wrapID].chart.style.backgroundImage = imgURL;
                }
            }
        }
    }

    var transparency = 80;
    if ($('html')[0].hasClass('lightMode')) {
        var colorBg = 'rgba(255,255,255,' + transparency / 100 + ')';
        stroke1 = 'rgba(255, 255, 255, 0.12)';
        stroke2 = 'rgba(2, 8, 13, 0.22)';
    } else {
        var colorBg = 'rgba(2,8,13,' + transparency / 100 + ')';
        stroke1 = 'rgba(255, 255, 255, 0.12)';
        stroke2 = 'rgba(2, 8, 13, 0.4)';
    }

    for (let i = 0; i < mainCharts.length; i++) {
        let wrapID = mainCharts[i];
        window[wrapID].chart.querySelector('.before').style.backgroundColor = colorBg;
        setXvlaues(wrapID);
        setYvlaues(wrapID);
    }
    $('.settingsBg .displaySet .showOpacity')[0].innerHTML = transparency + '%';
    $('.settingsBg .displaySet .showOpacity')[0].setAttribute('data-tr', transparency);
    $('#sliderTransparency')[0].setAttribute('data-tr', transparency);

    $('#sliderTransparency')[0].seniorSlider({
        bar: $('#sliderTransparency .paBar')[0],
        handle: $('#sliderTransparency .paHandle')[0],
        Update: function(O, opacity) {
            // O = { X:'number', Y:'number', boolX:'number', boolY:'number' }
            valTrans = opacity;
            if ($('html')[0].hasClass('lightMode')) {
                var colorBg = 'rgba(255,255,255,' + valTrans / 100 + ')';
                stroke1 = 'rgba(255, 255, 255, 0.12)';
                stroke2 = 'rgba(2, 8, 13, 0.22)';
            } else {
                var colorBg = 'rgba(2,8,13,' + valTrans / 100 + ')';
                stroke1 = 'rgba(255, 255, 255, 0.12)';
                stroke2 = 'rgba(2, 8, 13, 0.4)';
            }
            for (let i = 0; i < mainCharts.length; i++) {
                let wrapID = mainCharts[i];
                window[wrapID].chart.querySelector('.before').style.backgroundColor = colorBg;
            }
            $('.settingsBg .displaySet .showOpacity')[0].innerHTML = valTrans + '%';
            $('.settingsBg .displaySet .showOpacity')[0].setAttribute('data-tr', valTrans);
        },
        Complete: function(O, opacity) {
            // O = { X:'number', Y:'number', boolX:'number', boolY:'number' }
            valTrans = opacity;
            if ($('html')[0].hasClass('lightMode')) {
                var colorBg = 'rgba(255,255,255,' + valTrans / 100 + ')';
                stroke1 = 'rgba(255, 255, 255, 0.12)';
                stroke2 = 'rgba(2, 8, 13, 0.22)';
            } else {
                var colorBg = 'rgba(2,8,13,' + valTrans / 100 + ')';
                stroke1 = 'rgba(255, 255, 255, 0.12)';
                stroke2 = 'rgba(2, 8, 13, 0.4)';
            }
            for (let i = 0; i < mainCharts.length; i++) {
                let wrapID = mainCharts[i];
                window[wrapID].chart.querySelector('.before').style.backgroundColor = colorBg;
                setXvlaues(wrapID);
                setYvlaues(wrapID);
            }
            $('.settingsBg .displaySet .showOpacity')[0].innerHTML = valTrans + '%';
            $('.settingsBg .displaySet .showOpacity')[0].setAttribute('data-tr', valTrans);
            if ($('.nightMode .R .checkbx')[0].getAttribute('checked') == 'checked') {
                var nightModeVar = true;
            } else {
                var nightModeVar = false;
            }
            var TempURL = URLname + "setCustom",
                setting = {
                    nightMode: nightModeVar,
                    tr: valTrans,
                    bg: getTheStyle(window[mainCharts[0]].chart, 'background-image')
                };
            setCustom(TempURL, setting);
        }
    });
}

function getCustomHasData(data) {
    var imgURL = data.bg,
        nightMode = data.nightMode,
        transparency = (isNumber(data.tr)) ? data.tr : 60;
    transparency = (transparency < 40) ? 40 : transparency;
    if (nightMode == false) {
        $('.nightMode .R')[0].click();
    }
    if ($('html')[0].hasClass('lightMode')) {
        var colorBg = 'rgba(255,255,255,' + transparency / 100 + ')';
        stroke1 = 'rgba(255, 255, 255, 0.12)';
        stroke2 = 'rgba(2, 8, 13, 0.22)';
    } else {
        var colorBg = 'rgba(2,8,13,' + transparency / 100 + ')';
        stroke1 = 'rgba(255, 255, 255, 0.12)';
        stroke2 = 'rgba(2, 8, 13, 0.4)';
    }
    for (let i = 0; i < mainCharts.length; i++) {
        let wrapID = mainCharts[i];
        window[wrapID].chart.style.backgroundImage = imgURL;
        window[wrapID].chart.querySelector('.before').style.backgroundColor = colorBg;
        setXvlaues(wrapID);
        setYvlaues(wrapID);
    }
    $('.settingsBg .displaySet .showOpacity')[0].innerHTML = transparency + '%';
    $('.settingsBg .displaySet .showOpacity')[0].setAttribute('data-tr', transparency);
    $('#sliderTransparency')[0].setAttribute('data-tr', transparency);

    $('#sliderTransparency')[0].seniorSlider({
        bar: $('#sliderTransparency .paBar')[0],
        handle: $('#sliderTransparency .paHandle')[0],
        Update: function(O, opacity) {
            valTrans = opacity;
            if ($('html')[0].hasClass('lightMode')) {
                var colorBg = 'rgba(255,255,255,' + valTrans / 100 + ')';
                stroke1 = 'rgba(255, 255, 255, 0.12)';
                stroke2 = 'rgba(2, 8, 13, 0.22)';
            } else {
                var colorBg = 'rgba(2,8,13,' + valTrans / 100 + ')';
                stroke1 = 'rgba(255, 255, 255, 0.12)';
                stroke2 = 'rgba(2, 8, 13, 0.4)';
            }
            for (let i = 0; i < mainCharts.length; i++) {
                let wrapID = mainCharts[i];
                window[wrapID].chart.querySelector('.before').style.backgroundColor = colorBg;
            }
            $('.settingsBg .displaySet .showOpacity')[0].innerHTML = valTrans + '%';
            $('.settingsBg .displaySet .showOpacity')[0].setAttribute('data-tr', valTrans);
        },
        Complete: function(O, opacity) {
            valTrans = opacity;
            if ($('html')[0].hasClass('lightMode')) {
                var colorBg = 'rgba(255,255,255,' + valTrans / 100 + ')';
                stroke1 = 'rgba(255, 255, 255, 0.12)';
                stroke2 = 'rgba(2, 8, 13, 0.22)';
            } else {
                var colorBg = 'rgba(2,8,13,' + valTrans / 100 + ')';
                stroke1 = 'rgba(255, 255, 255, 0.12)';
                stroke2 = 'rgba(2, 8, 13, 0.4)';
            }
            for (let i = 0; i < mainCharts.length; i++) {
                let wrapID = mainCharts[i];
                window[wrapID].chart.querySelector('.before').style.backgroundColor = colorBg;
                setXvlaues(wrapID);
                setYvlaues(wrapID);
            }
            $('.settingsBg .displaySet .showOpacity')[0].innerHTML = valTrans + '%';
            $('.settingsBg .displaySet .showOpacity')[0].setAttribute('data-tr', valTrans);
            if ($('.nightMode .R .checkbx')[0].getAttribute('checked') == 'checked') {
                var nightModeVar = true;
            } else {
                var nightModeVar = false;
            }
            var TempURL = URLname + "setCustom",
                setting = {
                    nightMode: nightModeVar,
                    tr: $('#sliderTransparency')[0].getAttribute('data-tr'),
                    bg: window[mainCharts[0]].chart.style.backgroundImage
                };
            setCustom(TempURL, setting);
        }
    });
}

function serialize(form) {
    if (!form || form.nodeName !== "FORM") {
        return;
    }
    var i, j, q = [];
    for (i = form.elements.length - 1; i >= 0; i = i - 1) {
        if (form.elements[i].name === "") {
            continue;
        }
        switch (form.elements[i].nodeName) {
            case 'INPUT':
                switch (form.elements[i].type) {
                    case 'text':
                    case 'hidden':
                    case 'password':
                    case 'button':
                    case 'reset':
                    case 'submit':
                        q.push(form.elements[i].name + "=" + encodeURIComponent(form.elements[i].value));
                        break;
                    case 'checkbox':
                    case 'radio':
                        if (form.elements[i].checked) {
                            q.push(form.elements[i].name + "=" + encodeURIComponent(form.elements[i].value));
                        }
                        break;
                    case 'file':
                        break;
                }
                break;
            case 'TEXTAREA':
                q.push(form.elements[i].name + "=" + encodeURIComponent(form.elements[i].value));
                break;
            case 'SELECT':
                switch (form.elements[i].type) {
                    case 'select-one':
                        q.push(form.elements[i].name + "=" + encodeURIComponent(form.elements[i].value));
                        break;
                    case 'select-multiple':
                        for (j = form.elements[i].options.length - 1; j >= 0; j = j - 1) {
                            if (form.elements[i].options[j].selected) {
                                q.push(form.elements[i].name + "=" + encodeURIComponent(form.elements[i].options[j].value));
                            }
                        }
                        break;
                }
                break;
            case 'BUTTON':
                switch (form.elements[i].type) {
                    case 'reset':
                    case 'submit':
                    case 'button':
                        q.push(form.elements[i].name + "=" + encodeURIComponent(form.elements[i].value));
                        break;
                }
                break;
        }
    }
    return q.join("&");
}

//$('.divMid1Modal .close[data-dismiss="modal"]').on('click', function(){
//	$('.divMid1Modal').removeClass('activeIn');
//	$('.divMid1ModalBC').removeClass('activeIn');
//});
//function showWelcome10() {
//	$('.divMid1Modal').addClass('activeIn');
//	$('.divMid1ModalBC').addClass('activeIn');
//}




//  socket.io disconnecting handles ---------------------------------
//this.socket.on('disconnect', () => {
//	// felan chizi nanevisim
//	//	console.warn('Disconnect from server');
//	var tempURL = URLname2 + "onSocketDisconnected?code=forestSocket110";
//	var data = {_token: $('[name="_token"]')[0].value};
//	var xmlhttp = new XMLHttpRequest();
//	xmlhttp.open('GET', tempURL);
//	xmlhttp.setRequestHeader('Content-Type', 'application/json');
//	xmlhttp.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
//	xmlhttp.send(JSON.stringify(data));
//	xmlhttp.onreadystatechange = function() {
//		if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
////			console.log('Connection request sent.');
//		}
//		else if ( (xmlhttp.readyState != 2 || xmlhttp.readyState != 4) && xmlhttp.status != 200) {
////			console.warn('Error 500 on onSocketDisconnected');
//		}
//	}
//});
//this.socket.on('reconnect', (number) => {
//	// reconnected again :D
//	socket.emit('getMe', { publicCode: PublicCode, hiddenCode: HiddenCode, pair: ['EUR/USD:AFX'], requestChangingPair: ChangedPair });
//});

//// reconnect_attempt: dx feed auto reconnecting save to database
//this.socket.on('reconnect_attempt', () => {
//	var tempURL = URLname2 + "onSocketDisconnected";
//	var data = {_token: $('[name="_token"]')[0].value, code: 'forestSocket110', agent: navigator.userAgent};
//	var xmlhttp = new XMLHttpRequest();
//	xmlhttp.open('POST', tempURL);
//	xmlhttp.setRequestHeader('Content-Type', 'application/json');
//	xmlhttp.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
//	xmlhttp.send(JSON.stringify(data));
//	xmlhttp.onreadystatechange = function() {
//		if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
//			//			console.log('Connection request sent.');
//		}
//		else if ( (xmlhttp.readyState != 2 || xmlhttp.readyState != 4) && xmlhttp.status != 200) {
//			//			console.warn('Error 500 on onSocketDisconnected');
//		}
//	}
//});

//this.socket.on('reconnecting', (number) => {
//	// send ajax request to reza
//	console.warn('Reconnecting to server', number);
//});
//this.socket.on('reconnect_error', (err) => {
//	// send error info to reza
//	console.warn('Reconnect Error', err);
//});
//this.socket.on('reconnect_failed', () => {
//	// failed, try to reconnect again
//	console.warn('Reconnect failed');
//});



/*
 // ------------------------ Disabled functions -----------------------------
 function pushClosedOrders(fxArray) {
 fxArray.map(function(el, pTx) {
 if (isNumber(fxArray[pTx].orderID)) {
 var openedtime = fxArray[pTx].openTime;
 var typeClass = (fxArray[pTx].orderType == 'buy') ? 'Profit' : 'damage';
 if (fxArray[pTx].result === 'profit') {
 var profitClass = 'Profit';
 } else if (fxArray[pTx].result === 'loss') {
 var profitClass = 'damage';
 } else if (fxArray[pTx].result === 'same') {
 var profitClass = '';
 }
 // var LI = '<li data-id="' + fxArray[pTx].orderID + '" data-opentime="' + fxArray[pTx].openTime + '" data-deadtime="' + fxArray[pTx].deadTime + '" data-openprice="' + fxArray[pTx].openPrice + '" data-closeprice="' + fxArray[pTx].closePrice + '"><div class="left"><span class="clock">' + moment.unix(openedtime).format('HH:mm') + '</span><span class="date">' + moment.unix(openedtime).format('DD MMM') + '</span></div><div class="center"><span class="pair">' + fxArray[pTx].pair + '</span><span class="type ' + typeClass + '">' + fxArray[pTx].orderType + '</span></div><div class="right"><span class="result ' + profitClass + '">$' + fxArray[pTx].profit + '</span><span class="traded">$' + parseInt(fxArray[pTx].amount) + '</span></div></li>';
 var LI = document.createElement("li");
 LI.setAttribute('data-id', fxArray[pTx].orderID);
 LI.setAttribute('data-opentime', fxArray[pTx].openTime);
 LI.setAttribute('data-deadtime', fxArray[pTx].deadTime);
 LI.setAttribute('data-openprice', fxArray[pTx].openPrice);
 LI.setAttribute('data-closeprice', fxArray[pTx].closePrice);
 LI.innerHTML = '<div class="Top clearfix"><span class="pair left">' + fxArray[pTx].pair + '</span><span class="date center">' + moment.unix(openedtime).format('DD MMM') + '</span><span class="clock right">' + moment.unix(openedtime).format('HH:mm:ss') + '</span></div><div class="Bottom clearfix"><div class="left"><span class="disBlock">Trade Size</span><span class="traded">$ ' + parseInt(fxArray[pTx].amount) + '</span></div><div class="center"><span class="disBlock">Profit</span><span class="result ' + profitClass + '">$ ' + fxArray[pTx].profit + '</span></div><div class="right"><span class="disBlock">Option</span><span class="type ' + typeClass + '">' + fxArray[pTx].orderType + '</span></div></div>';
 $('#closedTrades')[0].append(LI);
 }
 });
 }
 //------- Calculate Points for draw line in last second -------------------------------
 function calcWaypoints(verticesInner) {
 var waypoints = [];
 var pt0 = verticesInner[0];
 var pt1 = verticesInner[1];
 var dx = pt1.x - pt0.x;
 var dy = pt1.y - pt0.y;
 for (var j = 0; j < 11; j++) {
 var x = pt0.x + dx * j / 10;
 var y = pt0.y + dy * j / 10;
 waypoints.push({
 x: x, y: y
 });
 }
 return (waypoints);
 }
 //------- Draw chart any time we want (for this function minTime and maxTime is important --------------------
 function drawChart(latestDraw) {

 var grd = c.createLinearGradient(0, 0, 0, canvas.height);
 grd.addColorStop(0, 'rgba(140, 140, 140, 0.3)');
 grd.addColorStop(1, 'rgba(140, 140, 140, 0)');
 c2.lineWidth = 0.5;
 c.fillStyle = grd;
 c.lineWidth = 2;
 var latestCh = false;
 setYvlaues(wrapID);
 var b = moment(Now), minTimeIndex = findindexTime(minTime), cT = moment(minTime);
 minTimeIndex = ( minTimeIndex < 0 )? 0: minTimeIndex;
 c.clearRect(0, 0, ctx.w, ctx.h);
 var N = Math.floor(timeInterval / 60) > 1 ? Math.floor(timeInterval / 60) : 1;
 if ((typeof prices == 'undefined') || (typeof prices.length == 'undefined')) {
 console.warn('undefined-first, drawChart');
 c.clearRect(0, 0, ctx.w, ctx.h);
 drawUpdateC(wrapID, true);
 return;
 }
 else {
 var latestChild = latestDraw? (prices.length - 1) : (prices.length - 2);
 latestChildTime = prices[latestChild].x;
 for (var i = minTimeIndex; i < latestChild; i += N) {
 if ((typeof prices == 'undefined') || (typeof prices[i] == 'undefined') || (typeof prices[i].x == 'undefined') || (typeof prices[i].y == 'undefined') || (typeof prices[prices.length - 1] == 'undefined')) {
 console.warn('undefined, drawChart');
 i += N;
 continue;
 setTimeout(function(){
 c.clearRect(0, 0, ctx.w, ctx.h);
 drawUpdateC(wrapID, true);
 return;
 },1000);
 }
 else {
 if (i >= prices.length - N) {
 latestCh = true;
 }
 var ithCh = latestCh ? prices[prices.length - 1] : prices[i + N];
 if ((typeof prices[i + N] == 'undefined') || (typeof prices[i + N].x == 'undefined') || (typeof prices[i + N].y == 'undefined')) {
 ithCh = prices[prices.length - 1];
 }
 c.beginPath();
 c.save();
 c.moveTo(getPosX(wrapID, prices[i].x), getPosY(wrapID, prices[i].y));
if ($('html')[0].hasClass('lightMode')) {
    window[wrapID].c.strokeStyle = cStrokeColorLight;
}
else {
    window[wrapID].c.strokeStyle = cStrokeColorDark;
}
 c.lineWidth = 2;
 c.lineTo(getPosX(wrapID, ithCh.x), getPosY(wrapID, ithCh.y));
 lastPrice = getPosY(wrapID, ithCh.y);
 c.stroke();
 c.closePath();
 c.restore();
 c.save();
 c.beginPath();
 var posX1 = getPosX(wrapID, prices[i].x);
 var posX2 = getPosX(wrapID, ithCh.x);
 c.moveTo(posX1, ctx.h);
 c.lineTo(posX1, getPosY(wrapID, prices[i].y));
 c.lineTo(posX2, getPosY(wrapID, ithCh.y));
 c.lineTo(posX2, ctx.h);
 c.closePath();
 c.fillStyle = grd;
 c.fill();
 c.restore();
 }
 }
 drawBSlines(wrapID, clApp.openOrder);
 }
 }
 //------- This is usefull for time and xAxes -------------------------------
 function update1(minT, maxT, IntervalS) {
 partX = (maxTime - minTime) / IntervalS;
 }
 //------- find a time from string -------------------------------
 function findTime(time) {
 var elementPos = prices.map(function (x) {
 return x.s;
 }).indexOf(moment(time).toString());
 return prices[elementPos];
 }
 function getPosChangePair() {
 var changePairW = $('.changePair')[0].offsetWidth, changePairH = $('.changePair')[0].offsetHeight, windowW = window.innerWidth, windowH = window.innerHeight;
 if (windowW > changePairW) {
 $('.changePair')[0].style.left = (windowW - changePairW) / 2;
 }
 else {
 $('.changePair')[0].style.left = '5%';
 }
 if (windowH > changePairH) {
 $('.changePair')[0].style.top = (windowH - changePairH) / 2;
 }
 else {
 $('.changePair')[0].style.top = '20px';
 }
 }
 */