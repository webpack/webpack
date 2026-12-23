var events = [], ReactDebugCurrentFrame = {}, currentExtraStackFrame;
(function () {
    {
        ReactDebugCurrentFrame.setExtraStackFrame = function (stack) {
            {
                currentExtraStackFrame = stack;
            }
        }; // Stack implementation injected by the current renderer.

        ReactDebugCurrentFrame.getCurrentStack = null;

        ReactDebugCurrentFrame.getStackAddendum = function () {
            var stack = ""; // Add an extra top frame while an element is being validated

            if (currentExtraStackFrame) {
                stack += currentExtraStackFrame;
            } // Delegate to the injected renderer-specific implementation

            var impl = ReactDebugCurrentFrame.getCurrentStack;

            if (impl) {
                stack += impl() || "";
            }

            return stack;
        };
    }
})();

ReactDebugCurrentFrame.setExtraStackFrame({ toString: function() { events.push('prefix'); return 'A'; } });
Object.defineProperty(ReactDebugCurrentFrame, 'getCurrentStack', { configurable: true, get: function() { events.push('get'); return function() { events.push('call'); return { toString: function() { events.push('suffix'); return 'B'; } }; }; } });
console.log(ReactDebugCurrentFrame.getStackAddendum(), events.join(','));
events.length = 0; ReactDebugCurrentFrame.setExtraStackFrame(null);
Object.defineProperty(ReactDebugCurrentFrame, 'getCurrentStack', { value: null });
console.log(ReactDebugCurrentFrame.getStackAddendum(), events.join(','));
