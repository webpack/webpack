## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] string[16,28|17,27]="use strict" ;[28,29] string[31,34|32,33]="\u0000" ;[34,35] }[36,37] ([37,38] )[38,39] )[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ExpressionStatement[0,40]
    expression: CallExpression[1,39]
      callee: FunctionExpression[1,37]
        body: BlockStatement[13,37]
          body[0]: ExpressionStatement[16,29] directive="use strict"
            expression: Literal[16,28] value="use strict" raw="'use strict'"
          body[1]: ExpressionStatement[31,35] directive="\u0000"
            expression: Literal[31,34] value="\u0000" raw="'\u0000'"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    "use strict";
    "\0";
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){"use strict";"\0"})();
```

## prints {"mode":"copy"}: code

```
"(function () {\n 'use strict';\n '\u0000';\n}())"
```
