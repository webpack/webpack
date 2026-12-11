## tokenizes: tokens

```
comment[0,24|2,24|0,2]// string[25,37|26,36]="use strict" ;[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[25,38] directive="use strict"
    expression: Literal[25,37] value="use strict" raw="\"use strict\""
```

## prints {"mode":"beautify"}: code

```
"use strict";
```

## prints {"mode":"copy"}: code

```
// Ensure no regression.
"use strict";

```
