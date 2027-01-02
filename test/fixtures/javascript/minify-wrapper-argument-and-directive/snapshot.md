## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] {[13,14] }[14,15] ;[15,16] ([17,18] function[18,26] ([27,28] name[28,35] )[35,36] {[37,38] name[40,47] .[47,48] name[48,51] =[52,53] function[54,62] ([63,64] name[64,69] )[69,70] {[71,72] return[75,81] name[82,87] +/-[88,89] num[90,91] ;[91,92] }[94,95] ;[95,96] }[97,98] )[98,99] ([99,100] ([100,101] name[101,107] .[107,108] name[108,112] =[113,114] {[115,116] }[116,117] )[117,118] )[118,119] ;[119,120] ([121,122] ([122,123] )[123,124] =>[125,127] {[128,129] string[131,143|132,142]="use strict" ;[143,144] name[146,153] .[153,154] name[154,157] ([157,158] name[158,164] .[164,165] name[165,169] .[169,170] name[170,173] ([173,174] num[174,175] )[175,176] )[176,177] ;[177,178] }[179,180] )[180,181] ([181,182] )[182,183] ;[183,184] end=185
```

## parses: tree

```
Program[0,185] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="target"
      init: ObjectExpression[13,15]
  body[1]: ExpressionStatement[17,120]
    expression: CallExpression[17,119]
      callee: FunctionExpression[18,98]
        params: Identifier[28,35] name="exports"
        body: BlockStatement[37,98]
          body: ExpressionStatement[40,96]
            expression: AssignmentExpression[40,95] operator="="
              left: MemberExpression[40,51]
                object: Identifier[40,47] name="exports"
                property: Identifier[48,51] name="add"
              right: FunctionExpression[54,95]
                params: Identifier[64,69] name="value"
                body: BlockStatement[71,95]
                  body: ReturnStatement[75,92]
                    argument: BinaryExpression[82,91] operator="+"
                      left: Identifier[82,87] name="value"
                      right: Literal[90,91] value=1 raw="1"
      arguments: AssignmentExpression[101,117] operator="="
        left: MemberExpression[101,112]
          object: Identifier[101,107] name="target"
          property: Identifier[108,112] name="math"
        right: ObjectExpression[115,117]
  body[2]: ExpressionStatement[121,184]
    expression: CallExpression[121,183]
      callee: ArrowFunctionExpression[122,180]
        body: BlockStatement[128,180]
          body[0]: ExpressionStatement[131,144] directive="use strict"
            expression: Literal[131,143] value="use strict" raw="\"use strict\""
          body[1]: ExpressionStatement[146,178]
            expression: CallExpression[146,177]
              callee: MemberExpression[146,157]
                object: Identifier[146,153] name="console"
                property: Identifier[154,157] name="log"
              arguments: CallExpression[158,176]
                callee: MemberExpression[158,173]
                  object: MemberExpression[158,169]
                    object: Identifier[158,164] name="target"
                    property: Identifier[165,169] name="math"
                  property: Identifier[170,173] name="add"
                arguments: Literal[174,175] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var target = {};
(
  function (exports) {
    exports.add = function (value) {
      return value + 1;
    };
  }
)(target.math = {});
(
  () => {
    "use strict";
    console.log(target.math.add(1));
  }
)();
```

## prints {"mode":"minify"}: code

```
var target={};(function(exports){exports.add=function(value){return value+1}})(target.math={});(()=>{"use strict";console.log(target.math.add(1))})();
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
var target={};(target.math={}).add=function(value){return value+1},console.log(target.math.add(1));
```

## prints {"mode":"copy"}: code

```
var target = {};
(function (exports) {
	exports.add = function (value) {
		return value + 1;
	};
})((target.math = {}));
(() => {
	"use strict";
	console.log(target.math.add(1));
})();

```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
var target={};(target.math={}).add=function(value){return value+1},(()=>{"use strict";console.log(target.math.add(1))})();
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":true}: code

```
var target={};(target.math={}).add=function(t){return t+1},(()=>{"use strict";console.log(target.math.add(1))})();
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":true}: code

```
var t={};(t.math={}).add=function(t){return t+1},console.log(t.math.add(1));
```
