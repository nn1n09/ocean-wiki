(function() {
	// node_modules/@vue/shared/dist/shared.esm-bundler.js
	/**
	* @vue/shared v3.5.48
	* (c) 2018-present Yuxi (Evan) You and Vue contributors
	* @license MIT
	**/
	// @__NO_SIDE_EFFECTS__
	function makeMap(str) {
		const map = /* @__PURE__ */ Object.create(null);
		for (const key of str.split(",")) map[key] = 1;
		return (val) => val in map;
	}
	var EMPTY_OBJ = {};
	var EMPTY_ARR = [];
	var NOOP = () => {};
	var NO = () => false;
	var isOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && (key.charCodeAt(2) > 122 || key.charCodeAt(2) < 97);
	var isModelListener = (key) => key.startsWith("onUpdate:");
	var extend = Object.assign;
	var remove = (arr, el) => {
		const i = arr.indexOf(el);
		if (i > -1) arr.splice(i, 1);
	};
	var hasOwnProperty$1 = Object.prototype.hasOwnProperty;
	var hasOwn = (val, key) => hasOwnProperty$1.call(val, key);
	var isArray = Array.isArray;
	var isMap = (val) => toTypeString(val) === "[object Map]";
	var isSet = (val) => toTypeString(val) === "[object Set]";
	var isDate = (val) => toTypeString(val) === "[object Date]";
	var isFunction = (val) => typeof val === "function";
	var isString = (val) => typeof val === "string";
	var isSymbol = (val) => typeof val === "symbol";
	var isObject = (val) => val !== null && typeof val === "object";
	var isPromise = (val) => {
		return (isObject(val) || isFunction(val)) && isFunction(val.then) && isFunction(val.catch);
	};
	var objectToString = Object.prototype.toString;
	var toTypeString = (value) => objectToString.call(value);
	var toRawType = (value) => {
		return toTypeString(value).slice(8, -1);
	};
	var isPlainObject = (val) => toTypeString(val) === "[object Object]";
	var isIntegerKey = (key) => isString(key) && key !== "NaN" && key[0] !== "-" && "" + parseInt(key, 10) === key;
	var isReservedProp = /* @__PURE__ */ makeMap(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted");
	var STRING_CACHE_MAX_SIZE = 1e4;
	var cacheStringFunction = (fn) => {
		let cache = /* @__PURE__ */ Object.create(null);
		let size = 0;
		return ((str) => {
			const hit = cache[str];
			if (hit !== void 0) return hit;
			if (++size > STRING_CACHE_MAX_SIZE) {
				cache = /* @__PURE__ */ Object.create(null);
				size = 1;
			}
			return cache[str] = fn(str);
		});
	};
	var camelizeRE = /-\w/g;
	var camelize = /* @__PURE__ */ cacheStringFunction((str) => {
		return str.replace(camelizeRE, (c) => c.slice(1).toUpperCase());
	});
	var hyphenateRE = /\B([A-Z])/g;
	var hyphenate = /* @__PURE__ */ cacheStringFunction((str) => str.replace(hyphenateRE, "-$1").toLowerCase());
	var capitalize = /* @__PURE__ */ cacheStringFunction((str) => {
		return str.charAt(0).toUpperCase() + str.slice(1);
	});
	var toHandlerKey = /* @__PURE__ */ cacheStringFunction((str) => {
		return str ? `on${capitalize(str)}` : ``;
	});
	var hasChanged = (value, oldValue) => !Object.is(value, oldValue);
	var invokeArrayFns = (fns, ...arg) => {
		for (let i = 0; i < fns.length; i++) fns[i](...arg);
	};
	var def = (obj, key, value, writable = false) => {
		Object.defineProperty(obj, key, {
			configurable: true,
			enumerable: false,
			writable,
			value
		});
	};
	var looseToNumber = (val) => {
		const n = parseFloat(val);
		return isNaN(n) ? val : n;
	};
	var _globalThis;
	var getGlobalThis = () => {
		return _globalThis || (_globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
	};
	function normalizeStyle(value) {
		if (isArray(value)) {
			const res = {};
			for (let i = 0; i < value.length; i++) {
				const item = value[i];
				const normalized = isString(item) ? parseStringStyle(item) : normalizeStyle(item);
				if (normalized) for (const key in normalized) res[key] = normalized[key];
			}
			return res;
		} else if (isString(value) || isObject(value)) return value;
	}
	var listDelimiterRE = /;(?![^(]*\))/g;
	var propertyDelimiterRE = /:([^]+)/;
	var styleCommentRE = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
	function parseStringStyle(cssText) {
		const ret = {};
		cssText.replace(styleCommentRE, (match) => match.startsWith("/*") ? "" : match).split(listDelimiterRE).forEach((item) => {
			if (item) {
				const tmp = item.split(propertyDelimiterRE);
				tmp.length > 1 && (ret[tmp[0].trim()] = tmp[1].trim());
			}
		});
		return ret;
	}
	function normalizeClass(value) {
		let res = "";
		if (isString(value)) res = value;
		else if (isArray(value)) for (let i = 0; i < value.length; i++) {
			const normalized = normalizeClass(value[i]);
			if (normalized) res += normalized + " ";
		}
		else if (isObject(value)) {
			for (const name in value) if (value[name]) res += name + " ";
		}
		return res.trim();
	}
	function normalizeProps(props) {
		if (!props) return null;
		let { class: klass, style } = props;
		if (klass && !isString(klass)) props.class = normalizeClass(klass);
		if (style) props.style = normalizeStyle(style);
		return props;
	}
	var specialBooleanAttrs = `itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`;
	var isSpecialBooleanAttr = /* @__PURE__ */ makeMap(specialBooleanAttrs);
	specialBooleanAttrs + "";
	function includeBooleanAttr(value) {
		return !!value || value === "";
	}
	function looseCompareArrays(a, b, seen) {
		if (a.length !== b.length) return false;
		let equal = true;
		for (let i = 0; equal && i < a.length; i++) equal = looseEqual(a[i], b[i], seen);
		return equal;
	}
	function looseCompareCollections(a, b, seen) {
		if (a.size !== b.size) return false;
		const candidates = Array.from(b);
		const matched = new Uint8Array(candidates.length);
		for (const item of a) {
			let index = -1;
			for (let i = 0; i < candidates.length; i++) if (!matched[i] && looseEqual(item, candidates[i], seen)) {
				index = i;
				break;
			}
			if (index < 0) return false;
			matched[index] = 1;
		}
		return true;
	}
	function looseCompareObjects(a, b, seen) {
		let aValidType = isMap(a);
		let bValidType = isMap(b);
		if (aValidType || bValidType) return aValidType && bValidType ? looseCompareCollections(a, b, seen) : false;
		aValidType = isSet(a);
		bValidType = isSet(b);
		if (aValidType || bValidType) return aValidType && bValidType ? looseCompareCollections(a, b, seen) : false;
		if (Object.keys(a).length !== Object.keys(b).length) return false;
		for (const key in a) {
			const aHasKey = hasOwn(a, key);
			const bHasKey = hasOwn(b, key);
			if (aHasKey && !bHasKey || !aHasKey && bHasKey || !looseEqual(a[key], b[key], seen)) return false;
		}
		return toComparableString(a) === toComparableString(b);
	}
	function looseCompareNested(a, b, seen, compare) {
		if (!seen) seen = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
		const [seenA, seenB] = seen;
		if (seenA.has(a) || seenB.has(b)) return seenA.get(a) === b && seenB.get(b) === a;
		seenA.set(a, b);
		seenB.set(b, a);
		const equal = compare(a, b, seen);
		seenA.delete(a);
		seenB.delete(b);
		return equal;
	}
	function looseEqual(a, b, seen) {
		if (a === b) return true;
		let aValidType = isDate(a);
		let bValidType = isDate(b);
		if (aValidType || bValidType) return aValidType && bValidType ? a.getTime() === b.getTime() : false;
		aValidType = isSymbol(a);
		bValidType = isSymbol(b);
		if (aValidType || bValidType) return a === b;
		aValidType = isArray(a);
		bValidType = isArray(b);
		if (aValidType || bValidType) return aValidType && bValidType ? looseCompareNested(a, b, seen, looseCompareArrays) : false;
		aValidType = isObject(a);
		bValidType = isObject(b);
		if (aValidType || bValidType) {
			if (!aValidType || !bValidType) return false;
			return looseCompareNested(a, b, seen, looseCompareObjects);
		}
		return String(a) === String(b);
	}
	function looseIndexOf(arr, val) {
		return arr.findIndex((item) => looseEqual(item, val));
	}
	function toComparableString(value) {
		return Object.getPrototypeOf(value) === null && value[Symbol.toPrimitive] == null && typeof value.toString !== "function" && typeof value.valueOf !== "function" ? toTypeString(value) : String(value);
	}
	var isRef$1 = (val) => {
		return !!(val && val["__v_isRef"] === true);
	};
	var toDisplayString = (val) => {
		return isString(val) ? val : val == null ? "" : isArray(val) || isObject(val) && (val.toString === objectToString || !isFunction(val.toString)) ? isRef$1(val) ? toDisplayString(val.value) : JSON.stringify(val, replacer, 2) : String(val);
	};
	var replacer = (_key, val) => {
		if (isRef$1(val)) return replacer(_key, val.value);
		else if (isMap(val)) return { [`Map(${val.size})`]: [...val.entries()].reduce((entries, [key, val2], i) => {
			entries[stringifySymbol(key, i) + " =>"] = val2;
			return entries;
		}, {}) };
		else if (isSet(val)) return { [`Set(${val.size})`]: [...val.values()].map((v) => stringifySymbol(v)) };
		else if (isSymbol(val)) return stringifySymbol(val);
		else if (isObject(val) && !isArray(val) && !isPlainObject(val)) return String(val);
		return val;
	};
	var stringifySymbol = (v, i = "") => {
		var _a;
		return isSymbol(v) ? `Symbol(${(_a = v.description) != null ? _a : i})` : v;
	};
	// node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
	/**
	* @vue/reactivity v3.5.48
	* (c) 2018-present Yuxi (Evan) You and Vue contributors
	* @license MIT
	**/
	var activeEffectScope;
	var EffectScope = class {
		constructor(detached = false) {
			this.detached = detached;
			/**
			* @internal
			*/
			this._active = true;
			/**
			* @internal track `on` calls, allow `on` call multiple times
			*/
			this._on = 0;
			/**
			* @internal
			*/
			this.effects = [];
			/**
			* @internal
			*/
			this.cleanups = [];
			this._isPaused = false;
			this._warnOnRun = true;
			this.__v_skip = true;
			if (!detached && activeEffectScope) {
				if (activeEffectScope.active) {
					this.parent = activeEffectScope;
					this.index = (activeEffectScope.scopes || (activeEffectScope.scopes = [])).push(this) - 1;
				} else {
					this._active = false;
					this._warnOnRun = false;
				}
			}
		}
		get active() {
			return this._active;
		}
		pause() {
			if (this._active) {
				this._isPaused = true;
				let i, l;
				if (this.scopes) {
					const scopes = this.scopes.slice();
					for (i = 0, l = scopes.length; i < l; i++) scopes[i].pause();
				}
				for (i = 0, l = this.effects.length; i < l; i++) this.effects[i].pause();
			}
		}
		/**
		* Resumes the effect scope, including all child scopes and effects.
		*/
		resume() {
			if (this._active) {
				if (this._isPaused) {
					this._isPaused = false;
					let i, l;
					if (this.scopes) {
						const scopes = this.scopes.slice();
						for (i = 0, l = scopes.length; i < l; i++) scopes[i].resume();
					}
					const effects = this.effects.slice();
					for (i = 0, l = effects.length; i < l; i++) effects[i].resume();
				}
			}
		}
		run(fn) {
			if (this._active) {
				const currentEffectScope = activeEffectScope;
				try {
					activeEffectScope = this;
					return fn();
				} finally {
					activeEffectScope = currentEffectScope;
				}
			}
		}
		/**
		* This should only be called on non-detached scopes
		* @internal
		*/
		on() {
			if (++this._on === 1) {
				this.prevScope = activeEffectScope;
				activeEffectScope = this;
			}
		}
		/**
		* This should only be called on non-detached scopes
		* @internal
		*/
		off() {
			if (this._on > 0 && --this._on === 0) {
				if (activeEffectScope === this) activeEffectScope = this.prevScope;
				else {
					let current = activeEffectScope;
					while (current) {
						if (current.prevScope === this) {
							current.prevScope = this.prevScope;
							break;
						}
						current = current.prevScope;
					}
				}
				this.prevScope = void 0;
			}
		}
		stop(fromParent) {
			if (this._active) {
				this._active = false;
				let i, l;
				for (i = 0, l = this.effects.length; i < l; i++) this.effects[i].stop();
				this.effects.length = 0;
				for (i = 0, l = this.cleanups.length; i < l; i++) this.cleanups[i]();
				this.cleanups.length = 0;
				if (this.scopes) {
					const scopes = this.scopes.slice();
					for (i = 0, l = scopes.length; i < l; i++) scopes[i].stop(true);
					this.scopes.length = 0;
				}
				if (!this.detached && this.parent && !fromParent) {
					const last = this.parent.scopes.pop();
					if (last && last !== this) {
						this.parent.scopes[this.index] = last;
						last.index = this.index;
					}
				}
				this.parent = void 0;
			}
		}
	};
	function getCurrentScope() {
		return activeEffectScope;
	}
	function onScopeDispose(fn, failSilently = false) {
		if (activeEffectScope) {
			if (activeEffectScope.active) activeEffectScope.cleanups.push(fn);
			else fn();
		}
	}
	var activeSub;
	var pausedQueueEffects = /* @__PURE__ */ new WeakSet();
	var ReactiveEffect = class {
		constructor(fn) {
			this.fn = fn;
			/**
			* @internal
			*/
			this.deps = void 0;
			/**
			* @internal
			*/
			this.depsTail = void 0;
			/**
			* @internal
			*/
			this.flags = 5;
			/**
			* @internal
			*/
			this.next = void 0;
			/**
			* @internal
			*/
			this.cleanup = void 0;
			this.scheduler = void 0;
			if (activeEffectScope) {
				if (activeEffectScope.active) activeEffectScope.effects.push(this);
				else this.flags &= -2;
			}
		}
		pause() {
			this.flags |= 64;
		}
		resume() {
			if (this.flags & 64) {
				this.flags &= -65;
				if (pausedQueueEffects.has(this)) {
					pausedQueueEffects.delete(this);
					this.trigger();
				}
			}
		}
		/**
		* @internal
		*/
		notify() {
			if (this.flags & 2 && !(this.flags & 32)) return;
			if (!(this.flags & 8)) batch(this);
		}
		run() {
			if (!(this.flags & 1)) return this.fn();
			this.flags |= 2;
			cleanupEffect(this);
			prepareDeps(this);
			const prevEffect = activeSub;
			const prevShouldTrack = shouldTrack;
			activeSub = this;
			shouldTrack = true;
			try {
				return this.fn();
			} finally {
				cleanupDeps(this);
				activeSub = prevEffect;
				shouldTrack = prevShouldTrack;
				this.flags &= -3;
			}
		}
		stop() {
			if (this.flags & 1) {
				for (let link = this.deps; link; link = link.nextDep) removeSub(link);
				this.deps = this.depsTail = void 0;
				cleanupEffect(this);
				this.onStop && this.onStop();
				this.flags &= -2;
			}
		}
		trigger() {
			if (this.flags & 64) pausedQueueEffects.add(this);
			else if (this.scheduler) this.scheduler();
			else this.runIfDirty();
		}
		/**
		* @internal
		*/
		runIfDirty() {
			if (isDirty(this)) this.run();
		}
		get dirty() {
			return isDirty(this);
		}
	};
	var batchDepth = 0;
	var batchedSub;
	var batchedComputed;
	function batch(sub, isComputed = false) {
		sub.flags |= 8;
		if (isComputed) {
			sub.next = batchedComputed;
			batchedComputed = sub;
			return;
		}
		sub.next = batchedSub;
		batchedSub = sub;
	}
	function startBatch() {
		batchDepth++;
	}
	function endBatch() {
		if (--batchDepth > 0) return;
		if (batchedComputed) {
			let e = batchedComputed;
			batchedComputed = void 0;
			while (e) {
				const next = e.next;
				e.next = void 0;
				e.flags &= -9;
				e = next;
			}
		}
		let error;
		while (batchedSub) {
			let e = batchedSub;
			batchedSub = void 0;
			while (e) {
				const next = e.next;
				e.next = void 0;
				e.flags &= -9;
				if (e.flags & 1) try {
					e.trigger();
				} catch (err) {
					if (!error) error = err;
				}
				e = next;
			}
		}
		if (error) throw error;
	}
	function prepareDeps(sub) {
		for (let link = sub.deps; link; link = link.nextDep) {
			link.version = -1;
			link.prevActiveLink = link.dep.activeLink;
			link.dep.activeLink = link;
		}
	}
	function cleanupDeps(sub) {
		let head;
		let tail = sub.depsTail;
		let link = tail;
		while (link) {
			const prev = link.prevDep;
			if (link.version === -1) {
				if (link === tail) tail = prev;
				removeSub(link);
				removeDep(link);
			} else head = link;
			link.dep.activeLink = link.prevActiveLink;
			link.prevActiveLink = void 0;
			link = prev;
		}
		sub.deps = head;
		sub.depsTail = tail;
	}
	function isDirty(sub) {
		for (let link = sub.deps; link; link = link.nextDep) if (link.dep.version !== link.version || link.dep.computed && (refreshComputed(link.dep.computed) || link.dep.version !== link.version)) return true;
		if (sub._dirty) return true;
		return false;
	}
	function refreshComputed(computed) {
		if (computed.flags & 4 && !(computed.flags & 16)) return;
		computed.flags &= -17;
		if (computed.globalVersion === globalVersion) return;
		computed.globalVersion = globalVersion;
		if (!computed.isSSR && computed.flags & 128 && (!computed.deps && !computed._dirty || !isDirty(computed))) return;
		computed.flags |= 2;
		const dep = computed.dep;
		const prevSub = activeSub;
		const prevShouldTrack = shouldTrack;
		activeSub = computed;
		shouldTrack = true;
		try {
			prepareDeps(computed);
			const value = computed.fn(computed._value);
			if (dep.version === 0 || hasChanged(value, computed._value)) {
				computed.flags |= 128;
				computed._value = value;
				dep.version++;
			}
		} catch (err) {
			dep.version++;
			throw err;
		} finally {
			activeSub = prevSub;
			shouldTrack = prevShouldTrack;
			cleanupDeps(computed);
			computed.flags &= -3;
		}
	}
	function removeSub(link, soft = false) {
		const { dep, prevSub, nextSub } = link;
		if (prevSub) {
			prevSub.nextSub = nextSub;
			link.prevSub = void 0;
		}
		if (nextSub) {
			nextSub.prevSub = prevSub;
			link.nextSub = void 0;
		}
		if (dep.subs === link) {
			dep.subs = prevSub;
			if (!prevSub && dep.computed) {
				dep.computed.flags &= -5;
				for (let l = dep.computed.deps; l; l = l.nextDep) removeSub(l, true);
			}
		}
		if (!soft && !--dep.sc && dep.map) dep.map.delete(dep.key);
	}
	function removeDep(link) {
		const { prevDep, nextDep } = link;
		if (prevDep) {
			prevDep.nextDep = nextDep;
			link.prevDep = void 0;
		}
		if (nextDep) {
			nextDep.prevDep = prevDep;
			link.nextDep = void 0;
		}
	}
	var shouldTrack = true;
	var trackStack = [];
	function pauseTracking() {
		trackStack.push(shouldTrack);
		shouldTrack = false;
	}
	function resetTracking() {
		const last = trackStack.pop();
		shouldTrack = last === void 0 ? true : last;
	}
	function cleanupEffect(e) {
		const { cleanup } = e;
		e.cleanup = void 0;
		if (cleanup) {
			const prevSub = activeSub;
			activeSub = void 0;
			try {
				cleanup();
			} finally {
				activeSub = prevSub;
			}
		}
	}
	var globalVersion = 0;
	var Link = class {
		constructor(sub, dep) {
			this.sub = sub;
			this.dep = dep;
			this.version = dep.version;
			this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
		}
	};
	var Dep = class {
		constructor(computed) {
			this.computed = computed;
			this.version = 0;
			/**
			* Link between this dep and the current active effect
			*/
			this.activeLink = void 0;
			/**
			* Doubly linked list representing the subscribing effects (tail)
			*/
			this.subs = void 0;
			/**
			* For object property deps cleanup
			*/
			this.map = void 0;
			this.key = void 0;
			/**
			* Subscriber counter
			*/
			this.sc = 0;
			/**
			* @internal
			*/
			this.__v_skip = true;
		}
		track(debugInfo) {
			if (!activeSub || !shouldTrack || activeSub === this.computed) return;
			let link = this.activeLink;
			if (link === void 0 || link.sub !== activeSub) {
				link = this.activeLink = new Link(activeSub, this);
				if (!activeSub.deps) activeSub.deps = activeSub.depsTail = link;
				else {
					link.prevDep = activeSub.depsTail;
					activeSub.depsTail.nextDep = link;
					activeSub.depsTail = link;
				}
				addSub(link);
			} else if (link.version === -1) {
				link.version = this.version;
				if (link.nextDep) {
					const next = link.nextDep;
					next.prevDep = link.prevDep;
					if (link.prevDep) link.prevDep.nextDep = next;
					link.prevDep = activeSub.depsTail;
					link.nextDep = void 0;
					activeSub.depsTail.nextDep = link;
					activeSub.depsTail = link;
					if (activeSub.deps === link) activeSub.deps = next;
				}
			}
			return link;
		}
		trigger(debugInfo) {
			this.version++;
			globalVersion++;
			this.notify(debugInfo);
		}
		notify(debugInfo) {
			startBatch();
			try {
				for (let link = this.subs; link; link = link.prevSub) if (link.sub.notify()) link.sub.dep.notify();
			} finally {
				endBatch();
			}
		}
	};
	function addSub(link) {
		link.dep.sc++;
		if (link.sub.flags & 4) {
			const computed = link.dep.computed;
			if (computed && !link.dep.subs) {
				computed.flags |= 20;
				for (let l = computed.deps; l; l = l.nextDep) addSub(l);
			}
			const currentTail = link.dep.subs;
			if (currentTail !== link) {
				link.prevSub = currentTail;
				if (currentTail) currentTail.nextSub = link;
			}
			link.dep.subs = link;
		}
	}
	var targetMap = /* @__PURE__ */ new WeakMap();
	var ITERATE_KEY = /* @__PURE__ */ Symbol("");
	var MAP_KEY_ITERATE_KEY = /* @__PURE__ */ Symbol("");
	var ARRAY_ITERATE_KEY = /* @__PURE__ */ Symbol("");
	function track(target, type, key) {
		if (shouldTrack && activeSub) {
			let depsMap = targetMap.get(target);
			if (!depsMap) targetMap.set(target, depsMap = /* @__PURE__ */ new Map());
			let dep = depsMap.get(key);
			if (!dep) {
				depsMap.set(key, dep = new Dep());
				dep.map = depsMap;
				dep.key = key;
			}
			dep.track();
		}
	}
	function trigger(target, type, key, newValue, oldValue, oldTarget) {
		const depsMap = targetMap.get(target);
		if (!depsMap) {
			globalVersion++;
			return;
		}
		const run = (dep) => {
			if (dep) dep.trigger();
		};
		startBatch();
		if (type === "clear") depsMap.forEach(run);
		else {
			const targetIsArray = isArray(target);
			const isArrayIndex = targetIsArray && isIntegerKey(key);
			if (targetIsArray && key === "length") {
				const newLength = Number(newValue);
				depsMap.forEach((dep, key2) => {
					if (key2 === "length" || key2 === ARRAY_ITERATE_KEY || !isSymbol(key2) && key2 >= newLength) run(dep);
				});
			} else {
				if (key !== void 0 || depsMap.has(void 0)) run(depsMap.get(key));
				if (isArrayIndex) run(depsMap.get(ARRAY_ITERATE_KEY));
				switch (type) {
					case "add":
						if (!targetIsArray) {
							run(depsMap.get(ITERATE_KEY));
							if (isMap(target)) run(depsMap.get(MAP_KEY_ITERATE_KEY));
						} else if (isArrayIndex) run(depsMap.get("length"));
						break;
					case "delete":
						if (!targetIsArray) {
							run(depsMap.get(ITERATE_KEY));
							if (isMap(target)) run(depsMap.get(MAP_KEY_ITERATE_KEY));
						}
						break;
					case "set": if (isMap(target)) run(depsMap.get(ITERATE_KEY));
				}
			}
		}
		endBatch();
	}
	function reactiveReadArray(array) {
		const raw = /* @__PURE__ */ toRaw(array);
		if (raw === array) return raw;
		track(raw, "iterate", ARRAY_ITERATE_KEY);
		if (/* @__PURE__ */ isShallow(array)) return raw;
		if (!/* @__PURE__ */ isReadonly(array)) return raw.map(toReactive);
		return /* @__PURE__ */ isReactive(array) ? raw.map((item) => toReadonly(toReactive(item))) : raw.map(toReadonly);
	}
	function shallowReadArray(arr) {
		track(arr = /* @__PURE__ */ toRaw(arr), "iterate", ARRAY_ITERATE_KEY);
		return arr;
	}
	var toReadonlyReactive = (item) => toReadonly(toReactive(item));
	function getWrapper(target) {
		if (/* @__PURE__ */ isReadonly(target)) return /* @__PURE__ */ isReactive(target) ? toReadonlyReactive : toReadonly;
		return toReactive;
	}
	var arrayInstrumentations = {
		__proto__: null,
		[Symbol.iterator]() {
			return iterator(this, Symbol.iterator, getWrapper(this));
		},
		concat(...args) {
			return reactiveReadArray(this).concat(...args.map((x) => isArray(x) ? reactiveReadArray(x) : x));
		},
		entries() {
			const wrap = getWrapper(this);
			return iterator(this, "entries", (value) => {
				value[1] = wrap(value[1]);
				return value;
			});
		},
		every(fn, thisArg) {
			return apply(this, "every", fn, thisArg, void 0, arguments);
		},
		filter(fn, thisArg) {
			return apply(this, "filter", fn, thisArg, (v) => v.map(getWrapper(this)), arguments);
		},
		find(fn, thisArg) {
			return apply(this, "find", fn, thisArg, (item) => getWrapper(this)(item), arguments);
		},
		findIndex(fn, thisArg) {
			return apply(this, "findIndex", fn, thisArg, void 0, arguments);
		},
		findLast(fn, thisArg) {
			return apply(this, "findLast", fn, thisArg, (item) => getWrapper(this)(item), arguments);
		},
		findLastIndex(fn, thisArg) {
			return apply(this, "findLastIndex", fn, thisArg, void 0, arguments);
		},
		forEach(fn, thisArg) {
			return apply(this, "forEach", fn, thisArg, void 0, arguments);
		},
		includes(...args) {
			return searchProxy(this, "includes", args);
		},
		indexOf(...args) {
			return searchProxy(this, "indexOf", args);
		},
		join(separator) {
			return reactiveReadArray(this).join(separator);
		},
		lastIndexOf(...args) {
			return searchProxy(this, "lastIndexOf", args);
		},
		map(fn, thisArg) {
			return apply(this, "map", fn, thisArg, void 0, arguments);
		},
		pop() {
			return noTracking(this, "pop");
		},
		push(...args) {
			return noTracking(this, "push", args);
		},
		reduce(fn, ...args) {
			return reduce(this, "reduce", fn, args);
		},
		reduceRight(fn, ...args) {
			return reduce(this, "reduceRight", fn, args);
		},
		shift() {
			return noTracking(this, "shift");
		},
		some(fn, thisArg) {
			return apply(this, "some", fn, thisArg, void 0, arguments);
		},
		splice(...args) {
			return noTracking(this, "splice", args);
		},
		toReversed() {
			return reactiveReadArray(this).toReversed();
		},
		toSorted(comparer) {
			return reactiveReadArray(this).toSorted(comparer);
		},
		toSpliced(...args) {
			return reactiveReadArray(this).toSpliced(...args);
		},
		unshift(...args) {
			return noTracking(this, "unshift", args);
		},
		values() {
			return iterator(this, "values", getWrapper(this));
		}
	};
	function iterator(self, method, wrapValue) {
		const arr = shallowReadArray(self);
		const methodFn = arr[method];
		const iter = methodFn.call(arr);
		if (arr !== self && !/* @__PURE__ */ isShallow(self)) {
			if (iter[Symbol.toStringTag] === "Array Iterator") {
				const wrapped = Object.create(Object.getPrototypeOf(iter));
				wrapped.next = () => wrapResult(iter.next(), wrapValue);
				if (methodFn !== arrayProto[method]) Object.defineProperties(wrapped, {
					return: { get() {
						const fn = iter.return;
						return typeof fn === "function" ? fn.bind(iter) : fn;
					} },
					throw: { get() {
						const fn = iter.throw;
						return typeof fn === "function" ? fn.bind(iter) : fn;
					} }
				});
				return wrapped;
			}
			iter._next = iter.next;
			iter.next = () => wrapResult(iter._next(), wrapValue);
		}
		return iter;
	}
	function wrapResult(result, wrapValue) {
		if (!result.done) result.value = wrapValue(result.value);
		return result;
	}
	var arrayProto = Array.prototype;
	function apply(self, method, fn, thisArg, wrappedRetFn, args) {
		const arr = shallowReadArray(self);
		const needsWrap = arr !== self && !/* @__PURE__ */ isShallow(self);
		const methodFn = arr[method];
		if (methodFn !== arrayProto[method]) {
			const result2 = methodFn.apply(self, args);
			return needsWrap ? toReactive(result2) : result2;
		}
		let wrappedFn = fn;
		if (arr !== self) {
			if (needsWrap) {
				const wrap = getWrapper(self);
				wrappedFn = function(item, index) {
					return fn.call(this, wrap(item), index, self);
				};
			} else if (fn.length > 2) wrappedFn = function(item, index) {
				return fn.call(this, item, index, self);
			};
		}
		const result = methodFn.call(arr, wrappedFn, thisArg);
		return needsWrap && wrappedRetFn ? wrappedRetFn(result) : result;
	}
	function reduce(self, method, fn, args) {
		const arr = shallowReadArray(self);
		const needsWrap = arr !== self && !/* @__PURE__ */ isShallow(self);
		let wrappedFn = fn;
		let wrapInitialAccumulator = false;
		if (arr !== self) {
			if (needsWrap) {
				const wrap = getWrapper(self);
				wrapInitialAccumulator = args.length === 0;
				wrappedFn = function(acc, item, index) {
					if (wrapInitialAccumulator) {
						wrapInitialAccumulator = false;
						acc = wrap(acc);
					}
					return fn.call(this, acc, wrap(item), index, self);
				};
			} else if (fn.length > 3) wrappedFn = function(acc, item, index) {
				return fn.call(this, acc, item, index, self);
			};
		}
		const result = arr[method](wrappedFn, ...args);
		return wrapInitialAccumulator ? getWrapper(self)(result) : result;
	}
	function searchProxy(self, method, args) {
		const arr = /* @__PURE__ */ toRaw(self);
		track(arr, "iterate", ARRAY_ITERATE_KEY);
		const res = arr[method](...args);
		if ((res === -1 || res === false) && /* @__PURE__ */ isProxy(args[0])) {
			args[0] = /* @__PURE__ */ toRaw(args[0]);
			return arr[method](...args);
		}
		return res;
	}
	function noTracking(self, method, args = []) {
		pauseTracking();
		startBatch();
		const res = (/* @__PURE__ */ toRaw(self))[method].apply(self, args);
		endBatch();
		resetTracking();
		return res;
	}
	var isNonTrackableKeys = /* @__PURE__ */ makeMap(`__proto__,__v_isRef,__isVue`);
	var builtInSymbols = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((key) => key !== "arguments" && key !== "caller").map((key) => Symbol[key]).filter(isSymbol));
	function hasOwnProperty(key) {
		if (!isSymbol(key)) key = String(key);
		const obj = /* @__PURE__ */ toRaw(this);
		track(obj, "has", key);
		return obj.hasOwnProperty(key);
	}
	var BaseReactiveHandler = class {
		constructor(_isReadonly = false, _isShallow = false) {
			this._isReadonly = _isReadonly;
			this._isShallow = _isShallow;
		}
		get(target, key, receiver) {
			if (key === "__v_skip") return target["__v_skip"];
			const isReadonly2 = this._isReadonly, isShallow2 = this._isShallow;
			if (key === "__v_isReactive") return !isReadonly2;
			else if (key === "__v_isReadonly") return isReadonly2;
			else if (key === "__v_isShallow") return isShallow2;
			else if (key === "__v_raw") {
				if (receiver === (isReadonly2 ? isShallow2 ? shallowReadonlyMap : readonlyMap : isShallow2 ? shallowReactiveMap : reactiveMap).get(target) || Object.getPrototypeOf(target) === Object.getPrototypeOf(receiver)) return target;
				return;
			}
			const targetIsArray = isArray(target);
			if (!isReadonly2) {
				let fn;
				if (targetIsArray && (fn = arrayInstrumentations[key])) return fn;
				if (key === "hasOwnProperty") return hasOwnProperty;
			}
			const res = Reflect.get(target, key, /* @__PURE__ */ isRef(target) ? target : receiver);
			if (isSymbol(key) ? builtInSymbols.has(key) : isNonTrackableKeys(key)) return res;
			if (!isReadonly2) track(target, "get", key);
			if (isShallow2) return res;
			if (/* @__PURE__ */ isRef(res)) {
				const value = targetIsArray && isIntegerKey(key) ? res : res.value;
				return isReadonly2 && isObject(value) ? /* @__PURE__ */ readonly(value) : value;
			}
			if (isObject(res)) return isReadonly2 ? /* @__PURE__ */ readonly(res) : /* @__PURE__ */ reactive(res);
			return res;
		}
	};
	var MutableReactiveHandler = class extends BaseReactiveHandler {
		constructor(isShallow2 = false) {
			super(false, isShallow2);
		}
		set(target, key, value, receiver) {
			let oldValue = target[key];
			const isArrayWithIntegerKey = isArray(target) && isIntegerKey(key);
			if (!this._isShallow) {
				const isOldValueReadonly = /* @__PURE__ */ isReadonly(oldValue);
				if (!/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) {
					oldValue = /* @__PURE__ */ toRaw(oldValue);
					value = /* @__PURE__ */ toRaw(value);
				}
				if (!isArrayWithIntegerKey && /* @__PURE__ */ isRef(oldValue) && !/* @__PURE__ */ isRef(value)) {
					if (isOldValueReadonly) return true;
					else {
						oldValue.value = value;
						return true;
					}
				}
			}
			const hadKey = isArrayWithIntegerKey ? Number(key) < target.length : hasOwn(target, key);
			const result = Reflect.set(target, key, value, /* @__PURE__ */ isRef(target) ? target : receiver);
			if (target === /* @__PURE__ */ toRaw(receiver) && result) {
				if (!hadKey) trigger(target, "add", key, value);
				else if (hasChanged(value, oldValue)) trigger(target, "set", key, value, oldValue);
			}
			return result;
		}
		deleteProperty(target, key) {
			const hadKey = hasOwn(target, key);
			const oldValue = target[key];
			const result = Reflect.deleteProperty(target, key);
			if (result && hadKey) trigger(target, "delete", key, void 0, oldValue);
			return result;
		}
		has(target, key) {
			const result = Reflect.has(target, key);
			if (!isSymbol(key) || !builtInSymbols.has(key)) track(target, "has", key);
			return result;
		}
		ownKeys(target) {
			track(target, "iterate", isArray(target) ? "length" : ITERATE_KEY);
			return Reflect.ownKeys(target);
		}
	};
	var ReadonlyReactiveHandler = class extends BaseReactiveHandler {
		constructor(isShallow2 = false) {
			super(true, isShallow2);
		}
		set(target, key) {
			return true;
		}
		deleteProperty(target, key) {
			return true;
		}
	};
	var mutableHandlers = /* @__PURE__ */ new MutableReactiveHandler();
	var readonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler();
	var shallowReactiveHandlers = /* @__PURE__ */ new MutableReactiveHandler(true);
	var toShallow = (value) => value;
	var getProto = (v) => Reflect.getPrototypeOf(v);
	function createIterableMethod(method, isReadonly2, isShallow2) {
		return function(...args) {
			const target = this["__v_raw"];
			const rawTarget = /* @__PURE__ */ toRaw(target);
			const targetIsMap = isMap(rawTarget);
			const isPair = method === "entries" || method === Symbol.iterator && targetIsMap;
			const isKeyOnly = method === "keys" && targetIsMap;
			const innerIterator = target[method](...args);
			const wrap = isShallow2 ? toShallow : isReadonly2 ? toReadonly : toReactive;
			!isReadonly2 && track(rawTarget, "iterate", isKeyOnly ? MAP_KEY_ITERATE_KEY : ITERATE_KEY);
			return extend(Object.create(innerIterator), { next() {
				const { value, done } = innerIterator.next();
				return done ? {
					value,
					done
				} : {
					value: isPair ? [wrap(value[0]), wrap(value[1])] : wrap(value),
					done
				};
			} });
		};
	}
	function createReadonlyMethod(type) {
		return function(...args) {
			return type === "delete" ? false : type === "clear" ? void 0 : this;
		};
	}
	function createInstrumentations(readonly, shallow) {
		const instrumentations = {
			get(key) {
				const target = this["__v_raw"];
				const rawTarget = /* @__PURE__ */ toRaw(target);
				const rawKey = /* @__PURE__ */ toRaw(key);
				if (!readonly) {
					if (hasChanged(key, rawKey)) track(rawTarget, "get", key);
					track(rawTarget, "get", rawKey);
				}
				const { has } = getProto(rawTarget);
				const wrap = shallow ? toShallow : readonly ? toReadonly : toReactive;
				if (has.call(rawTarget, key)) return wrap(target.get(key));
				else if (has.call(rawTarget, rawKey)) return wrap(target.get(rawKey));
				else if (target !== rawTarget) target.get(key);
			},
			get size() {
				const target = this["__v_raw"];
				!readonly && track(/* @__PURE__ */ toRaw(target), "iterate", ITERATE_KEY);
				return target.size;
			},
			has(key) {
				const target = this["__v_raw"];
				const rawTarget = /* @__PURE__ */ toRaw(target);
				const rawKey = /* @__PURE__ */ toRaw(key);
				if (!readonly) {
					if (hasChanged(key, rawKey)) track(rawTarget, "has", key);
					track(rawTarget, "has", rawKey);
				}
				return key === rawKey ? target.has(key) : target.has(key) || target.has(rawKey);
			},
			forEach(callback, thisArg) {
				const observed = this;
				const target = observed["__v_raw"];
				const rawTarget = /* @__PURE__ */ toRaw(target);
				const wrap = shallow ? toShallow : readonly ? toReadonly : toReactive;
				!readonly && track(rawTarget, "iterate", ITERATE_KEY);
				return target.forEach((value, key) => {
					return callback.call(thisArg, wrap(value), wrap(key), observed);
				});
			}
		};
		extend(instrumentations, readonly ? {
			add: createReadonlyMethod("add"),
			set: createReadonlyMethod("set"),
			delete: createReadonlyMethod("delete"),
			clear: createReadonlyMethod("clear")
		} : {
			add(value) {
				const target = /* @__PURE__ */ toRaw(this);
				const proto = getProto(target);
				const rawValue = /* @__PURE__ */ toRaw(value);
				const valueToAdd = !shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value) ? rawValue : value;
				if (!(proto.has.call(target, valueToAdd) || hasChanged(value, valueToAdd) && proto.has.call(target, value) || hasChanged(rawValue, valueToAdd) && proto.has.call(target, rawValue))) {
					target.add(valueToAdd);
					trigger(target, "add", valueToAdd, valueToAdd);
				}
				return this;
			},
			set(key, value) {
				if (!shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) value = /* @__PURE__ */ toRaw(value);
				const target = /* @__PURE__ */ toRaw(this);
				const { has, get } = getProto(target);
				let hadKey = has.call(target, key);
				if (!hadKey) {
					key = /* @__PURE__ */ toRaw(key);
					hadKey = has.call(target, key);
				}
				const oldValue = get.call(target, key);
				target.set(key, value);
				if (!hadKey) trigger(target, "add", key, value);
				else if (hasChanged(value, oldValue)) trigger(target, "set", key, value, oldValue);
				return this;
			},
			delete(key) {
				const target = /* @__PURE__ */ toRaw(this);
				const { has, get } = getProto(target);
				let hadKey = has.call(target, key);
				if (!hadKey) {
					key = /* @__PURE__ */ toRaw(key);
					hadKey = has.call(target, key);
				}
				const oldValue = get ? get.call(target, key) : void 0;
				const result = target.delete(key);
				if (hadKey) trigger(target, "delete", key, void 0, oldValue);
				return result;
			},
			clear() {
				const target = /* @__PURE__ */ toRaw(this);
				const hadItems = target.size !== 0;
				const oldTarget = void 0;
				const result = target.clear();
				if (hadItems) trigger(target, "clear", void 0, void 0, oldTarget);
				return result;
			}
		});
		[
			"keys",
			"values",
			"entries",
			Symbol.iterator
		].forEach((method) => {
			instrumentations[method] = createIterableMethod(method, readonly, shallow);
		});
		return instrumentations;
	}
	function createInstrumentationGetter(isReadonly2, shallow) {
		const instrumentations = createInstrumentations(isReadonly2, shallow);
		return (target, key, receiver) => {
			if (key === "__v_isReactive") return !isReadonly2;
			else if (key === "__v_isReadonly") return isReadonly2;
			else if (key === "__v_isShallow") return shallow;
			else if (key === "__v_raw") return target;
			return Reflect.get(hasOwn(instrumentations, key) && key in target ? instrumentations : target, key, receiver);
		};
	}
	var mutableCollectionHandlers = { get: /* @__PURE__ */ createInstrumentationGetter(false, false) };
	var shallowCollectionHandlers = { get: /* @__PURE__ */ createInstrumentationGetter(false, true) };
	var readonlyCollectionHandlers = { get: /* @__PURE__ */ createInstrumentationGetter(true, false) };
	var reactiveMap = /* @__PURE__ */ new WeakMap();
	var shallowReactiveMap = /* @__PURE__ */ new WeakMap();
	var readonlyMap = /* @__PURE__ */ new WeakMap();
	var shallowReadonlyMap = /* @__PURE__ */ new WeakMap();
	function targetTypeMap(rawType) {
		switch (rawType) {
			case "Object":
			case "Array": return 1;
			case "Map":
			case "Set":
			case "WeakMap":
			case "WeakSet": return 2;
			default: return 0;
		}
	}
	// @__NO_SIDE_EFFECTS__
	function reactive(target) {
		if (/* @__PURE__ */ isReadonly(target)) return target;
		return createReactiveObject(target, false, mutableHandlers, mutableCollectionHandlers, reactiveMap);
	}
	// @__NO_SIDE_EFFECTS__
	function shallowReactive(target) {
		return createReactiveObject(target, false, shallowReactiveHandlers, shallowCollectionHandlers, shallowReactiveMap);
	}
	// @__NO_SIDE_EFFECTS__
	function readonly(target) {
		return createReactiveObject(target, true, readonlyHandlers, readonlyCollectionHandlers, readonlyMap);
	}
	function createReactiveObject(target, isReadonly2, baseHandlers, collectionHandlers, proxyMap) {
		if (!isObject(target)) return target;
		if (target["__v_raw"] && !(isReadonly2 && target["__v_isReactive"])) return target;
		if (target["__v_skip"] || !Object.isExtensible(target)) return target;
		const existingProxy = proxyMap.get(target);
		if (existingProxy) return existingProxy;
		const targetType = targetTypeMap(toRawType(target));
		if (targetType === 0) return target;
		const proxy = new Proxy(target, targetType === 2 ? collectionHandlers : baseHandlers);
		proxyMap.set(target, proxy);
		return proxy;
	}
	// @__NO_SIDE_EFFECTS__
	function isReactive(value) {
		if (/* @__PURE__ */ isReadonly(value)) return /* @__PURE__ */ isReactive(value["__v_raw"]);
		return !!(value && value["__v_isReactive"]);
	}
	// @__NO_SIDE_EFFECTS__
	function isReadonly(value) {
		return !!(value && value["__v_isReadonly"]);
	}
	// @__NO_SIDE_EFFECTS__
	function isShallow(value) {
		return !!(value && value["__v_isShallow"]);
	}
	// @__NO_SIDE_EFFECTS__
	function isProxy(value) {
		return value ? !!value["__v_raw"] : false;
	}
	// @__NO_SIDE_EFFECTS__
	function toRaw(observed) {
		const raw = observed && observed["__v_raw"];
		return raw ? /* @__PURE__ */ toRaw(raw) : observed;
	}
	function markRaw(value) {
		if (!hasOwn(value, "__v_skip") && Object.isExtensible(value)) def(value, "__v_skip", true);
		return value;
	}
	var toReactive = (value) => isObject(value) ? /* @__PURE__ */ reactive(value) : value;
	var toReadonly = (value) => isObject(value) ? /* @__PURE__ */ readonly(value) : value;
	// @__NO_SIDE_EFFECTS__
	function isRef(r) {
		return r ? r["__v_isRef"] === true : false;
	}
	// @__NO_SIDE_EFFECTS__
	function ref(value) {
		return createRef(value, false);
	}
	function createRef(rawValue, shallow) {
		if (/* @__PURE__ */ isRef(rawValue)) return rawValue;
		return new RefImpl(rawValue, shallow);
	}
	var RefImpl = class {
		constructor(value, isShallow2) {
			this.dep = new Dep();
			this["__v_isRef"] = true;
			this["__v_isShallow"] = false;
			this._rawValue = isShallow2 ? value : /* @__PURE__ */ toRaw(value);
			this._value = isShallow2 ? value : toReactive(value);
			this["__v_isShallow"] = isShallow2;
		}
		get value() {
			this.dep.track();
			return this._value;
		}
		set value(newValue) {
			const oldValue = this._rawValue;
			const useDirectValue = this["__v_isShallow"] || /* @__PURE__ */ isShallow(newValue) || /* @__PURE__ */ isReadonly(newValue);
			newValue = useDirectValue ? newValue : /* @__PURE__ */ toRaw(newValue);
			if (hasChanged(newValue, oldValue)) {
				this._rawValue = newValue;
				this._value = useDirectValue ? newValue : toReactive(newValue);
				this.dep.trigger();
			}
		}
	};
	function unref(ref2) {
		return /* @__PURE__ */ isRef(ref2) ? ref2.value : ref2;
	}
	var shallowUnwrapHandlers = {
		get: (target, key, receiver) => key === "__v_raw" ? target : unref(Reflect.get(target, key, receiver)),
		set: (target, key, value, receiver) => {
			const oldValue = target[key];
			if (/* @__PURE__ */ isRef(oldValue) && !/* @__PURE__ */ isRef(value)) {
				oldValue.value = value;
				return true;
			} else return Reflect.set(target, key, value, receiver);
		}
	};
	function proxyRefs(objectWithRefs) {
		return /* @__PURE__ */ isReactive(objectWithRefs) ? objectWithRefs : new Proxy(objectWithRefs, shallowUnwrapHandlers);
	}
	var ComputedRefImpl = class {
		constructor(fn, setter, isSSR) {
			this.fn = fn;
			this.setter = setter;
			/**
			* @internal
			*/
			this._value = void 0;
			/**
			* @internal
			*/
			this.dep = new Dep(this);
			/**
			* @internal
			*/
			this.__v_isRef = true;
			/**
			* @internal
			*/
			this.deps = void 0;
			/**
			* @internal
			*/
			this.depsTail = void 0;
			/**
			* @internal
			*/
			this.flags = 16;
			/**
			* @internal
			*/
			this.globalVersion = globalVersion - 1;
			/**
			* @internal
			*/
			this.next = void 0;
			this.effect = this;
			this["__v_isReadonly"] = !setter;
			this.isSSR = isSSR;
		}
		/**
		* @internal
		*/
		notify() {
			this.flags |= 16;
			if (!(this.flags & 8) && activeSub !== this) {
				batch(this, true);
				return true;
			}
		}
		get value() {
			const link = this.dep.track();
			refreshComputed(this);
			if (link) link.version = this.dep.version;
			return this._value;
		}
		set value(newValue) {
			if (this.setter) this.setter(newValue);
		}
	};
	// @__NO_SIDE_EFFECTS__
	function computed$1(getterOrOptions, debugOptions, isSSR = false) {
		let getter;
		let setter;
		if (isFunction(getterOrOptions)) getter = getterOrOptions;
		else {
			getter = getterOrOptions.get;
			setter = getterOrOptions.set;
		}
		return new ComputedRefImpl(getter, setter, isSSR);
	}
	var INITIAL_WATCHER_VALUE = {};
	var cleanupMap = /* @__PURE__ */ new WeakMap();
	var activeWatcher = void 0;
	function onWatcherCleanup(cleanupFn, failSilently = false, owner = activeWatcher) {
		if (owner) {
			let cleanups = cleanupMap.get(owner);
			if (!cleanups) cleanupMap.set(owner, cleanups = []);
			cleanups.push(cleanupFn);
		}
	}
	function watch$1(source, cb, options = EMPTY_OBJ) {
		const { immediate, deep, once, scheduler, augmentJob, call, onStop } = options;
		const reactiveGetter = (source2) => {
			if (deep) return source2;
			if (/* @__PURE__ */ isShallow(source2) || deep === false || deep === 0) return traverse(source2, 1);
			return traverse(source2);
		};
		let effect;
		let getter;
		let cleanup;
		let boundCleanup;
		let forceTrigger = false;
		let isMultiSource = false;
		if (/* @__PURE__ */ isRef(source)) {
			getter = () => source.value;
			forceTrigger = /* @__PURE__ */ isShallow(source);
		} else if (/* @__PURE__ */ isReactive(source)) {
			getter = () => reactiveGetter(source);
			forceTrigger = true;
		} else if (isArray(source)) {
			isMultiSource = true;
			forceTrigger = source.some((s) => /* @__PURE__ */ isReactive(s) || /* @__PURE__ */ isShallow(s));
			getter = () => source.map((s) => {
				if (/* @__PURE__ */ isRef(s)) return s.value;
				else if (/* @__PURE__ */ isReactive(s)) return reactiveGetter(s);
				else if (isFunction(s)) return call ? call(s, 2) : s();
			});
		} else if (isFunction(source)) {
			if (cb) getter = call ? () => call(source, 2) : source;
			else getter = () => {
				if (cleanup) {
					pauseTracking();
					try {
						cleanup();
					} finally {
						resetTracking();
					}
				}
				const currentEffect = activeWatcher;
				activeWatcher = effect;
				try {
					return call ? call(source, 3, [boundCleanup]) : source(boundCleanup);
				} finally {
					activeWatcher = currentEffect;
				}
			};
		} else getter = NOOP;
		if (cb && deep) {
			const baseGetter = getter;
			const depth = deep === true ? 1e400 : deep;
			getter = () => traverse(baseGetter(), isMultiSource ? depth + 1 : depth);
		}
		const scope = getCurrentScope();
		const watchHandle = () => {
			effect.stop();
			if (scope && scope.active) remove(scope.effects, effect);
		};
		let onceCallbackInvoked = false;
		if (once && cb) {
			const _cb = cb;
			cb = (...args) => {
				onceCallbackInvoked = true;
				try {
					return _cb(...args);
				} finally {
					watchHandle();
				}
			};
		}
		let oldValue = isMultiSource ? new Array(source.length).fill(INITIAL_WATCHER_VALUE) : INITIAL_WATCHER_VALUE;
		const job = (immediateFirstRun) => {
			if (onceCallbackInvoked || !(effect.flags & 1) || !effect.dirty && !immediateFirstRun) return;
			if (cb) {
				const newValue = effect.run();
				if (immediateFirstRun || deep || forceTrigger || (isMultiSource ? newValue.some((v, i) => hasChanged(v, oldValue[i])) : hasChanged(newValue, oldValue))) {
					const currentWatcher = activeWatcher;
					pauseTracking();
					try {
						if (cleanup) cleanup();
						activeWatcher = effect;
						const args = [
							newValue,
							oldValue === INITIAL_WATCHER_VALUE ? void 0 : isMultiSource && oldValue[0] === INITIAL_WATCHER_VALUE ? [] : oldValue,
							boundCleanup
						];
						oldValue = newValue;
						call ? call(cb, 3, args) : cb(...args);
					} finally {
						activeWatcher = currentWatcher;
						resetTracking();
					}
				}
			} else effect.run();
		};
		if (augmentJob) augmentJob(job);
		effect = new ReactiveEffect(getter);
		effect.scheduler = scheduler ? () => scheduler(job, false) : job;
		boundCleanup = (fn) => onWatcherCleanup(fn, false, effect);
		cleanup = effect.onStop = () => {
			const cleanups = cleanupMap.get(effect);
			if (cleanups) {
				if (call) call(cleanups, 4);
				else for (const cleanup2 of cleanups) cleanup2();
				cleanupMap.delete(effect);
			}
		};
		if (onStop) effect.onStop = () => {
			cleanup();
			onStop();
		};
		if (cb) {
			if (immediate) job(true);
			else oldValue = effect.run();
		} else if (scheduler) scheduler(job.bind(null, true), true);
		else effect.run();
		watchHandle.pause = effect.pause.bind(effect);
		watchHandle.resume = effect.resume.bind(effect);
		watchHandle.stop = watchHandle;
		return watchHandle;
	}
	function traverse(value, depth = 1e400, seen) {
		if (depth <= 0 || !isObject(value) || value["__v_skip"]) return value;
		seen = seen || /* @__PURE__ */ new Map();
		if ((seen.get(value) || 0) >= depth) return value;
		seen.set(value, depth);
		depth--;
		if (/* @__PURE__ */ isRef(value)) traverse(value.value, depth, seen);
		else if (isArray(value)) {
			if (/* @__PURE__ */ isReactive(value) && !/* @__PURE__ */ isReadonly(value) && !/* @__PURE__ */ isShallow(value)) {
				const raw = /* @__PURE__ */ toRaw(value);
				track(raw, "iterate", ARRAY_ITERATE_KEY);
				for (let i = 0; i < raw.length; i++) {
					const item = raw[i];
					traverse(/* @__PURE__ */ isRef(item) ? item : toReactive(item), depth, seen);
				}
			} else for (let i = 0; i < value.length; i++) traverse(value[i], depth, seen);
		} else if (isSet(value) || isMap(value)) value.forEach((v) => {
			traverse(v, depth, seen);
		});
		else if (isPlainObject(value)) {
			for (const key in value) traverse(value[key], depth, seen);
			const raw = /* @__PURE__ */ toRaw(value);
			for (const key of Object.getOwnPropertySymbols(raw)) if (Object.prototype.propertyIsEnumerable.call(raw, key)) traverse(value[key], depth, seen);
		}
		return value;
	}
	// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
	/**
	* @vue/runtime-core v3.5.48
	* (c) 2018-present Yuxi (Evan) You and Vue contributors
	* @license MIT
	**/
	function callWithErrorHandling(fn, instance, type, args) {
		try {
			return args ? fn(...args) : fn();
		} catch (err) {
			handleError(err, instance, type);
		}
	}
	function callWithAsyncErrorHandling(fn, instance, type, args) {
		if (isFunction(fn)) {
			const res = callWithErrorHandling(fn, instance, type, args);
			if (res && isPromise(res)) res.catch((err) => {
				handleError(err, instance, type, void 0, true);
			});
			return res;
		}
		if (isArray(fn)) {
			const values = [];
			for (let i = 0; i < fn.length; i++) values.push(callWithAsyncErrorHandling(fn[i], instance, type, args));
			return values;
		}
	}
	function handleError(err, instance, type, throwInDev = true, isAsyncError = false) {
		const contextVNode = instance ? instance.vnode : null;
		const { errorHandler, throwUnhandledErrorInProduction } = instance && instance.appContext.config || EMPTY_OBJ;
		if (instance) {
			let cur = instance.parent;
			const exposedInstance = instance.proxy;
			const errorInfo = `https://vuejs.org/error-reference/#runtime-${type}`;
			while (cur) {
				const errorCapturedHooks = cur.ec;
				if (errorCapturedHooks && !cur.isUnmounted && (!isAsyncError || cur.scope.active)) {
					for (let i = 0; i < errorCapturedHooks.length; i++) if (errorCapturedHooks[i](err, exposedInstance, errorInfo) === false) return;
				}
				cur = cur.parent;
			}
			if (errorHandler) {
				pauseTracking();
				callWithErrorHandling(errorHandler, null, 10, [
					err,
					exposedInstance,
					errorInfo
				]);
				resetTracking();
				return;
			}
		}
		logError(err, type, contextVNode, throwInDev, throwUnhandledErrorInProduction);
	}
	function logError(err, type, contextVNode, throwInDev = true, throwInProd = false) {
		if (throwInProd) throw err;
		else console.error(err);
	}
	var queue = [];
	var flushIndex = -1;
	var pendingPostFlushCbs = [];
	var activePostFlushCbs = null;
	var postFlushIndex = 0;
	var resolvedPromise = /* @__PURE__ */ Promise.resolve();
	var currentFlushPromise = null;
	function nextTick(fn) {
		const p = currentFlushPromise || resolvedPromise;
		return fn ? p.then(this ? fn.bind(this) : fn) : p;
	}
	function findInsertionIndex(id) {
		let start = flushIndex + 1;
		let end = queue.length;
		while (start < end) {
			const middle = start + end >>> 1;
			const middleJob = queue[middle];
			const middleJobId = getId(middleJob);
			if (middleJobId < id || middleJobId === id && middleJob.flags & 2) start = middle + 1;
			else end = middle;
		}
		return start;
	}
	function queueJob(job) {
		if (!(job.flags & 1)) {
			const jobId = getId(job);
			const lastJob = queue[queue.length - 1];
			if (!lastJob || !(job.flags & 2) && jobId >= getId(lastJob)) queue.push(job);
			else queue.splice(findInsertionIndex(jobId), 0, job);
			job.flags |= 1;
			queueFlush();
		}
	}
	function queueFlush() {
		if (!currentFlushPromise) currentFlushPromise = resolvedPromise.then(flushJobs);
	}
	function queuePostFlushCb(cb) {
		if (!isArray(cb)) {
			if (activePostFlushCbs && cb.id === -1) activePostFlushCbs.splice(postFlushIndex + 1, 0, cb);
			else if (!(cb.flags & 1)) {
				pendingPostFlushCbs.push(cb);
				cb.flags |= 1;
			}
		} else for (let i = 0; i < cb.length; i++) pendingPostFlushCbs.push(cb[i]);
		queueFlush();
	}
	function flushPreFlushCbs(instance, minUid, seen, i = flushIndex + 1) {
		for (; i < queue.length; i++) {
			const cb = queue[i];
			if (cb && cb.flags & 2) {
				if (instance && cb.id !== instance.uid || minUid !== void 0 && !(cb.id >= minUid)) continue;
				queue.splice(i, 1);
				i = instance ? i - 1 : flushIndex;
				if (cb.flags & 4) cb.flags &= -2;
				cb();
				if (!(cb.flags & 4)) cb.flags &= -2;
			}
		}
	}
	function flushPostFlushCbs(seen, skip, minUid = 0) {
		if (pendingPostFlushCbs.length) {
			let cbs = pendingPostFlushCbs;
			let kept = 0;
			if (skip) {
				cbs = [];
				for (let i = 0; i < pendingPostFlushCbs.length; i++) {
					const cb = pendingPostFlushCbs[i];
					if (cb.i !== void 0 ? !cb.i || cb.i.uid < minUid : skip.has(cb)) pendingPostFlushCbs[kept++] = cb;
					else cbs.push(cb);
				}
			}
			const deduped = [...new Set(cbs)].sort((a, b) => getId(a) - getId(b));
			pendingPostFlushCbs.length = kept;
			if (activePostFlushCbs) {
				for (let i = 0; i < deduped.length; i++) activePostFlushCbs.push(deduped[i]);
				return;
			}
			activePostFlushCbs = deduped;
			for (postFlushIndex = 0; postFlushIndex < activePostFlushCbs.length; postFlushIndex++) {
				const cb = activePostFlushCbs[postFlushIndex];
				if (cb.flags & 4) cb.flags &= -2;
				if (!(cb.flags & 8)) cb();
				cb.flags &= -2;
			}
			activePostFlushCbs = null;
			postFlushIndex = 0;
		}
	}
	var isFlushing = false;
	function flushOnAppMount(fn, minUid) {
		if (isFlushing) {
			fn();
			return;
		}
		const queued = minUid === void 0 ? void 0 : new Set(pendingPostFlushCbs);
		fn();
		isFlushing = true;
		try {
			flushPreFlushCbs(void 0, minUid);
			flushPostFlushCbs(void 0, queued, minUid);
		} finally {
			isFlushing = false;
		}
	}
	var getId = (job) => job.id == null ? job.flags & 2 ? -1 : 1e400 : job.id;
	function flushJobs(seen) {
		try {
			for (flushIndex = 0; flushIndex < queue.length; flushIndex++) {
				const job = queue[flushIndex];
				if (job && !(job.flags & 8)) {
					if (job.flags & 4) job.flags &= -2;
					callWithErrorHandling(job, job.i, job.i ? 15 : 14);
					if (!(job.flags & 4)) job.flags &= -2;
				}
			}
		} finally {
			for (; flushIndex < queue.length; flushIndex++) {
				const job = queue[flushIndex];
				if (job) job.flags &= -2;
			}
			flushIndex = -1;
			queue.length = 0;
			flushPostFlushCbs(seen);
			currentFlushPromise = null;
			if (queue.length || pendingPostFlushCbs.length) flushJobs(seen);
		}
	}
	var currentRenderingInstance = null;
	var currentScopeId = null;
	function setCurrentRenderingInstance(instance) {
		const prev = currentRenderingInstance;
		currentRenderingInstance = instance;
		currentScopeId = instance && instance.type.__scopeId || null;
		return prev;
	}
	function withCtx(fn, ctx = currentRenderingInstance, isNonScopedSlot) {
		if (!ctx) return fn;
		if (fn._n) return fn;
		const renderFnWithContext = (...args) => {
			if (renderFnWithContext._d) setBlockTracking(-1);
			const prevInstance = setCurrentRenderingInstance(ctx);
			const prevStackSize = blockStack.length;
			let res;
			try {
				res = fn(...args);
			} finally {
				for (let i = blockStack.length; i > prevStackSize; i--) closeBlock();
				setCurrentRenderingInstance(prevInstance);
				if (renderFnWithContext._d) setBlockTracking(1);
			}
			return res;
		};
		renderFnWithContext._n = true;
		renderFnWithContext._c = true;
		renderFnWithContext._d = true;
		return renderFnWithContext;
	}
	function withDirectives(vnode, directives) {
		if (currentRenderingInstance === null) return vnode;
		const instance = getComponentPublicInstance(currentRenderingInstance);
		const bindings = vnode.dirs || (vnode.dirs = []);
		for (let i = 0; i < directives.length; i++) {
			const directive = directives[i];
			let dir = directive[0];
			const value = directive[1];
			const arg = directive[2];
			const modifiers = directive[3] === void 0 ? EMPTY_OBJ : directive[3];
			if (dir) {
				if (isFunction(dir)) dir = {
					mounted: dir,
					updated: dir
				};
				if (dir.deep) traverse(value);
				bindings.push({
					dir,
					instance,
					value,
					oldValue: void 0,
					arg,
					modifiers
				});
			}
		}
		return vnode;
	}
	function invokeDirectiveHook(vnode, prevVNode, instance, name) {
		let hookVNode = vnode;
		if (name === "beforeMount") vnode._mount = vnode;
		else if (name === "beforeUpdate") {
			const mount = prevVNode && prevVNode._mount;
			if (mount) {
				mount._latest = vnode;
				vnode._mount = mount;
			}
		} else if (name === "mounted") {
			const latest = vnode._latest;
			vnode._mount = vnode._latest = void 0;
			if (latest) {
				hookVNode = latest;
				latest._mount = void 0;
			}
		}
		const bindings = hookVNode.dirs;
		const oldBindings = prevVNode && prevVNode.dirs;
		for (let i = 0; i < bindings.length; i++) {
			let binding = bindings[i];
			if (oldBindings) binding.oldValue = oldBindings[i].value;
			else if (name === "mounted" && binding.oldValue !== void 0) binding = extend({}, binding, { oldValue: void 0 });
			let hook = binding.dir[name];
			if (hook) {
				pauseTracking();
				callWithAsyncErrorHandling(hook, instance, 8, [
					vnode.el,
					binding,
					hookVNode,
					prevVNode
				]);
				resetTracking();
			}
		}
	}
	function provide(key, value) {
		if (currentInstance) {
			let provides = currentInstance.provides;
			const parentProvides = currentInstance.parent && currentInstance.parent.provides;
			if (parentProvides === provides) provides = currentInstance.provides = Object.create(parentProvides);
			provides[key] = value;
		}
	}
	function inject(key, defaultValue, treatDefaultAsFactory = false) {
		const instance = getCurrentInstance();
		if (instance || currentApp) {
			let provides = currentApp ? currentApp._context.provides : instance ? instance.parent == null || instance.ce ? instance.vnode.appContext && instance.vnode.appContext.provides : instance.parent.provides : void 0;
			if (provides && key in provides) return provides[key];
			else if (arguments.length > 1) return treatDefaultAsFactory && isFunction(defaultValue) ? defaultValue.call(instance && instance.proxy) : defaultValue;
		}
	}
	var ssrContextKey = /* @__PURE__ */ Symbol.for("v-scx");
	var useSSRContext = () => {
		return inject(ssrContextKey);
	};
	function watchEffect(effect, options) {
		return doWatch(effect, null, options);
	}
	function watch(source, cb, options) {
		return doWatch(source, cb, options);
	}
	function doWatch(source, cb, options = EMPTY_OBJ) {
		const { immediate, deep, flush, once } = options;
		const baseWatchOptions = extend({}, options);
		const runsImmediately = cb && immediate || !cb && flush !== "post";
		let ssrCleanup;
		if (isInSSRComponentSetup) {
			if (flush === "sync") {
				const ctx = useSSRContext();
				ssrCleanup = ctx.__watcherHandles || (ctx.__watcherHandles = []);
			} else if (!runsImmediately) {
				const watchStopHandle = () => {};
				watchStopHandle.stop = NOOP;
				watchStopHandle.resume = NOOP;
				watchStopHandle.pause = NOOP;
				return watchStopHandle;
			}
		}
		let instance = currentInstance;
		let watcherJob;
		if (instance && getCurrentScope() !== instance.scope) {
			if (instance.scope.active) {
				const ownerScope = instance.scope.run(() => new EffectScope());
				ownerScope.run(() => onScopeDispose(() => Promise.resolve().then(() => {
					instance = null;
					if (watcherJob) watcherJob.i = null;
				})));
				baseWatchOptions.onStop = () => ownerScope.stop();
			} else instance = null;
		}
		baseWatchOptions.call = (fn, type, args) => callWithAsyncErrorHandling(fn, instance, type, args);
		let isPre = false;
		if (flush === "post") baseWatchOptions.scheduler = (job) => {
			job.i = instance;
			queuePostRenderEffect(job, instance && instance.suspense);
		};
		else if (flush !== "sync") {
			isPre = true;
			baseWatchOptions.scheduler = (job, isFirstRun) => {
				if (isFirstRun) job();
				else queueJob(job);
			};
		}
		baseWatchOptions.augmentJob = (job) => {
			watcherJob = job;
			if (cb) job.flags |= 4;
			if (isPre) {
				job.flags |= 2;
				if (instance) {
					job.id = instance.uid;
					job.i = instance;
				}
			}
		};
		const watchHandle = watch$1(source, cb, baseWatchOptions);
		if (isInSSRComponentSetup) {
			if (ssrCleanup) ssrCleanup.push(watchHandle);
			else if (runsImmediately) watchHandle();
		}
		return watchHandle;
	}
	function instanceWatch(source, value, options) {
		const publicThis = this.proxy;
		const getter = isString(source) ? source.includes(".") ? createPathGetter(publicThis, source) : () => publicThis[source] : source.bind(publicThis, publicThis);
		let cb;
		if (isFunction(value)) cb = value;
		else {
			cb = value.handler;
			options = value;
		}
		const reset = setCurrentInstance(this);
		const res = doWatch(getter, cb.bind(publicThis), options);
		reset();
		return res;
	}
	function createPathGetter(ctx, path) {
		const segments = path.split(".");
		return () => {
			let cur = ctx;
			for (let i = 0; i < segments.length && cur; i++) cur = cur[segments[i]];
			return cur;
		};
	}
	var TeleportEndKey = /* @__PURE__ */ Symbol("_vte");
	var isTeleport = (type) => type.__isTeleport;
	var leaveCbKey = /* @__PURE__ */ Symbol("_leaveCb");
	function findNonCommentChild(children) {
		let child = children[0];
		if (children.length > 1) {
			for (const c of children) if (c.type !== Comment) {
				child = c;
				break;
			}
		}
		return child;
	}
	function getInnerChild$1(vnode) {
		if (!isKeepAlive(vnode)) {
			if (isTeleport(vnode.type) && vnode.children) return findNonCommentChild(vnode.children);
			return vnode;
		}
		if (vnode.component) return vnode.component.subTree;
		const { shapeFlag, children } = vnode;
		if (children) {
			if (shapeFlag & 16) return children[0];
			if (shapeFlag & 32 && isFunction(children.default)) return children.default();
		}
	}
	function setTransitionHooks(vnode, hooks) {
		if (vnode.shapeFlag & 6 && vnode.component) {
			vnode.transition = hooks;
			const subTree = vnode.component.subTree;
			setTransitionHooks(isTeleport(subTree.type) ? getInnerChild$1(subTree) || subTree : subTree, hooks);
		} else if (vnode.shapeFlag & 128) {
			const suspense = vnode.suspense;
			if (suspense) {
				const branch = suspense.isHydrating ? suspense.pendingBranch : suspense.activeBranch;
				if (branch) setTransitionHooks(branch, hooks.clone(branch));
			} else {
				vnode.ssContent.transition = hooks.clone(vnode.ssContent);
				vnode.ssFallback.transition = hooks.clone(vnode.ssFallback);
			}
		} else {
			vnode.transition = hooks;
			if (vnode.type === Fragment && isArray(vnode.children)) {
				const child = filterSingleRoot(vnode.children, false);
				if (child) setTransitionHooks(child, hooks);
			}
		}
	}
	function getTransitionRoot(vnode) {
		if (vnode.component) return getTransitionRoot(vnode.component.subTree);
		if (vnode.type === Fragment) {
			const child = isArray(vnode.children) && filterSingleRoot(vnode.children, false);
			return child ? getTransitionRoot(child) : void 0;
		}
		if (vnode.type !== Comment) return vnode;
	}
	function markAsyncBoundary(instance) {
		instance.ids = [
			instance.ids[0] + instance.ids[2]++ + "-",
			0,
			0
		];
	}
	function isTemplateRefKey(refs, key) {
		let desc;
		return !!((desc = Object.getOwnPropertyDescriptor(refs, key)) && !desc.configurable);
	}
	var pendingSetRefMap = /* @__PURE__ */ new WeakMap();
	function setRef(rawRef, oldRawRef, parentSuspense, vnode, isUnmount = false) {
		if (isArray(rawRef)) {
			rawRef.forEach((r, i) => setRef(r, oldRawRef && (isArray(oldRawRef) ? oldRawRef[i] : oldRawRef), parentSuspense, vnode, isUnmount));
			return;
		}
		if (isAsyncWrapper(vnode) && !isUnmount) {
			if (vnode.shapeFlag & 512 && vnode.type.__asyncResolved && vnode.component.subTree.component) setRef(rawRef, oldRawRef, parentSuspense, vnode.component.subTree);
			return;
		}
		const refValue = vnode.shapeFlag & 4 ? getComponentPublicInstance(vnode.component) : vnode.el;
		const value = isUnmount ? null : refValue;
		const { i: owner, r: ref } = rawRef;
		const oldRef = oldRawRef && oldRawRef.r;
		const refs = owner.refs === EMPTY_OBJ ? owner.refs = {} : owner.refs;
		const setupState = owner.setupState;
		const rawSetupState = /* @__PURE__ */ toRaw(setupState);
		const canSetSetupRef = setupState === EMPTY_OBJ ? NO : (key) => {
			if (isTemplateRefKey(refs, key)) return false;
			return hasOwn(rawSetupState, key);
		};
		const canSetRef = (ref2, key) => {
			if (key && isTemplateRefKey(refs, key)) return false;
			return true;
		};
		if (oldRef != null && oldRef !== ref) {
			invalidatePendingSetRef(oldRawRef);
			if (isString(oldRef)) {
				refs[oldRef] = null;
				if (canSetSetupRef(oldRef)) setupState[oldRef] = null;
			} else if (/* @__PURE__ */ isRef(oldRef)) {
				const oldRawRefAtom = oldRawRef;
				if (canSetRef(oldRef, oldRawRefAtom.k)) oldRef.value = null;
				if (oldRawRefAtom.k) refs[oldRawRefAtom.k] = null;
			}
		}
		if (isFunction(ref)) callWithErrorHandling(ref, owner, 12, [value, refs]);
		else {
			const _isString = isString(ref);
			const _isRef = /* @__PURE__ */ isRef(ref);
			if (_isString || _isRef) {
				const doSet = () => {
					if (rawRef.f) {
						const existing = _isString ? canSetSetupRef(ref) ? setupState[ref] : refs[ref] : canSetRef(ref) || !rawRef.k ? ref.value : refs[rawRef.k];
						if (isUnmount) isArray(existing) && remove(existing, refValue);
						else if (!isArray(existing)) {
							if (_isString) {
								refs[ref] = [refValue];
								if (canSetSetupRef(ref)) setupState[ref] = refs[ref];
							} else {
								const newVal = [refValue];
								if (canSetRef(ref, rawRef.k)) ref.value = newVal;
								if (rawRef.k) refs[rawRef.k] = newVal;
							}
						} else if (!existing.includes(refValue)) existing.push(refValue);
					} else if (_isString) {
						refs[ref] = value;
						if (canSetSetupRef(ref)) setupState[ref] = value;
					} else if (_isRef) {
						if (canSetRef(ref, rawRef.k)) ref.value = value;
						if (rawRef.k) refs[rawRef.k] = value;
					}
				};
				if (value) {
					const job = () => {
						doSet();
						pendingSetRefMap.delete(rawRef);
					};
					job.id = -1;
					pendingSetRefMap.set(rawRef, job);
					queuePostRenderEffect(job, parentSuspense);
				} else {
					invalidatePendingSetRef(rawRef);
					doSet();
				}
			}
		}
	}
	function invalidatePendingSetRef(rawRef) {
		const pendingSetRef = pendingSetRefMap.get(rawRef);
		if (pendingSetRef) {
			pendingSetRef.flags |= 8;
			pendingSetRefMap.delete(rawRef);
		}
	}
	getGlobalThis().requestIdleCallback;
	getGlobalThis().cancelIdleCallback;
	var isAsyncWrapper = (i) => !!i.type.__asyncLoader;
	var isKeepAlive = (vnode) => vnode.type.__isKeepAlive;
	function onActivated(hook, target) {
		registerKeepAliveHook(hook, "a", target);
	}
	function onDeactivated(hook, target) {
		registerKeepAliveHook(hook, "da", target);
	}
	function registerKeepAliveHook(hook, type, target = currentInstance) {
		const wrappedHook = hook.__wdc || (hook.__wdc = () => {
			let current = target;
			while (current) {
				if (current.isDeactivated) return;
				current = current.parent;
			}
			return hook();
		});
		injectHook(type, wrappedHook, target);
		if (target) {
			let current = target.parent;
			while (current && current.parent) {
				if (isKeepAlive(current.parent.vnode)) injectToKeepAliveRoot(wrappedHook, type, target, current);
				current = current.parent;
			}
		}
	}
	function injectToKeepAliveRoot(hook, type, target, keepAliveRoot) {
		const injected = injectHook(type, hook, keepAliveRoot, true);
		const removal = injectHook("um", () => remove(keepAliveRoot[type], injected), target);
		removal.flags = 16;
	}
	function injectHook(type, hook, target = currentInstance, prepend = false) {
		if (target) {
			const hooks = target[type] || (target[type] = []);
			const wrappedHook = hook.__weh || (hook.__weh = (...args) => {
				pauseTracking();
				const reset = setCurrentInstance(target);
				const res = callWithAsyncErrorHandling(hook, target, type, args);
				reset();
				resetTracking();
				return res;
			});
			if (prepend) hooks.unshift(wrappedHook);
			else hooks.push(wrappedHook);
			return wrappedHook;
		}
	}
	var createHook = (lifecycle) => (hook, target = currentInstance) => {
		if (!isInSSRComponentSetup || lifecycle === "sp") injectHook(lifecycle, (...args) => hook(...args), target);
	};
	var onBeforeMount = createHook("bm");
	var onMounted = createHook("m");
	var onBeforeUpdate = createHook("bu");
	var onUpdated = createHook("u");
	var onBeforeUnmount = createHook("bum");
	var onUnmounted = createHook("um");
	var onServerPrefetch = createHook("sp");
	var onRenderTriggered = createHook("rtg");
	var onRenderTracked = createHook("rtc");
	function onErrorCaptured(hook, target = currentInstance) {
		injectHook("ec", hook, target);
	}
	var COMPONENTS = "components";
	function resolveComponent(name, maybeSelfReference) {
		return resolveAsset(COMPONENTS, name, true, maybeSelfReference) || name;
	}
	var NULL_DYNAMIC_COMPONENT = /* @__PURE__ */ Symbol.for("v-ndc");
	function resolveDynamicComponent(component) {
		if (isString(component)) return resolveAsset(COMPONENTS, component, false) || component;
		else return component || NULL_DYNAMIC_COMPONENT;
	}
	function resolveAsset(type, name, warnMissing = true, maybeSelfReference = false) {
		const instance = currentRenderingInstance || currentInstance;
		if (instance) {
			const Component = instance.type;
			if (type === COMPONENTS) {
				const selfName = getComponentName(Component, false);
				if (selfName && (selfName === name || selfName === camelize(name) || selfName === capitalize(camelize(name)))) return Component;
			}
			const res = resolve(instance[type] || Component[type], name) || resolve(instance.appContext[type], name);
			if (!res && maybeSelfReference) return Component;
			return res;
		}
	}
	function resolve(registry, name) {
		return registry && (registry[name] || registry[camelize(name)] || registry[capitalize(camelize(name))]);
	}
	function renderList(source, renderItem, cache, index) {
		let ret;
		const cached = cache && cache[index];
		const sourceIsArray = isArray(source);
		if (sourceIsArray || isString(source)) {
			const sourceIsReactiveArray = sourceIsArray && /* @__PURE__ */ isReactive(source);
			let needsWrap = false;
			let isReadonlySource = false;
			if (sourceIsReactiveArray) {
				needsWrap = !/* @__PURE__ */ isShallow(source);
				isReadonlySource = /* @__PURE__ */ isReadonly(source);
				source = shallowReadArray(source);
			}
			ret = new Array(source.length);
			for (let i = 0, l = source.length; i < l; i++) ret[i] = renderItem(needsWrap ? isReadonlySource ? toReadonly(toReactive(source[i])) : toReactive(source[i]) : source[i], i, void 0, cached && cached[i]);
		} else if (typeof source === "number") {
			if (!Number.isInteger(source) || source < 0) ret = [];
			else {
				ret = new Array(source);
				for (let i = 0; i < source; i++) ret[i] = renderItem(i + 1, i, void 0, cached && cached[i]);
			}
		} else if (isObject(source)) {
			if (source[Symbol.iterator]) ret = Array.from(source, (item, i) => renderItem(item, i, void 0, cached && cached[i]));
			else {
				const keys = Object.keys(source);
				ret = new Array(keys.length);
				for (let i = 0, l = keys.length; i < l; i++) {
					const key = keys[i];
					ret[i] = renderItem(source[key], key, i, cached && cached[i]);
				}
			}
		} else ret = [];
		if (cache) cache[index] = ret;
		return ret;
	}
	function createSlots(slots, dynamicSlots) {
		for (let i = 0; i < dynamicSlots.length; i++) {
			const slot = dynamicSlots[i];
			if (isArray(slot)) for (let j = 0; j < slot.length; j++) slots[slot[j].name] = slot[j].fn;
			else if (slot) slots[slot.name] = slot.key ? (...args) => {
				const res = slot.fn(...args);
				if (res) res.key = slot.key;
				return res;
			} : slot.fn;
		}
		return slots;
	}
	function renderSlot(slots, name, props, fallback, noSlotted, branchKey) {
		if (props == null) props = {};
		if (currentRenderingInstance.ce || currentRenderingInstance.parent && isAsyncWrapper(currentRenderingInstance.parent) && currentRenderingInstance.parent.ce) {
			const slotProps = branchKey != null && props.key == null ? extend({}, props, { key: branchKey }) : props;
			const hasProps = Object.keys(slotProps).length > 0;
			if (name !== "default") slotProps.name = name;
			return openBlock(), createBlock(Fragment, null, [createVNode("slot", slotProps, fallback && fallback())], hasProps ? -2 : 64);
		}
		let slot = slots[name];
		if (slot && slot._c) slot._d = false;
		const prevStackSize = blockStack.length;
		openBlock();
		let rendered;
		try {
			const validSlotContent = slot && ensureValidVNode(slot(props));
			const slotKey = props.key || branchKey || validSlotContent && validSlotContent.key;
			rendered = createBlock(Fragment, { key: (slotKey && !isSymbol(slotKey) ? slotKey : `_${name}`) + (!validSlotContent && fallback ? "_fb" : "") }, validSlotContent || (fallback ? fallback() : []), validSlotContent && slots._ === 1 ? 64 : -2);
		} catch (err) {
			for (let i = blockStack.length; i > prevStackSize; i--) closeBlock();
			throw err;
		} finally {
			if (slot && slot._c) slot._d = true;
		}
		if (!noSlotted && rendered.scopeId) rendered.slotScopeIds = [rendered.scopeId + "-s"];
		return rendered;
	}
	function ensureValidVNode(vnodes) {
		return vnodes.some((child) => {
			if (!isVNode(child)) return true;
			if (child.type === Comment) return false;
			if (child.type === Fragment && !ensureValidVNode(child.children)) return false;
			return true;
		}) ? vnodes : null;
	}
	var getPublicInstance = (i) => {
		if (!i) return null;
		if (isStatefulComponent(i)) return getComponentPublicInstance(i);
		return getPublicInstance(i.parent);
	};
	var publicPropertiesMap = /* @__PURE__ */ extend(/* @__PURE__ */ Object.create(null), {
		$: (i) => i,
		$el: (i) => i.vnode.el,
		$data: (i) => i.data,
		$props: (i) => i.props,
		$attrs: (i) => i.attrs,
		$slots: (i) => i.slots,
		$refs: (i) => i.refs,
		$parent: (i) => getPublicInstance(i.parent),
		$root: (i) => getPublicInstance(i.root),
		$host: (i) => i.ce,
		$emit: (i) => i.emit,
		$options: (i) => resolveMergedOptions(i),
		$forceUpdate: (i) => i.f || (i.f = () => {
			queueJob(i.update);
		}),
		$nextTick: (i) => i.n || (i.n = nextTick.bind(i.proxy)),
		$watch: (i) => instanceWatch.bind(i)
	});
	var hasSetupBinding = (state, key) => state !== EMPTY_OBJ && !state.__isScriptSetup && hasOwn(state, key);
	var PublicInstanceProxyHandlers = {
		get({ _: instance }, key) {
			if (key === "__v_skip") return true;
			const { ctx, setupState, data, props, accessCache, type, appContext } = instance;
			if (key[0] !== "$") {
				const n = accessCache[key];
				if (n !== void 0) switch (n) {
					case 1: return setupState[key];
					case 2: return data[key];
					case 4: return ctx[key];
					case 3: return props[key];
				}
				else if (hasSetupBinding(setupState, key)) {
					accessCache[key] = 1;
					return setupState[key];
				} else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
					accessCache[key] = 2;
					return data[key];
				} else if (hasOwn(props, key)) {
					accessCache[key] = 3;
					return props[key];
				} else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
					accessCache[key] = 4;
					return ctx[key];
				} else if (shouldCacheAccess) accessCache[key] = 0;
			}
			const publicGetter = publicPropertiesMap[key];
			let cssModule, globalProperties;
			if (publicGetter) {
				if (key === "$attrs") track(instance.attrs, "get", "");
				return publicGetter(instance);
			} else if ((cssModule = type.__cssModules) && (cssModule = cssModule[key])) return cssModule;
			else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
				accessCache[key] = 4;
				return ctx[key];
			} else if (globalProperties = appContext.config.globalProperties, hasOwn(globalProperties, key)) return globalProperties[key];
		},
		set({ _: instance }, key, value) {
			const { data, setupState, ctx } = instance;
			if (hasSetupBinding(setupState, key)) {
				setupState[key] = value;
				return true;
			} else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
				data[key] = value;
				return true;
			} else if (hasOwn(instance.props, key)) return false;
			if (key[0] === "$" && key.slice(1) in instance) return false;
			else ctx[key] = value;
			return true;
		},
		has({ _: { data, setupState, accessCache, ctx, appContext, props, type } }, key) {
			let cssModules;
			return !!(accessCache[key] || data !== EMPTY_OBJ && key[0] !== "$" && hasOwn(data, key) || hasSetupBinding(setupState, key) || hasOwn(props, key) || hasOwn(ctx, key) || hasOwn(publicPropertiesMap, key) || hasOwn(appContext.config.globalProperties, key) || (cssModules = type.__cssModules) && cssModules[key]);
		},
		defineProperty(target, key, descriptor) {
			if (descriptor.get != null) target._.accessCache[key] = 0;
			else if (hasOwn(descriptor, "value")) this.set(target, key, descriptor.value, null);
			return Reflect.defineProperty(target, key, descriptor);
		}
	};
	function normalizePropsOrEmits(props) {
		return isArray(props) ? props.reduce((normalized, p) => (normalized[p] = null, normalized), {}) : props;
	}
	function mergeDefaults(raw, defaults) {
		const props = normalizePropsOrEmits(raw);
		for (const key in defaults) {
			if (key.startsWith("__skip")) continue;
			let opt = props[key];
			if (opt) {
				if (isArray(opt) || isFunction(opt)) opt = props[key] = {
					type: opt,
					default: defaults[key]
				};
				else opt.default = defaults[key];
			} else if (opt === null) opt = props[key] = { default: defaults[key] };
			if (opt && defaults[`__skip_${key}`]) opt.skipFactory = true;
		}
		return props;
	}
	var shouldCacheAccess = true;
	function applyOptions(instance) {
		const options = resolveMergedOptions(instance);
		const publicThis = instance.proxy;
		const ctx = instance.ctx;
		shouldCacheAccess = false;
		if (options.beforeCreate) callHook(options.beforeCreate, instance, "bc");
		const { data: dataOptions, computed: computedOptions, methods, watch: watchOptions, provide: provideOptions, inject: injectOptions, created, beforeMount, mounted, beforeUpdate, updated, activated, deactivated, beforeDestroy, beforeUnmount, destroyed, unmounted, render, renderTracked, renderTriggered, errorCaptured, serverPrefetch, expose, inheritAttrs, components, directives, filters } = options;
		const checkDuplicateProperties = null;
		if (injectOptions) resolveInjections(injectOptions, ctx, checkDuplicateProperties);
		if (methods) for (const key in methods) {
			const methodHandler = methods[key];
			if (isFunction(methodHandler)) ctx[key] = methodHandler.bind(publicThis);
		}
		if (dataOptions) {
			const data = dataOptions.call(publicThis, publicThis);
			if (!isObject(data)) {} else instance.data = /* @__PURE__ */ reactive(data);
		}
		shouldCacheAccess = true;
		if (computedOptions) for (const key in computedOptions) {
			const opt = computedOptions[key];
			const c = computed({
				get: isFunction(opt) ? opt.bind(publicThis, publicThis) : isFunction(opt.get) ? opt.get.bind(publicThis, publicThis) : NOOP,
				set: !isFunction(opt) && isFunction(opt.set) ? opt.set.bind(publicThis) : NOOP
			});
			Object.defineProperty(ctx, key, {
				enumerable: true,
				configurable: true,
				get: () => c.value,
				set: (v) => c.value = v
			});
		}
		if (watchOptions) for (const key in watchOptions) createWatcher(watchOptions[key], ctx, publicThis, key);
		if (provideOptions) {
			const provides = isFunction(provideOptions) ? provideOptions.call(publicThis) : provideOptions;
			Reflect.ownKeys(provides).forEach((key) => {
				provide(key, provides[key]);
			});
		}
		if (created) callHook(created, instance, "c");
		function registerLifecycleHook(register, hook) {
			if (isArray(hook)) hook.forEach((_hook) => register(_hook.bind(publicThis)));
			else if (hook) register(hook.bind(publicThis));
		}
		registerLifecycleHook(onBeforeMount, beforeMount);
		registerLifecycleHook(onMounted, mounted);
		registerLifecycleHook(onBeforeUpdate, beforeUpdate);
		registerLifecycleHook(onUpdated, updated);
		registerLifecycleHook(onActivated, activated);
		registerLifecycleHook(onDeactivated, deactivated);
		registerLifecycleHook(onErrorCaptured, errorCaptured);
		registerLifecycleHook(onRenderTracked, renderTracked);
		registerLifecycleHook(onRenderTriggered, renderTriggered);
		registerLifecycleHook(onBeforeUnmount, beforeUnmount);
		registerLifecycleHook(onUnmounted, unmounted);
		registerLifecycleHook(onServerPrefetch, serverPrefetch);
		if (isArray(expose)) {
			if (expose.length) {
				const exposed = instance.exposed || (instance.exposed = {});
				expose.forEach((key) => {
					Object.defineProperty(exposed, key, {
						get: () => publicThis[key],
						set: (val) => publicThis[key] = val,
						enumerable: true
					});
				});
			} else if (!instance.exposed) instance.exposed = {};
		}
		if (render && instance.render === NOOP) instance.render = render;
		if (inheritAttrs != null) instance.inheritAttrs = inheritAttrs;
		if (components) instance.components = components;
		if (directives) instance.directives = directives;
		if (serverPrefetch) markAsyncBoundary(instance);
	}
	function resolveInjections(injectOptions, ctx, checkDuplicateProperties = NOOP) {
		if (isArray(injectOptions)) injectOptions = normalizeInject(injectOptions);
		for (const key in injectOptions) {
			const opt = injectOptions[key];
			let injected;
			if (isObject(opt)) {
				if ("default" in opt) injected = inject(opt.from || key, opt.default, true);
				else injected = inject(opt.from || key);
			} else injected = inject(opt);
			if (/* @__PURE__ */ isRef(injected)) Object.defineProperty(ctx, key, {
				enumerable: true,
				configurable: true,
				get: () => injected.value,
				set: (v) => injected.value = v
			});
			else ctx[key] = injected;
		}
	}
	function callHook(hook, instance, type) {
		callWithAsyncErrorHandling(isArray(hook) ? hook.map((h) => h.bind(instance.proxy)) : hook.bind(instance.proxy), instance, type);
	}
	function createWatcher(raw, ctx, publicThis, key) {
		let getter = key.includes(".") ? createPathGetter(publicThis, key) : () => publicThis[key];
		if (isString(raw)) {
			const handler = ctx[raw];
			if (isFunction(handler)) watch(getter, handler);
		} else if (isFunction(raw)) watch(getter, raw.bind(publicThis));
		else if (isObject(raw)) {
			if (isArray(raw)) raw.forEach((r) => createWatcher(r, ctx, publicThis, key));
			else {
				const handler = isFunction(raw.handler) ? raw.handler.bind(publicThis) : ctx[raw.handler];
				if (isFunction(handler)) watch(getter, handler, raw);
			}
		}
	}
	function resolveMergedOptions(instance) {
		const base = instance.type;
		const { mixins, extends: extendsOptions } = base;
		const { mixins: globalMixins, optionsCache: cache, config: { optionMergeStrategies } } = instance.appContext;
		const cached = cache.get(base);
		let resolved;
		if (cached) resolved = cached;
		else if (!globalMixins.length && !mixins && !extendsOptions) resolved = base;
		else {
			resolved = {};
			if (globalMixins.length) globalMixins.forEach((m) => mergeOptions(resolved, m, optionMergeStrategies, true));
			mergeOptions(resolved, base, optionMergeStrategies);
		}
		if (isObject(base)) cache.set(base, resolved);
		return resolved;
	}
	function mergeOptions(to, from, strats, asMixin = false) {
		const { mixins, extends: extendsOptions } = from;
		if (extendsOptions) mergeOptions(to, extendsOptions, strats, true);
		if (mixins) mixins.forEach((m) => mergeOptions(to, m, strats, true));
		for (const key in from) if (asMixin && key === "expose") {} else {
			const strat = internalOptionMergeStrats[key] || strats && strats[key];
			to[key] = strat ? strat(to[key], from[key]) : from[key];
		}
		return to;
	}
	var internalOptionMergeStrats = {
		data: mergeDataFn,
		props: mergeEmitsOrPropsOptions,
		emits: mergeEmitsOrPropsOptions,
		methods: mergeObjectOptions,
		computed: mergeObjectOptions,
		beforeCreate: mergeAsArray,
		created: mergeAsArray,
		beforeMount: mergeAsArray,
		mounted: mergeAsArray,
		beforeUpdate: mergeAsArray,
		updated: mergeAsArray,
		beforeDestroy: mergeAsArray,
		beforeUnmount: mergeAsArray,
		destroyed: mergeAsArray,
		unmounted: mergeAsArray,
		activated: mergeAsArray,
		deactivated: mergeAsArray,
		errorCaptured: mergeAsArray,
		serverPrefetch: mergeAsArray,
		components: mergeObjectOptions,
		directives: mergeObjectOptions,
		watch: mergeWatchOptions,
		provide: mergeDataFn,
		inject: mergeInject
	};
	function mergeDataFn(to, from) {
		if (!from) return to;
		if (!to) return from;
		return function mergedDataFn() {
			return extend(isFunction(to) ? to.call(this, this) : to, isFunction(from) ? from.call(this, this) : from);
		};
	}
	function mergeInject(to, from) {
		return mergeObjectOptions(normalizeInject(to), normalizeInject(from));
	}
	function normalizeInject(raw) {
		if (isArray(raw)) {
			const res = {};
			for (let i = 0; i < raw.length; i++) res[raw[i]] = raw[i];
			return res;
		}
		return raw;
	}
	function mergeAsArray(to, from) {
		return to ? [...new Set([].concat(to, from))] : from;
	}
	function mergeObjectOptions(to, from) {
		return to ? extend(/* @__PURE__ */ Object.create(null), to, from) : from;
	}
	function mergeEmitsOrPropsOptions(to, from) {
		if (to) {
			if (isArray(to) && isArray(from)) return [.../* @__PURE__ */ new Set([...to, ...from])];
			return extend(/* @__PURE__ */ Object.create(null), normalizePropsOrEmits(to), normalizePropsOrEmits(from != null ? from : {}));
		} else return from;
	}
	function mergeWatchOptions(to, from) {
		if (!to) return from;
		if (!from) return to;
		const merged = extend(/* @__PURE__ */ Object.create(null), to);
		for (const key in from) merged[key] = mergeAsArray(to[key], from[key]);
		return merged;
	}
	function createAppContext() {
		return {
			app: null,
			config: {
				isNativeTag: NO,
				performance: false,
				globalProperties: {},
				optionMergeStrategies: {},
				errorHandler: void 0,
				warnHandler: void 0,
				compilerOptions: {}
			},
			mixins: [],
			components: {},
			directives: {},
			provides: /* @__PURE__ */ Object.create(null),
			optionsCache: /* @__PURE__ */ new WeakMap(),
			propsCache: /* @__PURE__ */ new WeakMap(),
			emitsCache: /* @__PURE__ */ new WeakMap()
		};
	}
	var uid$1 = 0;
	function createAppAPI(render, hydrate) {
		return function createApp(rootComponent, rootProps = null) {
			if (!isFunction(rootComponent)) rootComponent = extend({}, rootComponent);
			if (rootProps != null && !isObject(rootProps)) rootProps = null;
			const context = createAppContext();
			const installedPlugins = /* @__PURE__ */ new WeakSet();
			const pluginCleanupFns = [];
			let isMounted = false;
			const app = context.app = {
				_uid: uid$1++,
				_component: rootComponent,
				_props: rootProps,
				_container: null,
				_context: context,
				_instance: null,
				version,
				get config() {
					return context.config;
				},
				set config(v) {},
				use(plugin, ...options) {
					if (installedPlugins.has(plugin)) {} else if (plugin && isFunction(plugin.install)) {
						installedPlugins.add(plugin);
						plugin.install(app, ...options);
					} else if (isFunction(plugin)) {
						installedPlugins.add(plugin);
						plugin(app, ...options);
					}
					return app;
				},
				mixin(mixin) {
					if (!context.mixins.includes(mixin)) context.mixins.push(mixin);
					return app;
				},
				component(name, component) {
					if (!component) return context.components[name];
					context.components[name] = component;
					return app;
				},
				directive(name, directive) {
					if (!directive) return context.directives[name];
					context.directives[name] = directive;
					return app;
				},
				mount(rootContainer, isHydrate, namespace) {
					if (!isMounted) {
						const vnode = app._ceVNode || createVNode(rootComponent, rootProps);
						vnode.appContext = context;
						if (namespace === true) namespace = "svg";
						else if (namespace === false) namespace = void 0;
						if (isHydrate && hydrate) hydrate(vnode, rootContainer);
						else render(vnode, rootContainer, namespace);
						isMounted = true;
						app._container = rootContainer;
						rootContainer.__vue_app__ = app;
						return getComponentPublicInstance(vnode.component);
					}
				},
				onUnmount(cleanupFn) {
					pluginCleanupFns.push(cleanupFn);
				},
				unmount() {
					if (isMounted) {
						callWithAsyncErrorHandling(pluginCleanupFns, app._instance, 16);
						render(null, app._container);
						delete app._container.__vue_app__;
					}
				},
				provide(key, value) {
					context.provides[key] = value;
					return app;
				},
				runWithContext(fn) {
					const lastApp = currentApp;
					currentApp = app;
					try {
						return fn();
					} finally {
						currentApp = lastApp;
					}
				}
			};
			return app;
		};
	}
	var currentApp = null;
	var getModelModifiers = (props, modelName) => {
		return modelName === "modelValue" || modelName === "model-value" ? props.modelModifiers : props[`${modelName}Modifiers`] || props[`${camelize(modelName)}Modifiers`] || props[`${hyphenate(modelName)}Modifiers`];
	};
	function emit(instance, event, ...rawArgs) {
		if (instance.isUnmounted) return;
		const props = instance.vnode.props || EMPTY_OBJ;
		let args = rawArgs;
		const isModelListener = event.startsWith("update:");
		const modifiers = isModelListener && getModelModifiers(props, event.slice(7));
		if (modifiers) {
			if (modifiers.trim) args = rawArgs.map((a) => isString(a) ? a.trim() : a);
			if (modifiers.number) args = args.map(looseToNumber);
		}
		let handlerName;
		let handler = props[handlerName = toHandlerKey(event)] || props[handlerName = toHandlerKey(camelize(event))];
		if (!handler && isModelListener) handler = props[handlerName = toHandlerKey(hyphenate(event))];
		if (handler) callWithAsyncErrorHandling(handler, instance, 6, args);
		const onceHandler = props[handlerName + `Once`];
		if (onceHandler) {
			if (!instance.emitted) instance.emitted = {};
			else if (instance.emitted[handlerName]) return;
			instance.emitted[handlerName] = true;
			callWithAsyncErrorHandling(onceHandler, instance, 6, args);
		}
	}
	var mixinEmitsCache = /* @__PURE__ */ new WeakMap();
	function normalizeEmitsOptions(comp, appContext, asMixin = false) {
		const cache = asMixin ? mixinEmitsCache : appContext.emitsCache;
		const cached = cache.get(comp);
		if (cached !== void 0) return cached;
		const raw = comp.emits;
		let normalized = {};
		let hasExtends = false;
		if (!isFunction(comp)) {
			const extendEmits = (raw2) => {
				const normalizedFromExtend = normalizeEmitsOptions(raw2, appContext, true);
				if (normalizedFromExtend) {
					hasExtends = true;
					extend(normalized, normalizedFromExtend);
				}
			};
			if (!asMixin && appContext.mixins.length) appContext.mixins.forEach(extendEmits);
			if (comp.extends) extendEmits(comp.extends);
			if (comp.mixins) comp.mixins.forEach(extendEmits);
		}
		if (!raw && !hasExtends) {
			if (isObject(comp)) cache.set(comp, null);
			return null;
		}
		if (isArray(raw)) raw.forEach((key) => normalized[key] = null);
		else extend(normalized, raw);
		if (isObject(comp)) cache.set(comp, normalized);
		return normalized;
	}
	function isEmitListener(options, key) {
		if (!options || !isOn(key)) return false;
		key = key.slice(2);
		key = key === "Once" ? key : key.replace(/Once$/, "");
		return hasOwn(options, key[0].toLowerCase() + key.slice(1)) || hasOwn(options, hyphenate(key)) || hasOwn(options, key);
	}
	function renderComponentRoot(instance) {
		const { type: Component, vnode, proxy, withProxy, propsOptions: [propsOptions], slots, attrs, emit, render, renderCache, props, data, setupState, ctx, inheritAttrs } = instance;
		const prev = setCurrentRenderingInstance(instance);
		let result;
		let fallthroughAttrs;
		try {
			if (vnode.shapeFlag & 4) {
				const proxyToUse = withProxy || proxy;
				const thisProxy = proxyToUse;
				result = normalizeVNode(render.call(thisProxy, proxyToUse, renderCache, props, setupState, data, ctx));
				fallthroughAttrs = attrs;
			} else {
				const render2 = Component;
				result = normalizeVNode(render2.length > 1 ? render2(props, {
					attrs,
					slots,
					emit
				}) : render2(props, null));
				fallthroughAttrs = Component.props ? attrs : getFunctionalFallthrough(attrs);
			}
		} catch (err) {
			blockStack.length = 0;
			handleError(err, instance, 1);
			result = createVNode(Comment);
		}
		let root = result;
		if (fallthroughAttrs && inheritAttrs !== false) {
			const keys = Object.keys(fallthroughAttrs);
			const { shapeFlag } = root;
			if (keys.length) {
				if (shapeFlag & 7) {
					if (propsOptions && keys.some(isModelListener)) fallthroughAttrs = filterModelListeners(fallthroughAttrs, propsOptions);
					root = cloneVNode(root, fallthroughAttrs, false, true);
				}
			}
		}
		if (vnode.dirs) {
			root = cloneVNode(root, null, false, true);
			root.dirs = root.dirs ? root.dirs.concat(vnode.dirs) : vnode.dirs;
		}
		if (vnode.transition) setTransitionHooks(isTeleport(root.type) ? getInnerChild$1(root) || root : root, vnode.transition);
		result = root;
		setCurrentRenderingInstance(prev);
		return result;
	}
	function filterSingleRoot(children, recurse = true) {
		let singleRoot;
		for (let i = 0; i < children.length; i++) {
			const child = children[i];
			if (isVNode(child)) {
				if (child.type !== Comment || child.children === "v-if") {
					if (singleRoot) return;
					else singleRoot = child;
				}
			} else return;
		}
		return singleRoot;
	}
	var getFunctionalFallthrough = (attrs) => {
		let res;
		for (const key in attrs) if (key === "class" || key === "style" || isOn(key)) (res || (res = {}))[key] = attrs[key];
		return res;
	};
	var filterModelListeners = (attrs, props) => {
		const res = {};
		for (const key in attrs) if (!isModelListener(key) || !(key.slice(9) in props)) res[key] = attrs[key];
		return res;
	};
	function shouldUpdateComponent(prevVNode, nextVNode, optimized) {
		const { props: prevProps, children: prevChildren, component } = prevVNode;
		const { props: nextProps, children: nextChildren, patchFlag } = nextVNode;
		const emits = component.emitsOptions;
		if (nextVNode.dirs || nextVNode.transition) return true;
		if (optimized && patchFlag >= 0) {
			if (patchFlag & 1024) return true;
			if (patchFlag & 16) {
				if (!prevProps) return !!nextProps;
				return hasPropsChanged(prevProps, nextProps, emits);
			} else if (patchFlag & 8) {
				const dynamicProps = nextVNode.dynamicProps;
				for (let i = 0; i < dynamicProps.length; i++) {
					const key = dynamicProps[i];
					if (hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emits, key)) return true;
				}
			}
		} else {
			if (prevChildren || nextChildren) {
				if (!nextChildren || !nextChildren.$stable) return true;
			}
			if (prevProps === nextProps) return false;
			if (!prevProps) return !!nextProps;
			if (!nextProps) return true;
			return hasPropsChanged(prevProps, nextProps, emits);
		}
		return false;
	}
	function hasPropsChanged(prevProps, nextProps, emitsOptions) {
		const nextKeys = Object.keys(nextProps);
		if (nextKeys.length !== Object.keys(prevProps).length) return true;
		for (let i = 0; i < nextKeys.length; i++) {
			const key = nextKeys[i];
			if (!hasOwn(prevProps, key) || hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emitsOptions, key)) return true;
		}
		return false;
	}
	function hasPropValueChanged(nextProps, prevProps, key) {
		const nextProp = nextProps[key];
		const prevProp = prevProps[key];
		if (key === "style" && isObject(nextProp) && isObject(prevProp)) return !looseEqual(nextProp, prevProp);
		return nextProp !== prevProp;
	}
	function updateHOCHostEl({ vnode, parent, suspense }, el) {
		while (parent) {
			const root = parent.subTree;
			if (root.suspense && root.suspense.activeBranch === vnode) {
				root.suspense.vnode.el = root.el = el;
				vnode = root;
			}
			if (root === vnode) {
				(vnode = parent.vnode).el = el;
				parent = parent.parent;
			} else break;
		}
		if (suspense && suspense.activeBranch === vnode) suspense.vnode.el = el;
	}
	var internalObjectProto = {};
	var createInternalObject = () => Object.create(internalObjectProto);
	var isInternalObject = (obj) => Object.getPrototypeOf(obj) === internalObjectProto;
	function initProps(instance, rawProps, isStateful, isSSR = false) {
		const props = {};
		const attrs = createInternalObject();
		instance.propsDefaults = /* @__PURE__ */ Object.create(null);
		setFullProps(instance, rawProps, props, attrs);
		for (const key in instance.propsOptions[0]) if (!(key in props)) props[key] = void 0;
		if (isStateful) instance.props = isSSR ? props : /* @__PURE__ */ shallowReactive(props);
		else if (!instance.type.props) instance.props = attrs;
		else instance.props = props;
		instance.attrs = attrs;
	}
	function updateProps(instance, rawProps, rawPrevProps, optimized) {
		const { props, attrs, vnode: { patchFlag } } = instance;
		const rawCurrentProps = /* @__PURE__ */ toRaw(props);
		const [options] = instance.propsOptions;
		let hasAttrsChanged = false;
		if ((optimized || patchFlag > 0) && !(patchFlag & 16) && true) {
			if (patchFlag & 8) {
				const propsToUpdate = instance.vnode.dynamicProps;
				for (let i = 0; i < propsToUpdate.length; i++) {
					let key = propsToUpdate[i];
					if (isEmitListener(instance.emitsOptions, key)) continue;
					const value = rawProps[key];
					if (options) {
						if (hasOwn(attrs, key)) {
							if (value !== attrs[key]) {
								attrs[key] = value;
								hasAttrsChanged = true;
							}
						} else {
							const camelizedKey = camelize(key);
							props[camelizedKey] = resolvePropValue(options, rawCurrentProps, camelizedKey, value, instance, false);
						}
					} else if (value !== attrs[key]) {
						attrs[key] = value;
						hasAttrsChanged = true;
					}
				}
			}
		} else {
			if (setFullProps(instance, rawProps, props, attrs)) hasAttrsChanged = true;
			let kebabKey;
			for (const key in rawCurrentProps) if (!rawProps || !hasOwn(rawProps, key) && ((kebabKey = hyphenate(key)) === key || !hasOwn(rawProps, kebabKey))) {
				if (options) {
					if (rawPrevProps && (rawPrevProps[key] !== void 0 || rawPrevProps[kebabKey] !== void 0)) props[key] = resolvePropValue(options, rawCurrentProps, key, void 0, instance, true);
				} else delete props[key];
			}
			if (attrs !== rawCurrentProps) {
				for (const key in attrs) if (!rawProps || !hasOwn(rawProps, key)) {
					delete attrs[key];
					hasAttrsChanged = true;
				}
			}
		}
		if (hasAttrsChanged) trigger(instance.attrs, "set", "");
	}
	function setFullProps(instance, rawProps, props, attrs) {
		const [options, needCastKeys] = instance.propsOptions;
		let hasAttrsChanged = false;
		let rawCastValues;
		if (rawProps) for (let key in rawProps) {
			if (isReservedProp(key)) continue;
			const value = rawProps[key];
			let camelKey;
			if (options && hasOwn(options, camelKey = camelize(key))) {
				if (!needCastKeys || !needCastKeys.includes(camelKey)) props[camelKey] = value;
				else (rawCastValues || (rawCastValues = {}))[camelKey] = value;
			} else if (!isEmitListener(instance.emitsOptions, key)) {
				if (!(key in attrs) || value !== attrs[key]) {
					attrs[key] = value;
					hasAttrsChanged = true;
				}
			}
		}
		if (needCastKeys) {
			const rawCurrentProps = /* @__PURE__ */ toRaw(props);
			const castValues = rawCastValues || EMPTY_OBJ;
			for (let i = 0; i < needCastKeys.length; i++) {
				const key = needCastKeys[i];
				props[key] = resolvePropValue(options, rawCurrentProps, key, castValues[key], instance, !hasOwn(castValues, key));
			}
		}
		return hasAttrsChanged;
	}
	function resolvePropValue(options, props, key, value, instance, isAbsent) {
		const opt = options[key];
		if (opt != null) {
			const hasDefault = hasOwn(opt, "default");
			if (hasDefault && value === void 0) {
				const defaultValue = opt.default;
				if (opt.type !== Function && !opt.skipFactory && isFunction(defaultValue)) {
					const { propsDefaults } = instance;
					if (key in propsDefaults) value = propsDefaults[key];
					else {
						const reset = setCurrentInstance(instance);
						value = propsDefaults[key] = defaultValue.call(null, props);
						reset();
					}
				} else value = defaultValue;
				if (instance.ce) instance.ce._setProp(key, value);
			}
			if (opt[0]) {
				if (isAbsent && !hasDefault) value = false;
				else if (opt[1] && (value === "" || value === hyphenate(key))) value = true;
			}
		}
		return value;
	}
	var mixinPropsCache = /* @__PURE__ */ new WeakMap();
	function normalizePropsOptions(comp, appContext, asMixin = false) {
		const cache = asMixin ? mixinPropsCache : appContext.propsCache;
		const cached = cache.get(comp);
		if (cached) return cached;
		const raw = comp.props;
		const normalized = {};
		const needCastKeys = [];
		let hasExtends = false;
		if (!isFunction(comp)) {
			const extendProps = (raw2) => {
				hasExtends = true;
				const [props, keys] = normalizePropsOptions(raw2, appContext, true);
				extend(normalized, props);
				if (keys) needCastKeys.push(...keys);
			};
			if (!asMixin && appContext.mixins.length) appContext.mixins.forEach(extendProps);
			if (comp.extends) extendProps(comp.extends);
			if (comp.mixins) comp.mixins.forEach(extendProps);
		}
		if (!raw && !hasExtends) {
			if (isObject(comp)) cache.set(comp, EMPTY_ARR);
			return EMPTY_ARR;
		}
		if (isArray(raw)) for (let i = 0; i < raw.length; i++) {
			const normalizedKey = camelize(raw[i]);
			if (validatePropName(normalizedKey)) normalized[normalizedKey] = EMPTY_OBJ;
		}
		else if (raw) for (const key in raw) {
			const normalizedKey = camelize(key);
			if (validatePropName(normalizedKey)) {
				const opt = raw[key];
				const prop = normalized[normalizedKey] = isArray(opt) || isFunction(opt) ? { type: opt } : extend({}, opt);
				const propType = prop.type;
				let shouldCast = false;
				let shouldCastTrue = true;
				if (isArray(propType)) for (let index = 0; index < propType.length; ++index) {
					const type = propType[index];
					const typeName = isFunction(type) && type.name;
					if (typeName === "Boolean") {
						shouldCast = true;
						break;
					} else if (typeName === "String") shouldCastTrue = false;
				}
				else shouldCast = isFunction(propType) && propType.name === "Boolean";
				prop[0] = shouldCast;
				prop[1] = shouldCastTrue;
				if (shouldCast || hasOwn(prop, "default")) needCastKeys.push(normalizedKey);
			}
		}
		const res = [normalized, needCastKeys];
		if (isObject(comp)) cache.set(comp, res);
		return res;
	}
	function validatePropName(key) {
		if (key[0] !== "$" && !isReservedProp(key)) return true;
		return false;
	}
	var isInternalKey = (key) => key === "_" || key === "_ctx" || key === "$stable";
	var normalizeSlotValue = (value) => isArray(value) ? value.map(normalizeVNode) : [normalizeVNode(value)];
	var normalizeSlot = (key, rawSlot, ctx) => {
		if (rawSlot._n) return rawSlot;
		const normalized = withCtx((...args) => {
			return normalizeSlotValue(rawSlot(...args));
		}, ctx);
		normalized._c = false;
		return normalized;
	};
	var normalizeObjectSlots = (rawSlots, slots, instance) => {
		const ctx = rawSlots._ctx;
		for (const key in rawSlots) {
			if (isInternalKey(key)) continue;
			const value = rawSlots[key];
			if (isFunction(value)) slots[key] = normalizeSlot(key, value, ctx);
			else if (value != null) {
				const normalized = normalizeSlotValue(value);
				slots[key] = () => normalized;
			}
		}
	};
	var normalizeVNodeSlots = (instance, children) => {
		const normalized = normalizeSlotValue(children);
		instance.slots.default = () => normalized;
	};
	var assignSlots = (slots, children, optimized) => {
		for (const key in children) if (optimized || !isInternalKey(key)) slots[key] = children[key];
	};
	var initSlots = (instance, children, optimized) => {
		const slots = instance.slots = createInternalObject();
		if (instance.vnode.shapeFlag & 32) {
			const type = children._;
			if (type) {
				assignSlots(slots, children, optimized);
				if (optimized) def(slots, "_", type, true);
			} else normalizeObjectSlots(children, slots);
		} else if (children) normalizeVNodeSlots(instance, children);
	};
	var updateSlots = (instance, children, optimized) => {
		const { vnode, slots } = instance;
		let needDeletionCheck = true;
		let deletionComparisonTarget = EMPTY_OBJ;
		if (vnode.shapeFlag & 32) {
			const type = children._;
			if (type) {
				if (optimized && type === 1) needDeletionCheck = false;
				else assignSlots(slots, children, optimized);
			} else {
				needDeletionCheck = !children.$stable;
				normalizeObjectSlots(children, slots);
			}
			deletionComparisonTarget = children;
		} else if (children) {
			normalizeVNodeSlots(instance, children);
			deletionComparisonTarget = { default: 1 };
		}
		if (needDeletionCheck) {
			for (const key in slots) if (!isInternalKey(key) && deletionComparisonTarget[key] == null) delete slots[key];
		}
	};
	var queuePostRenderEffect = queueEffectWithSuspense;
	function createRenderer(options) {
		return baseCreateRenderer(options);
	}
	function baseCreateRenderer(options, createHydrationFns) {
		const target = getGlobalThis();
		target.__VUE__ = true;
		const { insert: hostInsert, remove: hostRemove, patchProp: hostPatchProp, createElement: hostCreateElement, createText: hostCreateText, createComment: hostCreateComment, setText: hostSetText, setElementText: hostSetElementText, parentNode: hostParentNode, nextSibling: hostNextSibling, setScopeId: hostSetScopeId = NOOP, insertStaticContent: hostInsertStaticContent } = options;
		const patch = (n1, n2, container, anchor = null, parentComponent = null, parentSuspense = null, namespace = void 0, slotScopeIds = null, optimized = !!n2.dynamicChildren) => {
			if (n1 === n2) return;
			if (n1 && !isSameVNodeType(n1, n2)) {
				anchor = getNextHostNode(n1);
				unmount(n1, parentComponent, parentSuspense, true);
				n1 = null;
			}
			if (n2.patchFlag === -2) {
				optimized = false;
				n2.dynamicChildren = null;
			}
			if (n2.dynamicChildren && n1 && n1.dynamicChildren && n1.dynamicChildren.hasOnce) {
				if (n2.dynamicChildren === EMPTY_ARR) n2.dynamicChildren = [];
				n2.dynamicChildren.hasOnce = true;
			}
			const { type, ref, shapeFlag } = n2;
			switch (type) {
				case Text:
					processText(n1, n2, container, anchor);
					break;
				case Comment:
					processCommentNode(n1, n2, container, anchor);
					break;
				case Static:
					if (n1 == null) mountStaticNode(n2, container, anchor, namespace);
					break;
				case Fragment:
					processFragment(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
					break;
				default: if (shapeFlag & 1) processElement(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				else if (shapeFlag & 6) processComponent(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				else if (shapeFlag & 64) type.process(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, internals);
				else if (shapeFlag & 128) type.process(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, internals);
			}
			if (ref != null && parentComponent) setRef(ref, n1 && n1.ref, parentSuspense, n2 || n1, !n2);
			else if (ref == null && n1 && n1.ref != null) setRef(n1.ref, null, parentSuspense, n1, true);
		};
		const processText = (n1, n2, container, anchor) => {
			if (n1 == null) hostInsert(n2.el = hostCreateText(n2.children), container, anchor);
			else {
				const el = n2.el = n1.el;
				if (n2.children !== n1.children) hostSetText(el, n2.children);
			}
		};
		const processCommentNode = (n1, n2, container, anchor) => {
			if (n1 == null) hostInsert(n2.el = hostCreateComment(n2.children || ""), container, anchor);
			else n2.el = n1.el;
		};
		const mountStaticNode = (n2, container, anchor, namespace) => {
			[n2.el, n2.anchor] = hostInsertStaticContent(n2.children, container, anchor, namespace, n2.el, n2.anchor);
		};
		const moveStaticNode = ({ el, anchor }, container, nextSibling) => {
			let next;
			while (el && el !== anchor) {
				next = hostNextSibling(el);
				hostInsert(el, container, nextSibling);
				el = next;
			}
			hostInsert(anchor, container, nextSibling);
		};
		const removeStaticNode = ({ el, anchor }) => {
			let next;
			while (el && el !== anchor) {
				next = hostNextSibling(el);
				hostRemove(el);
				el = next;
			}
			hostRemove(anchor);
		};
		const processElement = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			if (n2.type === "svg") namespace = "svg";
			else if (n2.type === "math") namespace = "mathml";
			if (n1 == null) mountElement(n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			else {
				const customElement = n1.el && n1.el._isVueCE ? n1.el : null;
				try {
					if (customElement) customElement._beginPatch();
					patchElement(n1, n2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				} finally {
					if (customElement) customElement._endPatch();
				}
			}
		};
		const mountElement = (vnode, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			let el;
			let vnodeHook;
			const { props, shapeFlag, transition, dirs } = vnode;
			el = vnode.el = hostCreateElement(vnode.type, namespace, props && props.is, props);
			if (shapeFlag & 8) hostSetElementText(el, vnode.children);
			else if (shapeFlag & 16) mountChildren(vnode.children, el, null, parentComponent, parentSuspense, resolveChildrenNamespace(vnode, namespace), slotScopeIds, optimized);
			if (dirs) invokeDirectiveHook(vnode, null, parentComponent, "created");
			setScopeId(el, vnode, vnode.scopeId, slotScopeIds, parentComponent);
			if (props) {
				for (const key in props) if (key !== "value" && !isReservedProp(key)) hostPatchProp(el, key, null, props[key], namespace, parentComponent);
				if ("value" in props) hostPatchProp(el, "value", null, props.value, namespace);
				if (vnodeHook = props.onVnodeBeforeMount) invokeVNodeHook(vnodeHook, parentComponent, vnode);
			}
			if (dirs) invokeDirectiveHook(vnode, null, parentComponent, "beforeMount");
			const needCallTransitionHooks = needTransition(parentSuspense, transition);
			if (needCallTransitionHooks) transition.beforeEnter(el);
			else if (transition && !transition.persisted) el[deferredEnterKey] = true;
			hostInsert(el, container, anchor);
			if ((vnodeHook = props && props.onVnodeMounted) || needCallTransitionHooks || dirs) queuePostRenderEffect(() => {
				vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
				needCallTransitionHooks && transition.enter(el);
				dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
			}, parentSuspense);
		};
		const setScopeId = (el, vnode, scopeId, slotScopeIds, parentComponent) => {
			if (scopeId) hostSetScopeId(el, scopeId);
			if (slotScopeIds) for (let i = 0; i < slotScopeIds.length; i++) hostSetScopeId(el, slotScopeIds[i]);
			if (parentComponent) {
				let subTree = parentComponent.subTree;
				if (vnode === subTree || isSuspense(subTree.type) && (subTree.ssContent === vnode || subTree.ssFallback === vnode)) {
					const parentVNode = parentComponent.vnode;
					setScopeId(el, parentVNode, parentVNode.scopeId, parentVNode.slotScopeIds, parentComponent.parent);
				}
			}
		};
		const mountChildren = (children, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, start = 0) => {
			for (let i = start; i < children.length; i++) {
				const child = children[i] = optimized ? cloneIfMounted(children[i]) : normalizeVNode(children[i]);
				patch(null, child, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			}
		};
		const patchElement = (n1, n2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			const el = n2.el = n1.el;
			let { patchFlag, dynamicChildren, dirs } = n2;
			patchFlag |= n1.patchFlag & 16;
			const oldProps = n1.props || EMPTY_OBJ;
			const newProps = n2.props || EMPTY_OBJ;
			let vnodeHook;
			parentComponent && toggleRecurse(parentComponent, false);
			if (vnodeHook = newProps.onVnodeBeforeUpdate) invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
			if (dirs) invokeDirectiveHook(n2, n1, parentComponent, "beforeUpdate");
			parentComponent && toggleRecurse(parentComponent, true);
			if (dynamicChildren && (!n1.dynamicChildren || n1.dynamicChildren.length !== dynamicChildren.length)) {
				patchFlag = 0;
				optimized = false;
				dynamicChildren = null;
			}
			if (oldProps.innerHTML && newProps.innerHTML == null || oldProps.textContent && newProps.textContent == null) hostSetElementText(el, "");
			if (dynamicChildren) patchBlockChildren(n1.dynamicChildren, dynamicChildren, el, parentComponent, parentSuspense, resolveChildrenNamespace(n2, namespace), slotScopeIds);
			else if (!optimized) patchChildren(n1, n2, el, null, parentComponent, parentSuspense, resolveChildrenNamespace(n2, namespace), slotScopeIds, false);
			if (patchFlag > 0) {
				if (patchFlag & 16) patchProps(el, oldProps, newProps, parentComponent, namespace);
				else {
					if (patchFlag & 2) {
						if (oldProps.class !== newProps.class) hostPatchProp(el, "class", null, newProps.class, namespace);
					}
					if (patchFlag & 4) hostPatchProp(el, "style", oldProps.style, newProps.style, namespace);
					if (patchFlag & 8) {
						const propsToUpdate = n2.dynamicProps;
						for (let i = 0; i < propsToUpdate.length; i++) {
							const key = propsToUpdate[i];
							const prev = oldProps[key];
							const next = newProps[key];
							if (next !== prev || key === "value") hostPatchProp(el, key, prev, next, namespace, parentComponent);
						}
					}
				}
				if (patchFlag & 1) {
					if (n1.children !== n2.children) hostSetElementText(el, n2.children);
				}
			} else if (!optimized && dynamicChildren == null) patchProps(el, oldProps, newProps, parentComponent, namespace);
			if ((vnodeHook = newProps.onVnodeUpdated) || dirs) queuePostRenderEffect(() => {
				vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
				dirs && invokeDirectiveHook(n2, n1, parentComponent, "updated");
			}, parentSuspense);
		};
		const patchBlockChildren = (oldChildren, newChildren, fallbackContainer, parentComponent, parentSuspense, namespace, slotScopeIds) => {
			for (let i = 0; i < newChildren.length; i++) {
				const oldVNode = oldChildren[i];
				const newVNode = newChildren[i];
				const oldEl = oldVNode.el || resolveAsyncComponentPlaceholder(oldVNode);
				const container = oldEl && (oldVNode.type === Fragment || !isSameVNodeType(oldVNode, newVNode) || oldVNode.shapeFlag & 198) ? hostParentNode(oldEl) : fallbackContainer;
				patch(oldVNode, newVNode, container, null, parentComponent, parentSuspense, namespace, slotScopeIds, true);
			}
		};
		const patchProps = (el, oldProps, newProps, parentComponent, namespace) => {
			if (oldProps !== newProps) {
				if (oldProps !== EMPTY_OBJ) {
					for (const key in oldProps) if (!isReservedProp(key) && !(key in newProps)) hostPatchProp(el, key, oldProps[key], null, namespace, parentComponent);
				}
				for (const key in newProps) {
					if (isReservedProp(key)) continue;
					const next = newProps[key];
					const prev = oldProps[key];
					if (next !== prev && key !== "value") hostPatchProp(el, key, prev, next, namespace, parentComponent);
				}
				if ("value" in newProps) hostPatchProp(el, "value", oldProps.value, newProps.value, namespace);
			}
		};
		const processFragment = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			const fragmentStartAnchor = n2.el = n1 ? n1.el : hostCreateText("");
			const fragmentEndAnchor = n2.anchor = n1 ? n1.anchor : hostCreateText("");
			let { patchFlag, dynamicChildren, slotScopeIds: fragmentSlotScopeIds } = n2;
			if (fragmentSlotScopeIds) slotScopeIds = slotScopeIds ? slotScopeIds.concat(fragmentSlotScopeIds) : fragmentSlotScopeIds;
			if (n1 == null) {
				hostInsert(fragmentStartAnchor, container, anchor);
				hostInsert(fragmentEndAnchor, container, anchor);
				mountChildren(n2.children || [], container, fragmentEndAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			} else if (patchFlag > 0 && patchFlag & 64 && dynamicChildren && n1.dynamicChildren && n1.dynamicChildren.length === dynamicChildren.length) {
				patchBlockChildren(n1.dynamicChildren, dynamicChildren, container, parentComponent, parentSuspense, namespace, slotScopeIds);
				if (n2.key != null || parentComponent && n2 === parentComponent.subTree) traverseStaticChildren(n1, n2, true);
			} else patchChildren(n1, n2, container, fragmentEndAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
		};
		const processComponent = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			n2.slotScopeIds = slotScopeIds;
			if (n1 == null) {
				if (n2.shapeFlag & 512) parentComponent.ctx.activate(n2, container, anchor, namespace, optimized);
				else mountComponent(n2, container, anchor, parentComponent, parentSuspense, namespace, optimized);
			} else updateComponent(n1, n2, optimized);
		};
		const mountComponent = (initialVNode, container, anchor, parentComponent, parentSuspense, namespace, optimized) => {
			const instance = initialVNode.component = createComponentInstance(initialVNode, parentComponent, parentSuspense);
			if (isKeepAlive(initialVNode)) instance.ctx.renderer = internals;
			setupComponent(instance, false, optimized);
			if (instance.asyncDep) {
				parentSuspense && parentSuspense.registerDep(instance, setupRenderEffect, optimized, namespace);
				if (!initialVNode.el) {
					const placeholder = instance.subTree = createVNode(Comment);
					processCommentNode(null, placeholder, container, anchor);
					initialVNode.placeholder = placeholder.el;
				}
			} else setupRenderEffect(instance, initialVNode, container, anchor, parentSuspense, namespace, optimized);
		};
		const updateComponent = (n1, n2, optimized) => {
			const instance = n2.component = n1.component;
			if (shouldUpdateComponent(n1, n2, optimized)) {
				if (instance.asyncDep && !instance.asyncResolved) {
					n2.el = n1.el;
					n2.placeholder = n1.placeholder;
					updateComponentPreRender(instance, n2, optimized);
					return;
				} else {
					instance.next = n2;
					instance.update();
				}
			} else {
				n2.el = n1.el;
				n2.placeholder = n1.placeholder;
				instance.vnode = n2;
			}
		};
		const setupRenderEffect = (instance, initialVNode, container, anchor, parentSuspense, namespace, optimized) => {
			const componentUpdateFn = () => {
				if (!instance.isMounted) {
					let vnodeHook;
					const { el, props } = initialVNode;
					const { bm, m, parent, root, type } = instance;
					const isAsyncWrapperVNode = isAsyncWrapper(initialVNode);
					toggleRecurse(instance, false);
					if (bm) invokeArrayFns(bm);
					if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeBeforeMount)) invokeVNodeHook(vnodeHook, parent, initialVNode);
					toggleRecurse(instance, true);
					if (el && hydrateNode) {
						const hydrateSubTree = () => {
							instance.subTree = renderComponentRoot(instance);
							hydrateNode(el, instance.subTree, instance, parentSuspense, null);
						};
						if (isAsyncWrapperVNode && type.__asyncHydrate) type.__asyncHydrate(el, instance, hydrateSubTree);
						else hydrateSubTree();
					} else {
						if (root.ce && root.ce._hasShadowRoot()) root.ce._injectChildStyle(type, instance.parent ? instance.parent.type : void 0);
						const subTree = instance.subTree = renderComponentRoot(instance);
						patch(null, subTree, container, anchor, instance, parentSuspense, namespace);
						initialVNode.el = subTree.el;
					}
					if (m) queuePostRenderEffect(m, parentSuspense);
					if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeMounted)) {
						const scopedInitialVNode = initialVNode;
						queuePostRenderEffect(() => invokeVNodeHook(vnodeHook, parent, scopedInitialVNode), parentSuspense);
					}
					if (initialVNode.shapeFlag & 256 || parent && isAsyncWrapper(parent.vnode) && parent.vnode.shapeFlag & 256) instance.a && queuePostRenderEffect(instance.a, parentSuspense);
					instance.isMounted = true;
					initialVNode = container = anchor = null;
				} else {
					let { next, bu, u, parent, vnode } = instance;
					{
						const unresolvedAsyncRoot = locateUnresolvedAsyncRoot(instance);
						if (unresolvedAsyncRoot) {
							if (next) {
								next.el = vnode.el;
								updateComponentPreRender(instance, next, optimized);
							}
							unresolvedAsyncRoot.asyncDep.then(() => {
								const retry = () => {
									if (instance.job.flags & 8) return;
									if (parentSuspense && parentSuspense.pendingBranch) queuePostRenderEffect(retry, parentSuspense);
									else update();
								};
								retry.flags = 48;
								queuePostRenderEffect(retry, parentSuspense);
							});
							return;
						}
					}
					let originNext = next;
					let vnodeHook;
					toggleRecurse(instance, false);
					if (next) {
						next.el = vnode.el;
						updateComponentPreRender(instance, next, optimized);
					} else next = vnode;
					if (bu) invokeArrayFns(bu);
					if (vnodeHook = next.props && next.props.onVnodeBeforeUpdate) invokeVNodeHook(vnodeHook, parent, next, vnode);
					toggleRecurse(instance, true);
					const nextTree = renderComponentRoot(instance);
					const prevTree = instance.subTree;
					instance.subTree = nextTree;
					patch(prevTree, nextTree, hostParentNode(prevTree.el || resolveAsyncComponentPlaceholder(prevTree)), getNextHostNode(prevTree), instance, parentSuspense, namespace);
					next.el = nextTree.el;
					if (originNext === null) updateHOCHostEl(instance, nextTree.el);
					if (u) queuePostRenderEffect(u, parentSuspense);
					if (vnodeHook = next.props && next.props.onVnodeUpdated) queuePostRenderEffect(() => invokeVNodeHook(vnodeHook, parent, next, vnode), parentSuspense);
				}
			};
			instance.scope.on();
			const effect = instance.effect = new ReactiveEffect(componentUpdateFn);
			instance.scope.off();
			const update = instance.update = effect.run.bind(effect);
			const job = instance.job = effect.runIfDirty.bind(effect);
			job.i = instance;
			job.id = instance.uid;
			effect.scheduler = () => queueJob(job);
			toggleRecurse(instance, true);
			update();
		};
		const updateComponentPreRender = (instance, nextVNode, optimized) => {
			nextVNode.component = instance;
			const prevProps = instance.vnode.props;
			instance.vnode = nextVNode;
			instance.next = null;
			updateProps(instance, nextVNode.props, prevProps, optimized);
			updateSlots(instance, nextVNode.children, optimized);
			pauseTracking();
			flushPreFlushCbs(instance);
			resetTracking();
		};
		const patchChildren = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized = false) => {
			const c1 = n1 && n1.children;
			const prevShapeFlag = n1 ? n1.shapeFlag : 0;
			const c2 = n2.children;
			const { patchFlag, shapeFlag } = n2;
			if (patchFlag > 0) {
				if (patchFlag & 128) {
					patchKeyedChildren(c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
					return;
				} else if (patchFlag & 256) {
					patchUnkeyedChildren(c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
					return;
				}
			}
			if (shapeFlag & 8) {
				if (prevShapeFlag & 16) unmountChildren(c1, parentComponent, parentSuspense);
				if (c2 !== c1) hostSetElementText(container, c2);
			} else if (prevShapeFlag & 16) {
				if (shapeFlag & 16) patchKeyedChildren(c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				else unmountChildren(c1, parentComponent, parentSuspense, true);
			} else {
				if (prevShapeFlag & 8) hostSetElementText(container, "");
				if (shapeFlag & 16) mountChildren(c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			}
		};
		const patchUnkeyedChildren = (c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			c1 = c1 || EMPTY_ARR;
			c2 = c2 || EMPTY_ARR;
			const oldLength = c1.length;
			const newLength = c2.length;
			const commonLength = Math.min(oldLength, newLength);
			let i = 0;
			for (; i < commonLength; i++) {
				const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
				patch(c1[i], nextChild, container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			}
			if (oldLength > newLength) unmountChildren(c1, parentComponent, parentSuspense, true, false, commonLength);
			else mountChildren(c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, commonLength);
		};
		const patchKeyedChildren = (c1, c2, container, parentAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			let i = 0;
			const l2 = c2.length;
			let e1 = c1.length - 1;
			let e2 = l2 - 1;
			while (i <= e1 && i <= e2) {
				const n1 = c1[i];
				const n2 = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
				if (isSameVNodeType(n1, n2)) patch(n1, n2, container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				else break;
				i++;
			}
			while (i <= e1 && i <= e2) {
				const n1 = c1[e1];
				const n2 = c2[e2] = optimized ? cloneIfMounted(c2[e2]) : normalizeVNode(c2[e2]);
				if (isSameVNodeType(n1, n2)) patch(n1, n2, container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				else break;
				e1--;
				e2--;
			}
			if (i > e1) {
				if (i <= e2) {
					const nextPos = e2 + 1;
					const anchor = nextPos < l2 ? c2[nextPos].el : parentAnchor;
					while (i <= e2) {
						patch(null, c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]), container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
						i++;
					}
				}
			} else if (i > e2) while (i <= e1) {
				unmount(c1[i], parentComponent, parentSuspense, true);
				i++;
			}
			else {
				const s1 = i;
				const s2 = i;
				const keyToNewIndexMap = /* @__PURE__ */ new Map();
				for (i = s2; i <= e2; i++) {
					const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
					if (nextChild.key != null) keyToNewIndexMap.set(nextChild.key, i);
				}
				let j;
				let patched = 0;
				const toBePatched = e2 - s2 + 1;
				let moved = false;
				let maxNewIndexSoFar = 0;
				const newIndexToOldIndexMap = new Array(toBePatched);
				for (i = 0; i < toBePatched; i++) newIndexToOldIndexMap[i] = 0;
				for (i = s1; i <= e1; i++) {
					const prevChild = c1[i];
					if (patched >= toBePatched) {
						unmount(prevChild, parentComponent, parentSuspense, true);
						continue;
					}
					let newIndex;
					if (prevChild.key != null) newIndex = keyToNewIndexMap.get(prevChild.key);
					else for (j = s2; j <= e2; j++) if (newIndexToOldIndexMap[j - s2] === 0 && isSameVNodeType(prevChild, c2[j])) {
						newIndex = j;
						break;
					}
					if (newIndex === void 0) unmount(prevChild, parentComponent, parentSuspense, true);
					else {
						newIndexToOldIndexMap[newIndex - s2] = i + 1;
						if (newIndex >= maxNewIndexSoFar) maxNewIndexSoFar = newIndex;
						else moved = true;
						patch(prevChild, c2[newIndex], container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
						patched++;
					}
				}
				const increasingNewIndexSequence = moved ? getSequence(newIndexToOldIndexMap) : EMPTY_ARR;
				j = increasingNewIndexSequence.length - 1;
				for (i = toBePatched - 1; i >= 0; i--) {
					const nextIndex = s2 + i;
					const nextChild = c2[nextIndex];
					const anchorVNode = c2[nextIndex + 1];
					const anchor = nextIndex + 1 < l2 ? anchorVNode.el || resolveAsyncComponentPlaceholder(anchorVNode) : parentAnchor;
					if (newIndexToOldIndexMap[i] === 0) patch(null, nextChild, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
					else if (moved) {
						if (j < 0 || i !== increasingNewIndexSequence[j]) move(nextChild, container, anchor, 2);
						else j--;
					}
				}
			}
		};
		const move = (vnode, container, anchor, moveType, parentSuspense = null) => {
			const { el, type, transition, children, shapeFlag } = vnode;
			if (shapeFlag & 6) {
				move(vnode.component.subTree, container, anchor, moveType);
				return;
			}
			if (shapeFlag & 128) {
				vnode.suspense.move(container, anchor, moveType);
				return;
			}
			if (shapeFlag & 64) {
				type.move(vnode, container, anchor, internals);
				return;
			}
			if (type === Fragment) {
				hostInsert(el, container, anchor);
				for (let i = 0; i < children.length; i++) move(children[i], container, anchor, moveType);
				hostInsert(vnode.anchor, container, anchor);
				return;
			}
			if (type === Static) {
				moveStaticNode(vnode, container, anchor);
				return;
			}
			if (moveType !== 2 && shapeFlag & 1 && transition) {
				if (moveType === 0) {
					if (transition.persisted && !el[leaveCbKey]) hostInsert(el, container, anchor);
					else {
						transition.beforeEnter(el);
						hostInsert(el, container, anchor);
						queuePostRenderEffect(() => transition.enter(el), parentSuspense);
					}
				} else {
					const { leave, delayLeave, afterLeave } = transition;
					const remove2 = () => {
						if (vnode.ctx.isUnmounted) hostRemove(el);
						else hostInsert(el, container, anchor);
					};
					const performLeave = () => {
						const wasLeaving = el._isLeaving || !!el[leaveCbKey];
						if (el._isLeaving) el[leaveCbKey](true);
						if (transition.persisted && !wasLeaving) remove2();
						else leave(el, () => {
							remove2();
							afterLeave && afterLeave();
						});
					};
					if (delayLeave) delayLeave(el, remove2, performLeave);
					else performLeave();
				}
			} else hostInsert(el, container, anchor);
		};
		const unmount = (vnode, parentComponent, parentSuspense, doRemove = false, optimized = false) => {
			const { type, props, ref, children, dynamicChildren, shapeFlag, patchFlag, dirs, cacheIndex, memo } = vnode;
			if (patchFlag === -2 || dynamicChildren && dynamicChildren.hasOnce) optimized = false;
			if (ref != null) {
				pauseTracking();
				setRef(ref, null, parentSuspense, vnode, true);
				resetTracking();
			}
			if (cacheIndex != null && (!vnode.ctx || vnode.ctx === parentComponent)) parentComponent.renderCache[cacheIndex] = void 0;
			if (shapeFlag & 256 && parentComponent.ctx.deactivate(vnode)) return;
			const shouldInvokeDirs = shapeFlag & 1 && dirs;
			const shouldInvokeVnodeHook = !isAsyncWrapper(vnode);
			let vnodeHook;
			if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeBeforeUnmount)) invokeVNodeHook(vnodeHook, parentComponent, vnode);
			if (shapeFlag & 6) unmountComponent(vnode.component, parentSuspense, doRemove);
			else {
				if (shapeFlag & 128) {
					vnode.suspense.unmount(parentSuspense, doRemove);
					return;
				}
				if (shouldInvokeDirs) invokeDirectiveHook(vnode, null, parentComponent, "beforeUnmount");
				if (shapeFlag & 64) vnode.type.remove(vnode, parentComponent, parentSuspense, internals, doRemove);
				else if (dynamicChildren && !dynamicChildren.hasOnce && (type !== Fragment || patchFlag > 0 && patchFlag & 64)) unmountChildren(dynamicChildren, parentComponent, parentSuspense, false, true);
				else if (type === Fragment && patchFlag & 384 || !optimized && shapeFlag & 16) unmountChildren(children, parentComponent, parentSuspense);
				if (doRemove) remove(vnode);
			}
			const shouldInvalidateMemo = memo != null && cacheIndex == null;
			if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeUnmounted) || shouldInvokeDirs || shouldInvalidateMemo) queuePostRenderEffect(() => {
				vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
				shouldInvokeDirs && invokeDirectiveHook(vnode, null, parentComponent, "unmounted");
				if (shouldInvalidateMemo) vnode.el = null;
			}, parentSuspense);
		};
		const remove = (vnode) => {
			const { type, el, anchor, transition } = vnode;
			const isFragment = type === Fragment;
			if (isFragment && !transition) {
				removeFragment(el, anchor);
				return;
			}
			if (type === Static) {
				removeStaticNode(vnode);
				if (transition && !transition.persisted && transition.afterLeave) transition.afterLeave();
				return;
			}
			const leavingNode = isFragment ? getTransitionRoot(vnode) : vnode;
			const performRemove = () => {
				if (isFragment) {
					if (hostParentNode(el)) removeFragment(el, anchor);
				} else hostRemove(el);
				if (transition && !transition.persisted && transition.afterLeave) transition.afterLeave();
			};
			if (leavingNode && leavingNode.shapeFlag & 1 && transition && !transition.persisted) {
				const { leave, delayLeave } = transition;
				const leavingEl = leavingNode.el;
				const performLeave = () => leave(leavingEl, performRemove);
				if (delayLeave) delayLeave(leavingEl, performRemove, performLeave);
				else performLeave();
			} else performRemove();
		};
		const removeFragment = (cur, end) => {
			let next;
			while (cur !== end) {
				next = hostNextSibling(cur);
				hostRemove(cur);
				cur = next;
			}
			hostRemove(end);
		};
		const unmountComponent = (instance, parentSuspense, doRemove) => {
			const { bum, scope, job, subTree, um, m, a } = instance;
			invalidateMount(m);
			invalidateMount(a);
			if (bum) invokeArrayFns(bum);
			scope.stop();
			if (job) {
				job.flags |= 8;
				unmount(subTree, instance, parentSuspense, doRemove);
			} else if (subTree) {
				subTree.transition = instance.vnode.transition;
				unmount(subTree, instance, parentSuspense, doRemove);
			}
			if (um) queuePostRenderEffect(um, parentSuspense);
			const markUnmounted = () => {
				instance.isUnmounted = true;
			};
			markUnmounted.flags = 16;
			queuePostRenderEffect(markUnmounted, parentSuspense);
		};
		const unmountChildren = (children, parentComponent, parentSuspense, doRemove = false, optimized = false, start = 0) => {
			for (let i = start; i < children.length; i++) unmount(children[i], parentComponent, parentSuspense, doRemove, optimized);
		};
		const getNextHostNode = (vnode) => {
			if (vnode.shapeFlag & 6) return getNextHostNode(vnode.component.subTree);
			if (vnode.shapeFlag & 128) return vnode.suspense.next();
			const el = hostNextSibling(vnode.anchor || vnode.el);
			const teleportEnd = el && el[TeleportEndKey];
			return teleportEnd ? hostNextSibling(teleportEnd) : el;
		};
		const render = (vnode, container, namespace) => {
			flushOnAppMount(() => {
				if (vnode == null) {
					if (container._vnode) unmount(container._vnode, null, null, true);
				} else patch(container._vnode || null, vnode, container, null, null, null, namespace);
				container._vnode = vnode;
			}, vnode && container._vnode ? void 0 : vnode && vnode.component ? vnode.component.uid : getNextUid());
		};
		const internals = {
			p: patch,
			um: unmount,
			m: move,
			r: remove,
			mt: mountComponent,
			mc: mountChildren,
			pc: patchChildren,
			pbc: patchBlockChildren,
			n: getNextHostNode,
			o: options
		};
		let hydrate;
		let hydrateNode;
		if (createHydrationFns) [hydrate, hydrateNode] = createHydrationFns(internals);
		return {
			render,
			hydrate,
			createApp: createAppAPI(render, hydrate)
		};
	}
	function resolveChildrenNamespace({ type, props }, currentNamespace) {
		return currentNamespace === "svg" && type === "foreignObject" || currentNamespace === "mathml" && type === "annotation-xml" && props && props.encoding && props.encoding.includes("html") ? void 0 : currentNamespace;
	}
	function toggleRecurse({ effect, job }, allowed) {
		if (allowed) {
			effect.flags |= 32;
			job.flags |= 4;
		} else {
			effect.flags &= -33;
			job.flags &= -5;
		}
	}
	function needTransition(parentSuspense, transition) {
		return (!parentSuspense || parentSuspense && !parentSuspense.pendingBranch) && transition && !transition.persisted;
	}
	function traverseStaticChildren(n1, n2, shallow = false) {
		const ch1 = n1.children;
		const ch2 = n2.children;
		if (isArray(ch1) && isArray(ch2)) for (let i = 0; i < ch1.length; i++) {
			const c1 = ch1[i];
			let c2 = ch2[i];
			if (c2.shapeFlag & 1 && !c2.dynamicChildren) {
				if (c2.patchFlag <= 0 || c2.patchFlag === 32) {
					c2 = ch2[i] = cloneIfMounted(ch2[i]);
					c2.el = c1.el;
				}
				if (!shallow && c2.patchFlag !== -2) traverseStaticChildren(c1, c2);
			}
			if (c2.type === Text) {
				if (c2.patchFlag === -1) c2 = ch2[i] = cloneIfMounted(c2);
				c2.el = c1.el;
			}
			if (c2.type === Static) {
				c2 = ch2[i] = cloneIfMounted(c2);
				c2.el = c1.el;
				c2.anchor = c1.anchor;
			}
			if (c2.type === Comment && !c2.el) c2.el = c1.el;
		}
	}
	function getSequence(arr) {
		const p = arr.slice();
		const result = [0];
		let i, j, u, v, c;
		const len = arr.length;
		for (i = 0; i < len; i++) {
			const arrI = arr[i];
			if (arrI !== 0) {
				j = result[result.length - 1];
				if (arr[j] < arrI) {
					p[i] = j;
					result.push(i);
					continue;
				}
				u = 0;
				v = result.length - 1;
				while (u < v) {
					c = u + v >> 1;
					if (arr[result[c]] < arrI) u = c + 1;
					else v = c;
				}
				if (arrI < arr[result[u]]) {
					if (u > 0) p[i] = result[u - 1];
					result[u] = i;
				}
			}
		}
		u = result.length;
		v = result[u - 1];
		while (u-- > 0) {
			result[u] = v;
			v = p[v];
		}
		return result;
	}
	function locateUnresolvedAsyncRoot(instance) {
		const subComponent = instance.subTree.component;
		if (subComponent) {
			if (subComponent.asyncDep && !subComponent.asyncResolved) return subComponent;
			else return locateUnresolvedAsyncRoot(subComponent);
		}
	}
	function invalidateMount(hooks) {
		if (hooks) for (let i = 0; i < hooks.length; i++) hooks[i].flags |= 8;
	}
	function resolveAsyncComponentPlaceholder(anchorVnode) {
		if (anchorVnode.placeholder) return anchorVnode.placeholder;
		const instance = anchorVnode.component;
		if (instance) return resolveAsyncComponentPlaceholder(instance.subTree);
		const suspense = anchorVnode.suspense;
		if (suspense && suspense.activeBranch) return resolveAsyncComponentPlaceholder(suspense.activeBranch);
		return null;
	}
	var isSuspense = (type) => type.__isSuspense;
	var deferredEnterKey = /* @__PURE__ */ Symbol("_deferredEnter");
	function queueEffectWithSuspense(fn, suspense) {
		if (suspense && suspense.pendingBranch) {
			if (isArray(fn)) suspense.effects.push(...fn);
			else suspense.effects.push(fn);
		} else queuePostFlushCb(fn);
	}
	var Fragment = /* @__PURE__ */ Symbol.for("v-fgt");
	var Text = /* @__PURE__ */ Symbol.for("v-txt");
	var Comment = /* @__PURE__ */ Symbol.for("v-cmt");
	var Static = /* @__PURE__ */ Symbol.for("v-stc");
	var blockStack = [];
	var currentBlock = null;
	function openBlock(disableTracking = false) {
		blockStack.push(currentBlock = disableTracking ? null : []);
	}
	function closeBlock() {
		blockStack.pop();
		currentBlock = blockStack[blockStack.length - 1] || null;
	}
	var isBlockTreeEnabled = 1;
	function setBlockTracking(value, inVOnce = false) {
		isBlockTreeEnabled += value;
		if (value < 0 && currentBlock && inVOnce) currentBlock.hasOnce = true;
	}
	function setupBlock(vnode) {
		vnode.dynamicChildren = isBlockTreeEnabled > 0 ? currentBlock || EMPTY_ARR : null;
		closeBlock();
		if (isBlockTreeEnabled > 0 && currentBlock) currentBlock.push(vnode);
		return vnode;
	}
	function createElementBlock(type, props, children, patchFlag, dynamicProps, shapeFlag) {
		return setupBlock(createBaseVNode(type, props, children, patchFlag, dynamicProps, shapeFlag, true));
	}
	function createBlock(type, props, children, patchFlag, dynamicProps) {
		return setupBlock(createVNode(type, props, children, patchFlag, dynamicProps, true));
	}
	function isVNode(value) {
		return value ? value.__v_isVNode === true : false;
	}
	function isSameVNodeType(n1, n2) {
		return n1.type === n2.type && n1.key === n2.key;
	}
	var normalizeKey = ({ key }) => key != null ? key : null;
	var normalizeRef = ({ ref, ref_key, ref_for }) => {
		if (typeof ref === "number") ref = "" + ref;
		return ref != null ? isString(ref) || /* @__PURE__ */ isRef(ref) || isFunction(ref) ? {
			i: currentRenderingInstance,
			r: ref,
			k: ref_key,
			f: !!ref_for
		} : ref : null;
	};
	function createBaseVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, shapeFlag = type === Fragment ? 0 : 1, isBlockNode = false, needFullChildrenNormalization = false) {
		const vnode = {
			__v_isVNode: true,
			__v_skip: true,
			type,
			props,
			key: props && normalizeKey(props),
			ref: props && normalizeRef(props),
			scopeId: currentScopeId,
			slotScopeIds: null,
			children,
			component: null,
			suspense: null,
			ssContent: null,
			ssFallback: null,
			dirs: null,
			transition: null,
			el: null,
			anchor: null,
			target: null,
			targetStart: null,
			targetAnchor: null,
			staticCount: 0,
			shapeFlag,
			patchFlag,
			dynamicProps,
			dynamicChildren: null,
			appContext: null,
			ctx: currentRenderingInstance
		};
		if (needFullChildrenNormalization) {
			normalizeChildren(vnode, children);
			if (shapeFlag & 128) type.normalize(vnode);
		} else if (children) vnode.shapeFlag |= isString(children) ? 8 : 16;
		if (isBlockTreeEnabled > 0 && !isBlockNode && currentBlock && (vnode.patchFlag > 0 || shapeFlag & 6) && vnode.patchFlag !== 32) currentBlock.push(vnode);
		return vnode;
	}
	var createVNode = _createVNode;
	function _createVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, isBlockNode = false) {
		if (!type || type === NULL_DYNAMIC_COMPONENT) type = Comment;
		if (isVNode(type)) {
			const cloned = cloneVNode(type, props, true);
			if (children) normalizeChildren(cloned, children);
			if (isBlockTreeEnabled > 0 && !isBlockNode && currentBlock) {
				const index = cloned.shapeFlag & 6 ? currentBlock.indexOf(type) : -1;
				if (index > -1) currentBlock[index] = cloned;
				else currentBlock.push(cloned);
			}
			cloned.patchFlag = -2;
			return cloned;
		}
		if (isClassComponent(type)) type = type.__vccOpts;
		if (props) {
			props = guardReactiveProps(props);
			let { class: klass, style } = props;
			if (klass && !isString(klass)) props.class = normalizeClass(klass);
			if (isObject(style)) {
				if (/* @__PURE__ */ isProxy(style) && !isArray(style)) style = extend({}, style);
				props.style = normalizeStyle(style);
			}
		}
		const shapeFlag = isString(type) ? 1 : isSuspense(type) ? 128 : isTeleport(type) ? 64 : isObject(type) ? 4 : isFunction(type) ? 2 : 0;
		return createBaseVNode(type, props, children, patchFlag, dynamicProps, shapeFlag, isBlockNode, true);
	}
	function guardReactiveProps(props) {
		if (!props) return null;
		if (/* @__PURE__ */ isProxy(props)) return extend({}, props);
		return isInternalObject(props) ? extend({}, props[rawAttrsKey] || props) : props;
	}
	function cloneVNode(vnode, extraProps, mergeRef = false, cloneTransition = false) {
		const { props, ref, patchFlag, children, transition } = vnode;
		const mergedProps = extraProps ? mergeProps(props || {}, extraProps) : props;
		const cloned = {
			__v_isVNode: true,
			__v_skip: true,
			type: vnode.type,
			props: mergedProps,
			key: mergedProps && normalizeKey(mergedProps),
			ref: extraProps && extraProps.ref ? mergeRef && ref ? isArray(ref) ? ref.concat(normalizeRef(extraProps)) : [ref, normalizeRef(extraProps)] : normalizeRef(extraProps) : ref,
			scopeId: vnode.scopeId,
			slotScopeIds: vnode.slotScopeIds,
			children,
			target: vnode.target,
			targetStart: vnode.targetStart,
			targetAnchor: vnode.targetAnchor,
			staticCount: vnode.staticCount,
			shapeFlag: vnode.shapeFlag,
			patchFlag: extraProps && vnode.type !== Fragment ? patchFlag === -1 ? 16 : patchFlag | 16 : patchFlag,
			dynamicProps: vnode.dynamicProps,
			dynamicChildren: vnode.dynamicChildren,
			appContext: vnode.appContext,
			dirs: vnode.dirs,
			transition,
			component: vnode.component,
			suspense: vnode.suspense,
			ssContent: vnode.ssContent && cloneVNode(vnode.ssContent),
			ssFallback: vnode.ssFallback && cloneVNode(vnode.ssFallback),
			placeholder: vnode.placeholder,
			el: vnode.el,
			anchor: vnode.anchor,
			ctx: vnode.ctx,
			ce: vnode.ce,
			cacheIndex: vnode.cacheIndex
		};
		if (transition && cloneTransition) setTransitionHooks(cloned, transition.clone(cloned));
		return cloned;
	}
	function createTextVNode(text = " ", flag = 0) {
		return createVNode(Text, null, text, flag);
	}
	function createStaticVNode(content, numberOfNodes) {
		const vnode = createVNode(Static, null, content);
		vnode.staticCount = numberOfNodes;
		return vnode;
	}
	function createCommentVNode(text = "", asBlock = false) {
		return asBlock ? (openBlock(), createBlock(Comment, null, text)) : createVNode(Comment, null, text);
	}
	function normalizeVNode(child) {
		if (child == null || typeof child === "boolean") return createVNode(Comment);
		else if (isArray(child)) return createVNode(Fragment, null, child.slice());
		else if (isVNode(child)) return cloneIfMounted(child);
		else return createVNode(Text, null, String(child));
	}
	function cloneIfMounted(child) {
		return child.el === null && child.patchFlag !== -1 || child.memo ? child : cloneVNode(child);
	}
	function normalizeChildren(vnode, children) {
		let type = 0;
		const { shapeFlag } = vnode;
		if (children == null) children = null;
		else if (isArray(children)) type = 16;
		else if (typeof children === "object") {
			if (shapeFlag & 65) {
				const slot = children.default;
				if (slot) {
					slot._c && (slot._d = false);
					normalizeChildren(vnode, slot());
					slot._c && (slot._d = true);
				}
				return;
			} else {
				type = 32;
				const slotFlag = children._;
				if (!slotFlag && !isInternalObject(children)) children._ctx = currentRenderingInstance;
				else if (slotFlag === 3 && currentRenderingInstance) {
					if (currentRenderingInstance.slots._ === 1) children._ = 1;
					else {
						children._ = 2;
						vnode.patchFlag |= 1024;
					}
				}
			}
		} else if (isFunction(children)) {
			if (shapeFlag & 65) {
				normalizeChildren(vnode, { default: children });
				return;
			}
			children = {
				default: children,
				_ctx: currentRenderingInstance
			};
			type = 32;
		} else {
			children = String(children);
			if (shapeFlag & 64) {
				type = 16;
				children = [createTextVNode(children)];
			} else type = 8;
		}
		vnode.children = children;
		vnode.shapeFlag |= type;
	}
	function mergeProps(...args) {
		const ret = {};
		for (let i = 0; i < args.length; i++) {
			const toMerge = args[i];
			for (const key in toMerge) if (key === "class") {
				if (ret.class !== toMerge.class) ret.class = normalizeClass([ret.class, toMerge.class]);
			} else if (key === "style") ret.style = normalizeStyle([ret.style, toMerge.style]);
			else if (isOn(key)) {
				const existing = ret[key];
				const incoming = toMerge[key];
				if (incoming && existing !== incoming && !(isArray(existing) && existing.includes(incoming))) ret[key] = existing ? [].concat(existing, incoming) : incoming;
				else if (incoming == null && existing == null && !isModelListener(key)) ret[key] = incoming;
			} else if (key !== "") ret[key] = toMerge[key];
		}
		return ret;
	}
	function invokeVNodeHook(hook, instance, vnode, prevVNode = null) {
		callWithAsyncErrorHandling(hook, instance, 7, [vnode, prevVNode]);
	}
	var emptyAppContext = /* @__PURE__ */ createAppContext();
	var uid = 0;
	function getNextUid() {
		return uid;
	}
	function createComponentInstance(vnode, parent, suspense) {
		const type = vnode.type;
		const appContext = (parent ? parent.appContext : vnode.appContext) || emptyAppContext;
		const instance = {
			uid: uid++,
			vnode,
			type,
			parent,
			appContext,
			root: null,
			next: null,
			subTree: null,
			effect: null,
			update: null,
			job: null,
			scope: new EffectScope(true),
			render: null,
			proxy: null,
			exposed: null,
			exposeProxy: null,
			withProxy: null,
			provides: parent ? parent.provides : Object.create(appContext.provides),
			ids: parent ? parent.ids : [
				"",
				0,
				0
			],
			accessCache: null,
			renderCache: [],
			components: null,
			directives: null,
			propsOptions: normalizePropsOptions(type, appContext),
			emitsOptions: normalizeEmitsOptions(type, appContext),
			emit: null,
			emitted: null,
			propsDefaults: EMPTY_OBJ,
			inheritAttrs: type.inheritAttrs,
			ctx: EMPTY_OBJ,
			data: EMPTY_OBJ,
			props: EMPTY_OBJ,
			attrs: EMPTY_OBJ,
			slots: EMPTY_OBJ,
			refs: EMPTY_OBJ,
			setupState: EMPTY_OBJ,
			setupContext: null,
			suspense,
			suspenseId: suspense ? suspense.pendingId : 0,
			asyncDep: null,
			asyncResolved: false,
			isMounted: false,
			isUnmounted: false,
			isDeactivated: false,
			bc: null,
			c: null,
			bm: null,
			m: null,
			bu: null,
			u: null,
			um: null,
			bum: null,
			da: null,
			a: null,
			rtg: null,
			rtc: null,
			ec: null,
			sp: null
		};
		instance.ctx = { _: instance };
		instance.root = parent ? parent.root : instance;
		instance.emit = emit.bind(null, instance);
		if (vnode.ce) vnode.ce(instance);
		return instance;
	}
	var currentInstance = null;
	var getCurrentInstance = () => currentInstance || currentRenderingInstance;
	var internalSetCurrentInstance;
	var setInSSRSetupState;
	{
		const g = getGlobalThis();
		const registerGlobalSetter = (key, setter) => {
			let setters;
			if (!(setters = g[key])) setters = g[key] = [];
			setters.push(setter);
			return (v) => {
				if (setters.length > 1) setters.forEach((set) => set(v));
				else setters[0](v);
			};
		};
		internalSetCurrentInstance = registerGlobalSetter(`__VUE_INSTANCE_SETTERS__`, (v) => currentInstance = v);
		setInSSRSetupState = registerGlobalSetter(`__VUE_SSR_SETTERS__`, (v) => isInSSRComponentSetup = v);
	}
	var setCurrentInstance = (instance) => {
		const prev = currentInstance;
		internalSetCurrentInstance(instance);
		instance.scope.on();
		return () => {
			instance.scope.off();
			internalSetCurrentInstance(prev);
		};
	};
	var unsetCurrentInstance = () => {
		currentInstance && currentInstance.scope.off();
		internalSetCurrentInstance(null);
	};
	function isStatefulComponent(instance) {
		return instance.vnode.shapeFlag & 4;
	}
	var isInSSRComponentSetup = false;
	function setupComponent(instance, isSSR = false, optimized = false) {
		isSSR && setInSSRSetupState(isSSR);
		const { props, children } = instance.vnode;
		const isStateful = isStatefulComponent(instance);
		initProps(instance, props, isStateful, isSSR);
		initSlots(instance, children, optimized || isSSR);
		const setupResult = isStateful ? setupStatefulComponent(instance, isSSR) : void 0;
		isSSR && setInSSRSetupState(false);
		return setupResult;
	}
	function setupStatefulComponent(instance, isSSR) {
		const Component = instance.type;
		instance.accessCache = /* @__PURE__ */ Object.create(null);
		instance.proxy = new Proxy(instance.ctx, PublicInstanceProxyHandlers);
		const { setup } = Component;
		if (setup) {
			pauseTracking();
			const setupContext = instance.setupContext = setup.length > 1 ? createSetupContext(instance) : null;
			const reset = setCurrentInstance(instance);
			const setupResult = callWithErrorHandling(setup, instance, 0, [instance.props, setupContext]);
			const isAsyncSetup = isPromise(setupResult);
			resetTracking();
			reset();
			if ((isAsyncSetup || instance.sp) && !isAsyncWrapper(instance)) markAsyncBoundary(instance);
			if (isAsyncSetup) {
				setupResult.then(unsetCurrentInstance, unsetCurrentInstance);
				if (isSSR) return setupResult.then((resolvedResult) => {
					setInSSRSetupState(true);
					try {
						handleSetupResult(instance, resolvedResult, isSSR);
					} finally {
						setInSSRSetupState(false);
					}
				}).catch((e) => {
					handleError(e, instance, 0, void 0, true);
					instance.ssrRender = (_, push) => push("<!---->");
				});
				else instance.asyncDep = setupResult;
			} else handleSetupResult(instance, setupResult, isSSR);
		} else finishComponentSetup(instance, isSSR);
	}
	function handleSetupResult(instance, setupResult, isSSR) {
		if (isFunction(setupResult)) {
			if (instance.type.__ssrInlineRender) instance.ssrRender = setupResult;
			else instance.render = setupResult;
		} else if (isObject(setupResult)) instance.setupState = proxyRefs(setupResult);
		finishComponentSetup(instance, isSSR);
	}
	var compile;
	var installWithProxy;
	function finishComponentSetup(instance, isSSR, skipOptions) {
		const Component = instance.type;
		if (!instance.render) {
			if (!isSSR && compile && !Component.render) {
				const template = Component.template || resolveMergedOptions(instance).template;
				if (template) {
					const { isCustomElement, compilerOptions } = instance.appContext.config;
					const { delimiters, compilerOptions: componentCompilerOptions } = Component;
					Component.render = compile(template, extend(extend({
						isCustomElement,
						delimiters
					}, compilerOptions), componentCompilerOptions));
				}
			}
			instance.render = Component.render || NOOP;
			if (installWithProxy) installWithProxy(instance);
		}
		{
			const reset = setCurrentInstance(instance);
			pauseTracking();
			try {
				applyOptions(instance);
			} finally {
				resetTracking();
				reset();
			}
		}
	}
	var rawAttrsKey = /* @__PURE__ */ Symbol();
	var attrsProxyHandlers = { get(target, key) {
		track(target, "get", "");
		return key === rawAttrsKey ? target : target[key];
	} };
	function createSetupContext(instance) {
		const expose = (exposed) => {
			instance.exposed = exposed || {};
		};
		return {
			attrs: new Proxy(instance.attrs, attrsProxyHandlers),
			slots: instance.slots,
			emit: instance.emit,
			expose
		};
	}
	function getComponentPublicInstance(instance) {
		if (instance.exposed) return instance.exposeProxy || (instance.exposeProxy = new Proxy(proxyRefs(markRaw(instance.exposed)), {
			get(target, key) {
				if (key in target) return target[key];
				else if (key in publicPropertiesMap) return publicPropertiesMap[key](instance);
			},
			has(target, key) {
				return key in target || key in publicPropertiesMap;
			}
		}));
		else return instance.proxy;
	}
	function getComponentName(Component, includeInferred = true) {
		return isFunction(Component) ? Component.displayName || Component.name : Component.name || includeInferred && Component.__name;
	}
	function isClassComponent(value) {
		return isFunction(value) && "__vccOpts" in value;
	}
	var computed = (getterOrOptions, debugOptions) => {
		return /* @__PURE__ */ computed$1(getterOrOptions, debugOptions, isInSSRComponentSetup);
	};
	var version = "3.5.48";
	// node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
	/**
	* @vue/runtime-dom v3.5.48
	* (c) 2018-present Yuxi (Evan) You and Vue contributors
	* @license MIT
	**/
	var policy = void 0;
	var tt = typeof window !== "undefined" && window.trustedTypes;
	if (tt) try {
		policy = /* @__PURE__ */ tt.createPolicy("vue", { createHTML: (val) => val });
	} catch (e) {}
	var unsafeToTrustedHTML = policy ? (val) => policy.createHTML(val) : (val) => val;
	var svgNS = "http://www.w3.org/2000/svg";
	var mathmlNS = "http://www.w3.org/1998/Math/MathML";
	var doc = typeof document !== "undefined" ? document : null;
	var templateContainer = doc && /* @__PURE__ */ doc.createElement("template");
	var nodeOps = {
		insert: (child, parent, anchor) => {
			parent.insertBefore(child, anchor || null);
		},
		remove: (child) => {
			const parent = child.parentNode;
			if (parent) parent.removeChild(child);
		},
		createElement: (tag, namespace, is, props) => {
			const el = namespace === "svg" ? doc.createElementNS(svgNS, tag) : namespace === "mathml" ? doc.createElementNS(mathmlNS, tag) : is ? doc.createElement(tag, { is }) : doc.createElement(tag);
			if (tag === "select" && props && props.multiple != null) el.setAttribute("multiple", props.multiple);
			return el;
		},
		createText: (text) => doc.createTextNode(text),
		createComment: (text) => doc.createComment(text),
		setText: (node, text) => {
			node.nodeValue = text;
		},
		setElementText: (el, text) => {
			el.textContent = text;
		},
		parentNode: (node) => node.parentNode,
		nextSibling: (node) => node.nextSibling,
		querySelector: (selector) => doc.querySelector(selector),
		setScopeId(el, id) {
			el.setAttribute(id, "");
		},
		insertStaticContent(content, parent, anchor, namespace, start, end) {
			const before = anchor ? anchor.previousSibling : parent.lastChild;
			if (start && (start === end || start.nextSibling)) while (true) {
				parent.insertBefore(start.cloneNode(true), anchor);
				if (start === end || !(start = start.nextSibling)) break;
			}
			else {
				templateContainer.innerHTML = unsafeToTrustedHTML(namespace === "svg" ? `<svg>${content}</svg>` : namespace === "mathml" ? `<math>${content}</math>` : content);
				const template = templateContainer.content;
				if (namespace === "svg" || namespace === "mathml") {
					const wrapper = template.firstChild;
					while (wrapper.firstChild) template.appendChild(wrapper.firstChild);
					template.removeChild(wrapper);
				}
				parent.insertBefore(template, anchor);
			}
			return [before ? before.nextSibling : parent.firstChild, anchor ? anchor.previousSibling : parent.lastChild];
		}
	};
	var vtcKey = /* @__PURE__ */ Symbol("_vtc");
	function patchClass(el, value, isSVG) {
		const transitionClasses = el[vtcKey];
		if (transitionClasses) value = (value ? [value, ...transitionClasses] : [...transitionClasses]).join(" ");
		if (value == null) el.removeAttribute("class");
		else if (isSVG) el.setAttribute("class", value);
		else el.className = value;
	}
	var vShowOriginalDisplay = /* @__PURE__ */ Symbol("_vod");
	var vShowHidden = /* @__PURE__ */ Symbol("_vsh");
	var CSS_VAR_TEXT = /* @__PURE__ */ Symbol("");
	var displayRE = /(?:^|;)\s*display\s*:/;
	function patchStyle(el, prev, next) {
		const style = el.style;
		const isCssString = isString(next);
		let hasControlledDisplay = false;
		if (next && !isCssString) {
			if (prev) {
				if (!isString(prev)) {
					for (const key in prev) if (next[key] == null) setStyle(style, key, "");
				} else for (const prevStyle of prev.split(";")) {
					const key = prevStyle.slice(0, prevStyle.indexOf(":")).trim();
					if (next[key] == null) setStyle(style, key, "");
				}
			}
			for (const key in next) {
				if (key === "display") hasControlledDisplay = true;
				const value = next[key];
				if (value != null) {
					if (!shouldPreserveTextareaResizeStyle(el, key, !isString(prev) && prev ? prev[key] : void 0, value)) setStyle(style, key, value);
				} else setStyle(style, key, "");
			}
		} else if (isCssString) {
			if (prev !== next) {
				const cssVarText = style[CSS_VAR_TEXT];
				if (cssVarText) next += ";" + cssVarText;
				style.cssText = next;
				hasControlledDisplay = displayRE.test(next);
			}
		} else if (prev) el.removeAttribute("style");
		if (vShowOriginalDisplay in el) {
			if (!isCssString || prev !== next) el[vShowOriginalDisplay] = hasControlledDisplay ? style.display : "";
			if (el[vShowHidden]) style.display = "none";
		}
	}
	var importantRE = /\s*!important$/;
	function setStyle(style, name, val) {
		if (isArray(val)) val.forEach((v) => setStyle(style, name, v));
		else {
			if (val == null) val = "";
			if (name.startsWith("--")) {
				if (importantRE.test(val)) style.setProperty(name, val.replace(importantRE, ""), "important");
				else style.setProperty(name, val);
			} else {
				const prefixed = autoPrefix(style, name);
				if (importantRE.test(val)) style.setProperty(hyphenate(prefixed), val.replace(importantRE, ""), "important");
				else style[prefixed] = val;
			}
		}
	}
	var prefixes = [
		"Webkit",
		"Moz",
		"ms"
	];
	var prefixCache = {};
	function autoPrefix(style, rawName) {
		const cached = prefixCache[rawName];
		if (cached) return cached;
		let name = camelize(rawName);
		if (name !== "filter" && name in style) return prefixCache[rawName] = name;
		name = capitalize(name);
		for (let i = 0; i < prefixes.length; i++) {
			const prefixed = prefixes[i] + name;
			if (prefixed in style) return prefixCache[rawName] = prefixed;
		}
		return rawName;
	}
	function shouldPreserveTextareaResizeStyle(el, key, prev, next) {
		return el.tagName === "TEXTAREA" && (key === "width" || key === "height") && isString(next) && prev === next;
	}
	var xlinkNS = "http://www.w3.org/1999/xlink";
	function patchAttr(el, key, value, isSVG, instance, isBoolean = isSpecialBooleanAttr(key)) {
		if (isSVG && key.startsWith("xlink:")) {
			if (value == null) el.removeAttributeNS(xlinkNS, key.slice(6, key.length));
			else el.setAttributeNS(xlinkNS, key, value);
		} else if (value == null || isBoolean && !includeBooleanAttr(value)) el.removeAttribute(key);
		else el.setAttribute(key, isBoolean ? "" : isSymbol(value) ? String(value) : value);
	}
	function patchDOMProp(el, key, value, parentComponent, attrName) {
		if (key === "innerHTML" || key === "textContent") {
			if (value != null) el[key] = key === "innerHTML" ? unsafeToTrustedHTML(value) : value;
			return;
		}
		const tag = el.tagName;
		if (key === "value" && tag !== "PROGRESS" && !tag.includes("-")) {
			const oldValue = tag === "OPTION" ? el.getAttribute("value") || "" : el.value;
			const newValue = value == null ? el.type === "checkbox" ? "on" : "" : String(value);
			if (oldValue !== newValue || !("_value" in el)) el.value = newValue;
			if (value == null) el.removeAttribute(key);
			el._value = value;
			return;
		}
		let needRemove = false;
		if (value === "" || value == null) {
			const type = typeof el[key];
			if (type === "boolean") value = includeBooleanAttr(value);
			else if (value == null && type === "string") {
				value = "";
				needRemove = true;
			} else if (type === "number") {
				value = 0;
				needRemove = true;
			}
		}
		try {
			el[key] = value;
		} catch (e) {}
		needRemove && el.removeAttribute(attrName || key);
	}
	function addEventListener$1(el, event, handler, options) {
		el.addEventListener(event, handler, options);
	}
	function removeEventListener(el, event, handler, options) {
		el.removeEventListener(event, handler, options);
	}
	var veiKey = /* @__PURE__ */ Symbol("_vei");
	function patchEvent(el, rawName, prevValue, nextValue, instance = null) {
		const invokers = el[veiKey] || (el[veiKey] = {});
		const existingInvoker = invokers[rawName];
		if (nextValue && existingInvoker) existingInvoker.value = nextValue;
		else {
			const [name, options] = parseName(rawName);
			if (nextValue) addEventListener$1(el, name, invokers[rawName] = createInvoker(nextValue, instance), options);
			else if (existingInvoker) {
				removeEventListener(el, name, existingInvoker, options);
				invokers[rawName] = void 0;
			}
		}
	}
	var optionsModifierRE = /(Once|Passive|Capture)$/;
	var optionsModifierEventRE = /^on:?(?:Once|Passive|Capture)$/;
	function parseName(name) {
		let options;
		let m;
		while ((m = name.match(optionsModifierRE)) && !optionsModifierEventRE.test(name)) {
			if (!options) options = {};
			name = name.slice(0, name.length - m[1].length);
			options[m[1].toLowerCase()] = true;
		}
		return [name[2] === ":" ? name.slice(3) : hyphenate(name.slice(2)), options];
	}
	var cachedNow = 0;
	var p = /* @__PURE__ */ Promise.resolve();
	var getNow = () => cachedNow || (p.then(() => cachedNow = 0), cachedNow = Date.now());
	function createInvoker(initialValue, instance) {
		const invoker = (e) => {
			if (!e._vts) e._vts = Date.now();
			else if (e._vts <= invoker.attached) return;
			const value = invoker.value;
			if (isArray(value)) {
				const originalStop = e.stopImmediatePropagation;
				e.stopImmediatePropagation = () => {
					originalStop.call(e);
					e._stopped = true;
				};
				const handlers = value.slice();
				const args = [e];
				for (let i = 0; i < handlers.length; i++) {
					if (e._stopped) break;
					const handler = handlers[i];
					if (handler) callWithAsyncErrorHandling(handler, instance, 5, args);
				}
			} else callWithAsyncErrorHandling(value, instance, 5, [e]);
		};
		invoker.value = initialValue;
		invoker.attached = getNow();
		return invoker;
	}
	var isNativeOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && key.charCodeAt(2) > 96 && key.charCodeAt(2) < 123;
	var patchProp = (el, key, prevValue, nextValue, namespace, parentComponent) => {
		const isSVG = namespace === "svg";
		if (key === "class") patchClass(el, nextValue, isSVG);
		else if (key === "style") patchStyle(el, prevValue, nextValue);
		else if (isOn(key)) {
			if (!isModelListener(key)) patchEvent(el, key, prevValue, nextValue, parentComponent);
		} else if (key[0] === "." ? (key = key.slice(1), true) : key[0] === "^" ? (key = key.slice(1), false) : shouldSetAsProp(el, key, nextValue, isSVG)) {
			patchDOMProp(el, key, nextValue);
			if (!el.tagName.includes("-") && (key === "value" || key === "checked" || key === "selected")) patchAttr(el, key, nextValue, isSVG, parentComponent, key !== "value");
		} else if (el._isVueCE && (shouldSetAsPropForVueCE(el, key) || el._def.__asyncLoader && (/[A-Z]/.test(key) || !isString(nextValue)))) patchDOMProp(el, camelize(key), nextValue, parentComponent, key);
		else {
			if (key === "true-value") el._trueValue = nextValue;
			else if (key === "false-value") el._falseValue = nextValue;
			patchAttr(el, key, nextValue, isSVG);
		}
	};
	function shouldSetAsProp(el, key, value, isSVG) {
		if (isSVG) {
			if (key === "innerHTML" || key === "textContent") return true;
			if (key in el && isNativeOn(key) && isFunction(value)) return true;
			return false;
		}
		if (key === "spellcheck" || key === "draggable" || key === "translate" || key === "autocorrect") return false;
		if (key === "sandbox" && el.tagName === "IFRAME") return false;
		if (key === "form") return false;
		if (key === "list" && el.tagName === "INPUT") return false;
		if (key === "type" && el.tagName === "TEXTAREA") return false;
		if (key === "width" || key === "height") {
			const tag = el.tagName;
			if (tag === "IMG" || tag === "VIDEO" || tag === "CANVAS" || tag === "SOURCE") return false;
		}
		if (isNativeOn(key) && isString(value)) return false;
		return key in el;
	}
	function shouldSetAsPropForVueCE(el, key) {
		const props = el._def.props;
		if (!props) return false;
		const camelKey = camelize(key);
		return Array.isArray(props) ? props.some((prop) => camelize(prop) === camelKey) : Object.keys(props).some((prop) => camelize(prop) === camelKey);
	}
	var getModelAssigner = (vnode) => {
		const fn = vnode.props["onUpdate:modelValue"] || false;
		return isArray(fn) ? (value) => invokeArrayFns(fn, value) : fn;
	};
	function onCompositionStart(e) {
		e.target.composing = true;
	}
	function onCompositionEnd(e) {
		const target = e.target;
		if (target.composing) {
			target.composing = false;
			target.dispatchEvent(new Event("input"));
		}
	}
	var assignKey = /* @__PURE__ */ Symbol("_assign");
	var initialValueKey = /* @__PURE__ */ Symbol("_initialValue");
	function castValue(value, trim, number) {
		if (trim) value = value.trim();
		if (number) value = looseToNumber(value);
		return value;
	}
	var vModelText = {
		created(el, { modifiers: { lazy, trim, number } }, vnode) {
			if (el.parentNode) {
				if (el.type === "text") el[initialValueKey] = el.defaultValue.replace(/[\r\n]/g, "");
				else if (el.type === "textarea") el[initialValueKey] = el.defaultValue.replace(/\r\n?/g, "\n");
			}
			el[assignKey] = getModelAssigner(vnode);
			const castToNumber = number || vnode.props && vnode.props.type === "number";
			addEventListener$1(el, lazy ? "change" : "input", (e) => {
				if (e.target.composing) return;
				el[assignKey](castValue(el.value, trim, castToNumber));
			});
			if (trim || castToNumber) addEventListener$1(el, "change", () => {
				el.value = castValue(el.value, trim, castToNumber);
			});
			if (!lazy) {
				addEventListener$1(el, "compositionstart", onCompositionStart);
				addEventListener$1(el, "compositionend", onCompositionEnd);
				addEventListener$1(el, "change", onCompositionEnd);
			}
		},
		mounted(el, { value, modifiers: { trim, number } }) {
			const newValue = value == null ? "" : value;
			const initialValue = el[initialValueKey];
			delete el[initialValueKey];
			if (initialValue !== void 0 && (el.type === "text" || el.type === "textarea") && el.value !== initialValue) el[assignKey](castValue(el.value, trim, number));
			else el.value = newValue;
		},
		beforeUpdate(el, { value, oldValue, modifiers: { lazy, trim, number } }, vnode) {
			el[assignKey] = getModelAssigner(vnode);
			if (el.composing) return;
			const elValue = (number || el.type === "number") && !/^0\d/.test(el.value) ? looseToNumber(el.value) : el.value;
			const newValue = value == null ? "" : value;
			if (elValue === newValue) return;
			const rootNode = el.getRootNode();
			if ((rootNode instanceof Document || rootNode instanceof ShadowRoot) && rootNode.activeElement === el && el.type !== "range") {
				if (lazy && value === oldValue) return;
				if (trim && el.value.trim() === newValue) return;
			}
			el.value = newValue;
		}
	};
	var vModelSelect = {
		deep: true,
		created(el, { value, modifiers: { number } }, vnode) {
			el._modelValue = value;
			addEventListener$1(el, "change", () => {
				const selectedVal = Array.prototype.filter.call(el.options, (o) => o.selected).map((o) => number ? looseToNumber(getValue(o)) : getValue(o));
				const multiple = el.multiple;
				const assignedValue = multiple ? isSet(el._modelValue) ? new Set(selectedVal) : selectedVal : selectedVal[0];
				const pending = el._pendingValue = [multiple, multiple ? isArray(assignedValue) ? selectedVal.slice() : selectedVal : assignedValue];
				try {
					el[assignKey](assignedValue);
				} finally {
					nextTick(() => {
						if (el._pendingValue === pending) el._pendingValue = void 0;
					});
				}
			});
			el[assignKey] = getModelAssigner(vnode);
		},
		mounted(el, { value, modifiers: { number } }) {
			setSelected(el, value, number);
		},
		beforeUpdate(el, { value }, vnode) {
			el._modelValue = value;
			el[assignKey] = getModelAssigner(vnode);
		},
		updated(el, { value, modifiers: { number } }) {
			const pending = el._pendingValue;
			el._pendingValue = void 0;
			if (!pending || pending[0] !== el.multiple || !isSameSelectValue(value, pending[1], pending[0])) setSelected(el, value, number);
		}
	};
	function isSameSelectValue(value, assignedValue, multiple) {
		if (!multiple) return looseEqual(value, assignedValue);
		if (isArray(value)) return looseEqual(value, assignedValue);
		if (isSet(value)) {
			if (value.size !== assignedValue.length) return false;
			for (const item of assignedValue) if (!value.has(item)) return false;
			return true;
		}
		return false;
	}
	function setSelected(el, value, number = false) {
		const isMultiple = el.multiple;
		const isArrayValue = isArray(value);
		if (isMultiple && !isArrayValue && !isSet(value)) return;
		for (let i = 0, l = el.options.length; i < l; i++) {
			const option = el.options[i];
			const optionValue = getValue(option);
			if (isMultiple) {
				if (isArrayValue) {
					const optionType = typeof optionValue;
					if (optionType === "string" || optionType === "number") option.selected = value.some((v) => String(v) === String(optionValue));
					else option.selected = looseIndexOf(value, optionValue) > -1;
				} else option.selected = value.has(optionValue) || number && typeof optionValue === "string" && value.has(looseToNumber(optionValue));
			} else if (looseEqual(getValue(option), value)) {
				if (el.selectedIndex !== i) el.selectedIndex = i;
				return;
			}
		}
		if (!isMultiple && el.selectedIndex !== -1) el.selectedIndex = -1;
	}
	function getValue(el) {
		return "_value" in el ? el._value : el.value;
	}
	var systemModifiers = [
		"ctrl",
		"shift",
		"alt",
		"meta"
	];
	var modifierGuards = {
		stop: (e) => e.stopPropagation(),
		prevent: (e) => e.preventDefault(),
		self: (e) => e.target !== e.currentTarget,
		ctrl: (e) => !e.ctrlKey,
		shift: (e) => !e.shiftKey,
		alt: (e) => !e.altKey,
		meta: (e) => !e.metaKey,
		left: (e) => "button" in e && e.button !== 0,
		middle: (e) => "button" in e && e.button !== 1,
		right: (e) => "button" in e && e.button !== 2,
		exact: (e, modifiers) => systemModifiers.some((m) => e[`${m}Key`] && !modifiers.includes(m))
	};
	var withModifiers = (fn, modifiers) => {
		if (!fn) return fn;
		const cache = fn._withMods || (fn._withMods = {});
		const cacheKey = modifiers.join(".");
		return cache[cacheKey] || (cache[cacheKey] = ((event, ...args) => {
			for (let i = 0; i < modifiers.length; i++) {
				const guard = modifierGuards[modifiers[i]];
				if (guard && guard(event, modifiers)) return;
			}
			return fn(event, ...args);
		}));
	};
	var rendererOptions = /* @__PURE__ */ extend({ patchProp }, nodeOps);
	var renderer;
	function ensureRenderer() {
		return renderer || (renderer = createRenderer(rendererOptions));
	}
	var createApp = ((...args) => {
		const app = ensureRenderer().createApp(...args);
		const { mount } = app;
		app.mount = (containerOrSelector) => {
			const container = normalizeContainer(containerOrSelector);
			if (!container) return;
			const component = app._component;
			if (!isFunction(component) && !component.render && !component.template) component.template = container.innerHTML;
			if (container.nodeType === 1) container.textContent = "";
			const proxy = mount(container, false, resolveRootNamespace(container));
			if (container instanceof Element) {
				container.removeAttribute("v-cloak");
				container.setAttribute("data-v-app", "");
			}
			return proxy;
		};
		return app;
	});
	function resolveRootNamespace(container) {
		if (container instanceof SVGElement) return "svg";
		if (typeof MathMLElement === "function" && container instanceof MathMLElement) return "mathml";
	}
	function normalizeContainer(container) {
		if (isString(container)) return document.querySelector(container);
		return container;
	}
	// src/lib/route.js
	var serial = 0;
	function read() {
		const [name, ...rest] = location.hash.slice(1).split("-");
		return {
			name: name || "home",
			arg: rest.join("-") || void 0,
			serial: ++serial
		};
	}
	var route = /* @__PURE__ */ ref(read());
	var search = (q) => {
		route.value = {
			name: "search",
			arg: q,
			serial: ++serial
		};
	};
	addEventListener("hashchange", () => {
		route.value = read();
	});
	document.addEventListener("click", (e) => {
		const a = e.target.closest("a[href^=\"#\"]");
		if (a && a.getAttribute("href") === location.hash) route.value = read();
	});
	// src/components/TopBar.vue
	var _hoisted_1$33 = { class: "top" };
	var _hoisted_2$25 = { class: "top-in" };
	var _hoisted_3$21 = { "aria-label": "주 메뉴" };
	var _hoisted_4$18 = ["href", "aria-current"];
	var _sfc_main$36 = {
		__name: "TopBar",
		setup(__props) {
			const menu = [
				["incidents", "사건/사고"],
				["animals", "해양 동물"],
				["litter", "해양 쓰레기"],
				["categories", "분류"],
				["sources", "출처"]
			];
			const parent = {
				incident: "incidents",
				animal: "animals",
				status: "animals",
				compare: "animals",
				category: "categories",
				reliability: "sources"
			};
			const current = computed(() => parent[route.value.name] || route.value.name);
			const q = /* @__PURE__ */ ref("");
			const submit = () => {
				if (q.value.trim()) search(q.value.trim());
			};
			const html = document.documentElement;
			let saved;
			try {
				saved = localStorage.getItem("theme");
			} catch {}
			html.dataset.theme = saved || html.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
			function toggleTheme() {
				html.dataset.theme = html.dataset.theme === "dark" ? "light" : "dark";
				try {
					localStorage.setItem("theme", html.dataset.theme);
				} catch {}
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("header", _hoisted_1$33, [createBaseVNode("div", _hoisted_2$25, [
					_cache[3] || (_cache[3] = createBaseVNode("a", {
						class: "logo",
						href: "#home"
					}, "해양위키", -1)),
					createBaseVNode("nav", _hoisted_3$21, [(openBlock(), createElementBlock(Fragment, null, renderList(menu, ([id, name]) => {
						return createBaseVNode("a", {
							key: id,
							href: `#${id}`,
							class: normalizeClass({ on: current.value === id }),
							"aria-current": current.value === id ? "page" : null
						}, toDisplayString(name), 11, _hoisted_4$18);
					}), 64))]),
					createBaseVNode("form", {
						id: "search",
						role: "search",
						onSubmit: withModifiers(submit, ["prevent"])
					}, [withDirectives(createBaseVNode("input", {
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => q.value = $event),
						type: "search",
						name: "q",
						placeholder: "문서 검색",
						"aria-label": "문서 검색",
						autocomplete: "off"
					}, null, 512), [[vModelText, q.value]]), _cache[1] || (_cache[1] = createBaseVNode("button", null, "검색", -1))], 32),
					createBaseVNode("button", {
						id: "theme",
						type: "button",
						"aria-label": "밝은 화면과 어두운 화면 전환",
						title: "밝은 화면과 어두운 화면 전환",
						onClick: toggleTheme
					}, [..._cache[2] || (_cache[2] = [createStaticVNode("<svg class=\"sun\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4.2\"></circle><path d=\"M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M5.3 18.7l1.5-1.5M17.2 6.8l1.5-1.5\"></path></svg><svg class=\"moon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5a8.6 8.6 0 1 0 10.7 10.7z\"></path></svg>", 2)])])
				])]);
			};
		}
	};
	// src/lib/db.js
	var db;
	var prepared = /* @__PURE__ */ new Map();
	function rows(sql, params = []) {
		let st = prepared.get(sql);
		if (!st) prepared.set(sql, st = db.prepare(sql));
		st.bind(params);
		const out = [];
		while (st.step()) out.push(st.getAsObject());
		st.reset();
		return out;
	}
	var one = (sql, params) => rows(sql, params)[0];
	var meta = (key) => one("SELECT value FROM meta WHERE key=?", [key]).value;
	var sectionsOf = (entity, id) => rows("SELECT title, body FROM sections WHERE entity=? AND entity_id=? ORDER BY ord", [entity, id]).map((s, i) => ({
		id: `body${i}`,
		title: s.title,
		paragraphs: s.body.split("\n").filter(Boolean)
	}));
	function allSectionsOf(entity) {
		const groups = {};
		for (const s of rows("SELECT entity_id, ord, title, body FROM sections WHERE entity=? ORDER BY entity_id, ord", [entity])) (groups[s.entity_id] ||= []).push({
			id: `body${s.ord}`,
			title: s.title,
			paragraphs: s.body.split("\n").filter(Boolean)
		});
		return groups;
	}
	function loadScript(src) {
		return new Promise((resolve, reject) => {
			const s = document.createElement("script");
			s.src = src;
			s.onload = resolve;
			s.onerror = reject;
			document.head.append(s);
		});
	}
	async function openDb() {
		const SQL = await window.initSqlJs();
		try {
			if (location.protocol === "file:") throw 0;
			const r = await fetch("data/ocean.sqlite", { cache: "no-cache" });
			if (!r.ok) throw 0;
			db = new SQL.Database(new Uint8Array(await r.arrayBuffer()));
			db.exec("SELECT 1 FROM links LIMIT 1");
		} catch {
			await loadScript("data/ocean.db.js");
			db = new SQL.Database(Uint8Array.from(atob(window.OCEAN_DB), (c) => c.charCodeAt(0)));
		}
	}
	// src/components/SideBar.vue
	var _hoisted_1$32 = ["href"];
	var _hoisted_2$24 = ["href"];
	var _sfc_main$35 = {
		__name: "SideBar",
		setup(__props) {
			const incidents = rows("SELECT id,title,date FROM incidents ORDER BY date DESC, id LIMIT 6");
			const animals = rows("SELECT id,name,sci FROM animals WHERE status='CR'");
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock(Fragment, null, [createBaseVNode("section", null, [_cache[0] || (_cache[0] = createBaseVNode("h2", null, "최근 사건/사고", -1)), createBaseVNode("ul", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(incidents), (i) => {
					return openBlock(), createElementBlock("li", { key: i.id }, [createBaseVNode("a", { href: `#incident-${i.id}` }, toDisplayString(i.title), 9, _hoisted_1$32), createBaseVNode("time", null, toDisplayString(i.date), 1)]);
				}), 128))])]), createBaseVNode("section", null, [_cache[1] || (_cache[1] = createBaseVNode("h2", null, "해양 동물", -1)), createBaseVNode("ul", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(animals), (a) => {
					return openBlock(), createElementBlock("li", { key: a.id }, [createBaseVNode("a", { href: `#animal-${a.id}` }, toDisplayString(a.name), 9, _hoisted_2$24), createBaseVNode("small", null, [createBaseVNode("i", null, toDisplayString(a.sci), 1)])]);
				}), 128))])])], 64);
			};
		}
	};
	// src/components/Cite.vue
	var _hoisted_1$31 = [
		"href",
		"aria-label",
		"onClick"
	];
	var _sfc_main$34 = {
		__name: "Cite",
		props: { n: {
			type: Array,
			default: () => []
		} },
		setup(__props) {
			const openNote = inject("openNote");
			return (_ctx, _cache) => {
				return openBlock(true), createElementBlock(Fragment, null, renderList(__props.n, (k) => {
					return openBlock(), createElementBlock("sup", { key: k }, [createBaseVNode("a", {
						href: `#fn${k}`,
						"aria-label": `각주 ${k}`,
						onClick: withModifiers(($event) => unref(openNote)(k), ["prevent"])
					}, "[" + toDisplayString(k) + "]", 9, _hoisted_1$31)]);
				}), 128);
			};
		}
	};
	// src/components/LinkedText.vue
	var _hoisted_1$30 = ["href"];
	var _sfc_main$33 = {
		__name: "LinkedText",
		props: { text: String },
		setup(__props) {
			const props = __props;
			const links = inject("links", null);
			const seen = /* @__PURE__ */ new Set();
			const parts = !links ? [{ text: props.text }] : props.text.split(links.pattern).map((text, i) => {
				if (i % 2 === 0 || seen.has(text)) return { text };
				seen.add(text);
				return {
					text,
					href: links.href.get(text)
				};
			});
			return (_ctx, _cache) => {
				return openBlock(true), createElementBlock(Fragment, null, renderList(unref(parts), (p, i) => {
					return openBlock(), createElementBlock(Fragment, { key: i }, [p.href ? (openBlock(), createElementBlock("a", {
						key: 0,
						href: p.href
					}, toDisplayString(p.text), 9, _hoisted_1$30)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(p.text), 1)], 64))], 64);
				}), 128);
			};
		}
	};
	// src/components/Paragraphs.vue
	var _sfc_main$32 = {
		__name: "Paragraphs",
		props: {
			list: Array,
			cite: {
				type: Array,
				default: () => []
			}
		},
		setup(__props) {
			return (_ctx, _cache) => {
				return openBlock(true), createElementBlock(Fragment, null, renderList(__props.list, (p, i) => {
					return openBlock(), createElementBlock("p", { key: i }, [createVNode(_sfc_main$33, { text: p }, null, 8, ["text"]), i === __props.list.length - 1 ? (openBlock(), createBlock(_sfc_main$34, {
						key: 0,
						n: __props.cite
					}, null, 8, ["n"])) : createCommentVNode("", true)]);
				}), 128);
			};
		}
	};
	// src/components/WikiArticle.vue
	var _hoisted_1$29 = {
		key: 0,
		class: "sub"
	};
	var _hoisted_2$23 = {
		key: 1,
		class: "cat"
	};
	var _hoisted_3$20 = {
		key: 2,
		class: "lead"
	};
	var _hoisted_4$17 = {
		key: 3,
		class: "toc"
	};
	var _hoisted_5$12 = ["onClick"];
	var _hoisted_6$9 = ["open", "data-key"];
	var _hoisted_7$8 = { class: "n" };
	var _sfc_main$31 = {
		__name: "WikiArticle",
		props: {
			title: String,
			sections: Array,
			toc: {
				type: Boolean,
				default: true
			}
		},
		setup(__props) {
			document.title = `${__props.title} - 해양위키`;
			const root = /* @__PURE__ */ ref(null);
			const go = (i) => {
				const el = root.value.querySelectorAll(":scope > details.sec")[i];
				el.open = true;
				el.scrollIntoView({ behavior: "smooth" });
			};
			provide("openNote", (n) => {
				const li = root.value.querySelector(`#fn${n}`);
				li.closest("details").open = true;
				root.value.querySelectorAll(".hit").forEach((x) => x.classList.remove("hit"));
				li.classList.add("hit");
				li.scrollIntoView({ block: "center" });
			});
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", {
					ref_key: "root",
					ref: root
				}, [
					createBaseVNode("h1", null, toDisplayString(__props.title), 1),
					_ctx.$slots.sub ? (openBlock(), createElementBlock("p", _hoisted_1$29, [renderSlot(_ctx.$slots, "sub")])) : createCommentVNode("", true),
					_ctx.$slots.cat ? (openBlock(), createElementBlock("div", _hoisted_2$23, [_cache[0] || (_cache[0] = createTextVNode("분류: ", -1)), renderSlot(_ctx.$slots, "cat")])) : createCommentVNode("", true),
					_cache[2] || (_cache[2] = createBaseVNode("p", { class: "disclaimer" }, "이 위키에는 잘못된 내용이 있을 수 있습니다. 중요한 내용은 출처를 직접 확인하세요.", -1)),
					renderSlot(_ctx.$slots, "info"),
					_ctx.$slots.lead ? (openBlock(), createElementBlock("p", _hoisted_3$20, [renderSlot(_ctx.$slots, "lead")])) : createCommentVNode("", true),
					__props.toc ? (openBlock(), createElementBlock("div", _hoisted_4$17, [_cache[1] || (_cache[1] = createBaseVNode("b", null, "목차", -1)), createBaseVNode("ol", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.sections, (s, i) => {
						return openBlock(), createElementBlock("li", { key: s.id }, [createBaseVNode("button", {
							type: "button",
							onClick: ($event) => go(i)
						}, toDisplayString(s.title), 9, _hoisted_5$12)]);
					}), 128))])])) : createCommentVNode("", true),
					(openBlock(true), createElementBlock(Fragment, null, renderList(__props.sections, (s, i) => {
						return openBlock(), createElementBlock("details", {
							key: s.id,
							class: "sec",
							open: !s.closed,
							"data-key": s.id
						}, [createBaseVNode("summary", null, [createBaseVNode("h2", null, [createBaseVNode("span", _hoisted_7$8, toDisplayString(i + 1) + ".", 1), createTextVNode(" " + toDisplayString(s.title), 1)])]), renderSlot(_ctx.$slots, s.id, { section: s }, () => [createVNode(_sfc_main$32, { list: s.paragraphs }, null, 8, ["list"])])], 8, _hoisted_6$9);
					}), 128))
				], 512);
			};
		}
	};
	// src/lib/labels.js
	var LEVELS = [
		"CR",
		"EN",
		"VU",
		"NT",
		"LC"
	];
	var STATUS = {}, RISK = {}, GRADE = {};
	function loadLabels() {
		for (const c of rows("SELECT group_code, code, name, note FROM common_codes ORDER BY group_code, sort_order")) {
			if (c.group_code === "IUCN_STATUS") {
				STATUS[c.code] = c.name;
				RISK[c.code] = c.note;
			}
			if (c.group_code === "SOURCE_GRADE") GRADE[c.code] = c.name;
		}
	}
	var fmt = (n) => Number(n).toLocaleString("ko-KR");
	var count = (n) => n === null ? "미확인" : fmt(n) + "명";
	// src/components/IncidentTable.vue
	var _hoisted_1$28 = { class: "scroll" };
	var _hoisted_2$22 = { class: "nw" };
	var _hoisted_3$19 = ["href"];
	var _hoisted_4$16 = { class: "nw" };
	var _hoisted_5$11 = { class: "num" };
	var _hoisted_6$8 = { class: "num" };
	var _hoisted_7$7 = { key: 0 };
	var _sfc_main$30 = {
		__name: "IncidentTable",
		props: { list: Array },
		setup(__props) {
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", _hoisted_1$28, [createBaseVNode("table", null, [_cache[2] || (_cache[2] = createBaseVNode("thead", null, [createBaseVNode("tr", null, [
					createBaseVNode("th", null, "날짜"),
					createBaseVNode("th", null, "사건"),
					createBaseVNode("th", null, "유형"),
					createBaseVNode("th", { class: "num" }, "사망"),
					createBaseVNode("th", { class: "num" }, "실종")
				])], -1)), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.list, (i) => {
					return openBlock(), createElementBlock("tr", { key: i.id }, [
						createBaseVNode("td", _hoisted_2$22, toDisplayString(i.date), 1),
						createBaseVNode("td", null, [
							createBaseVNode("a", { href: `#incident-${i.id}` }, toDisplayString(i.title), 9, _hoisted_3$19),
							_cache[0] || (_cache[0] = createBaseVNode("br", null, null, -1)),
							createBaseVNode("small", null, toDisplayString(i.place), 1)
						]),
						createBaseVNode("td", _hoisted_4$16, toDisplayString(i.type), 1),
						createBaseVNode("td", _hoisted_5$11, toDisplayString(unref(count)(i.dead)), 1),
						createBaseVNode("td", _hoisted_6$8, toDisplayString(unref(count)(i.missing)), 1)
					]);
				}), 128)), !__props.list.length ? (openBlock(), createElementBlock("tr", _hoisted_7$7, [..._cache[1] || (_cache[1] = [createBaseVNode("td", { colspan: "5" }, "조건에 맞는 문서가 없습니다.", -1)])])) : createCommentVNode("", true)])])]);
			};
		}
	};
	// src/components/TrendTable.vue
	var _hoisted_1$27 = { class: "scroll" };
	var _hoisted_2$21 = { class: "nw" };
	var _hoisted_3$18 = ["href"];
	var _sfc_main$29 = {
		__name: "TrendTable",
		setup(__props) {
			const list = rows("SELECT t.animal_id, t.title, t.change, a.name FROM trends t JOIN animals a ON a.id=t.animal_id ORDER BY a.id");
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock(Fragment, null, [createBaseVNode("div", _hoisted_1$27, [createBaseVNode("table", null, [_cache[0] || (_cache[0] = createBaseVNode("thead", null, [createBaseVNode("tr", null, [
					createBaseVNode("th", null, "이름"),
					createBaseVNode("th", null, "조사 대상"),
					createBaseVNode("th", null, "변화")
				])], -1)), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(list), (t) => {
					return openBlock(), createElementBlock("tr", { key: t.animal_id }, [
						createBaseVNode("td", _hoisted_2$21, [createBaseVNode("a", { href: `#animal-${t.animal_id}` }, toDisplayString(t.name), 9, _hoisted_3$18)]),
						createBaseVNode("td", null, toDisplayString(t.title), 1),
						createBaseVNode("td", null, toDisplayString(t.change), 1)
					]);
				}), 128))])])]), _cache[1] || (_cache[1] = createBaseVNode("p", null, "해마다 조사한 수치를 찾은 종만 실었습니다. 대부분 특정 지역의 값이며 전 세계 개체 수가 아닙니다.", -1))], 64);
			};
		}
	};
	// src/views/HomeView.vue
	var _hoisted_1$26 = { class: "doors" };
	var _hoisted_2$20 = { href: "#incidents" };
	var _hoisted_3$17 = { href: "#animals" };
	var _sfc_main$28 = {
		__name: "HomeView",
		props: { arg: String },
		setup(__props) {
			const total = one("SELECT (SELECT COUNT(*) FROM incidents) incidents, (SELECT COUNT(*) FROM animals) animals");
			const recent = rows("SELECT * FROM incident_list ORDER BY date DESC, id LIMIT 5");
			const sections = [
				{
					id: "doors",
					title: "목록"
				},
				{
					id: "recent",
					title: "최근 사건/사고"
				},
				{
					id: "trend",
					title: "최근 10년 개체 수 변화"
				}
			];
			return (_ctx, _cache) => {
				return openBlock(), createBlock(_sfc_main$31, {
					title: "해양위키",
					sections,
					toc: false
				}, {
					sub: withCtx(() => [createTextVNode(toDisplayString(unref(meta)("as_of")) + " 기준", 1)]),
					lead: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("바다에서 일어난 사건사고, 바다에 사는 동물, 바다를 떠도는 쓰레기를 출처와 함께 정리한 위키입니다.", -1)])]),
					doors: withCtx(() => [createBaseVNode("div", _hoisted_1$26, [
						createBaseVNode("a", _hoisted_2$20, [_cache[1] || (_cache[1] = createBaseVNode("b", null, "사건/사고", -1)), createBaseVNode("span", null, "2021~2026년 해양 사건사고 " + toDisplayString(unref(total).incidents) + "건", 1)]),
						createBaseVNode("a", _hoisted_3$17, [_cache[2] || (_cache[2] = createBaseVNode("b", null, "해양 동물", -1)), createBaseVNode("span", null, "서식지, 먹이, 등급, 개체 수 " + toDisplayString(unref(total).animals) + "종", 1)]),
						_cache[3] || (_cache[3] = createBaseVNode("a", { href: "#litter" }, [createBaseVNode("b", null, "해양 쓰레기 비율"), createBaseVNode("span", null, "품목별, 재질별, 위치별 구성")], -1))
					]), _cache[4] || (_cache[4] = createBaseVNode("p", null, [
						createBaseVNode("a", { href: "#categories" }, "분류로 찾기"),
						createTextVNode(" · "),
						createBaseVNode("a", { href: "#compare" }, "동물 비교하기")
					], -1))]),
					recent: withCtx(() => [createVNode(_sfc_main$30, { list: unref(recent) }, null, 8, ["list"]), _cache[5] || (_cache[5] = createBaseVNode("p", null, [createBaseVNode("a", { href: "#incidents" }, "전체 사건/사고 보기")], -1))]),
					trend: withCtx(() => [createVNode(_sfc_main$29)]),
					_: 1
				});
			};
		}
	};
	// src/components/CategoryPath.vue
	var _hoisted_1$25 = ["href"];
	var _sfc_main$27 = {
		__name: "CategoryPath",
		props: { id: Number },
		setup(__props) {
			const path = rows(`WITH RECURSIVE up(id, parent_id, name, depth) AS (
    SELECT id, parent_id, name, 0 FROM categories WHERE id = ?
    UNION ALL
    SELECT c.id, c.parent_id, c.name, up.depth + 1 FROM up JOIN categories c ON c.id = up.parent_id
  ) SELECT id, name FROM up ORDER BY depth DESC`, [__props.id]);
			return (_ctx, _cache) => {
				return openBlock(true), createElementBlock(Fragment, null, renderList(unref(path), (c, i) => {
					return openBlock(), createElementBlock(Fragment, { key: c.id }, [createTextVNode(toDisplayString(i ? " > " : ""), 1), createBaseVNode("a", { href: `#category-${c.id}` }, toDisplayString(c.name), 9, _hoisted_1$25)], 64);
				}), 128);
			};
		}
	};
	// src/components/IncidentMap.vue
	var _hoisted_1$24 = {
		class: "switch",
		role: "group",
		"aria-label": "지도 범위"
	};
	var _hoisted_2$19 = ["aria-pressed", "onClick"];
	var _hoisted_3$16 = { class: "maps" };
	var _hoisted_4$15 = ["viewBox"];
	var _hoisted_5$10 = ["d"];
	var _hoisted_6$7 = ["href", "aria-label"];
	var _hoisted_7$6 = { class: "key" };
	var _hoisted_8$3 = { key: 0 };
	var _sfc_main$26 = {
		__name: "IncidentMap",
		props: { list: Array },
		setup(__props) {
			const props = __props;
			const areas = {
				world: {
					name: "세계",
					land: "map_land",
					view: [
						0,
						4,
						360,
						140
					]
				},
				korea: {
					name: "한국 주변",
					land: "map_land_korea",
					view: [
						152,
						48.5,
						13,
						11
					]
				},
				europe: {
					name: "유럽",
					land: "map_land_europe",
					view: null
				}
			};
			const area = /* @__PURE__ */ ref("world");
			const X = (lon) => (lon + 30 + 360) % 360, Y = (lat) => 90 - lat;
			const map = computed(() => {
				const a = areas[area.value];
				const [x, y, w, h] = area.value === "europe" ? [
					12,
					24,
					50,
					32
				] : a.view;
				const flat = area.value === "world" ? 1 : Math.cos((90 - y - h / 2) * Math.PI / 180);
				const dots = props.list.filter((i) => i.lat !== null).map((i) => ({
					...i,
					left: (X(i.lon) - x) / w * 100,
					top: (Y(i.lat) - y) / h * 100
				})).filter((d) => d.left >= 0 && d.left <= 100 && d.top >= 0 && d.top <= 100);
				return {
					box: `${x} ${y} ${w} ${h}`,
					ratio: (w * flat / h).toFixed(3),
					land: meta(a.land),
					dots
				};
			});
			const unknown = computed(() => props.list.filter((i) => i.lat === null).length);
			const size = (i) => {
				const n = (i.dead || 0) + (i.missing || 0);
				return n >= 50 ? "big" : n >= 10 ? "mid" : "";
			};
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock(Fragment, null, [
					createBaseVNode("div", _hoisted_1$24, [(openBlock(), createElementBlock(Fragment, null, renderList(areas, (a, k) => {
						return createBaseVNode("button", {
							key: k,
							type: "button",
							"aria-pressed": area.value === k,
							onClick: ($event) => area.value = k
						}, toDisplayString(a.name), 9, _hoisted_2$19);
					}), 64))]),
					createBaseVNode("div", _hoisted_3$16, [createBaseVNode("div", {
						class: normalizeClass(["map imap", area.value]),
						style: normalizeStyle({ aspectRatio: map.value.ratio })
					}, [(openBlock(), createElementBlock("svg", {
						viewBox: map.value.box,
						preserveAspectRatio: "none",
						"aria-hidden": "true"
					}, [createBaseVNode("path", {
						class: "land",
						d: map.value.land
					}, null, 8, _hoisted_5$10)], 8, _hoisted_4$15)), (openBlock(true), createElementBlock(Fragment, null, renderList(map.value.dots, (d) => {
						return openBlock(), createElementBlock("a", {
							key: d.id,
							class: normalizeClass(["dot", [size(d), { left: d.left > 60 }]]),
							href: `#incident-${d.id}`,
							style: normalizeStyle({
								left: d.left + "%",
								top: d.top + "%"
							}),
							"aria-label": d.title
						}, [createBaseVNode("b", null, toDisplayString(d.title), 1)], 14, _hoisted_6$7);
					}), 128))], 6)]),
					createBaseVNode("p", _hoisted_7$6, [
						createBaseVNode("span", null, "지도에 " + toDisplayString(map.value.dots.length) + "건", 1),
						_cache[0] || (_cache[0] = createBaseVNode("span", null, "점이 클수록 사망·실종자가 많은 사건 (10명, 50명 기준)", -1)),
						unknown.value ? (openBlock(), createElementBlock("span", _hoisted_8$3, "위치를 알 수 없는 " + toDisplayString(unknown.value) + "건 제외", 1)) : createCommentVNode("", true)
					]),
					_cache[1] || (_cache[1] = createBaseVNode("p", { class: "sub" }, "영국과 한국의 사고를 많이 실어서 실제 발생 분포와 다릅니다. 위치는 대략입니다.", -1))
				], 64);
			};
		}
	};
	// src/components/BarList.vue
	var _hoisted_1$23 = { class: "bars" };
	var _hoisted_2$18 = { class: "track" };
	var _hoisted_3$15 = { class: "val" };
	var _hoisted_4$14 = { key: 0 };
	var _sfc_main$25 = {
		__name: "BarList",
		props: { items: Array },
		setup(__props) {
			const props = __props;
			const max = computed(() => Math.max(...props.items.map((x) => x.size)));
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", _hoisted_1$23, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (x) => {
					return openBlock(), createElementBlock("div", {
						key: x.name,
						class: "bar"
					}, [
						createBaseVNode("span", null, toDisplayString(x.name), 1),
						createBaseVNode("div", _hoisted_2$18, [createBaseVNode("div", {
							class: normalizeClass(["fill", { rest: x.rest }]),
							style: normalizeStyle({ width: x.size / max.value * 100 + "%" })
						}, null, 6)]),
						createBaseVNode("span", _hoisted_3$15, [
							createBaseVNode("b", null, toDisplayString(x.main), 1),
							_cache[0] || (_cache[0] = createTextVNode(" ", -1)),
							x.extra ? (openBlock(), createElementBlock("span", _hoisted_4$14, toDisplayString(x.extra), 1)) : createCommentVNode("", true)
						])
					]);
				}), 128))]);
			};
		}
	};
	// src/components/SourceItem.vue
	var _hoisted_1$22 = ["href"];
	var _hoisted_2$17 = ["href", "title"];
	var _sfc_main$24 = {
		__name: "SourceItem",
		props: {
			source: Object,
			grade: Boolean
		},
		setup(__props) {
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock(Fragment, null, [
					createBaseVNode("a", {
						href: __props.source.url,
						target: "_blank",
						rel: "noopener"
					}, toDisplayString(__props.source.title), 9, _hoisted_1$22),
					createTextVNode(", " + toDisplayString(__props.source.publisher) + ", " + toDisplayString(__props.source.published) + " ", 1),
					__props.grade ? (openBlock(), createElementBlock("a", {
						key: 0,
						class: "g",
						href: `#reliability-${__props.source.grade}`,
						title: `${unref(GRADE)[__props.source.grade]}. 눌러서 신뢰도 설명 보기`
					}, "신뢰도 " + toDisplayString(__props.source.grade), 9, _hoisted_2$17)) : createCommentVNode("", true)
				], 64);
			};
		}
	};
	// src/components/References.vue
	var _hoisted_1$21 = {
		key: 0,
		class: "fn"
	};
	var _hoisted_2$16 = { class: "fn" };
	var _hoisted_3$14 = ["id"];
	var _sfc_main$23 = {
		__name: "References",
		props: {
			sources: Array,
			notes: {
				type: Array,
				default: () => []
			}
		},
		setup(__props) {
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock(Fragment, null, [__props.notes.length ? (openBlock(), createElementBlock("ul", _hoisted_1$21, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.notes, (n) => {
					return openBlock(), createElementBlock("li", { key: n }, toDisplayString(n), 1);
				}), 128))])) : createCommentVNode("", true), createBaseVNode("ol", _hoisted_2$16, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.sources, (s, i) => {
					return openBlock(), createElementBlock("li", {
						id: `fn${i + 1}`,
						key: s.id
					}, [createVNode(_sfc_main$24, { source: s }, null, 8, ["source"])], 8, _hoisted_3$14);
				}), 128))])], 64);
			};
		}
	};
	// src/lib/footnotes.js
	function useFootnotes(entity, whole = []) {
		const ids = [], loaded = /* @__PURE__ */ new Map();
		if (whole.length) for (const r of rows("SELECT entity, entity_id, field, source_id FROM refs WHERE entity IN (SELECT value FROM json_each(?))", [JSON.stringify(whole)])) {
			const key = `${r.entity}/${r.entity_id}`;
			if (!loaded.has(key)) loaded.set(key, []);
			loaded.get(key).push(r);
		}
		const refsOf = (kind, id) => {
			const key = `${kind}/${id}`;
			if (!loaded.has(key)) loaded.set(key, rows("SELECT field, source_id FROM refs WHERE entity=? AND entity_id=?", [kind, id]));
			return loaded.get(key);
		};
		return {
			cite(id, field, kind = entity) {
				return refsOf(kind, id).filter((r) => r.field === field).map(({ source_id }) => {
					if (!ids.includes(source_id)) ids.push(source_id);
					return ids.indexOf(source_id) + 1;
				});
			},
			sources: () => rows(`SELECT s.id, s.title, s.publisher, s.url, s.published
      FROM json_each(?) j JOIN sources s ON s.id = j.value ORDER BY j.key`, [JSON.stringify(ids)])
		};
	}
	// src/views/IncidentsView.vue
	var _hoisted_1$20 = { class: "filters" };
	var _hoisted_2$15 = ["value"];
	var _hoisted_3$13 = ["value"];
	var _hoisted_4$13 = ["value"];
	var _hoisted_5$9 = { class: "sub" };
	var _hoisted_6$6 = { class: "scroll" };
	var _hoisted_7$5 = { class: "num" };
	var _hoisted_8$2 = { class: "num" };
	var _hoisted_9$2 = { class: "num" };
	var _sfc_main$22 = {
		__name: "IncidentsView",
		props: { arg: String },
		setup(__props) {
			const notes = useFootnotes("incident"), stats = notes.cite(0, "stats");
			const regions = rows("SELECT id, name FROM categories WHERE parent_id = 2 ORDER BY id");
			const years = rows("SELECT substr(date, 1, 4) y, COUNT(*) n FROM incidents GROUP BY y ORDER BY y DESC");
			const types = rows("SELECT t.id, t.name, COUNT(*) n FROM incident_types t JOIN incident_type_map m ON m.type_id = t.id GROUP BY t.id ORDER BY n DESC, t.name");
			const region = /* @__PURE__ */ ref(""), year = /* @__PURE__ */ ref(""), type = /* @__PURE__ */ ref("");
			const list = computed(() => {
				const where = [], params = [];
				if (region.value) {
					where.push("l.category_id = ?");
					params.push(region.value);
				}
				if (year.value) {
					where.push("l.date BETWEEN ? AND ?");
					params.push(`${year.value}-01-01`, `${year.value}-12-31`);
				}
				if (type.value) {
					where.push("l.id IN (SELECT incident_id FROM incident_type_map WHERE type_id = ?)");
					params.push(type.value);
				}
				return rows(`SELECT l.*, p.lat, p.lon FROM incident_list l LEFT JOIN incident_points p ON p.incident_id = l.id
    ${where.length ? "WHERE " + where.join(" AND ") : ""} ORDER BY l.date DESC, l.id`, params);
			});
			const yearly = rows("SELECT year, accidents, dead_missing, injured FROM vessel_yearly ORDER BY year");
			const kinds = [
				{
					name: "어선",
					size: 65.8,
					main: "65.8%",
					extra: "2,312건"
				},
				{
					name: "화물선 등 비어선",
					size: 17.2,
					main: "17.2%",
					extra: "603건"
				},
				{
					name: "수상레저기구",
					size: 17,
					main: "17.0%",
					extra: "598건"
				}
			];
			const sections = [
				{
					id: "list",
					title: "사건 목록"
				},
				{
					id: "stats",
					title: "우리나라 해양사고 통계"
				},
				{
					id: "vessel",
					title: "어선사고 추이"
				},
				{
					id: "refs",
					title: "출처와 참고",
					closed: true
				}
			];
			return (_ctx, _cache) => {
				return openBlock(), createBlock(_sfc_main$31, {
					title: "사건/사고",
					sections
				}, {
					sub: withCtx(() => [createTextVNode("2021년 1월 1일 ~ " + toDisplayString(unref(meta)("as_of")) + " · 최신순", 1)]),
					cat: withCtx(() => [createVNode(_sfc_main$27, { id: 2 })]),
					lead: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode("언론 보도와 공개 자료로 확인한 최근 5년여의 주요 해양 사건사고입니다. 모든 사고를 담은 전수 목록은 아닙니다.", -1)])]),
					list: withCtx(() => [
						createBaseVNode("div", _hoisted_1$20, [
							createBaseVNode("label", null, [_cache[5] || (_cache[5] = createTextVNode("지역 ", -1)), withDirectives(createBaseVNode("select", {
								id: "region",
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => region.value = $event)
							}, [_cache[4] || (_cache[4] = createBaseVNode("option", { value: "" }, "전체", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(unref(regions), (r) => {
								return openBlock(), createElementBlock("option", {
									key: r.id,
									value: r.id
								}, toDisplayString(r.name), 9, _hoisted_2$15);
							}), 128))], 512), [[vModelSelect, region.value]])]),
							createBaseVNode("label", null, [_cache[7] || (_cache[7] = createTextVNode("연도 ", -1)), withDirectives(createBaseVNode("select", {
								id: "year",
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => year.value = $event)
							}, [_cache[6] || (_cache[6] = createBaseVNode("option", { value: "" }, "전체", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(unref(years), (y) => {
								return openBlock(), createElementBlock("option", {
									key: y.y,
									value: y.y
								}, toDisplayString(y.y) + " (" + toDisplayString(y.n) + ")", 9, _hoisted_3$13);
							}), 128))], 512), [[vModelSelect, year.value]])]),
							createBaseVNode("label", null, [_cache[9] || (_cache[9] = createTextVNode("유형 ", -1)), withDirectives(createBaseVNode("select", {
								id: "type",
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => type.value = $event)
							}, [_cache[8] || (_cache[8] = createBaseVNode("option", { value: "" }, "전체", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(unref(types), (t) => {
								return openBlock(), createElementBlock("option", {
									key: t.id,
									value: t.id
								}, toDisplayString(t.name) + " (" + toDisplayString(t.n) + ")", 9, _hoisted_4$13);
							}), 128))], 512), [[vModelSelect, type.value]])]),
							createBaseVNode("span", _hoisted_5$9, toDisplayString(list.value.length) + "건", 1)
						]),
						createVNode(_sfc_main$26, { list: list.value }, null, 8, ["list"]),
						createVNode(_sfc_main$30, { list: list.value }, null, 8, ["list"])
					]),
					stats: withCtx(() => [
						createBaseVNode("p", null, [
							_cache[10] || (_cache[10] = createTextVNode("2025년 우리나라에서는 해양사고가 3,513건 일어나 137명이 숨지거나 실종됐습니다. 사고는 전년보다 7.9% 늘었지만 인명 피해는 16.5% 줄었습니다.", -1)),
							createVNode(_sfc_main$34, { n: unref(stats) }, null, 8, ["n"]),
							_cache[11] || (_cache[11] = createTextVNode(" 하루에 열 건 가까이 일어난 셈입니다.", -1))
						]),
						createVNode(_sfc_main$25, { items: kinds }),
						_cache[12] || (_cache[12] = createBaseVNode("p", null, "사고 종류로는 기관 손상이 29.9%로 가장 많고, 그물 같은 부유물이 감기는 사고가 15.2%, 침수가 8.3%입니다. 전복이나 침몰은 건수가 적지만 한 번에 많은 사람이 다칩니다.", -1))
					]),
					vessel: withCtx(() => [createBaseVNode("div", _hoisted_6$6, [createBaseVNode("table", null, [_cache[13] || (_cache[13] = createBaseVNode("thead", null, [createBaseVNode("tr", null, [
						createBaseVNode("th", null, "연도"),
						createBaseVNode("th", { class: "num" }, "사고"),
						createBaseVNode("th", { class: "num" }, "사망·실종"),
						createBaseVNode("th", { class: "num" }, "부상")
					])], -1)), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(yearly), (v) => {
						return openBlock(), createElementBlock("tr", { key: v.year }, [
							createBaseVNode("td", null, toDisplayString(v.year), 1),
							createBaseVNode("td", _hoisted_7$5, toDisplayString(unref(fmt)(v.accidents)) + "건", 1),
							createBaseVNode("td", _hoisted_8$2, toDisplayString(v.dead_missing) + "명", 1),
							createBaseVNode("td", _hoisted_9$2, toDisplayString(v.injured) + "명", 1)
						]);
					}), 128))])])]), _cache[14] || (_cache[14] = createBaseVNode("p", null, "어선사고는 2022년 이후 해마다 늘었습니다. 2026년에는 7월까지 1,201건이 일어났습니다. 배가 낡고 선원이 나이 들어 가는 데다, 혼자 조업하는 작은 배가 많아 바다에 빠져도 도와줄 사람이 없는 경우가 많습니다.", -1))]),
					refs: withCtx(() => [createVNode(_sfc_main$23, {
						sources: unref(notes).sources(),
						notes: ["사망·실종자 수는 각 문서에 적힌 기준일의 집계입니다. “미확인”은 출처에 숫자가 없다는 뜻입니다."]
					}, null, 8, ["sources"])]),
					_: 1
				});
			};
		}
	};
	// src/components/Mentions.vue
	var _hoisted_1$19 = ["href"];
	var _sfc_main$21 = {
		__name: "Mentions",
		props: { list: Array },
		setup(__props) {
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("p", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.list, (m, i) => {
					return openBlock(), createElementBlock(Fragment, { key: m.entity + m.id }, [createTextVNode(toDisplayString(i ? ", " : ""), 1), createBaseVNode("a", { href: m.entity === "litter" ? "#litter" : `#${m.entity}-${m.id}` }, toDisplayString(m.title), 9, _hoisted_1$19)], 64);
				}), 128))]);
			};
		}
	};
	// src/lib/links.js
	var escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	function useLinks(entity, id = null) {
		const list = rows(`SELECT DISTINCT term, to_entity, to_id FROM links WHERE from_entity=?1 AND ${id === null ? "?2 IS NULL" : "from_id=?2"}`, [entity, id]);
		if (!list.length) return;
		const href = new Map(list.map((l) => [l.term, `#${l.to_entity}-${l.to_id}`]));
		const terms = [...href.keys()].sort((a, b) => b.length - a.length).map(escape).join("|");
		provide("links", {
			href,
			pattern: new RegExp(`(${terms})(?![속류])`)
		});
	}
	var mentionsOf = (entity, id) => rows(`
  SELECT DISTINCT l.from_entity AS entity, l.from_id AS id, COALESCE(a.name, i.title, '해양 쓰레기') AS title
  FROM links l
  LEFT JOIN animals a ON l.from_entity = 'animal' AND a.id = l.from_id
  LEFT JOIN incidents i ON l.from_entity = 'incident' AND i.id = l.from_id
  WHERE l.to_entity = ? AND l.to_id = ? ORDER BY title`, [entity, id]);
	// src/views/IncidentView.vue
	var _hoisted_1$18 = { class: "info" };
	var _hoisted_2$14 = { key: 0 };
	var _sfc_main$20 = {
		__name: "IncidentView",
		props: { arg: String },
		setup(__props) {
			const i = one("SELECT l.*, i.summary, i.detail, i.asof, i.caution FROM incident_list l JOIN incidents i ON i.id = l.id WHERE l.id = ?", [__props.arg]);
			useLinks("incident", i.id);
			const mentions = mentionsOf("incident", i.id);
			const notes = useFootnotes("incident"), cite = notes.cite(i.id, "detail");
			const sections = [
				{
					id: "summary",
					title: "개요"
				},
				...sectionsOf("incident", i.id),
				...mentions.length ? [{
					id: "mentions",
					title: "이 문서를 언급한 문서"
				}] : [],
				{
					id: "refs",
					title: "출처와 참고",
					closed: true
				}
			];
			return (_ctx, _cache) => {
				return openBlock(), createBlock(_sfc_main$31, {
					title: unref(i).title,
					sections
				}, {
					sub: withCtx(() => [createTextVNode("집계 기준 " + toDisplayString(unref(i).asof), 1)]),
					cat: withCtx(() => [createVNode(_sfc_main$27, { id: unref(i).category_id }, null, 8, ["id"]), createTextVNode(" | " + toDisplayString(unref(i).type), 1)]),
					info: withCtx(() => [createBaseVNode("table", _hoisted_1$18, [createBaseVNode("caption", null, toDisplayString(unref(i).title), 1), createBaseVNode("tbody", null, [
						createBaseVNode("tr", null, [_cache[0] || (_cache[0] = createBaseVNode("th", null, "날짜", -1)), createBaseVNode("td", null, toDisplayString(unref(i).date), 1)]),
						createBaseVNode("tr", null, [_cache[1] || (_cache[1] = createBaseVNode("th", null, "장소", -1)), createBaseVNode("td", null, toDisplayString(unref(i).place), 1)]),
						createBaseVNode("tr", null, [_cache[2] || (_cache[2] = createBaseVNode("th", null, "유형", -1)), createBaseVNode("td", null, toDisplayString(unref(i).type), 1)]),
						createBaseVNode("tr", null, [_cache[3] || (_cache[3] = createBaseVNode("th", null, "사망", -1)), createBaseVNode("td", null, toDisplayString(unref(count)(unref(i).dead)), 1)]),
						createBaseVNode("tr", null, [_cache[4] || (_cache[4] = createBaseVNode("th", null, "실종", -1)), createBaseVNode("td", null, toDisplayString(unref(count)(unref(i).missing)), 1)]),
						unref(i).rescued !== null ? (openBlock(), createElementBlock("tr", _hoisted_2$14, [_cache[5] || (_cache[5] = createBaseVNode("th", null, "구조", -1)), createBaseVNode("td", null, toDisplayString(unref(count)(unref(i).rescued)), 1)])) : createCommentVNode("", true)
					])])]),
					summary: withCtx(() => [createBaseVNode("p", null, [createVNode(_sfc_main$33, { text: unref(i).summary }, null, 8, ["text"]), createVNode(_sfc_main$34, { n: unref(cite) }, null, 8, ["n"])]), createBaseVNode("p", null, [createVNode(_sfc_main$33, { text: unref(i).detail }, null, 8, ["text"])])]),
					mentions: withCtx(() => [createVNode(_sfc_main$21, { list: unref(mentions) }, null, 8, ["list"])]),
					refs: withCtx(() => [createVNode(_sfc_main$23, {
						sources: unref(notes).sources(),
						notes: [unref(i).caution].filter(Boolean)
					}, null, 8, ["sources", "notes"])]),
					_: 1
				}, 8, ["title"]);
			};
		}
	};
	// src/components/GroupIcon.vue
	var _hoisted_1$17 = {
		viewBox: "0 0 24 24",
		"aria-hidden": "true"
	};
	var _hoisted_2$13 = ["d"];
	var _sfc_main$19 = {
		__name: "GroupIcon",
		props: { grp: String },
		setup(__props) {
			const shapes = {
				포유류: "M3 13c0-4 4-6 9-6 4 0 6 2 7 4l3-3v6l-3-1c-1 3-4 4-8 4-5 0-8-1-8-4zM11 17l2 3M7.5 11.5v.01",
				조류: "M12 3a3 3 0 0 1 3 3c0 2 2 4 2 8a5 5 0 0 1-10 0c0-4 2-6 2-8a3 3 0 0 1 3-3zM10 20h4M12 6.5v.01M7 11l-2 5M17 11l2 5",
				파충류: "M6 13a6 5 0 0 1 12 0zM18 12l3-1 1 2-4 1M7 13l-3 4M16 13l2 4M9 9l3 4 3-4",
				어류: "M3 12c3-5 10-6 14-1l4-3v8l-4-3c-4 5-11 4-14-1zM7.5 11v.01M12 9c1 2 1 4 0 6",
				갑각류: "M7 13a5 4 0 0 1 10 0 5 4 0 0 1-10 0zM7 11L4 8l1-3M17 11l3-3-1-3M7 15l-4 2M17 15l4 2M8 17l-2 3M16 17l2 3M10 12v.01M14 12v.01",
				협각류: "M5 12a7 7 0 0 1 14 0l-3 3H8zM9 15l1 3h4l1-3M12 18v4M9.5 10v.01M14.5 10v.01",
				극피동물: "M12 3l2.6 6 6.4.6-4.900 4.300 1.500 6.300L12 16.800 6.400 20.200l1.500-6.300L3 9.600 9.400 9z",
				자포동물: "M5 12a7 7 0 0 1 14 0c-2 1.500-3 0-4.600 1-1.400 1-3.400 1-4.800 0C8 12 7 13.500 5 12zM8 14c-1 2 1 3 0 6M12 14c-1 2 1 3 0 7M16 14c-1 2 1 3 0 6",
				연체동물: "M12 3c3 0 5 3 5 6 0 2-1 3-1 5H8c0-2-1-3-1-5 0-3 2-6 5-6zM8 14c0 3-3 2-4 5M10.500 14c0 3-2 3-2 7M13.500 14c0 3 2 3 2 7M16 14c0 3 3 2 4 5M10.500 10v.01M13.500 10v.01"
			};
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("svg", _hoisted_1$17, [createBaseVNode("path", { d: shapes[__props.grp] || shapes.어류 }, null, 8, _hoisted_2$13)]);
			};
		}
	};
	// src/lib/photos.js
	var TITLES = {
		17: "Giant oceanic manta ray",
		25: "Scleractinia",
		31: "Narrow-ridged finless porpoise",
		57: "Bryde's whale",
		73: "Pacific white-sided dolphin",
		99: "Chinstrap penguin",
		114: "Yellow-bellied sea snake",
		125: "Megamouth shark",
		127: "Zebra shark",
		128: "Reef manta ray",
		140: "Humpback anglerfish",
		144: "Mimic octopus"
	};
	var FILES = {
		4: [
			"File:Vaquita4 Olson NOAA.jpg",
			"File:Vaquita6 Olson NOAA.jpg",
			"File:Vaquita2 Olson NOAA.jpg"
		],
		78: ["File:FMIB 34085 Kogia breviceps, (Blainville) Gray Pygmy Sperm Whale.jpeg", "File:Kogia breviceps.jpg"],
		100: ["File:Brown Bluff-2016-Tabarin Peninsula–Gentoo penguin (Pygoscelis papua) 03.jpg", "File:Gentoo Penguin Colony (16048405889).jpg"]
	};
	var chunks = (list, n) => Array.from({ length: Math.ceil(list.length / n) }, (_, i) => list.slice(i * n, i * n + n));
	var plain = (html) => (html || "").replace(/<[^>]*>/g, "").replace(/&quot;/g, "\"").replace(/&#0?39;/g, "'").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
	async function ask(host, titles, params) {
		const found = {};
		for (const part of chunks([...new Set(titles)], 25)) {
			const query = new URLSearchParams({
				action: "query",
				format: "json",
				formatversion: 2,
				origin: "*",
				titles: part.join("|"),
				...params
			});
			const r = await fetch(`https://${host}/w/api.php?${query}`);
			if (!r.ok) throw new Error(`${host} ${r.status}`);
			const { normalized = [], redirects = [], pages = [] } = (await r.json()).query || {};
			const step = new Map([...normalized, ...redirects].map((x) => [x.from, x.to])), page = new Map(pages.map((p) => [p.title, p]));
			for (const t of part) {
				let name = t;
				for (let i = 0; i < 4 && step.has(name); i++) name = step.get(name);
				found[t] = page.get(name);
			}
		}
		return found;
	}
	var infoOf = (titles) => ask("commons.wikimedia.org", titles, {
		prop: "imageinfo",
		iiprop: "url|extmetadata",
		iiurlwidth: 500
	});
	function toPhoto(info) {
		const m = info.extmetadata || {};
		return {
			src: info.thumburl,
			credit: {
				text: `사진: ${plain(m.Artist?.value).slice(0, 80) || "작가 미상"}, ${plain(m.LicenseShortName?.value) || "사용 조건은 원본 참고"} (위키미디어 공용)`,
				url: info.descriptionurl
			}
		};
	}
	async function findPhotos(animals, avoid = {}) {
		const photos = {}, picked = animals.filter((a) => FILES[a.id]);
		if (picked.length) {
			const files = await infoOf(picked.flatMap((a) => FILES[a.id]));
			for (const a of picked) {
				const info = FILES[a.id].map((t) => files[t]?.imageinfo?.[0]).find((i) => i && i.descriptionurl !== avoid[a.id]);
				if (info) photos[a.id] = toPhoto(info);
			}
		}
		for (const titleOf of [(a) => TITLES[a.id] || a.sci, (a) => TITLES[a.id] && a.sci]) {
			const left = animals.filter((a) => !photos[a.id] && titleOf(a));
			if (!left.length) continue;
			const pages = await ask("en.wikipedia.org", left.map(titleOf), {
				redirects: 1,
				prop: "pageimages",
				piprop: "name",
				pilicense: "free",
				pilimit: 25
			});
			const fileOf = (a) => pages[titleOf(a)]?.pageimage && `File:${pages[titleOf(a)].pageimage}`;
			const files = await infoOf(left.map(fileOf).filter(Boolean));
			for (const a of left) {
				const info = files[fileOf(a)]?.imageinfo?.[0];
				if (info) photos[a.id] = toPhoto(info);
			}
		}
		return photos;
	}
	// src/lib/photoStore.js
	var photos = /* @__PURE__ */ reactive({});
	var local = {
		"1": "1.jpg",
		"2": "2.jpg",
		"3": "3.jpg",
		"4": "4.jpg",
		"5": "5.jpg",
		"6": "6.jpg",
		"7": "7.jpg",
		"8": "8.jpg",
		"9": "9.jpg",
		"10": "10.jpg",
		"11": "11.jpg",
		"12": "12.jpg",
		"13": "13.jpg",
		"14": "14.jpg",
		"15": "15.jpg",
		"16": "16.jpg",
		"17": "17.jpg",
		"18": "18.jpg",
		"19": "19.jpg",
		"20": "20.jpg",
		"21": "21.jpg",
		"22": "22.jpg",
		"23": "23.jpg",
		"24": "24.jpg",
		"25": "25.jpg",
		"26": "26.jpg",
		"27": "27.jpg",
		"28": "28.jpg",
		"29": "29.jpg",
		"30": "30.jpg",
		"31": "31.jpg",
		"32": "32.jpg",
		"33": "33.jpg",
		"34": "34.jpg",
		"35": "35.jpg",
		"36": "36.jpg",
		"37": "37.jpg",
		"38": "38.jpg",
		"39": "39.jpg",
		"40": "40.jpg",
		"41": "41.jpg",
		"42": "42.jpg",
		"43": "43.jpg",
		"44": "44.jpg",
		"45": "45.jpg",
		"46": "46.jpg",
		"47": "47.jpg",
		"48": "48.jpg",
		"49": "49.jpg",
		"50": "50.jpg",
		"51": "51.jpg",
		"52": "52.jpg",
		"53": "53.jpg",
		"54": "54.jpg",
		"55": "55.jpg",
		"56": "56.jpg",
		"57": "57.jpg",
		"58": "58.png",
		"59": "59.jpg",
		"60": "60.png",
		"61": "61.jpg",
		"62": "62.jpg",
		"63": "63.jpg",
		"64": "64.jpg",
		"65": "65.jpg",
		"66": "66.jpg",
		"67": "67.jpg",
		"68": "68.jpg",
		"69": "69.jpg",
		"70": "70.jpg",
		"71": "71.jpg",
		"72": "72.jpg",
		"73": "73.jpg",
		"74": "74.jpg",
		"75": "75.jpg",
		"76": "76.jpg",
		"77": "77.jpg",
		"78": "78.jpg",
		"79": "79.jpg",
		"80": "80.jpg",
		"81": "81.jpg",
		"82": "82.jpg",
		"83": "83.jpg",
		"84": "84.jpg",
		"85": "85.jpg",
		"86": "86.jpg",
		"87": "87.jpg",
		"88": "88.jpg",
		"89": "89.jpg",
		"90": "90.jpg",
		"91": "91.jpg",
		"92": "92.jpg",
		"93": "93.jpg",
		"94": "94.jpg",
		"95": "95.jpg",
		"96": "96.jpg",
		"97": "97.jpg",
		"98": "98.jpg",
		"99": "99.jpg",
		"100": "100.jpg",
		"101": "101.jpg",
		"102": "102.jpg",
		"103": "103.jpg",
		"104": "104.jpg",
		"105": "105.jpg",
		"106": "106.jpg",
		"107": "107.jpg",
		"108": "108.jpg",
		"109": "109.jpg",
		"110": "110.jpg",
		"111": "111.jpg",
		"112": "112.jpg",
		"113": "113.jpg",
		"114": "114.jpg",
		"115": "115.jpg",
		"116": "116.jpg",
		"117": "117.jpg",
		"118": "118.jpg",
		"119": "119.jpg",
		"120": "120.jpg",
		"121": "121.jpg",
		"122": "122.jpg",
		"123": "123.jpg",
		"124": "124.jpg",
		"125": "125.jpg",
		"126": "126.jpg",
		"127": "127.png",
		"128": "128.jpg",
		"129": "129.png",
		"130": "130.jpg",
		"131": "131.jpg",
		"132": "132.jpg",
		"133": "133.jpg",
		"134": "134.jpg",
		"135": "135.jpg",
		"136": "136.jpg",
		"137": "137.jpg",
		"138": "138.jpg",
		"139": "139.jpg",
		"140": "140.png",
		"141": "141.jpg",
		"142": "142.jpg",
		"143": "143.jpg",
		"144": "144.jpg",
		"145": "145.jpg",
		"146": "146.jpg",
		"147": "147.jpg",
		"148": "148.jpg",
		"149": "149.jpg",
		"150": "150.jpg"
	};
	async function loadPhotos(animals) {
		const left = animals.filter((a) => !(a.id in photos));
		for (const a of left) {
			if (!local[a.id]) continue;
			const c = (window.PHOTO_CREDITS || {})[a.id];
			photos[a.id] = {
				src: `images/animals/${local[a.id]}`,
				credit: typeof c === "string" ? { text: c } : c
			};
		}
		const remote = left.filter((a) => !(a.id in photos));
		if (!remote.length) return;
		const found = await findPhotos(remote);
		for (const a of remote) photos[a.id] = found[a.id] || null;
	}
	// src/components/AnimalCards.vue
	var _hoisted_1$16 = { class: "cards" };
	var _hoisted_2$12 = ["href"];
	var _hoisted_3$12 = { class: "pic" };
	var _hoisted_4$12 = ["src", "onError"];
	var _hoisted_5$8 = { class: "meta" };
	var _hoisted_6$5 = ["title"];
	var _hoisted_7$4 = { key: 0 };
	var _sfc_main$18 = {
		__name: "AnimalCards",
		props: { list: Array },
		setup(__props) {
			const props = __props;
			const broken = /* @__PURE__ */ reactive(/* @__PURE__ */ new Set());
			watchEffect(() => {
				loadPhotos(props.list).catch(() => {});
			});
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock(Fragment, null, [createBaseVNode("div", _hoisted_1$16, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.list, (a) => {
					return openBlock(), createElementBlock("a", {
						key: a.id,
						href: `#animal-${a.id}`
					}, [
						createBaseVNode("span", _hoisted_3$12, [unref(photos)[a.id] && !broken.has(a.id) ? (openBlock(), createElementBlock("img", {
							key: 0,
							src: unref(photos)[a.id].src,
							alt: "",
							loading: "lazy",
							onError: ($event) => broken.add(a.id)
						}, null, 40, _hoisted_4$12)) : (openBlock(), createBlock(_sfc_main$19, {
							key: 1,
							grp: a.grp
						}, null, 8, ["grp"]))]),
						createBaseVNode("b", null, toDisplayString(a.name), 1),
						createBaseVNode("span", _hoisted_5$8, [createTextVNode(toDisplayString(a.grp) + " ", 1), createBaseVNode("span", {
							class: normalizeClass(["st", a.status]),
							title: unref(STATUS)[a.status]
						}, toDisplayString(a.status === "MIX" ? unref(STATUS).MIX : a.status), 11, _hoisted_6$5)])
					], 8, _hoisted_2$12);
				}), 128))]), !__props.list.length ? (openBlock(), createElementBlock("p", _hoisted_7$4, "조건에 맞는 문서가 없습니다.")) : createCommentVNode("", true)], 64);
			};
		}
	};
	// src/components/GradeBadge.vue
	var _hoisted_1$15 = ["href", "title"];
	var _sfc_main$17 = {
		__name: "GradeBadge",
		props: { status: String },
		setup(__props) {
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("a", {
					class: normalizeClass(["st", __props.status]),
					href: `#status-${unref(LEVELS).includes(__props.status) ? __props.status : "ETC"}`,
					title: `${unref(RISK)[__props.status]}. 눌러서 등급 설명 보기`
				}, toDisplayString(__props.status === "MIX" ? "" : __props.status) + " " + toDisplayString(unref(STATUS)[__props.status]), 11, _hoisted_1$15);
			};
		}
	};
	// src/components/AnimalTable.vue
	var _hoisted_1$14 = { class: "scroll" };
	var _hoisted_2$11 = { class: "nw" };
	var _hoisted_3$11 = ["href"];
	var _hoisted_4$11 = { class: "nw" };
	var _hoisted_5$7 = { key: 0 };
	var _sfc_main$16 = {
		__name: "AnimalTable",
		props: { list: Array },
		setup(__props) {
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", _hoisted_1$14, [createBaseVNode("table", null, [_cache[1] || (_cache[1] = createBaseVNode("thead", null, [createBaseVNode("tr", null, [
					createBaseVNode("th", null, "이름"),
					createBaseVNode("th", null, "분류"),
					createBaseVNode("th", null, "멸종 위기 등급"),
					createBaseVNode("th", null, "개체 수")
				])], -1)), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.list, (a) => {
					return openBlock(), createElementBlock("tr", { key: a.id }, [
						createBaseVNode("td", _hoisted_2$11, [createBaseVNode("a", { href: `#animal-${a.id}` }, toDisplayString(a.name), 9, _hoisted_3$11)]),
						createBaseVNode("td", _hoisted_4$11, toDisplayString(a.grp), 1),
						createBaseVNode("td", null, [createVNode(_sfc_main$17, { status: a.status }, null, 8, ["status"])]),
						createBaseVNode("td", null, toDisplayString(a.population), 1)
					]);
				}), 128)), !__props.list.length ? (openBlock(), createElementBlock("tr", _hoisted_5$7, [..._cache[0] || (_cache[0] = [createBaseVNode("td", { colspan: "4" }, "조건에 맞는 문서가 없습니다.", -1)])])) : createCommentVNode("", true)])])]);
			};
		}
	};
	// src/views/AnimalsView.vue
	var _hoisted_1$13 = { class: "filters" };
	var _hoisted_2$10 = ["value"];
	var _hoisted_3$10 = ["value"];
	var _hoisted_4$10 = {
		class: "switch",
		role: "group",
		"aria-label": "보기 방식"
	};
	var _hoisted_5$6 = ["aria-pressed"];
	var _hoisted_6$4 = ["aria-pressed"];
	var _sfc_main$15 = {
		__name: "AnimalsView",
		props: { arg: String },
		setup(__props) {
			const groups = rows("SELECT c.id, c.name, COUNT(*) n FROM animals a JOIN categories c ON c.id = a.category_id GROUP BY a.category_id");
			const group = /* @__PURE__ */ ref(""), status = /* @__PURE__ */ ref(""), look = /* @__PURE__ */ ref("cards");
			const list = computed(() => {
				const where = [], params = [];
				if (group.value) {
					where.push("category_id = ?");
					params.push(group.value);
				}
				if (status.value) {
					where.push("status = ?");
					params.push(status.value);
				}
				return rows(`SELECT * FROM animal_list ${where.length ? "WHERE " + where.join(" AND ") : ""} ORDER BY category_id, id`, params);
			});
			const sections = [
				{
					id: "list",
					title: "동물 목록"
				},
				{
					id: "trend",
					title: "최근 10년 개체 수 변화"
				},
				{
					id: "guide",
					title: "등급 읽는 법"
				}
			];
			return (_ctx, _cache) => {
				return openBlock(), createBlock(_sfc_main$31, {
					title: "해양 동물",
					sections
				}, {
					sub: withCtx(() => [createTextVNode(toDisplayString(unref(meta)("redlist")), 1)]),
					cat: withCtx(() => [createVNode(_sfc_main$27, { id: 3 })]),
					lead: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode("이름을 누르면 주요 서식지, 먹이, 멸종 위기 등급과 개체 수, 설명을 볼 수 있습니다. ", -1), createBaseVNode("a", { href: "#compare" }, "두 동물 비교하기", -1)])]),
					list: withCtx(() => [createBaseVNode("div", _hoisted_1$13, [
						createBaseVNode("label", null, [_cache[6] || (_cache[6] = createTextVNode("분류 ", -1)), withDirectives(createBaseVNode("select", {
							id: "grp",
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => group.value = $event)
						}, [_cache[5] || (_cache[5] = createBaseVNode("option", { value: "" }, "전체", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(unref(groups), (g) => {
							return openBlock(), createElementBlock("option", {
								key: g.id,
								value: g.id
							}, toDisplayString(g.name) + " (" + toDisplayString(g.n) + ")", 9, _hoisted_2$10);
						}), 128))], 512), [[vModelSelect, group.value]])]),
						createBaseVNode("label", null, [_cache[8] || (_cache[8] = createTextVNode("등급 ", -1)), withDirectives(createBaseVNode("select", {
							id: "st",
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => status.value = $event)
						}, [_cache[7] || (_cache[7] = createBaseVNode("option", { value: "" }, "전체", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(unref(STATUS), (name, k) => {
							return openBlock(), createElementBlock("option", {
								key: k,
								value: k
							}, toDisplayString(k === "MIX" ? "" : k) + " " + toDisplayString(name), 9, _hoisted_3$10);
						}), 128))], 512), [[vModelSelect, status.value]])]),
						createBaseVNode("div", _hoisted_4$10, [createBaseVNode("button", {
							type: "button",
							"aria-pressed": look.value === "cards",
							onClick: _cache[2] || (_cache[2] = ($event) => look.value = "cards")
						}, "사진", 8, _hoisted_5$6), createBaseVNode("button", {
							type: "button",
							"aria-pressed": look.value === "table",
							onClick: _cache[3] || (_cache[3] = ($event) => look.value = "table")
						}, "표", 8, _hoisted_6$4)])
					]), look.value === "cards" ? (openBlock(), createBlock(_sfc_main$18, {
						key: 0,
						list: list.value
					}, null, 8, ["list"])) : (openBlock(), createBlock(_sfc_main$16, {
						key: 1,
						list: list.value
					}, null, 8, ["list"]))]),
					trend: withCtx(() => [createVNode(_sfc_main$29)]),
					guide: withCtx(() => [..._cache[9] || (_cache[9] = [createBaseVNode("p", null, [
						createTextVNode("CR, EN, VU가 멸종 위협 범주이고 CR이 가장 위험합니다. 자세한 기준은 "),
						createBaseVNode("a", { href: "#status" }, "멸종 위기 등급"),
						createTextVNode(" 문서에 있습니다.")
					], -1)])]),
					_: 1
				});
			};
		}
	};
	// src/components/AnimalPhoto.vue
	var _hoisted_1$12 = ["src", "alt"];
	var _hoisted_2$9 = { key: 0 };
	var _hoisted_3$9 = ["href"];
	var _hoisted_4$9 = {
		key: 1,
		class: "nophoto"
	};
	var _sfc_main$14 = {
		__name: "AnimalPhoto",
		props: { animal: Object },
		setup(__props) {
			const props = __props;
			const done = /* @__PURE__ */ ref(false), broken = /* @__PURE__ */ ref(false);
			const photo = computed(() => !broken.value && photos[props.animal.id]);
			loadPhotos([props.animal]).catch(() => {}).finally(() => {
				done.value = true;
			});
			return (_ctx, _cache) => {
				return photo.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createBaseVNode("img", {
					src: photo.value.src,
					alt: __props.animal.name,
					onError: _cache[0] || (_cache[0] = ($event) => broken.value = true)
				}, null, 40, _hoisted_1$12), photo.value.credit ? (openBlock(), createElementBlock("small", _hoisted_2$9, [photo.value.credit.url ? (openBlock(), createElementBlock("a", {
					key: 0,
					href: photo.value.credit.url,
					target: "_blank",
					rel: "noopener"
				}, toDisplayString(photo.value.credit.text), 9, _hoisted_3$9)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(photo.value.credit.text), 1)], 64))])) : createCommentVNode("", true)], 64)) : (openBlock(), createElementBlock("div", _hoisted_4$9, [createVNode(_sfc_main$19, { grp: __props.animal.grp }, null, 8, ["grp"]), createTextVNode(toDisplayString(done.value ? "사진 없음" : "사진 불러오는 중"), 1)]));
			};
		}
	};
	// src/components/HabitatMap.vue
	var _hoisted_1$11 = { class: "maps" };
	var _hoisted_2$8 = ["viewBox"];
	var _hoisted_3$8 = ["d"];
	var _hoisted_4$8 = ["d"];
	var _hoisted_5$5 = { class: "key" };
	var _hoisted_6$3 = { key: 0 };
	var _hoisted_7$3 = { key: 1 };
	var _sfc_main$13 = {
		__name: "HabitatMap",
		props: { animal: Object },
		setup(__props) {
			const props = __props;
			const h = one("SELECT area, points, zoom, zoom_land, zoom_area FROM habitats WHERE animal_id=?", [props.animal.id]);
			const zoom = h?.zoom ? JSON.parse(h.zoom) : null;
			const [x, y, w, height] = zoom || [
				0,
				4,
				360,
				168
			];
			const left = (px) => (px - x) / w * 100;
			const top = (py) => (py - y) / height * 100;
			const inside = (v) => v >= 0 && v <= 100;
			const land = !h ? "" : zoom ? h.zoom_land : meta("map_land");
			const area = !h ? "" : zoom ? h.zoom_area : h.area;
			const pins = h ? JSON.parse(h.points).map(([name, px, py]) => ({
				name,
				x: left(px),
				y: top(py)
			})).filter((p) => inside(p.x) && inside(p.y)) : [];
			const seas = zoom ? [] : [
				[
					"태평양",
					205,
					92
				],
				[
					"인도양",
					108,
					112
				],
				[
					"대서양",
					344,
					62
				]
			].map(([name, px, py]) => ({
				name,
				x: left(px),
				y: top(py)
			}));
			const ratio = (zoom ? w * Math.cos((90 - y - height / 2) * Math.PI / 180) / height : w / height).toFixed(3);
			const label = `${props.animal.name} 서식지 ${zoom ? "확대" : "세계"} 지도: ${props.animal.habitat}`;
			const at = (p) => ({
				left: p.x + "%",
				top: p.y + "%"
			});
			return (_ctx, _cache) => {
				return unref(h) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createBaseVNode("div", _hoisted_1$11, [createBaseVNode("div", {
					class: normalizeClass(["map", { zoom: unref(zoom) }]),
					role: "img",
					"aria-label": label,
					style: normalizeStyle({ aspectRatio: unref(ratio) })
				}, [
					(openBlock(), createElementBlock("svg", {
						viewBox: `${unref(x)} ${unref(y)} ${unref(w)} ${unref(height)}`,
						preserveAspectRatio: "none",
						"aria-hidden": "true"
					}, [createBaseVNode("path", {
						class: "hab",
						d: unref(area)
					}, null, 8, _hoisted_3$8), createBaseVNode("path", {
						class: "land",
						d: unref(land)
					}, null, 8, _hoisted_4$8)], 8, _hoisted_2$8)),
					(openBlock(true), createElementBlock(Fragment, null, renderList(unref(seas), (s) => {
						return openBlock(), createElementBlock("i", {
							key: s.name,
							class: "sea",
							style: normalizeStyle(at(s))
						}, toDisplayString(s.name), 5);
					}), 128)),
					(openBlock(true), createElementBlock(Fragment, null, renderList(unref(pins), (p) => {
						return openBlock(), createElementBlock("span", {
							key: p.name,
							class: normalizeClass(["pin", { left: p.x > 70 }]),
							style: normalizeStyle(at(p))
						}, [createBaseVNode("b", null, toDisplayString(p.name), 1)], 6);
					}), 128))
				], 6)]), createBaseVNode("p", _hoisted_5$5, [
					unref(area) ? (openBlock(), createElementBlock("span", _hoisted_6$3, [..._cache[0] || (_cache[0] = [createBaseVNode("i", { class: "k-area" }, null, -1), createTextVNode("서식 범위", -1)])])) : createCommentVNode("", true),
					unref(pins).length ? (openBlock(), createElementBlock("span", _hoisted_7$3, [_cache[1] || (_cache[1] = createBaseVNode("i", { class: "k-pin" }, null, -1)), createTextVNode("주요 지점: " + toDisplayString(unref(pins).map((p) => p.name).join(", ")), 1)])) : createCommentVNode("", true),
					_cache[2] || (_cache[2] = createBaseVNode("span", null, "직접 그린 대략적인 범위", -1))
				])], 64)) : createCommentVNode("", true);
			};
		}
	};
	// src/components/TrendChart.vue
	var _hoisted_1$10 = ["aria-label"];
	var _hoisted_2$7 = ["width"];
	var _hoisted_3$7 = [
		"x2",
		"y1",
		"y2"
	];
	var _hoisted_4$7 = ["x", "y"];
	var _hoisted_5$4 = [
		"x1",
		"y1",
		"x2",
		"y2"
	];
	var _hoisted_6$2 = [
		"x",
		"y",
		"height"
	];
	var _hoisted_7$2 = [
		"x1",
		"x2",
		"y1",
		"y2"
	];
	var _hoisted_8$1 = ["cx", "cy"];
	var _hoisted_9$1 = ["x", "y"];
	var H = 270, L = 12, R = 12;
	var _sfc_main$12 = {
		__name: "TrendChart",
		props: {
			points: Array,
			label: String
		},
		setup(__props) {
			const props = __props;
			const box = /* @__PURE__ */ ref(null), W = /* @__PURE__ */ ref(0);
			let watcher;
			onMounted(() => {
				watcher = new ResizeObserver(() => {
					W.value = box.value?.clientWidth || 0;
				});
				watcher.observe(box.value);
			});
			onBeforeUnmount(() => watcher.disconnect());
			const short = (n) => n >= 1e5 ? (n / 1e4).toFixed(1).replace(".0", "") + "만" : fmt(n);
			const chart = computed(() => {
				const pts = props.points, first = Math.min(2016, pts[0].year), last = 2026;
				const max = Math.max(...pts.map((p) => Math.max(p.value ?? 0, p.hi ?? 0))) * 1.08;
				const x = (v) => 36 + (v - first) / (last - first) * (W.value - L - R - 48);
				const y = (v) => 240 - v / max * 210;
				const line = pts.filter((p) => p.value !== null && !p.other);
				const step = Math.ceil((last - first + 1) / Math.max(4, Math.floor((W.value - 40) / 46)));
				const years = [];
				for (let k = last; k >= first; k -= step) years.push({
					k,
					x: x(k)
				});
				return {
					base: y(0),
					years,
					lines: line.slice(1).map((p, i) => ({
						x1: x(line[i].year),
						y1: y(line[i].value),
						x2: x(p.year),
						y2: y(p.value),
						gap: p.year - line[i].year > 1
					})),
					marks: pts.map((p) => {
						const i = line.indexOf(p);
						const valley = i > 0 && i < line.length - 1 && p.value < line[i - 1].value && p.value < line[i + 1].value;
						return {
							...p,
							x: x(p.year),
							y: p.value === null ? null : y(p.value),
							hiY: p.hi === null ? null : y(p.hi),
							loY: p.lo === null ? null : y(p.lo),
							textY: valley ? y(p.lo ?? p.value) + 20 : y(p.hi ?? p.value) - 9,
							text: p.value === null ? `${p.lo}~${p.hi}` : short(p.value)
						};
					})
				};
			});
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", {
					id: "trend",
					ref_key: "box",
					ref: box,
					role: "img",
					"aria-label": __props.label
				}, [W.value ? (openBlock(), createElementBlock("svg", {
					key: 0,
					width: W.value,
					height: H,
					"aria-hidden": "true"
				}, [
					createBaseVNode("line", {
						class: "base",
						x1: L,
						x2: W.value - R,
						y1: chart.value.base,
						y2: chart.value.base
					}, null, 8, _hoisted_3$7),
					(openBlock(true), createElementBlock(Fragment, null, renderList(chart.value.years, (t) => {
						return openBlock(), createElementBlock("text", {
							key: t.k,
							class: "yr",
							x: t.x,
							y: 261
						}, toDisplayString(t.k), 9, _hoisted_4$7);
					}), 128)),
					(openBlock(true), createElementBlock(Fragment, null, renderList(chart.value.lines, (l, i) => {
						return openBlock(), createElementBlock("line", {
							key: i,
							class: normalizeClass(["ln", { gap: l.gap }]),
							x1: l.x1,
							y1: l.y1,
							x2: l.x2,
							y2: l.y2
						}, null, 10, _hoisted_5$4);
					}), 128)),
					(openBlock(true), createElementBlock(Fragment, null, renderList(chart.value.marks, (m, i) => {
						return openBlock(), createElementBlock(Fragment, { key: i }, [m.value === null ? (openBlock(), createElementBlock("rect", {
							key: 0,
							class: "rng",
							x: m.x - 7,
							width: "14",
							rx: "3",
							y: m.hiY,
							height: m.loY - m.hiY
						}, null, 8, _hoisted_6$2)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [m.lo !== null ? (openBlock(), createElementBlock("line", {
							key: 0,
							class: "ci",
							x1: m.x,
							x2: m.x,
							y1: m.loY,
							y2: m.hiY
						}, null, 8, _hoisted_7$2)) : createCommentVNode("", true), createBaseVNode("circle", {
							class: normalizeClass(m.other ? "oth" : "dot"),
							cx: m.x,
							cy: m.y,
							r: "4.5"
						}, null, 10, _hoisted_8$1)], 64)), createBaseVNode("text", {
							x: m.x,
							y: m.textY
						}, toDisplayString(m.text), 9, _hoisted_9$1)], 64);
					}), 128))
				], 8, _hoisted_2$7)) : createCommentVNode("", true)], 8, _hoisted_1$10);
			};
		}
	};
	// src/views/AnimalView.vue
	var _hoisted_1$9 = { class: "info" };
	var _hoisted_2$6 = {
		id: "photo",
		colspan: "2",
		class: "photo"
	};
	var _hoisted_3$6 = ["href"];
	var _hoisted_4$6 = { class: "sub" };
	var _hoisted_5$3 = {
		key: 0,
		class: "sub"
	};
	var _hoisted_6$1 = { class: "data" };
	var _hoisted_7$1 = { class: "scroll" };
	var _hoisted_8 = { class: "num" };
	var _hoisted_9 = { class: "num" };
	var _sfc_main$11 = {
		__name: "AnimalView",
		props: { arg: String },
		setup(__props) {
			const a = one("SELECT l.*, a.summary, a.caution FROM animal_list l JOIN animals a ON a.id = l.id WHERE l.id = ?", [__props.arg]);
			useLinks("animal", a.id);
			const mentions = mentionsOf("animal", a.id);
			const unknown = a.population.startsWith("이번 조사에서") || a.population === "총수 미확인";
			const trend = one("SELECT title, unit, change, note FROM trends WHERE animal_id=?", [a.id]);
			const points = rows("SELECT year, value, lo, hi, other FROM trend_points WHERE animal_id=? ORDER BY year, other", [a.id]);
			const notes = useFootnotes("animal"), cite = {};
			for (const field of [
				"summary",
				"body",
				"habitat",
				"diet",
				"status",
				!unknown && "population",
				trend && "trend",
				"caution"
			].filter(Boolean)) cite[field] = notes.cite(a.id, field);
			const sections = [
				{
					id: "summary",
					title: "설명"
				},
				...sectionsOf("animal", a.id),
				{
					id: "habitat",
					title: "주요 서식지"
				},
				{
					id: "diet",
					title: "먹이"
				},
				{
					id: "status",
					title: "멸종 위기 등급 및 개체 수"
				},
				...trend ? [{
					id: "trend",
					title: "최근 10년 개체 수 변화"
				}] : [],
				...mentions.length ? [{
					id: "mentions",
					title: "이 문서를 언급한 문서"
				}] : [],
				{
					id: "refs",
					title: "출처와 참고",
					closed: true
				}
			];
			return (_ctx, _cache) => {
				return openBlock(), createBlock(_sfc_main$31, {
					title: unref(a).name,
					sections
				}, {
					sub: withCtx(() => [createBaseVNode("i", null, toDisplayString(unref(a).sci), 1)]),
					cat: withCtx(() => [createVNode(_sfc_main$27, { id: unref(a).category_id }, null, 8, ["id"])]),
					info: withCtx(() => [createBaseVNode("table", _hoisted_1$9, [createBaseVNode("caption", null, [createTextVNode(toDisplayString(unref(a).name), 1), createBaseVNode("i", null, toDisplayString(unref(a).sci), 1)]), createBaseVNode("tbody", null, [
						createBaseVNode("tr", null, [createBaseVNode("td", _hoisted_2$6, [createVNode(_sfc_main$14, { animal: unref(a) }, null, 8, ["animal"])])]),
						createBaseVNode("tr", null, [_cache[0] || (_cache[0] = createBaseVNode("th", null, "분류", -1)), createBaseVNode("td", null, toDisplayString(unref(a).grp), 1)]),
						createBaseVNode("tr", null, [_cache[1] || (_cache[1] = createBaseVNode("th", null, "등급", -1)), createBaseVNode("td", null, [createVNode(_sfc_main$17, { status: unref(a).status }, null, 8, ["status"])])]),
						createBaseVNode("tr", null, [_cache[2] || (_cache[2] = createBaseVNode("th", null, "개체 수", -1)), createBaseVNode("td", null, toDisplayString(unref(unknown) ? "미확인" : unref(a).population), 1)]),
						createBaseVNode("tr", null, [_cache[3] || (_cache[3] = createBaseVNode("th", null, "서식지", -1)), createBaseVNode("td", null, toDisplayString(unref(a).habitat), 1)]),
						createBaseVNode("tr", null, [_cache[4] || (_cache[4] = createBaseVNode("th", null, "먹이", -1)), createBaseVNode("td", null, toDisplayString(unref(a).diet), 1)])
					])])]),
					summary: withCtx(() => [createBaseVNode("p", null, [createVNode(_sfc_main$33, { text: unref(a).summary }, null, 8, ["text"]), createVNode(_sfc_main$34, { n: cite.summary }, null, 8, ["n"])])]),
					body0: withCtx(({ section }) => [createVNode(_sfc_main$32, {
						list: section.paragraphs,
						cite: cite.body
					}, null, 8, ["list", "cite"])]),
					habitat: withCtx(() => [createBaseVNode("p", null, [createTextVNode(toDisplayString(unref(a).habitat), 1), createVNode(_sfc_main$34, { n: cite.habitat }, null, 8, ["n"])]), createVNode(_sfc_main$13, { animal: unref(a) }, null, 8, ["animal"])]),
					diet: withCtx(() => [createBaseVNode("p", null, [createTextVNode(toDisplayString(unref(a).diet), 1), createVNode(_sfc_main$34, { n: cite.diet }, null, 8, ["n"])])]),
					status: withCtx(() => [
						createBaseVNode("p", null, [
							_cache[5] || (_cache[5] = createTextVNode("IUCN 등급: ", -1)),
							createVNode(_sfc_main$17, { status: unref(a).status }, null, 8, ["status"]),
							createVNode(_sfc_main$34, { n: cite.status }, null, 8, ["n"])
						]),
						createBaseVNode("p", null, [createTextVNode("개체 수: " + toDisplayString(unref(unknown) ? "믿을 만한 전체 수치를 찾지 못함" : unref(a).population), 1), createVNode(_sfc_main$34, { n: cite.population }, null, 8, ["n"])]),
						createBaseVNode("p", null, [createBaseVNode("a", { href: `#compare-${unref(a).id}` }, "다른 동물과 비교하기", 8, _hoisted_3$6)])
					]),
					trend: withCtx(() => [
						createBaseVNode("p", null, [createBaseVNode("b", null, toDisplayString(unref(trend).change), 1), createVNode(_sfc_main$34, { n: cite.trend }, null, 8, ["n"])]),
						createBaseVNode("p", _hoisted_4$6, toDisplayString(unref(trend).title) + toDisplayString(unref(trend).unit ? ` (단위: ${unref(trend).unit})` : ""), 1),
						createVNode(_sfc_main$12, {
							points: unref(points),
							label: `${unref(trend).title}. ${unref(trend).change}`
						}, null, 8, ["points", "label"]),
						unref(points).some((p) => p.other) ? (openBlock(), createElementBlock("p", _hoisted_5$3, "빈 원은 조사 방법이 다른 값입니다.")) : createCommentVNode("", true),
						createBaseVNode("details", _hoisted_6$1, [_cache[7] || (_cache[7] = createBaseVNode("summary", null, "수치 표로 보기", -1)), createBaseVNode("div", _hoisted_7$1, [createBaseVNode("table", null, [_cache[6] || (_cache[6] = createBaseVNode("thead", null, [createBaseVNode("tr", null, [
							createBaseVNode("th", null, "연도"),
							createBaseVNode("th", { class: "num" }, "값"),
							createBaseVNode("th", { class: "num" }, "추정 범위")
						])], -1)), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(points), (p, i) => {
							return openBlock(), createElementBlock("tr", { key: i }, [
								createBaseVNode("td", null, toDisplayString(p.year), 1),
								createBaseVNode("td", _hoisted_8, toDisplayString(p.value === null ? "범위만 발표" : unref(fmt)(p.value)), 1),
								createBaseVNode("td", _hoisted_9, toDisplayString(p.lo === null ? "없음" : `${unref(fmt)(p.lo)}~${unref(fmt)(p.hi)}`), 1)
							]);
						}), 128))])])])])
					]),
					mentions: withCtx(() => [createVNode(_sfc_main$21, { list: unref(mentions) }, null, 8, ["list"])]),
					refs: withCtx(() => [createVNode(_sfc_main$23, {
						sources: unref(notes).sources(),
						notes: [unref(a).caution, unref(trend)?.note].filter(Boolean)
					}, null, 8, ["sources", "notes"])]),
					_: 1
				}, 8, ["title"]);
			};
		}
	};
	// src/components/CategoryTree.vue
	var _hoisted_1$8 = { class: "tree" };
	var _hoisted_2$5 = {
		key: 0,
		open: ""
	};
	var _hoisted_3$5 = ["href"];
	var _hoisted_4$5 = {
		key: 1,
		class: "leaf"
	};
	var _hoisted_5$2 = ["href"];
	var _sfc_main$10 = {
		__name: "CategoryTree",
		props: {
			nodes: Array,
			parent: Number
		},
		setup(__props) {
			return (_ctx, _cache) => {
				const _component_CategoryTree = resolveComponent("CategoryTree", true);
				return openBlock(), createElementBlock("ul", _hoisted_1$8, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.nodes.filter((n) => n.parent_id === __props.parent), (c) => {
					return openBlock(), createElementBlock("li", { key: c.id }, [__props.nodes.some((n) => n.parent_id === c.id) ? (openBlock(), createElementBlock("details", _hoisted_2$5, [createBaseVNode("summary", null, [
						createBaseVNode("a", { href: `#category-${c.id}` }, toDisplayString(c.name), 9, _hoisted_3$5),
						_cache[0] || (_cache[0] = createTextVNode(" ", -1)),
						createBaseVNode("small", null, toDisplayString(c.n), 1)
					]), createVNode(_component_CategoryTree, {
						nodes: __props.nodes,
						parent: c.id
					}, null, 8, ["nodes", "parent"])])) : (openBlock(), createElementBlock("span", _hoisted_4$5, [
						createBaseVNode("a", { href: `#category-${c.id}` }, toDisplayString(c.name), 9, _hoisted_5$2),
						_cache[1] || (_cache[1] = createTextVNode(" ", -1)),
						createBaseVNode("small", null, toDisplayString(c.n), 1)
					]))]);
				}), 128))]);
			};
		}
	};
	// src/views/CategoryView.vue
	var _hoisted_1$7 = { href: "#litter" };
	var below = `WITH RECURSIVE sub(id) AS (
  SELECT ?1 UNION ALL SELECT c.id FROM categories c JOIN sub ON c.parent_id = sub.id
)`;
	var _sfc_main$9 = {
		__name: "CategoryView",
		props: /*@__PURE__*/ mergeDefaults({ arg: String }, { arg: "1" }),
		setup(__props) {
			const c = one("SELECT id, name FROM categories WHERE id=?", [__props.arg]);
			const nodes = rows("SELECT c.id, c.parent_id, c.name, k.n FROM categories c JOIN category_counts k ON k.id = c.id ORDER BY c.id");
			const hasChild = nodes.some((n) => n.parent_id === c.id);
			const whole = c.id === 1;
			const animals = whole ? [] : rows(`${below} SELECT * FROM animal_list WHERE category_id IN sub ORDER BY category_id, id`, [c.id]);
			const incidents = whole ? [] : rows(`${below} SELECT * FROM incident_list WHERE category_id IN sub ORDER BY date DESC, id`, [c.id]);
			const litter = whole ? [] : rows(`${below} SELECT id, title FROM litter_sets WHERE category_id IN sub ORDER BY id`, [c.id]);
			const sections = [
				...hasChild ? [{
					id: "tree",
					title: whole ? "전체 분류" : "하위 분류"
				}] : [],
				...animals.length ? [{
					id: "animals",
					title: `해양 동물 (${animals.length})`
				}] : [],
				...incidents.length ? [{
					id: "incidents",
					title: `사건/사고 (${incidents.length})`
				}] : [],
				...litter.length ? [{
					id: "litter",
					title: `해양 쓰레기 (${litter.length})`
				}] : []
			];
			return (_ctx, _cache) => {
				return openBlock(), createBlock(_sfc_main$31, {
					title: whole ? "분류" : `분류: ${unref(c).name}`,
					sections,
					toc: false
				}, createSlots({
					sub: withCtx(() => [createTextVNode("항목 " + toDisplayString(unref(nodes).find((n) => n.id === unref(c).id).n) + "개", 1)]),
					tree: withCtx(() => [createVNode(_sfc_main$10, {
						nodes: unref(nodes),
						parent: unref(c).id
					}, null, 8, ["nodes", "parent"])]),
					animals: withCtx(() => [createVNode(_sfc_main$16, { list: unref(animals) }, null, 8, ["list"])]),
					incidents: withCtx(() => [createVNode(_sfc_main$30, { list: unref(incidents) }, null, 8, ["list"])]),
					litter: withCtx(() => [createBaseVNode("ul", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(litter), (s) => {
						return openBlock(), createElementBlock("li", { key: s.id }, [createBaseVNode("a", _hoisted_1$7, toDisplayString(s.title), 1)]);
					}), 128))])]),
					_: 2
				}, [!whole ? {
					name: "cat",
					fn: withCtx(() => [createVNode(_sfc_main$27, { id: unref(c).id }, null, 8, ["id"])]),
					key: "0"
				} : void 0, whole ? {
					name: "lead",
					fn: withCtx(() => [_cache[0] || (_cache[0] = createTextVNode("이름을 누르면 그 분류와 하위 분류의 문서를 모두 볼 수 있습니다.", -1))]),
					key: "1"
				} : void 0]), 1032, ["title"]);
			};
		}
	};
	// src/views/CompareView.vue
	var _hoisted_1$6 = { class: "filters" };
	var _hoisted_2$4 = ["value"];
	var _hoisted_3$4 = ["value"];
	var _hoisted_4$4 = { key: 0 };
	var _hoisted_5$1 = { class: "compare" };
	var _hoisted_6 = ["href"];
	var _hoisted_7 = { key: 0 };
	var _sfc_main$8 = {
		__name: "CompareView",
		props: /*@__PURE__*/ mergeDefaults({ arg: String }, { arg: "" }),
		setup(__props) {
			const names = rows("SELECT id, name FROM animals ORDER BY name");
			const known = (id) => names.some((n) => n.id === id);
			const [first, second] = __props.arg.split("-").map(Number);
			const a = /* @__PURE__ */ ref(known(first) ? first : 27), b = /* @__PURE__ */ ref(known(second) ? second : a.value === 28 ? 27 : 28);
			const pair = computed(() => {
				const found = rows(`SELECT l.*, a.summary FROM animal_list l JOIN animals a ON a.id = l.id WHERE l.id IN (?, ?)`, [a.value, b.value]);
				return [a.value, b.value].map((id) => found.find((x) => x.id === id));
			});
			const same = (key) => pair.value[0][key] === pair.value[1][key];
			const sections = [{
				id: "table",
				title: "한눈에 비교"
			}];
			return (_ctx, _cache) => {
				return openBlock(), createBlock(_sfc_main$31, {
					title: "동물 비교",
					sections,
					toc: false
				}, {
					cat: withCtx(() => [..._cache[2] || (_cache[2] = [createBaseVNode("a", { href: "#animals" }, "해양 동물", -1)])]),
					lead: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode("두 동물을 골라 등급과 개체 수, 먹이, 서식지를 나란히 봅니다.", -1)])]),
					table: withCtx(() => [
						createBaseVNode("div", _hoisted_1$6, [createBaseVNode("label", null, [_cache[4] || (_cache[4] = createTextVNode("첫 번째 ", -1)), withDirectives(createBaseVNode("select", {
							id: "cmp-a",
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => a.value = $event)
						}, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(names), (n) => {
							return openBlock(), createElementBlock("option", {
								key: n.id,
								value: n.id
							}, toDisplayString(n.name), 9, _hoisted_2$4);
						}), 128))], 512), [[vModelSelect, a.value]])]), createBaseVNode("label", null, [_cache[5] || (_cache[5] = createTextVNode("두 번째 ", -1)), withDirectives(createBaseVNode("select", {
							id: "cmp-b",
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => b.value = $event)
						}, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(names), (n) => {
							return openBlock(), createElementBlock("option", {
								key: n.id,
								value: n.id
							}, toDisplayString(n.name), 9, _hoisted_3$4);
						}), 128))], 512), [[vModelSelect, b.value]])])]),
						a.value === b.value ? (openBlock(), createElementBlock("p", _hoisted_4$4, "서로 다른 두 동물을 골라 주세요.")) : createCommentVNode("", true),
						createBaseVNode("table", _hoisted_5$1, [createBaseVNode("thead", null, [createBaseVNode("tr", null, [_cache[6] || (_cache[6] = createBaseVNode("td", null, null, -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(pair.value, (x, i) => {
							return openBlock(), createElementBlock("th", { key: i }, [createBaseVNode("a", { href: `#animal-${x.id}` }, toDisplayString(x.name), 9, _hoisted_6)]);
						}), 128))])]), createBaseVNode("tbody", null, [
							createBaseVNode("tr", null, [_cache[7] || (_cache[7] = createBaseVNode("th", null, "사진", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(pair.value, (x, i) => {
								return openBlock(), createElementBlock("td", {
									key: i + "-" + x.id,
									class: "photo"
								}, [createVNode(_sfc_main$14, { animal: x }, null, 8, ["animal"])]);
							}), 128))]),
							createBaseVNode("tr", null, [_cache[8] || (_cache[8] = createBaseVNode("th", null, "학명", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(pair.value, (x, i) => {
								return openBlock(), createElementBlock("td", { key: i }, [createBaseVNode("i", null, toDisplayString(x.sci), 1)]);
							}), 128))]),
							createBaseVNode("tr", null, [_cache[9] || (_cache[9] = createBaseVNode("th", null, "분류", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(pair.value, (x, i) => {
								return openBlock(), createElementBlock("td", { key: i + "-" + x.id }, [createVNode(_sfc_main$27, { id: x.category_id }, null, 8, ["id"])]);
							}), 128))]),
							createBaseVNode("tr", null, [_cache[10] || (_cache[10] = createBaseVNode("th", null, "등급", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(pair.value, (x, i) => {
								return openBlock(), createElementBlock("td", { key: i }, [createVNode(_sfc_main$17, { status: x.status }, null, 8, ["status"]), i && same("status") ? (openBlock(), createElementBlock("small", _hoisted_7, " 같은 등급")) : createCommentVNode("", true)]);
							}), 128))]),
							createBaseVNode("tr", null, [_cache[11] || (_cache[11] = createBaseVNode("th", null, "개체 수", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(pair.value, (x, i) => {
								return openBlock(), createElementBlock("td", { key: i }, toDisplayString(x.population), 1);
							}), 128))]),
							createBaseVNode("tr", null, [_cache[12] || (_cache[12] = createBaseVNode("th", null, "먹이", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(pair.value, (x, i) => {
								return openBlock(), createElementBlock("td", { key: i }, toDisplayString(x.diet), 1);
							}), 128))]),
							createBaseVNode("tr", null, [_cache[13] || (_cache[13] = createBaseVNode("th", null, "서식지", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(pair.value, (x, i) => {
								return openBlock(), createElementBlock("td", { key: i + "-" + x.id }, [createBaseVNode("p", null, toDisplayString(x.habitat), 1), createVNode(_sfc_main$13, { animal: x }, null, 8, ["animal"])]);
							}), 128))]),
							createBaseVNode("tr", null, [_cache[14] || (_cache[14] = createBaseVNode("th", null, "설명", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(pair.value, (x, i) => {
								return openBlock(), createElementBlock("td", { key: i }, toDisplayString(x.summary), 1);
							}), 128))])
						])])
					]),
					_: 1
				});
			};
		}
	};
	// src/components/SubSections.vue
	var _sfc_main$7 = {
		__name: "SubSections",
		props: {
			items: Array,
			cite: Array
		},
		setup(__props) {
			return (_ctx, _cache) => {
				return openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (s, i) => {
					return openBlock(), createElementBlock(Fragment, { key: s.id }, [createBaseVNode("h3", null, toDisplayString(s.title), 1), createVNode(_sfc_main$32, {
						list: s.paragraphs,
						cite: i ? [] : __props.cite
					}, null, 8, ["list", "cite"])], 64);
				}), 128);
			};
		}
	};
	// src/views/LitterView.vue
	var _hoisted_1$5 = { class: "scroll" };
	var _hoisted_2$3 = { class: "num" };
	var _hoisted_3$3 = { class: "num" };
	var _hoisted_4$3 = { class: "num" };
	var _sfc_main$6 = {
		__name: "LitterView",
		props: { arg: String },
		setup(__props) {
			useLinks("litter");
			const notes = useFootnotes("litter", ["litter", "part"]);
			const texts = allSectionsOf("litter");
			const text = (n) => ({
				items: texts[n],
				cite: notes.cite(n, "data", "part")
			});
			const sets = rows("SELECT id, title, period, basis, unit, note FROM litter_sets ORDER BY id");
			const items = rows("SELECT set_id, name, value, pct FROM litter_items ORDER BY set_id, ord");
			const overview = text(1);
			const charts = sets.slice(0, 3).map((s) => ({
				...s,
				slot: `set${s.id}`,
				cite: notes.cite(s.id, "data"),
				bars: items.filter((x) => x.set_id === s.id).map((x) => ({
					name: x.name,
					size: x.pct,
					main: x.pct.toFixed(1) + "%",
					extra: fmt(x.value) + s.unit,
					rest: x.name.startsWith("그 밖")
				}))
			}));
			const yearlyCite = notes.cite(4, "data");
			const kinds = text(2);
			const decayCite = notes.cite(6, "data");
			const origin = text(3), harm = text(4), effort = text(5);
			const compareCite = notes.cite(5, "data");
			const yearly = rows("SELECT year, total, coastal, ROUND(100.0*coastal/total,1) share FROM litter_yearly ORDER BY year");
			const decay = rows("SELECT name, years, label FROM litter_decay ORDER BY ord").map((d) => ({
				name: d.name,
				size: d.years,
				main: d.label
			}));
			const cautions = [...sets.map((s) => `${s.title}: ${s.note}`), "부서지는 시간은 재질과 크기, 햇빛, 수온에 따라 크게 달라지며 실제로 수백 년을 지켜본 값이 아닙니다."];
			const sections = [
				{
					id: "overview",
					title: "얼마나 많고 어디에 쌓이나"
				},
				...charts.map((c) => ({
					id: c.slot,
					title: c.title
				})),
				{
					id: "yearly",
					title: "한국: 연도별 수거량"
				},
				{
					id: "kinds",
					title: "쓰레기별 특징"
				},
				{
					id: "decay",
					title: "부서지는 데 걸리는 시간"
				},
				{
					id: "origin",
					title: "어디서 오나"
				},
				{
					id: "harm",
					title: "생물과 사람에게 주는 피해"
				},
				{
					id: "effort",
					title: "줄이기 위한 노력"
				},
				{
					id: "compare",
					title: "무게로 볼까, 개수로 볼까"
				},
				{
					id: "refs",
					title: "출처와 참고",
					closed: true
				}
			];
			return (_ctx, _cache) => {
				return openBlock(), createBlock(_sfc_main$31, {
					title: "해양 쓰레기 비율",
					sections
				}, createSlots({
					sub: withCtx(() => [createTextVNode(toDisplayString(unref(meta)("as_of")) + " 기준", 1)]),
					cat: withCtx(() => [_cache[0] || (_cache[0] = createBaseVNode("a", { href: "#home" }, "해양위키", -1))]),
					lead: withCtx(() => [_cache[1] || (_cache[1] = createTextVNode("바다에 버려진 쓰레기는 무엇이고, 어디서 와서, 어떤 피해를 주는지 정리한 문서입니다. 통계는 2026년 12월까지 공개된 최신 자료인 2025년 값을 중심으로 썼습니다.", -1))]),
					overview: withCtx(() => [createVNode(_sfc_main$7, normalizeProps(guardReactiveProps(unref(overview))), null, 16)]),
					yearly: withCtx(() => [createBaseVNode("div", _hoisted_1$5, [createBaseVNode("table", null, [_cache[2] || (_cache[2] = createBaseVNode("thead", null, [createBaseVNode("tr", null, [
						createBaseVNode("th", null, "연도"),
						createBaseVNode("th", { class: "num" }, "총 수거량(톤)"),
						createBaseVNode("th", { class: "num" }, "해안 쓰레기(톤)"),
						createBaseVNode("th", { class: "num" }, "해안 비율")
					])], -1)), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(yearly), (y) => {
						return openBlock(), createElementBlock("tr", { key: y.year }, [
							createBaseVNode("td", null, toDisplayString(y.year), 1),
							createBaseVNode("td", _hoisted_2$3, toDisplayString(unref(fmt)(y.total)), 1),
							createBaseVNode("td", _hoisted_3$3, toDisplayString(unref(fmt)(y.coastal)), 1),
							createBaseVNode("td", _hoisted_4$3, toDisplayString(y.share.toFixed(1)) + "%", 1)
						]);
					}), 128))])])]), createBaseVNode("p", null, [_cache[3] || (_cache[3] = createTextVNode("2021년부터 2025년까지 19.8% 늘었습니다.", -1)), createVNode(_sfc_main$34, { n: unref(yearlyCite) }, null, 8, ["n"])])]),
					kinds: withCtx(() => [createVNode(_sfc_main$7, normalizeProps(guardReactiveProps(unref(kinds))), null, 16)]),
					decay: withCtx(() => [createBaseVNode("p", null, [
						_cache[4] || (_cache[4] = createTextVNode("바다에 버려진 물건이 눈에 보이지 않을 만큼 부서지기까지 걸리는 시간의 추정치입니다.", -1)),
						createVNode(_sfc_main$34, { n: unref(decayCite) }, null, 8, ["n"]),
						_cache[5] || (_cache[5] = createTextVNode(" 플라스틱은 이 시간이 지나도 사라지지 않고 미세플라스틱으로 남습니다.", -1))
					]), createVNode(_sfc_main$25, { items: unref(decay) }, null, 8, ["items"])]),
					origin: withCtx(() => [createVNode(_sfc_main$7, normalizeProps(guardReactiveProps(unref(origin))), null, 16)]),
					harm: withCtx(() => [createVNode(_sfc_main$7, normalizeProps(guardReactiveProps(unref(harm))), null, 16)]),
					effort: withCtx(() => [createVNode(_sfc_main$7, normalizeProps(guardReactiveProps(unref(effort))), null, 16)]),
					compare: withCtx(() => [createBaseVNode("p", null, [
						_cache[6] || (_cache[6] = createTextVNode("같은 한국 해안이라도 플라스틱은 무게로 재면 53.6%이고, 개수로 세면 2022년 92.2%, 2023년 87%입니다.", -1)),
						createVNode(_sfc_main$34, { n: unref(compareCite) }, null, 8, ["n"]),
						_cache[7] || (_cache[7] = createTextVNode(" 플라스틱은 가볍고 잘게 부서져 개수가 많이 잡히기 때문입니다. 그래서 개수 기준 표와 무게 기준 표는 서로 비교할 수 없습니다.", -1))
					])]),
					refs: withCtx(() => [createVNode(_sfc_main$23, {
						sources: unref(notes).sources(),
						notes: cautions
					}, null, 8, ["sources"])]),
					_: 2
				}, [renderList(unref(charts), (c) => {
					return {
						name: c.slot,
						fn: withCtx(() => [createBaseVNode("p", null, [
							createTextVNode(toDisplayString(c.period) + " · ", 1),
							createBaseVNode("b", null, toDisplayString(c.basis) + " 기준", 1),
							createVNode(_sfc_main$34, { n: c.cite }, null, 8, ["n"])
						]), createVNode(_sfc_main$25, { items: c.bars }, null, 8, ["items"])])
					};
				})]), 1024);
			};
		}
	};
	// src/views/StatusView.vue
	var _hoisted_1$4 = { class: "ladder" };
	var _hoisted_2$2 = ["aria-label"];
	var _hoisted_3$2 = { class: "scroll" };
	var _hoisted_4$2 = ["href"];
	var _hoisted_5 = { class: "scroll" };
	var _sfc_main$5 = {
		__name: "StatusView",
		props: { arg: String },
		setup(__props) {
			const notes = useFootnotes("guide");
			const cite = {
				intro: notes.cite(1, "intro"),
				criteria: notes.cite(1, "criteria"),
				nt: notes.cite(1, "nt")
			};
			const criteria = {
				CR: [
					"80% 이상",
					"50마리 미만",
					"10년 또는 3세대 안에 50% 이상"
				],
				EN: [
					"50% 이상",
					"250마리 미만",
					"20년 또는 5세대 안에 20% 이상"
				],
				VU: [
					"30% 이상",
					"1,000마리 미만",
					"100년 안에 10% 이상"
				]
			};
			const text = {
				CR: "야생에서 완전히 사라지기 직전 단계입니다. 남은 개체가 수십 마리뿐인 종도 있고, 수는 더 많아도 짧은 기간에 대부분이 사라진 종도 있습니다.",
				EN: "멸종 위험이 매우 높은 단계입니다. 개체 수가 많아 보여도 줄어드는 속도가 빠르면 이 등급을 받습니다. 남극물개는 약 94만 마리가 남았지만 절반 넘게 줄어 EN입니다.",
				VU: "위협 범주의 첫 단계입니다. 지금 원인을 막지 못하면 EN으로 올라갈 수 있습니다.",
				NT: "위협 범주의 기준에는 미치지 않지만 가까워진 상태입니다. 정해진 수치 기준은 없고 평가자가 추세를 보고 판단합니다.",
				LC: "널리 살고 수가 충분한 종입니다. 다만 “줄지 않는다”거나 “보호가 필요 없다”는 뜻은 아닙니다. 지역 집단은 위험할 수 있습니다."
			};
			const members = Object.fromEntries(LEVELS.map((k) => [k, []]));
			for (const a of rows("SELECT status, id, name FROM animals ORDER BY status, id")) members[a.status]?.push(a);
			const others = [
				["EX 절멸", "마지막 개체까지 사라짐"],
				["EW 야생절멸", "동물원 등 사육 상태로만 살아 있음"],
				["DD 정보부족", "자료가 모자라 평가할 수 없음. 안전하다는 뜻이 아님"],
				["NE 미평가", "아직 평가하지 않음"]
			];
			const sections = [
				{
					id: "overview",
					title: "한눈에 보기"
				},
				...LEVELS.map((k) => ({
					id: k,
					title: `${k} (${STATUS[k]})`
				})),
				{
					id: "ETC",
					title: "그 밖의 등급"
				},
				{
					id: "caution",
					title: "주의할 점"
				},
				{
					id: "refs",
					title: "각주"
				}
			];
			return (_ctx, _cache) => {
				return openBlock(), createBlock(_sfc_main$31, {
					title: "멸종 위기 등급",
					sections
				}, createSlots({
					sub: withCtx(() => [_cache[0] || (_cache[0] = createTextVNode("IUCN 적색목록 기준", -1))]),
					cat: withCtx(() => [_cache[1] || (_cache[1] = createBaseVNode("a", { href: "#animals" }, "해양 동물", -1))]),
					lead: withCtx(() => [
						_cache[2] || (_cache[2] = createTextVNode("세계자연보전연맹(IUCN)이 종마다 야생에서 멸종할 위험을 평가해 매기는 등급입니다.", -1)),
						createVNode(_sfc_main$34, { n: cite.intro }, null, 8, ["n"]),
						_cache[3] || (_cache[3] = createTextVNode(" 이 위키의 동물 등급은 모두 이 기준을 따릅니다.", -1))
					]),
					overview: withCtx(() => [_cache[4] || (_cache[4] = createBaseVNode("p", null, "위로 갈수록 위험합니다. CR, EN, VU 세 등급을 묶어 “멸종 위협 범주”라고 부릅니다.", -1)), createBaseVNode("ol", _hoisted_1$4, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(LEVELS), (k, i) => {
						return openBlock(), createElementBlock("li", { key: k }, [
							createBaseVNode("span", {
								class: "lv",
								"aria-label": `위험도 5단계 중 ${5 - i}`
							}, [(openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
								return createBaseVNode("i", {
									key: n,
									class: normalizeClass(n <= 5 - i ? ["on", k] : null)
								}, null, 2);
							}), 64))], 8, _hoisted_2$2),
							createVNode(_sfc_main$17, { status: k }, null, 8, ["status"]),
							createBaseVNode("span", null, toDisplayString(unref(RISK)[k]), 1)
						]);
					}), 128))])]),
					ETC: withCtx(() => [createBaseVNode("div", _hoisted_5, [createBaseVNode("table", null, [createBaseVNode("tbody", null, [(openBlock(), createElementBlock(Fragment, null, renderList(others, ([name, meaning]) => {
						return createBaseVNode("tr", { key: name }, [createBaseVNode("td", null, [createBaseVNode("b", null, toDisplayString(name), 1)]), createBaseVNode("td", null, toDisplayString(meaning), 1)]);
					}), 64))])])]), _cache[10] || (_cache[10] = createBaseVNode("p", null, "조초산호처럼 여러 종을 묶은 문서에는 종마다 등급이 달라 “종별 상이”라고 적었습니다.", -1))]),
					caution: withCtx(() => [_cache[11] || (_cache[11] = createBaseVNode("p", { class: "note" }, "표의 수치는 이해를 돕기 위해 줄인 것입니다. 실제 평가에는 분포 면적 등의 기준과 세부 조건이 더 있고, 감소 원인이 이미 사라진 경우에는 더 높은 감소율(CR 90%, EN 70%, VU 50%)을 적용합니다.", -1)), _cache[12] || (_cache[12] = createBaseVNode("p", null, "세계 등급과 국내 법정 등급은 따로 정합니다. 점박이물범은 세계 등급이 LC이지만 국내에서는 멸종위기 야생생물 I급입니다.", -1))]),
					refs: withCtx(() => [createVNode(_sfc_main$23, { sources: unref(notes).sources() }, null, 8, ["sources"])]),
					_: 2
				}, [renderList(unref(LEVELS), (k) => {
					return {
						name: k,
						fn: withCtx(() => [
							createBaseVNode("p", null, [createTextVNode(toDisplayString(text[k]), 1), k === "NT" ? (openBlock(), createBlock(_sfc_main$34, {
								key: 0,
								n: cite.nt
							}, null, 8, ["n"])) : createCommentVNode("", true)]),
							criteria[k] ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createBaseVNode("div", _hoisted_3$2, [createBaseVNode("table", null, [createBaseVNode("thead", null, [createBaseVNode("tr", null, [_cache[5] || (_cache[5] = createBaseVNode("th", null, "기준", -1)), createBaseVNode("th", null, toDisplayString(k) + "에 해당하는 값", 1)])]), createBaseVNode("tbody", null, [
								createBaseVNode("tr", null, [_cache[6] || (_cache[6] = createBaseVNode("td", null, "10년 또는 3세대 동안의 감소", -1)), createBaseVNode("td", null, toDisplayString(criteria[k][0]), 1)]),
								createBaseVNode("tr", null, [_cache[7] || (_cache[7] = createBaseVNode("td", null, "남은 성숙 개체 수", -1)), createBaseVNode("td", null, toDisplayString(criteria[k][1]), 1)]),
								createBaseVNode("tr", null, [_cache[8] || (_cache[8] = createBaseVNode("td", null, "계산된 멸종 확률", -1)), createBaseVNode("td", null, toDisplayString(criteria[k][2]), 1)])
							])])]), createBaseVNode("p", null, [_cache[9] || (_cache[9] = createTextVNode("하나만 충족해도 이 등급이 됩니다.", -1)), createVNode(_sfc_main$34, { n: cite.criteria }, null, 8, ["n"])])], 64)) : createCommentVNode("", true),
							createBaseVNode("p", null, [
								createTextVNode("이 위키의 " + toDisplayString(k) + " 동물: ", 1),
								(openBlock(true), createElementBlock(Fragment, null, renderList(unref(members)[k], (a, i) => {
									return openBlock(), createElementBlock(Fragment, { key: a.id }, [createTextVNode(toDisplayString(i ? ", " : ""), 1), createBaseVNode("a", { href: `#animal-${a.id}` }, toDisplayString(a.name), 9, _hoisted_4$2)], 64);
								}), 128)),
								!unref(members)[k].length ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode("없음")], 64)) : createCommentVNode("", true)
							])
						])
					};
				})]), 1024);
			};
		}
	};
	// src/views/ReliabilityView.vue
	var _hoisted_1$3 = { class: "scroll" };
	var _sfc_main$4 = {
		__name: "ReliabilityView",
		props: { arg: String },
		setup(__props) {
			const counts = Object.fromEntries(rows("SELECT grade, COUNT(*) n FROM sources GROUP BY grade").map((r) => [r.grade, r.n]));
			const grades = {
				A: {
					text: "정부, 국제기구, 학술지처럼 직접 조사했거나 공식 책임을 지는 곳의 자료입니다.",
					example: "IUCN, 국제포경위원회, 학술 논문",
					use: "그대로 인용해도 좋습니다. 조사 연도는 확인하세요."
				},
				B: {
					text: "취재나 전문성을 갖춘 언론, 전문매체, 보호단체의 자료입니다.",
					example: "일간지와 방송, 해운 전문지, 환경단체",
					use: "중요한 숫자는 다른 매체나 공식 발표와 비교하세요."
				},
				C: {
					text: "누구나 고칠 수 있거나, 다른 자료를 옮겨 정리한 곳의 자료입니다.",
					example: "위키백과, 개인 블로그, 동물 정보 사이트",
					use: "실마리로만 쓰고 원문을 찾아 확인한 뒤 인용하세요."
				}
			};
			const sections = [...Object.keys(grades).map((g) => ({
				id: g,
				title: `신뢰도 ${g} (${GRADE[g]})`
			})), {
				id: "caution",
				title: "주의할 점"
			}];
			return (_ctx, _cache) => {
				return openBlock(), createBlock(_sfc_main$31, {
					title: "출처 신뢰도 등급",
					sections
				}, createSlots({
					cat: withCtx(() => [_cache[0] || (_cache[0] = createBaseVNode("a", { href: "#sources" }, "출처", -1))]),
					lead: withCtx(() => [_cache[1] || (_cache[1] = createTextVNode("출처 목록에 붙은 “신뢰도 A, B, C”의 뜻입니다. 공인된 등급이 아니라 이 위키가 자체적으로 정한 구분입니다.", -1))]),
					caution: withCtx(() => [_cache[5] || (_cache[5] = createBaseVNode("p", { class: "note" }, "등급은 출처의 성격을 나타낼 뿐, 개별 내용이 맞다는 보증은 아닙니다. A 자료도 오래됐을 수 있고 C 자료도 정확할 수 있습니다.", -1)), _cache[6] || (_cache[6] = createBaseVNode("p", null, [
						createTextVNode("출처별 등급과 전체 목록은 "),
						createBaseVNode("a", { href: "#sources" }, "출처"),
						createTextVNode(" 문서에 있습니다.")
					], -1))]),
					_: 2
				}, [renderList(grades, (d, g) => {
					return {
						name: g,
						fn: withCtx(() => [createBaseVNode("p", null, toDisplayString(d.text), 1), createBaseVNode("div", _hoisted_1$3, [createBaseVNode("table", null, [createBaseVNode("tbody", null, [
							createBaseVNode("tr", null, [_cache[2] || (_cache[2] = createBaseVNode("th", null, "예", -1)), createBaseVNode("td", null, toDisplayString(d.example), 1)]),
							createBaseVNode("tr", null, [_cache[3] || (_cache[3] = createBaseVNode("th", null, "쓰는 법", -1)), createBaseVNode("td", null, toDisplayString(d.use), 1)]),
							createBaseVNode("tr", null, [_cache[4] || (_cache[4] = createBaseVNode("th", null, "이 위키의 출처", -1)), createBaseVNode("td", null, toDisplayString(unref(counts)[g]) + "개", 1)])
						])])])])
					};
				})]), 1024);
			};
		}
	};
	// src/views/SourcesView.vue
	var _hoisted_1$2 = { class: "fn" };
	var _sfc_main$3 = {
		__name: "SourcesView",
		props: { arg: String },
		setup(__props) {
			const unchecked = rows(`SELECT name FROM animals a WHERE NOT EXISTS
  (SELECT 1 FROM refs r WHERE r.entity='animal' AND r.entity_id=a.id AND r.field='status') ORDER BY id`).map((a) => a.name).join(", ");
			const lists = Object.fromEntries(Object.keys(GRADE).map((g) => [g, []]));
			for (const s of rows("SELECT id, title, publisher, url, published, grade FROM sources ORDER BY grade, publisher")) lists[s.grade].push(s);
			const sections = [
				{
					id: "rules",
					title: "편집 원칙"
				},
				{
					id: "reading",
					title: "본문을 읽는 법"
				},
				...Object.keys(GRADE).map((g) => ({
					id: g,
					title: `신뢰도 ${g}: ${GRADE[g]}`
				}))
			];
			return (_ctx, _cache) => {
				return openBlock(), createBlock(_sfc_main$31, {
					title: "출처와 편집 원칙",
					sections
				}, createSlots({
					cat: withCtx(() => [_cache[0] || (_cache[0] = createBaseVNode("a", { href: "#home" }, "해양위키", -1))]),
					rules: withCtx(() => [_cache[1] || (_cache[1] = createBaseVNode("p", null, "기본적으로 2021~2026년에 발행된 자료를 씁니다. 상시 갱신되거나 게시일이 없는 웹페이지는 그렇게 표시했습니다. 생김새나 습성처럼 잘 변하지 않는 내용은 게시일이 없는 기관 페이지와 오래된 도감도 썼습니다. 발행은 최근이지만 근거 조사가 오래된 경우에는 문서 맨 아래 “출처와 참고”에 적었습니다.", -1)), _cache[2] || (_cache[2] = createBaseVNode("p", null, [
						createTextVNode("출처마다 신뢰도를 매겼습니다. A는 공식기관·국제기구·학술 자료, B는 언론·전문매체·단체, C는 위키나 개인·정리 사이트입니다. C 자료만 있는 내용은 원문을 확인한 뒤 인용하세요. 자세한 뜻은 "),
						createBaseVNode("a", { href: "#reliability" }, "출처 신뢰도 등급"),
						createTextVNode(" 문서에 있습니다.")
					], -1))]),
					reading: withCtx(() => [
						_cache[3] || (_cache[3] = createBaseVNode("p", null, "통계와 번호가 붙은 문장, 사건의 날짜와 장소, 인명 피해는 출처를 확인했습니다. 번호가 없는 생태 설명과 여담, 사건의 자세한 경과와 배경은 널리 알려진 일반 지식을 함께 써서 정리한 것입니다. 과제에 인용할 때는 도감이나 백과사전으로 한 번 더 확인하세요.", -1)),
						createBaseVNode("p", null, "다음 동물의 IUCN 등급은 이번에 원문을 직접 확인하지 못했습니다: " + toDisplayString(unref(unchecked)), 1),
						_cache[4] || (_cache[4] = createBaseVNode("p", null, "서식지 지도는 서식지 설명을 바탕으로 직접 그린 대략적인 범위이며 IUCN 공식 경계가 아닙니다. 육지 윤곽은 Natural Earth 자료입니다.", -1))
					]),
					_: 2
				}, [renderList(unref(lists), (list, g) => {
					return {
						name: g,
						fn: withCtx(() => [createBaseVNode("ul", _hoisted_1$2, [(openBlock(true), createElementBlock(Fragment, null, renderList(list, (s) => {
							return openBlock(), createElementBlock("li", { key: s.id }, [createVNode(_sfc_main$24, {
								source: s,
								grade: ""
							}, null, 8, ["source"])]);
						}), 128))])])
					};
				})]), 1024);
			};
		}
	};
	// src/views/SearchView.vue
	var _hoisted_1$1 = ["href"];
	var _hoisted_2$1 = { key: 0 };
	var _hoisted_3$1 = { href: "#litter" };
	var _hoisted_4$1 = { key: 1 };
	var _sfc_main$2 = {
		__name: "SearchView",
		props: /*@__PURE__*/ mergeDefaults({ arg: String }, { arg: "" }),
		setup(__props) {
			const like = [`%${__props.arg.replace(/[\\%_]/g, "\\$&")}%`];
			const guides = [[
				"status",
				"멸종 위기 등급",
				"cr en vu nt lc dd ex ew ne iucn 적색목록 위급 위기 취약 준위협 관심대상 정보부족"
			], [
				"reliability",
				"출처 신뢰도 등급",
				"각주"
			]].filter((g) => `${g[1]} ${g[2]}`.includes(__props.arg.toLowerCase()));
			const inSections = (entity, id) => `EXISTS (SELECT 1 FROM sections s WHERE s.entity='${entity}' AND s.entity_id=${id} AND (s.title LIKE ?1 ESCAPE '\\' OR s.body LIKE ?1 ESCAPE '\\'))`;
			const has = (...cols) => cols.map((c) => `${c} LIKE ?1 ESCAPE '\\'`).join(" OR ");
			const animals = rows(`SELECT l.*, ${has("l.name")} AS exact FROM animal_list l JOIN animals a ON a.id = l.id
  WHERE ${has("l.name", "l.sci", "l.grp", "l.habitat", "l.diet", "a.summary")} OR ${inSections("animal", "l.id")} ORDER BY exact DESC, l.id`, like);
			const incidents = rows(`SELECT l.*, ${has("l.title")} AS exact FROM incident_list l JOIN incidents i ON i.id = l.id
  WHERE ${has("l.title", "l.place", "l.type", "i.summary", "i.detail")} OR ${inSections("incident", "l.id")} ORDER BY exact DESC, l.date DESC`, like);
			const litter = rows(`SELECT i.name, i.pct, s.title, s.basis FROM litter_items i JOIN litter_sets s ON s.id=i.set_id
  WHERE i.name LIKE ? ESCAPE '\\'`, like);
			const sections = [
				...guides.length ? [{
					id: "guides",
					title: `도움말 (${guides.length})`
				}] : [],
				{
					id: "animals",
					title: `해양 동물 (${animals.length})`
				},
				{
					id: "incidents",
					title: `사건/사고 (${incidents.length})`
				},
				{
					id: "litter",
					title: `해양 쓰레기 (${litter.length})`
				}
			];
			return (_ctx, _cache) => {
				return openBlock(), createBlock(_sfc_main$31, {
					title: `“${__props.arg}” 검색 결과`,
					sections,
					toc: false
				}, {
					sub: withCtx(() => [createTextVNode(toDisplayString(unref(guides).length + unref(animals).length + unref(incidents).length + unref(litter).length) + "건", 1)]),
					guides: withCtx(() => [createBaseVNode("ul", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(guides), (g) => {
						return openBlock(), createElementBlock("li", { key: g[0] }, [createBaseVNode("a", { href: `#${g[0]}` }, toDisplayString(g[1]), 9, _hoisted_1$1)]);
					}), 128))])]),
					animals: withCtx(() => [createVNode(_sfc_main$16, { list: unref(animals) }, null, 8, ["list"])]),
					incidents: withCtx(() => [createVNode(_sfc_main$30, { list: unref(incidents) }, null, 8, ["list"])]),
					litter: withCtx(() => [unref(litter).length ? (openBlock(), createElementBlock("ul", _hoisted_2$1, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(litter), (x, i) => {
						return openBlock(), createElementBlock("li", { key: i }, [
							createTextVNode(toDisplayString(x.name) + " " + toDisplayString(x.pct.toFixed(1)) + "% (", 1),
							createBaseVNode("a", _hoisted_3$1, toDisplayString(x.title), 1),
							createTextVNode(", " + toDisplayString(x.basis) + " 기준)", 1)
						]);
					}), 128))])) : (openBlock(), createElementBlock("p", _hoisted_4$1, "조건에 맞는 항목이 없습니다."))]),
					_: 1
				}, 8, ["title"]);
			};
		}
	};
	// src/views/NotFoundView.vue
	var _sfc_main$1 = {
		__name: "NotFoundView",
		props: { arg: String },
		setup(__props) {
			return (_ctx, _cache) => {
				return openBlock(), createBlock(_sfc_main$31, {
					title: "없는 문서입니다",
					sections: [{
						id: "guide",
						title: "안내"
					}],
					toc: false
				}, {
					guide: withCtx(() => [..._cache[0] || (_cache[0] = [createBaseVNode("p", null, [createTextVNode("주소가 바뀌었거나 삭제된 문서입니다. "), createBaseVNode("a", { href: "#home" }, "대문으로 돌아가기")], -1)])]),
					_: 1
				});
			};
		}
	};
	// src/App.vue
	var _hoisted_1 = { class: "wrap" };
	var _hoisted_2 = { key: 2 };
	var _hoisted_3 = {
		id: "side",
		"aria-label": "최근 문서"
	};
	var _hoisted_4 = {
		key: 0,
		id: "foot"
	};
	// src/main.js
	createApp({
		__name: "App",
		setup(__props) {
			const views = {
				home: _sfc_main$28,
				incidents: _sfc_main$22,
				animals: _sfc_main$15,
				litter: _sfc_main$6,
				categories: _sfc_main$9,
				compare: _sfc_main$8,
				status: _sfc_main$5,
				reliability: _sfc_main$4,
				sources: _sfc_main$3,
				search: _sfc_main$2
			};
			const state = /* @__PURE__ */ ref("loading"), main = /* @__PURE__ */ ref(null);
			const exists = (table, id) => one(`SELECT id FROM ${table} WHERE id=?`, [id ?? null]);
			const view = computed(() => {
				const { name, arg } = route.value;
				if (name === "incident") return exists("incidents", arg) ? _sfc_main$20 : _sfc_main$1;
				if (name === "category") return exists("categories", arg) ? _sfc_main$9 : _sfc_main$1;
				if (name === "animal") return exists("animals", arg) ? _sfc_main$11 : _sfc_main$1;
				return Object.hasOwn(views, name) ? views[name] : _sfc_main$1;
			});
			const showAnchor = () => {
				const { arg } = route.value;
				if (arg) main.value.querySelector(`[data-key="${CSS.escape(arg)}"]`)?.scrollIntoView();
			};
			watch(route, async () => {
				await nextTick();
				scrollTo(0, 0);
				main.value.focus({ preventScroll: true });
				showAnchor();
			});
			openDb().then(async () => {
				loadLabels();
				state.value = "ready";
				await nextTick();
				showAnchor();
			}).catch((e) => {
				console.error(e);
				state.value = "error";
			});
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock(Fragment, null, [
					createBaseVNode("a", {
						class: "skip",
						href: "#content",
						onClick: _cache[0] || (_cache[0] = withModifiers(($event) => main.value.focus(), ["prevent"]))
					}, "본문으로 건너뛰기"),
					createVNode(_sfc_main$36),
					createBaseVNode("div", _hoisted_1, [createBaseVNode("main", {
						id: "content",
						ref_key: "main",
						ref: main,
						tabindex: "-1"
					}, [state.value === "ready" ? (openBlock(), createBlock(resolveDynamicComponent(view.value), {
						key: unref(route).serial,
						arg: unref(route).arg
					}, null, 8, ["arg"])) : state.value === "error" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [_cache[1] || (_cache[1] = createBaseVNode("h1", null, "문서를 불러오지 못했습니다", -1)), _cache[2] || (_cache[2] = createBaseVNode("p", null, "data 폴더와 vendor 폴더가 index.html과 같은 위치에 올라가 있는지 확인하세요.", -1))], 64)) : (openBlock(), createElementBlock("p", _hoisted_2, "문서를 불러오는 중입니다."))], 512), createBaseVNode("aside", _hoisted_3, [state.value === "ready" ? (openBlock(), createBlock(_sfc_main$35, { key: 0 })) : createCommentVNode("", true)])]),
					createBaseVNode("footer", null, [state.value === "ready" ? (openBlock(), createElementBlock("p", _hoisted_4, toDisplayString(unref(meta)("as_of")) + " 기준으로 정리했습니다. 등급은 " + toDisplayString(unref(meta)("redlist")) + "을 따릅니다.", 1)) : createCommentVNode("", true)])
				], 64);
			};
		}
	}).mount("#app");
})();
