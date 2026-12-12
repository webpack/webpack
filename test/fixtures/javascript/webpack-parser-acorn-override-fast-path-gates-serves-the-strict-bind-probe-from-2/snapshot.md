## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[14,23] =[24,25] num[26,27] ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,28]
    expression: AssignmentExpression[14,27] operator="="
      left: Identifier[14,23] name="customBad"
      right: Literal[26,27] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
"use strict";
customBad = 1;
```

## prints {"mode":"minify"}: code

```
"use strict";customBad=1;
```

## prints {"mode":"copy"}: code

```
"use strict"; customBad = 1;
```
