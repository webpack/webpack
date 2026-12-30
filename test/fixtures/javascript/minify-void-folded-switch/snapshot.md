## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] const[14,19] name[20,26] =[27,28] ([29,30] function[30,38] ([39,40] )[40,41] {[42,43] switch[45,51] ([52,53] +/-[53,54] num[54,55] )[55,56] {[57,58] case[61,65] num[66,67] :[67,68] name[72,79] .[79,80] name[80,83] ([83,84] string[84,89|85,88]="hit" )[89,90] ;[90,91] break[95,100] ;[100,101] default[104,111] :[111,112] throw[116,121] num[122,123] ;[123,124] }[126,127] }[128,129] )[129,130] ([130,131] )[131,132] ;[132,133] name[134,141] .[141,142] name[142,145] ([145,146] name[146,152] )[152,153] ;[153,154] end=155
```

## parses: tree

```
Program[0,155] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,133] kind="const"
    declarations: VariableDeclarator[20,132]
      id: Identifier[20,26] name="result"
      init: CallExpression[29,132]
        callee: FunctionExpression[30,129]
          body: BlockStatement[42,129]
            body: SwitchStatement[45,127]
              discriminant: UnaryExpression[53,55] prefix operator="-"
                argument: Literal[54,55] value=0 raw="0"
              cases[0]: SwitchCase[61,101]
                test: Literal[66,67] value=0 raw="0"
                consequent[0]: ExpressionStatement[72,91]
                  expression: CallExpression[72,90]
                    callee: MemberExpression[72,83]
                      object: Identifier[72,79] name="console"
                      property: Identifier[80,83] name="log"
                    arguments: Literal[84,89] value="hit" raw="\"hit\""
                consequent[1]: BreakStatement[95,101]
              cases[1]: SwitchCase[104,124]
                consequent: ThrowStatement[116,124]
                  argument: Literal[122,123] value=0 raw="0"
  body[2]: ExpressionStatement[134,154]
    expression: CallExpression[134,153]
      callee: MemberExpression[134,145]
        object: Identifier[134,141] name="console"
        property: Identifier[142,145] name="log"
      arguments: Identifier[146,152] name="result"
```

## prints {"mode":"beautify"}: code

```
"use strict";
const result =
  function () {
    switch (-0) {
      case 0:
        console.log("hit");
        break;
      default:
        throw 0;
    }
  }();
console.log(result);
```

## prints {"mode":"minify"}: code

```
"use strict";const result=function(){switch(-0){case 0:console.log("hit");break;default:throw 0}}();console.log(result);
```

## prints {"mode":"minify","compress":{"passes":1},"module":false,"mangle":true}: code

```
"use strict";const result=void console.log("hit");console.log(result);
```

## prints {"mode":"copy"}: code

```
"use strict";
const result = (function () {
	switch (-0) {
		case 0:
			console.log("hit");
			break;
		default:
			throw 0;
	}
})();
console.log(result);

```
