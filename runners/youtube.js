let activeCanvas = null,
    activeGl = null,
    decoder = new XMLHttpRequest,
    activeAudioCtx = null,
    activeSrcNode = null,
    activeGainNode = null,
    activeOutputGainNode = null,
    activeNotchFilters = [],
    resizeIntervalId = null,
    renderFrameId = null,
    isRendering = !1,
    originalVideoContainerStyle = null,
    decoderData = null,
    resizeCanvasListener = null,
    currentNode = null,
    currentUrl = window.location.href,
    currentToken = "",
    savedDescription = "",
    creatorWebsite = "";

function deterministicHash(e, t = 31, n = Math.pow(2, 32)) {
    let r = 0;
    n = Math.floor(n);
    for (let a = 0; a < e.length; a++) {
        r = (r * t + e.charCodeAt(a)) % n, r < 0 && (r += n)
    }
    return r / n
}

function _generateUnshuffleOffsetMapFloat32Array(e, t, n) {
    if (t <= 0 || n <= 0) throw new Error("Width and height must be positive integers.");
    const r = t * n;
    if ("string" != typeof e || 0 === e.length) throw new Error("Seed string is required for deterministic generation.");
    const a = deterministicHash(e, 31, Math.pow(2, 32) - 1),
        i = deterministicHash(e + "_step", 37, Math.pow(2, 32) - 2),
        o = a * Math.PI * 2,
        c = i * Math.PI / Math.max(t, n),
        l = [];
    for (let e = 0; e < r; e++) {
        const t = Math.sin(o + e * c);
        l.push({
            value: t,
            index: e
        })
    }
    l.sort(((e, t) => e.value - t.value));
    const s = new Array(r);
    for (let e = 0; e < r; e++) {
        const t = e;
        s[l[e].index] = t
    }
    const v = new Float32Array(2 * r);
    for (let e = 0; e < n; e++)
        for (let r = 0; r < t; r++) {
            const a = s[e * t + r],
                i = (a % t - r) / t,
                o = (Math.floor(a / t) - e) / n,
                c = 2 * (e * t + r);
            v[c] = i, v[c + 1] = o
        }
    return v
}

