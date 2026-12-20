## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] string[15,27|16,26]="use strict" ;[27,28] }[29,30] )[30,31] ([31,32] )[32,33] ;[33,34] ([35,36] ([36,37] )[37,38] =>[39,41] {[42,43] string[44,56|45,55]="use strict" ;[56,57] }[58,59] )[59,60] ([60,61] )[61,62] ;[62,63] name[64,65] =[66,67] ([68,69] function[69,77] ([78,79] )[79,80] {[81,82] string[83,95|84,94]="use strict" ;[95,96] return[97,103] num[104,105] ;[105,106] }[107,108] )[108,109] ([109,110] )[110,111] ;[111,112] name[113,114] ([114,115] )[115,116] ;[116,117] end=118
```

## parses: tree

```
Program[0,118] sourceType="module"
  body[0]: ExpressionStatement[0,34]
    expression: CallExpression[0,33]
      callee: FunctionExpression[1,30]
        body: BlockStatement[13,30]
          body: ExpressionStatement[15,28] directive="use strict"
            expression: Literal[15,27] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[35,63]
    expression: CallExpression[35,62]
      callee: ArrowFunctionExpression[36,59]
        body: BlockStatement[42,59]
          body: ExpressionStatement[44,57] directive="use strict"
            expression: Literal[44,56] value="use strict" raw="\"use strict\""
  body[2]: ExpressionStatement[64,112]
    expression: AssignmentExpression[64,111] operator="="
      left: Identifier[64,65] name="y"
      right: CallExpression[68,111]
        callee: FunctionExpression[69,108]
          body: BlockStatement[81,108]
            body[0]: ExpressionStatement[83,96] directive="use strict"
              expression: Literal[83,95] value="use strict" raw="\"use strict\""
            body[1]: ReturnStatement[97,106]
              argument: Literal[104,105] value=1 raw="1"
  body[3]: ExpressionStatement[113,117]
    expression: CallExpression[113,116]
      callee: Identifier[113,114] name="x"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    "use strict";
  }
)();
(
  () => {
    "use strict";
  }
)();
y =
  function () {
    "use strict";
    return 1;
  }();
x();
```

## prints {"mode":"minify"}: code

```
(function(){"use strict"})();(()=>{"use strict"})();y=function(){"use strict";return 1}();x();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
y=function(){"use strict";return 1}(),x();
```

## prints {"mode":"copy"}: code

```
(function () { "use strict"; })();
(() => { "use strict"; })();
y = (function () { "use strict"; return 1; })();
x();

```
