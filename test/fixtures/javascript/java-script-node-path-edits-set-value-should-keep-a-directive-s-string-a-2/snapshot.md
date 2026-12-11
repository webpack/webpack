## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[13,15]
    expression: Identifier[13,14] name="a"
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
"use strict";a;
```