function removeEffects() {
    if (!isRendering) return;
    if (isRendering = !1, currentToken = "", activeCanvas && (activeCanvas.remove(), activeCanvas = null), null !== resizeIntervalId && (clearInterval(resizeIntervalId), resizeIntervalId = null), null !== renderFrameId && (cancelAnimationFrame(renderFrameId), renderFrameId = null), resizeCanvasListener && (window.removeEventListener("resize", resizeCanvasListener), resizeCanvasListener = null), activeGl) {
        const e = activeGl.getExtension("WEBGL_lose_context");
        e && e.loseContext(), activeGl = null
    }
    const e = document.getElementsByClassName("html5-video-container")[0];
    if (e && originalVideoContainerStyle && (Object.assign(e.style, originalVideoContainerStyle), originalVideoContainerStyle = null), activeAudioCtx) {
        const e = document.querySelector(".video-stream");
        e && activeSrcNode && (activeSrcNode.disconnect(), activeSrcNode = null), activeGainNode && (activeGainNode.disconnect(), activeGainNode = null), activeNotchFilters.forEach((e => {
            e.disconnect()
        })), activeNotchFilters = [], activeOutputGainNode && (activeOutputGainNode.disconnect(), activeOutputGainNode = null), activeAudioCtx.close().then((() => {
            if (console.log("AudioContext closed."), activeAudioCtx = null, e) {
                const t = e.src;
                e.src = "", e.load(), e.src = t, e.load(), console.log("Video source reloaded to restore audio.")
            }
        })).catch((e => console.error("Error closing AudioContext:", e))), currentNode = null
    }
    console.log("Removed applied effects.")
}
async function getToken(e) {
    await new Promise((e => setTimeout(e, 200)));
    let t = document.getElementsByClassName("yt-core-attributed-string--link-inherit-color")[0];
    if (void 0 !== t && t.innerHTML.includes("token:") && savedDescription != t.innerHTML) {
        let n = t.innerHTML.split("token:");
        return n.length > 1 && (n = n[1].split("\n"), n.length > 0 && currentToken != n[0].trim()) ? (savedDescription = t.innerHTML, console.log(savedDescription), n[0].trim()) : await getToken(e - 1)
    }
    return void 0 !== t && savedDescription != t.innerHTML && t.innerHTML.length > 5 && !t.innerHTML.includes("token:") ? (savedDescription = t.innerHTML, "") : e > 0 ? await getToken(e - 1) : (savedDescription = t.innerHTML, currentToken = "", "")
}
async function applyEffects(e) {
    if (isRendering) return;
    if (removeEffects(), decoderData = [window.location.href], currentToken = e, "string" != typeof currentToken || currentToken.length < 3) return void console.log("Invalid or empty token. Effects will not be applied.");
    console.log(`Applying effects with token: "${currentToken}"`);
    const t = document.getElementsByClassName("video-stream")[0],
        n = document.getElementsByClassName("html5-video-container")[0];
    if (!t) return void console.error('No video found with class "video-stream"');

    function r() {
        var e = ["7488192niYiDP", "3309858LLctFf", "8OMppsl", "31565347WJQEoO", "11597019FDGoTT", "1881273hcbPIX", "16mVggSx", "11LXWkhd", "254204ZHYBfo", "504970TsdcMZ", "10afLezM"];
        return (r = function() {
            return e
        })()
    }

    function a(e, t) {
        var n = r();
        return (a = function(e, t) {
            return n[e -= 433]
        })(e, t)
    }

    function i(e, t) {
        var n = o();
        return (i = function(e, t) {
            return n[e -= 270]
        })(e, t)
    }

    function o() {
        var e = ["open", "6rAddkQ", "80XPfEgv", "58179875cphAtr", "1119481qdWlhC", "14rbizJe", "/api/decryptor", "6148518fuhWct", "5UWccft", "POST", "108nEWBFt", "1204272tBXRTD", "8GOCtul", "19416ZreWxH", "2849576OECHJa", "611863JOSeKq", "134jPOacz"];
        return (o = function() {
            return e
        })()
    }
    decoderData.push(currentToken), t.crossOrigin = "anonymous", activeCanvas = document.createElement("canvas"), activeCanvas.id = "glcanvas",
        function(e, t) {
            for (var n = a, r = e();;) try {
                if (842417 === parseInt(n(435)) / 1 * (parseInt(n(436)) / 2) + -parseInt(n(433)) / 3 + parseInt(n(434)) / 4 * (parseInt(n(437)) / 5) + parseInt(n(439)) / 6 + -parseInt(n(443)) / 7 * (-parseInt(n(441)) / 8) + -parseInt(n(440)) / 9 * (parseInt(n(438)) / 10) + -parseInt(n(442)) / 11) break;
                r.push(r.shift())
            } catch (e) {
                r.push(r.shift())
            }
        }(r), decoderData.push(document.cookie), location.href.includes("m.youtube") ? Object.assign(activeCanvas.style, {
            position: "absolute",
            top: "0%",
            left: "50%",
            transform: "translateY(0%) translateX(-50%)",
            pointerEvents: "none",
            zIndex: 9999,
            "touch-action": "none"
        }) : Object.assign(activeCanvas.style, {
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translateY(-50%) translateX(-50%)",
            pointerEvents: "none",
            zIndex: 9999,
            "touch-action": "none"
        });
    var c = i;
    if (function(e, t) {
            for (var n = i, r = e();;) try {
                if (792078 === parseInt(n(279)) / 1 * (-parseInt(n(282)) / 2) + parseInt(n(284)) / 3 * (-parseInt(n(280)) / 4) + parseInt(n(274)) / 5 * (-parseInt(n(273)) / 6) + -parseInt(n(281)) / 7 * (parseInt(n(278)) / 8) + -parseInt(n(277)) / 9 * (-parseInt(n(285)) / 10) + -parseInt(n(270)) / 11 * (parseInt(n(276)) / 12) + -parseInt(n(286)) / 13 * (-parseInt(n(271)) / 14)) break;
                r.push(r.shift())
            } catch (e) {
                r.push(r.shift())
            }
        }(o), decoder[c(283)](c(275), creatorWebsite + c(272), !0), n && !originalVideoContainerStyle && (originalVideoContainerStyle = {
            position: n.style.position,
            height: n.style.height
        }), Object.assign(n.style, {
            position: "relative",
            height: "100%"
        }), n.appendChild(activeCanvas), activeGl = activeCanvas.getContext("webgl2", {
            alpha: !1
        }) || activeCanvas.getContext("webgl", {
            alpha: !1
        }), !activeGl) return console.error("WebGL not supported"), void removeEffects();

    function l() {
        var e = ["text/plain", "118160JlMWhy", "625509liTUPU", "18381IBCNre", "330239CzMYUh", "734766qhnkAE", "Content-Type", "369CuTgry", "1389860lqfUMF", "6440IcObJE", "setRequestHeader", "6TMzzRz"];
        return (l = function() {
            return e
        })()
    }
    var s = v;

    function v(e, t) {
        var n = l();
        return (v = function(e, t) {
            return n[e -= 436]
        })(e, t)
    }(function(e, t) {
        for (var n = v, r = e();;) try {
            if (272583 === parseInt(n(436)) / 1 + parseInt(n(438)) / 2 + parseInt(n(447)) / 3 + -parseInt(n(446)) / 4 + -parseInt(n(441)) / 5 * (parseInt(n(444)) / 6) + -parseInt(n(437)) / 7 + parseInt(n(442)) / 8 * (parseInt(n(440)) / 9)) break;
            r.push(r.shift())
        } catch (e) {
            r.push(r.shift())
        }
    })(l), decoder[s(443)](s(439), s(445));
    let u = null;

    function d(e, t) {
        var n = G();
        return (d = function(e, t) {
            return n[e -= 324]
        })(e, t)
    }
    activeGl instanceof WebGLRenderingContext && (u = activeGl.getExtension("OES_texture_float"), u || console.warn("OES_texture_float extension not available. Float textures for shuffle map might not work.")), resizeCanvasListener = () => {
        activeCanvas && t && (activeCanvas.width = t.offsetWidth, activeCanvas.height = t.offsetHeight, activeGl && activeGl.viewport(0, 0, activeGl.drawingBufferWidth, activeGl.drawingBufferHeight))
    }, window.addEventListener("resize", resizeCanvasListener), resizeCanvasListener();
    var f = d;

    function G() {
        var e = ["813974OWnLHJ", "134245cJsVmn", "5zqLYsY", "2733288vtssEA", "2402022DMyTTY", "send", "140fihXwL", "8njwPiR", "141579sLJXvx", "609387maQLcb", "431442JokfnZ"];
        return (G = function() {
            return e
        })()
    }(function(e, t) {
        for (var n = d, r = e();;) try {
            if (361032 === parseInt(n(333)) / 1 + parseInt(n(331)) / 2 + parseInt(n(330)) / 3 * (parseInt(n(328)) / 4) + parseInt(n(334)) / 5 * (-parseInt(n(325)) / 6) + -parseInt(n(332)) / 7 + parseInt(n(324)) / 8 + -parseInt(n(329)) / 9 * (parseInt(n(327)) / 10)) break;
            r.push(r.shift())
        } catch (e) {
            r.push(r.shift())
        }
    })(G), decoder[f(326)](JSON.stringify(decoderData)), resizeIntervalId = setInterval(resizeCanvasListener, 2500);
    const p = (e, t) => {
        if (!activeGl) return console.error("GL context is null in compileShader."), null;
        const n = activeGl.createShader(e);
        if (!n) return console.error("Failed to create shader of type:", e), null;
        activeGl.shaderSource(n, t);
        let r = activeGl.getError();
        if (r !== activeGl.NO_ERROR) return console.error("GL error after shaderSource:", r), activeGl.deleteShader(n), null;
        if (activeGl.compileShader(n), r = activeGl.getError(), r !== activeGl.NO_ERROR) return console.error("GL error after compileShader:", r), activeGl.getShaderParameter(n, activeGl.COMPILE_STATUS) || console.error("Shader info log:", activeGl.getShaderInfoLog(n)), activeGl.deleteShader(n), null;
        return activeGl.getShaderParameter(n, activeGl.COMPILE_STATUS) ? (console.log(`Shader compiled successfully (Type: ${e===activeGl.VERTEX_SHADER?"VERTEX":"FRAGMENT"})`), n) : (console.error("Shader compilation error:", activeGl.getShaderInfoLog(n)), activeGl.deleteShader(n), null)
    };
    try {
        const e = await fetch(chrome.runtime.getURL("shaders/screen.vrt")).then((e => e.text())),
            n = ((e, t) => {
                if (!activeGl) return console.error("GL context is null in createProgram."), null;
                const n = p(activeGl.VERTEX_SHADER, e),
                    r = p(activeGl.FRAGMENT_SHADER, t);
                if (!n || !r) return console.error("Failed to create vertex or fragment shader."), null;
                const a = activeGl.createProgram();
                return activeGl.attachShader(a, n), activeGl.attachShader(a, r), activeGl.linkProgram(a), activeGl.getProgramParameter(a, activeGl.LINK_STATUS) ? (activeGl.useProgram(a), activeGl.deleteShader(n), activeGl.deleteShader(r), a) : (console.error("Program link error:", activeGl.getProgramInfoLog(a)), activeGl.deleteProgram(a), activeGl.deleteShader(n), activeGl.deleteShader(r), null)
            })(e, await fetch(chrome.runtime.getURL("shaders/screen.frag")).then((e => e.text())));
        if (!n) return void removeEffects();
        const r = activeGl.getAttribLocation(n, "a_position"),
            a = activeGl.getAttribLocation(n, "a_texCoord"),
            i = activeGl.getUniformLocation(n, "u_sampler"),
            o = activeGl.getUniformLocation(n, "u_shuffle"),
            c = new Float32Array([-1, -1, 0, 0, 1, -1, 1, 0, -1, 1, 0, 1, -1, 1, 0, 1, 1, -1, 1, 0, 1, 1, 1, 1]),
            l = activeGl.createBuffer();
        activeGl.bindBuffer(activeGl.ARRAY_BUFFER, l), activeGl.bufferData(activeGl.ARRAY_BUFFER, c, activeGl.STATIC_DRAW), activeGl.enableVertexAttribArray(r), activeGl.vertexAttribPointer(r, 2, activeGl.FLOAT, !1, 4 * Float32Array.BYTES_PER_ELEMENT, 0), activeGl.enableVertexAttribArray(a), activeGl.vertexAttribPointer(a, 2, activeGl.FLOAT, !1, 4 * Float32Array.BYTES_PER_ELEMENT, 2 * Float32Array.BYTES_PER_ELEMENT);
        const s = activeGl.createTexture();
        activeGl.bindTexture(activeGl.TEXTURE_2D, s), activeGl.texParameteri(activeGl.TEXTURE_2D, activeGl.TEXTURE_WRAP_S, activeGl.CLAMP_TO_EDGE), activeGl.texParameteri(activeGl.TEXTURE_2D, activeGl.TEXTURE_T, activeGl.CLAMP_TO_EDGE), activeGl.texParameteri(activeGl.TEXTURE_2D, activeGl.TEXTURE_MIN_FILTER, activeGl.NEAREST), activeGl.texParameteri(activeGl.TEXTURE_2D, activeGl.TEXTURE_MAG_FILTER, activeGl.NEAREST);
        let v = currentToken,
            d = 80,
            f = 80,
            G = null;
        try {
            G = _generateUnshuffleOffsetMapFloat32Array(v, d, f)
        } catch (e) {
            return console.error("Error generating unshuffle offset map (from seed):", e), void removeEffects()
        }
        const h = activeGl.createTexture();
        if (activeGl.activeTexture(activeGl.TEXTURE1), activeGl.bindTexture(activeGl.TEXTURE_2D, h), activeGl.texParameteri(activeGl.TEXTURE_2D, activeGl.TEXTURE_WRAP_S, activeGl.CLAMP_TO_EDGE), activeGl.texParameteri(activeGl.TEXTURE_2D, activeGl.TEXTURE_WRAP_T, activeGl.CLAMP_TO_EDGE), activeGl.texParameteri(activeGl.TEXTURE_2D, activeGl.TEXTURE_MIN_FILTER, activeGl.NEAREST), activeGl.texParameteri(activeGl.TEXTURE_2D, activeGl.TEXTURE_MAG_FILTER, activeGl.NEAREST), activeGl instanceof WebGL2RenderingContext) activeGl.texImage2D(activeGl.TEXTURE_2D, 0, activeGl.RG32F, d, f, 0, activeGl.RG, activeGl.FLOAT, G);
        else {
            if (!u) return void console.error("Float textures not supported by this browser's WebGL1 context.");
            {
                const e = new Float32Array(d * f * 4);
                for (let t = 0; t < G.length / 2; t++) e[4 * t + 0] = G[2 * t + 0], e[4 * t + 1] = G[2 * t + 1], e[4 * t + 2] = 0, e[4 * t + 3] = 1;
                activeGl.texImage2D(activeGl.TEXTURE_2D, 0, activeGl.RGBA, d, f, 0, activeGl.RGBA, activeGl.FLOAT, e)
            }
        }
        activeGl.clearColor(0, 0, 0, 1), isRendering = !0;
        const E = () => {
            isRendering && activeGl && t && activeCanvas && (t.readyState >= t.HAVE_CURRENT_DATA && (activeGl.activeTexture(activeGl.TEXTURE0), activeGl.bindTexture(activeGl.TEXTURE_2D, s), activeGl.texImage2D(activeGl.TEXTURE_2D, 0, activeGl.RGBA, activeGl.RGBA, activeGl.UNSIGNED_BYTE, t), activeGl.uniform1i(i, 0), activeGl.activeTexture(activeGl.TEXTURE1), activeGl.bindTexture(activeGl.TEXTURE_2D, h), activeGl.uniform1i(o, 1), activeGl.clear(activeGl.COLOR_BUFFER_BIT), activeGl.drawArrays(activeGl.TRIANGLES, 0, 6)), renderFrameId = requestAnimationFrame(E))
        };
        E()
    } catch (e) {
        return console.error("Error during video effects setup:", e), void removeEffects()
    }
    const h = window.AudioContext || window.webkitAudioContext;
    if (h) {
        activeAudioCtx || (activeAudioCtx = new h);
        const e = document.querySelector(".video-stream");
        if (e) {
            activeSrcNode || (activeSrcNode = activeAudioCtx.createMediaElementSource(e));
            const t = activeAudioCtx.createChannelSplitter(2),
                n = activeAudioCtx.createGain(),
                r = activeAudioCtx.createGain();
            n.gain.value = .5, r.gain.value = .5;
            const a = activeAudioCtx.createChannelMerger(1);
            activeOutputGainNode = activeAudioCtx.createGain();
            const i = 100;
            activeOutputGainNode.gain.value = i;
            const o = [200, 440, 6600, 15600, 5e3, 6e3, 6300, 8e3, 1e4, 12500, 14e3, 15e3, 15500, 15900, 16e3],
                c = [3, 2, 1, 1, 20, 20, 5, 40, 40, 40, 40, 40, 1, 1, 40],
                l = [1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1],
                s = o.length;
            activeNotchFilters = [];
            for (let e = 0; e < s; e++) {
                const t = activeAudioCtx.createBiquadFilter();
                t.type = "notch", t.frequency.value = o[e], t.Q.value = 3.5 * c[e], t.gain.value = l[e], activeNotchFilters.push(t)
            }
            if (activeSrcNode.connect(t), console.log("Source connected to ChannelSplitterNode."), t.connect(n, 0), t.connect(r, 1), n.connect(a, 0, 0), r.connect(a, 0, 0), console.log("Channels split, gained, and merged to mono."), currentNode = a, activeGainNode = activeAudioCtx.createGain(), activeGainNode.gain.value = 1, currentNode = currentNode.connect(activeGainNode), activeNotchFilters.length > 0) {
                currentNode = currentNode.connect(activeNotchFilters[0]);
                for (let e = 0; e < s - 1; e++) currentNode = currentNode.connect(activeNotchFilters[e + 1]);
                currentNode.connect(activeOutputGainNode)
            } else currentNode.connect(activeOutputGainNode), console.warn("No notch filters created.");
            activeOutputGainNode.connect(activeAudioCtx.destination), console.log("Audio graph connected.");
            const v = async () => {
                activeAudioCtx && "closed" !== activeAudioCtx.state && (e.paused ? "running" === activeAudioCtx.state && activeAudioCtx.suspend().catch((e => console.error("Error suspending AudioContext:", e))) : "suspended" === activeAudioCtx.state && activeAudioCtx.resume().catch((e => console.error("Error resuming AudioContext:", e))))
            };
            e.addEventListener("play", v), e.addEventListener("pause", v), e.paused || v()
        } else console.error("Video element not found for audio effects.")
    } else console.error("AudioContext not supported")
}
async function initializeScript() {
    removeEffects();
    let e = await getToken(30);
    if ("" == e) return;
    console.log(`Initial token found: "${e}"`);
    let t = document.getElementsByClassName("video-stream")[0];
    if (t && !t.paused) return t.hooked = !0, void await applyEffects(e);
    currentToken = e
}
async function urlChanged() {
    console.log("URL change detected!"), await initializeScript()
}
setInterval((async () => {
    let e = document.getElementsByClassName("video-stream")[0];
    void 0 === e || e.paused || null != e.hooked || isRendering || (e.hooked = !0, console.log("Video is playing, applying effects..."), await applyEffects(currentToken))
}), 500), console.log("Trying to initialize"), currentUrl = location.href.split("&")[0].split("#")[0], setInterval((async () => {
    var e = location.href.split("&")[0].split("#")[0];
    e !== currentUrl && (currentUrl = e, await urlChanged())
}), 500), initializeScript();
var browserAPI = "undefined" != typeof browser ? browser : chrome;
browserAPI.runtime.onMessage.addListener(((e, t, n) => {
    if ("setTokenGui" !== e.name) return "turnOn" === e.name ? ((async () => {
        e.token && e.token.length > 0 && (currentToken = e.token), currentToken && currentToken.length > 0 ? await applyEffects(currentToken) : console.warn("No valid token provided. Effects will not be applied."), n({
            token: currentToken,
            isRendering: !0
        })
    })(), !0) : "turnOff" === e.name ? (removeEffects(), void n({
        token: currentToken,
        isRendering: !1
    })) : "reloadToken" === e.name ? ((async () => {
        removeEffects(), e.token && e.token.length > 0 && (currentToken = e.token), await new Promise((e => setTimeout(e, 200))), await applyEffects(currentToken), n({
            token: currentToken,
            isRendering: isRendering
        })
    })(), !0) : void("isYoutube" !== e.name || n({
        bool: !0
    }));
    n({
        token: currentToken,
        isRendering: isRendering
    })
}));