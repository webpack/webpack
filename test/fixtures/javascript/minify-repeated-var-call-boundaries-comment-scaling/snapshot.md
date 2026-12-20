## tokenizes: tokens

```
length 880, sha256 ee46781148eb0a41
function[0,8] name[9,12] ([12,13] name[13,18] ,[18,19] name[20,24] )[24,25] {[26,27] var[28,31] name[32,38] =[39,40] name[41,46] ;[46,47] var[48,51] name[52,59] =[60,61] name[62,66] .[66,67] name[67,7
…
1] }[212,213] name[214,221] .[221,222] name[222,225] ([225,226] name[226,229] ([229,230] num[230,231] ,[231,232] [[233,234] ][234,235] )[235,236] .[236,237] name[237,243] )[243,244] ;[244,245] end=245
```

## parses: tree

```
length 2628, sha256 913606fb758e3530
Program[0,245] sourceType="module"
  body[0]: FunctionDeclaration[0,213]
    id: Identifier[9,12] name="run"
    params[0]: Identifier[13,18] name="input"
    params[1]: Identifier[20,24] name="sink"

…
    callee: Identifier[226,229] name="run"
          arguments[0]: Literal[230,231] value=1 raw="1"
          arguments[1]: ArrayExpression[233,235]
        property: Identifier[237,243] name="length"
```

## prints {"mode":"beautify"}: code

```
function run(input, sink) {
  var value0 = input;
  var result0 = sink.push(value0);
  var value1 = input;
  var result1 = sink.push(value1);
  var value2 = input;
  var result2 = sink.push(value2);
  return sink;
}
console.log(run(1, []).length);
```

## prints {"mode":"minify"}: code

```
function run(input,sink){var value0=input;var result0=sink.push(value0);var value1=input;var result1=sink.push(value1);var value2=input;var result2=sink.push(value2);return sink}console.log(run(1,[]).length);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function run(input,sink){return sink.push(input),sink.push(input),sink.push(/*! kept */input),sink}console.log(run(1,[]).length);
```

## prints {"mode":"copy"}: code

```
function run(input, sink) {
var value0 = input;
var result0 = sink.push(value0);
var value1 = input;
var result1 = sink.push(value1);
var value2 = input;
var result2 = sink.push(/*! kept */ value2);
return sink;
}
console.log(run(1, []).length);
```
