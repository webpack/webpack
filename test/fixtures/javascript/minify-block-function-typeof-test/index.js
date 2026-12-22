let n = 0;
        for (; n < 2; n++) {
            if (typeof f === 'function') break;
            function f() {}
        }
        console.log(n);