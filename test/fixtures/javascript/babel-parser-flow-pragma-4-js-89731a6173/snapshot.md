## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] comment[14,34|16,34|14,16]// comment[35,43|37,43|35,37]// name[44,47] </>/<=/>=[47,48] name[48,49] </>/<=/>=[49,50] ([50,51] name[51,52] )[52,53] ;[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
  body[1]: ExpressionStatement[44,54]
    expression: BinaryExpression[44,53] operator=">"
      left: BinaryExpression[44,49] operator="<"
        left: Identifier[44,47] name="foo"
        right: Identifier[48,49] name="x"
      right: Identifier[51,52] name="y"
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
// arbitrary comment
// @flow
foo<x>(y);
```
