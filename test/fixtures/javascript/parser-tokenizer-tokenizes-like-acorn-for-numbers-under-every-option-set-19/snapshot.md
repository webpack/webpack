## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] num[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,15]
    expression: Literal[14,15] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
"use strict";
0;
```

## prints {"mode":"minify"}: code

```
"use strict";0;
```

## prints {"mode":"copy"}: code

```
"use strict"; 0
```
