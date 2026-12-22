var NaN;
try { NaN(); }
catch (error) { console.log(error.message); }
try { new NaN; }
catch (error) { console.log(error.message); }
try { NaN.missing(); }
catch (error) { console.log(error.message); }
Number.prototype.toString = null;
try { NaN.toString(); }
catch (error) { console.log(error.message); }
