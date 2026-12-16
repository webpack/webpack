"use strict";var seen=false,reentryValue;var f=x=>{g();return x};function g(){if(!seen){seen=true;reentryValue=globalThis.f(9)}}console.log(f(2),f(2),reentryValue);
