function getValue(x) {
  return x.value;
}

function getDone(x) {
  return Boolean(x.done);
}

function fromSource(source) {
  if (isStreamLike(source)) {
    return fromReader(source.getReader());
  }
  return fromIterable(source);
}

function fromIterable(iterable) {
  function pull() {
    try {
      doWork();
    } catch (e) {
      return onError(e);
    }
    return transform(nextPromise, (item) => {
      if (!isObject(item)) {
        throw new TypeError("expected object");
      }
      const done = getDone(item);
      if (done) {
        close(stream.ctrl);
      } else {
        const value = getValue(item);
        enqueue(stream.ctrl, value);
      }
    });
  }

  function cancel(reason) {
    try {
      checkCancel(reason);
    } catch (e) {
      return onError(e);
    }
    if (returnMethod === undefined) {
      return resolve();
    }
    try {
      callReturn();
    } catch (e) {
      return onError(e);
    }
    return transform(returnPromise, (item) => {
      if (!isObject(item)) {
        throw new TypeError("expected object");
      }
    });
  }

  let stream;
  stream = createStream(noop, pull, cancel, 0);
  return stream;
}

globalThis.MyStream = class MyStream {
  [Symbol.asyncIterator](options) {
    return this.values(options);
  }

  static from(source) {
    return fromSource(source);
  }
}
;
var log = [];
globalThis.isStreamLike = function (source) {
	return typeof source.getReader === "function";
};
globalThis.fromReader = function (reader) {
	return reader;
};
globalThis.doWork = function () {};
globalThis.checkCancel = function () {};
globalThis.callReturn = function () {};
globalThis.onError = function (error) {
	log.push("error " + error.message);
};
globalThis.resolve = function () {
	log.push("resolved");
};
globalThis.returnMethod = undefined;
globalThis.isObject = function (x) {
	return typeof x === "object" && x !== null;
};
globalThis.queue = [{ value: 1 }, { value: 2 }, { done: true }];
globalThis.transform = function (promise, then) {
	return then(queue.shift());
};
globalThis.close = function () {
	log.push("close");
};
globalThis.enqueue = function (controller, value) {
	log.push(value);
};
globalThis.noop = function () {};
globalThis.nextPromise = null;
globalThis.returnPromise = null;
globalThis.createStream = function (start, pull, cancel) {
	return { ctrl: {}, pull: pull, cancel: cancel };
};
globalThis.run = function () {
	var stream = MyStream.from([]);
	stream.pull();
	stream.pull();
	stream.pull();
	stream.cancel("end");
	return log.join();
};
console.log(run());
