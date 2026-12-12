## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] string[14,18|15,17]="\u0000" end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,18] directive="\\0"
    expression: Literal[14,18] value="\u0000" raw="\"\\0\""
```

## prints {"mode":"beautify"}: code

```
"use strict";
"\0";
```

## prints {"mode":"minify"}: code

```
"use strict";"\0";
```

## prints {"mode":"copy"}: code

```
"use strict"; "\0"
```
