var g_smp_http = null;

function getXMLHttpRequest() {
    if(window.ActiveXObject) {
        try {// IE High
            return new ActiveXObject("Msxml2.XMLHTTP");
        } catch(e1) {
            try { // IE Lower
                return new ActiveXObject("Microsoft.XMLHTTP");
            } catch(e2) {
                return null;
            }
        }
    } else if(window.XMLHttpRequest) { // Etc
        return new XMLHttpRequest();
    } else return null;
}

function callbackGet() {
    if(g_smp_http.readyState == 4 && g_smp_http.status == 200) {
        var result = g_smp_http.responseText;
        console.log(result);
    }
}

function callURL(url) {
    g_smp_http = getXMLHttpRequest();
    g_smp_http.onreadystatechange = callbackGet;
    g_smp_http.open("GET", url, true);
    g_smp_http.send(null);
}

function setCookie(cname, cvalue, exdays) {
    var d = new Date();
    d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
    var expires = "expires=" + d.toUTCString();
    document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}

function setCookieWithDomain(cname, cvalue, exdays, cdomain) {
    var d = new Date();
    d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
    var expires = "expires=" + d.toUTCString();
    document.cookie = cname + "=" + cvalue + ";domain=" + cdomain + ";"+ expires + ";path=/";
}

function getCookie(cname) {
    var name = cname + "=";
    var ca = document.cookie.split(';');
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

function getParam(key) {
    var _parammap = {};
        document.location.search.replace(/\??(?:([^=]+)=([^&]*)&?)/g, function () {
        function decode(s) {
            return decodeURIComponent(s.split("+").join(" "));
        }

        _parammap[decode(arguments[1])] = decode(arguments[2]);
    });

    if (_parammap[key] == undefined) {
        return '';
    }

    return _parammap[key];
}

function smp_call() {
    var click_key       = getParam('click_key');
    var old_click_key   = getCookie('smp_click_key');
    if (click_key) {
        if (click_key != old_click_key) setCookie("smp_click_key", click_key, 7);
    }
    console.log(click_key);
}

function smp_call_domain(cdomain) {
    var click_key       = getParam('click_key');
    var old_click_key   = getCookie('smp_click_key');
    if (click_key && cdomain) {
        if (click_key != old_click_key) setCookieWithDomain("smp_click_key", click_key, 7, cdomain);
    }
    console.log(click_key);
}

function smp_click() {
    var click_key = getParam('click_key');
    setCookie("smp_click_key", click_key, 7);
    console.log(click_key);
}

function smp_rev(service) {
    var click_key = getCookie('smp_click_key');
    var url = "https://js.smartposting.kr/smp2_callback.php?service=reserve&click_key=" + click_key;
    console.log(url);
    if(click_key) callURL(url);
}

function smp_rev_tel(tel)
{
    var click_key = getCookie('smp_click_key');
    if ( ! click_key) click_key = getParam('click_key');

    // complete callback
    var url = "https://js.smartposting.kr/smp2_callback.php?click_key=" + click_key + "&tel=" + tel;
    console.log(url);
    if(click_key) callURL(url);
}

function smp_cps_postback(service, g_trans, g_name, g_price) {
    var click_key = getCookie('smp_click_key'),
        name = encodeURI(name);
    var url = "https://js.smartposting.kr/smp2_cps_callback.php?service=" + service + "&click_key=" + click_key + "&g_trans=" + g_trans + "&g_price=" + g_price + "&g_name=" + g_name;
    console.log(url);
    if(click_key) callURL(url);
}

function smp_cps_postback2(service, g_trans, g_name, g_price, g_total_price, g_ea) {
    var click_key = getCookie('smp_click_key'),
        name = encodeURI(name);
    var url = "https://js.smartposting.kr/smp2_cps_callback.php?service=" + service + "&click_key=" + click_key + "&g_trans=" + g_trans + "&g_price=" + g_price + "&g_total_price=" + g_total_price + "&g_ea=" + g_ea + "&g_name=" + g_name;

    console.log(url);
    if(click_key) callURL(url);
}