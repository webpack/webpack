## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[14,21] .[21,22] name[22,25] ([25,26] function[26,34] ([35,36] )[36,37] {[38,39] return[41,47] name[48,54] ;[54,55] function[57,65] name[66,74] ([74,75] name[75,80] )[80,81] {[82,83] return[86,92] name[93,98] ||[99,101] name[102,107] ([107,108] )[108,109] ;[109,110] }[112,113] function[115,123] name[124,130] ([130,131] name[131,136] )[136,137] {[138,139] name[142,150] ([150,151] name[151,156] )[156,157] ;[157,158] return[161,167] name[168,173] ;[173,174] }[176,177] }[178,179] ([179,180] )[180,181] ([181,182] num[182,184] )[184,185] )[185,186] ;[186,187] name[189,196] .[196,197] name[197,200] ([200,201] function[201,209] ([210,211] )[211,212] {[213,214] return[216,222] name[223,227] ;[227,228] function[230,238] name[239,243] ([243,244] name[244,249] )[249,250] {[251,252] if[255,257] ([258,259] name[259,264] </>/<=/>=[265,266] num[267,268] )[268,269] return[270,276] name[277,281] ([281,282] name[282,287] +/-[288,289] num[290,291] )[291,292] ;[292,293] return[296,302] name[303,308] ;[308,309] }[311,312] }[313,314] ([314,315] )[315,316] ([316,317] num[317,318] )[318,319] )[319,320] ;[320,321] function[323,331] name[332,340] ([340,341] )[341,342] {[343,344] name[346,353] .[353,354] name[354,357] ([357,358] string[358,368|359,367]="argument" )[368,369] ;[369,370] return[372,378] num[379,380] ;[380,381] }[382,383] name[384,391] .[391,392] name[392,395] ([395,396] function[396,404] ([405,406] )[406,407] {[408,409] return[411,417] name[418,423] ;[423,424] function[426,434] name[435,440] ([440,441] name[441,446] )[446,447] {[448,449] name[452,459] .[459,460] name[460,463] ([463,464] name[464,473] [[473,474] num[474,475] ][475,476] ,[476,477] name[478,483] )[483,484] ;[484,485] return[488,494] name[495,500] ;[500,501] }[503,504] }[505,506] ([506,507] )[507,508] ([508,509] name[509,517] ([517,518] )[518,519] )[519,520] )[520,521] ;[521,522] end=523
```

## parses: tree

```
Program[0,523] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,187]
    expression: CallExpression[14,186]
      callee: MemberExpression[14,25]
        object: Identifier[14,21] name="console"
        property: Identifier[22,25] name="log"
      arguments: CallExpression[26,185]
        callee: CallExpression[26,181]
          callee: FunctionExpression[26,179]
            body: BlockStatement[38,179]
              body[0]: ReturnStatement[41,55]
                argument: Identifier[48,54] name="result"
              body[1]: FunctionDeclaration[57,113]
                id: Identifier[66,74] name="fallback"
                params: Identifier[75,80] name="value"
                body: BlockStatement[82,113]
                  body: ReturnStatement[86,110]
                    argument: LogicalExpression[93,109] operator="||"
                      left: Identifier[93,98] name="value"
                      right: CallExpression[102,109]
                        callee: Identifier[102,107] name="value"
              body[2]: FunctionDeclaration[115,177]
                id: Identifier[124,130] name="result"
                params: Identifier[131,136] name="value"
                body: BlockStatement[138,177]
                  body[0]: ExpressionStatement[142,158]
                    expression: CallExpression[142,157]
                      callee: Identifier[142,150] name="fallback"
                      arguments: Identifier[151,156] name="value"
                  body[1]: ReturnStatement[161,174]
                    argument: Identifier[168,173] name="value"
        arguments: Literal[182,184] value=42 raw="42"
  body[2]: ExpressionStatement[189,321]
    expression: CallExpression[189,320]
      callee: MemberExpression[189,200]
        object: Identifier[189,196] name="console"
        property: Identifier[197,200] name="log"
      arguments: CallExpression[201,319]
        callee: CallExpression[201,316]
          callee: FunctionExpression[201,314]
            body: BlockStatement[213,314]
              body[0]: ReturnStatement[216,228]
                argument: Identifier[223,227] name="read"
              body[1]: FunctionDeclaration[230,312]
                id: Identifier[239,243] name="read"
                params: Identifier[244,249] name="value"
                body: BlockStatement[251,312]
                  body[0]: IfStatement[255,293]
                    test: BinaryExpression[259,268] operator=">"
                      left: Identifier[259,264] name="value"
                      right: Literal[267,268] value=1 raw="1"
                    consequent: ReturnStatement[270,293]
                      argument: CallExpression[277,292]
                        callee: Identifier[277,281] name="read"
                        arguments: BinaryExpression[282,291] operator="-"
                          left: Identifier[282,287] name="value"
                          right: Literal[290,291] value=1 raw="1"
                  body[1]: ReturnStatement[296,309]
                    argument: Identifier[303,308] name="value"
        arguments: Literal[317,318] value=3 raw="3"
  body[3]: FunctionDeclaration[323,383]
    id: Identifier[332,340] name="argument"
    body: BlockStatement[343,383]
      body[0]: ExpressionStatement[346,370]
        expression: CallExpression[346,369]
          callee: MemberExpression[346,357]
            object: Identifier[346,353] name="console"
            property: Identifier[354,357] name="log"
          arguments: Literal[358,368] value="argument" raw="\"argument\""
      body[1]: ReturnStatement[372,381]
        argument: Literal[379,380] value=2 raw="2"
  body[4]: ExpressionStatement[384,522]
    expression: CallExpression[384,521]
      callee: MemberExpression[384,395]
        object: Identifier[384,391] name="console"
        property: Identifier[392,395] name="log"
      arguments: CallExpression[396,520]
        callee: CallExpression[396,508]
          callee: FunctionExpression[396,506]
            body: BlockStatement[408,506]
              body[0]: ReturnStatement[411,424]
                argument: Identifier[418,423] name="named"
              body[1]: FunctionDeclaration[426,504]
                id: Identifier[435,440] name="named"
                params: Identifier[441,446] name="value"
                body: BlockStatement[448,504]
                  body[0]: ExpressionStatement[452,485]
                    expression: CallExpression[452,484]
                      callee: MemberExpression[452,463]
                        object: Identifier[452,459] name="console"
                        property: Identifier[460,463] name="log"
                      arguments[0]: MemberExpression[464,476] computed
                        object: Identifier[464,473] name="arguments"
                        property: Literal[474,475] value=0 raw="0"
                      arguments[1]: Identifier[478,483] name="value"
                  body[1]: ReturnStatement[488,501]
                    argument: Identifier[495,500] name="value"
        arguments: CallExpression[509,519]
          callee: Identifier[509,517] name="argument"
