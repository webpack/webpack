## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] name[18,19] =[20,21] num[22,23] ;[23,24] string[25,37|26,36]="use strict" ;[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,24] kind="var"
    declarations: VariableDeclarator[18,23]
      id: Identifier[18,19] name="a"
      init: Literal[22,23] value=1 raw="1"
  body[2]: ExpressionStatement[25,38]
    expression: Literal[25,37] value="use strict" raw="\"use strict\""
```

## prints {"mode":"beautify"}: code

```
"use strict";
var a = 1;
"use strict";
```

## prints {"mode":"minify"}: code

```
"use strict";var a=1;"use strict";
```

## prints {"mode":"copy"}: code

```
"use strict";
var a = 1;
"use strict";

```
