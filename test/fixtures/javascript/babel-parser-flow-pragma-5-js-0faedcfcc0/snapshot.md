## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! string[20,32|21,31]="use strict" ;[32,33] comment[34,54|36,54|34,36]// comment[55,63|57,63|55,57]// name[64,67] </>/<=/>=[67,68] name[68,69] </>/<=/>=[69,70] ([70,71] name[71,72] )[72,73] ;[73,74] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body[0]: ExpressionStatement[20,33] directive="use strict"
    expression: Literal[20,32] value="use strict" raw="'use strict'"
  body[1]: ExpressionStatement[64,74]
    expression: BinaryExpression[64,73] operator=">"
      left: BinaryExpression[64,69] operator="<"
        left: Identifier[64,67] name="foo"
        right: Identifier[68,69] name="x"
      right: Identifier[71,72] name="y"
```

## prints {"mode":"beautify"}: code

```
#!/usr/bin/env node
"use strict";
foo < x > y;
```

## prints {"mode":"minify"}: code

```
#!/usr/bin/env node
"use strict";foo<x>y;
```

## prints {"mode":"copy"}: code

```
#!/usr/bin/env node
'use strict';
// arbitrary comment
// @flow
foo<x>(y);
```
