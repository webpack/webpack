## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,30] ([30,31] )[31,32] {[33,34] name[36,43] .[43,44] name[44,47] ([47,48] string[48,55|49,54]="count" ,[55,56] name[57,66] .[66,67] name[67,73] )[73,74] ;[74,75] return[77,83] name[84,93] [[93,94] num[94,95] ][95,96] +/-[97,98] name[99,108] [[108,109] num[109,110] ][110,111] ;[111,112] }[113,114] name[115,125] .[125,126] name[126,129] =[130,131] function[132,140] ([141,142] name[142,147] )[147,148] {[149,150] return[152,158] name[159,166] ([166,167] name[167,172] ,[172,173] num[174,175] )[175,176] ;[176,177] }[178,179] ;[179,180] name[181,188] .[188,189] name[189,192] ([192,193] name[193,203] .[203,204] name[204,207] ([207,208] num[208,209] )[209,210] )[210,211] ;[211,212] end=213
```

## parses: tree

```
Program[0,213] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,114]
    id: Identifier[23,30] name="collect"
    body: BlockStatement[33,114]
      body[0]: ExpressionStatement[36,75]
        expression: CallExpression[36,74]
          callee: MemberExpression[36,47]
            object: Identifier[36,43] name="console"
            property: Identifier[44,47] name="log"
          arguments[0]: Literal[48,55] value="count" raw="\"count\""
          arguments[1]: MemberExpression[57,73]
            object: Identifier[57,66] name="arguments"
            property: Identifier[67,73] name="length"
      body[1]: ReturnStatement[77,112]
        argument: BinaryExpression[84,111] operator="+"
          left: MemberExpression[84,96] computed
            object: Identifier[84,93] name="arguments"
            property: Literal[94,95] value=0 raw="0"
          right: MemberExpression[99,111] computed
            object: Identifier[99,108] name="arguments"
            property: Literal[109,110] value=1 raw="1"
  body[2]: ExpressionStatement[115,180]
    expression: AssignmentExpression[115,179] operator="="
      left: MemberExpression[115,129]
        object: Identifier[115,125] name="globalThis"
        property: Identifier[126,129] name="run"
      right: FunctionExpression[132,179]
        params: Identifier[142,147] name="value"
        body: BlockStatement[149,179]
          body: ReturnStatement[152,177]
            argument: CallExpression[159,176]
              callee: Identifier[159,166] name="collect"
              arguments[0]: Identifier[167,172] name="value"
              arguments[1]: Literal[174,175] value=2 raw="2"
  body[3]: ExpressionStatement[181,212]
    expression: CallExpression[181,211]
      callee: MemberExpression[181,192]
        object: Identifier[181,188] name="console"
        property: Identifier[189,192] name="log"
      arguments: CallExpression[193,210]
        callee: MemberExpression[193,207]
          object: Identifier[193,203] name="globalThis"
          property: Identifier[204,207] name="run"
        arguments: Literal[208,209] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
"use strict";
function collect() {
  console.log("count", arguments.length);
  return arguments[0] + arguments[1];
}
globalThis.run = function (value) {
  return collect(value, 2);
};
console.log(globalThis.run(3));
```

## prints {"mode":"minify"}: code

```
"use strict";function collect(){console.log("count",arguments.length);return arguments[0]+arguments[1]}globalThis.run=function(value){return collect(value,2)};console.log(globalThis.run(3));
```

## prints {"mode":"minify","sourceType":"module","compress":{"defaults":true,"toplevel":true,"inline":2},"mangle":false}: code

```
globalThis.run=function(value){return function(){return console.log("count",arguments.length),arguments[0]+arguments[1]}(value,2)},console.log(globalThis.run(3));
```

## prints {"mode":"copy"}: code

```
"use strict";
function collect() {
	console.log("count", arguments.length);
	return arguments[0] + arguments[1];
}
globalThis.run = function (value) {
	return collect(value, 2);
};
console.log(globalThis.run(3));

```
