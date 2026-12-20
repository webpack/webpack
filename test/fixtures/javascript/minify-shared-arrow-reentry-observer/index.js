var entered=false,reentryValue;function g(){if(!entered){entered=true;var caller=g.caller;reentryValue=caller?caller(9):"hidden"}}
