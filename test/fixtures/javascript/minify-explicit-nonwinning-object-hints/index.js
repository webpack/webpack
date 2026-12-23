// this the original code, just for comparison
        function Limit(min, max) {
        var length = Math.abs(min - max);

        function reachedMin(n) {
            return n < min;
        }

        function reachedMax(n) {
            return n > max;
        }

        function reachedAny(n) {
            return reachedMin(n) || reachedMax(n);
        }

        function constrain(n) {
            if (!reachedAny(n)) return n;
            return reachedMin(n) ? min : max;
        }

        function removeOffset(n) {
            if (!length) return n;
            return n - length * Math.ceil((n - max) / length);
        }

        var self = {
            length: length,
            max: max,
            min: min,
            constrain: constrain,
            reachedAny: reachedAny,
            reachedMax: reachedMax,
            reachedMin: reachedMin,
            removeOffset: removeOffset
        };
        return self;
        }
        console.log("The result should be 0. And it is:", Limit(0,3).constrain(-1))
