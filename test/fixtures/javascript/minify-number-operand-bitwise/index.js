function signed(value) { return [(value ^ -1) | 0, (-1 ^ value) | 0]; }
function unsigned(value) { return (value >>> 0) | 0; }
function big(value) { return (value ^ 1n) | 0; }
console.log(signed(0), signed(2 ** 31), unsigned(4294967295));
console.log(signed({ valueOf: function () { console.log("convert"); return 7; } }));
try { console.log(signed(1n)); } catch (error) { console.log(error.name); }
try { console.log(signed(Symbol())); } catch (error) { console.log(error.name); }
try { console.log(big(2n)); } catch (error) { console.log(error.name); }
try { console.log(big(2)); } catch (error) { console.log(error.name); }
