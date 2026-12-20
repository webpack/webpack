## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] comment[15,35|17,33|15,17]/* end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
```

## prints {"mode":"beautify"}: code

```
"use strict";
```

## prints {"mode":"copy"}: code

```
"use strict";

/** @external foo */

```
