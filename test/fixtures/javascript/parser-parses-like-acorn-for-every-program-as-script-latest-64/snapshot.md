## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] string[15,27|16,26]="use strict" ;[27,28] }[29,30] )[30,31] ([31,32] )[32,33] ;[33,34] ([35,36] ([36,37] )[37,38] =>[39,41] {[42,43] string[44,56|45,55]="use strict" }[57,58] )[58,59] ([59,60] )[60,61] ;[61,62] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body[0]: ExpressionStatement[0,34]
    expression: CallExpression[0,33]
      callee: FunctionExpression[1,30]
        body: BlockStatement[13,30]
          body: ExpressionStatement[15,28] directive="use strict"
            expression: Literal[15,27] value="use strict" raw="'use strict'"
  body[1]: ExpressionStatement[35,62]
    expression: CallExpression[35,61]
      callee: ArrowFunctionExpression[36,58]
        body: BlockStatement[42,58]
          body: ExpressionStatement[44,56] directive="use strict"
            expression: Literal[44,56] value="use strict" raw="'use strict'"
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
```

## prints {"mode":"minify"}: code

```
(function(){"use strict"})();(()=>{"use strict"})();
```

## prints {"mode":"copy"}: code

```
(function () { 'use strict'; })(); (() => { 'use strict' })();
```
