## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] comment[14,22|16,22|14,16]// name[23,26] </>/<=/>=[26,27] name[27,28] </>/<=/>=[28,29] ([29,30] name[30,31] )[31,32] ;[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
  body[1]: ExpressionStatement[23,33]
    expression: BinaryExpression[23,32] operator=">"
      left: BinaryExpression[23,28] operator="<"
        left: Identifier[23,26] name="foo"
        right: Identifier[27,28] name="x"
      right: Identifier[30,31] name="y"
```

## prints {"mode":"beautify"}: code

```
"use strict";
foo < x > y;
```

## prints {"mode":"minify"}: code

```
"use strict";foo<x>y;
```

## prints {"mode":"copy"}: code

```
'use strict';
// @flow
foo<x>(y);
```
