## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[14,15] =[16,17] string[18,22|19,21]="\u0000" ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
  body[1]: ExpressionStatement[14,23]
    expression: AssignmentExpression[14,22] operator="="
      left: Identifier[14,15] name="x"
      right: Literal[18,22] value="\u0000" raw="'\\0'"
```

## prints {"mode":"beautify"}: code

```
"use strict";
x = "\0";
```

## prints {"mode":"minify"}: code

```
"use strict";x="\0";
```

## prints {"mode":"copy"}: code

```
'use strict'; x = '\0';
```
