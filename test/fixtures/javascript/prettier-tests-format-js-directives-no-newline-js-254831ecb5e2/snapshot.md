## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,15]
    expression: Identifier[14,15] name="a"
```

## prints {"mode":"beautify"}: code

```
"use strict";
a;
```

## prints {"mode":"minify"}: code

```
"use strict";a;
```

## prints {"mode":"copy"}: code

```
"use strict";
a

```
