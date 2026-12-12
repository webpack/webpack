## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([14,15] {[15,16] name[17,22] ([22,23] )[23,24] {[25,26] }[26,27] }[28,29] )[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,30]
    expression: ObjectExpression[15,29]
      properties: Property[17,27] method kind="init"
        key: Identifier[17,22] name="yield"
        value: FunctionExpression[22,27]
          body: BlockStatement[25,27]
```

## prints {"mode":"beautify"}: code

```
"use strict";
({ yield() {} });
```

## prints {"mode":"minify"}: code

```
"use strict";({yield(){}});
```

## prints {"mode":"copy"}: code

```
"use strict"; ({ yield() {} })

```
