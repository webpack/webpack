class C{static #toFixed(){return "private"}static run(){return this.#toFixed(-1)}}console.log(C.run());console.log("after-private");