```

## prints {"mode":"beautify"}: code

```
"use strict";
console.log(
  function () {
    return result;
    function fallback(value) {
      return value || value();
    }
    function result(value) {
      fallback(value);
      return value;
    }
  }()(42)
);

console.log(
  function () {
    return read;
    function read(value) {
      if (value > 1) return read(value - 1);
      return value;
    }
  }()(3)
);

function argument() {
  console.log("argument");
  return 2;
}
console.log(
  function () {
    return named;
    function named(value) {
      console.log(arguments[0], value);
      return value;
    }
  }()(argument())
);
```

## prints {"mode":"minify"}: code

```
"use strict";console.log(function(){return result;function fallback(value){return value||value()}function result(value){fallback(value);return value}}()(42));console.log(function(){return read;function read(value){if(value>1)return read(value-1);return value}}()(3));function argument(){console.log("argument");return 2}console.log(function(){return named;function named(value){console.log(arguments[0],value);return value}}()(argument()));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
"use strict";function argument(){return console.log("argument"),2}console.log(42),console.log(function(){return read;function read(value){return value>1?read(value-1):value}}()(3)),console.log(function(value){return console.log(arguments[0],value),value}(argument()));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
"use strict";function argument(){return console.log("argument"),2}console.log(42),console.log(function(){return e;function e(u){return u>1?e(u-1):u}}()(3)),console.log(function(e){return console.log(arguments[0],e),e}(argument()));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
"use strict";console.log(42),console.log(function(){return read;function read(value){return value>1?read(value-1):value}}()(3)),console.log(function(value){return console.log(arguments[0],value),value}((console.log("argument"),2)));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
"use strict";console.log(42),console.log(function(){return e;function e(u){return u>1?e(u-1):u}}()(3)),console.log(function(e){return console.log(arguments[0],e),e}((console.log("argument"),2)));
```

## prints {"mode":"copy"}: code

```
"use strict";
console.log(function () {
	return result;
	function fallback(value) {
		return value || value();
	}
	function result(value) {
		fallback(value);
		return value;
	}
}()(42));

console.log(function () {
	return read;
	function read(value) {
		if (value > 1) return read(value - 1);
		return value;
	}
}()(3));

function argument() {
	console.log("argument");
	return 2;
}
console.log(function () {
	return named;
	function named(value) {
		console.log(arguments[0], value);
		return value;
	}
}()(argument()));

```
