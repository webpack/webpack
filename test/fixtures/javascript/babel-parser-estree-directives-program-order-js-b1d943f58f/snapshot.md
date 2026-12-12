## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] string[14,25|15,24]="use loose" ;[25,26] var[27,30] name[31,32] ;[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,26] directive="use loose"
    expression: Literal[14,25] value="use loose" raw="\"use loose\""
  body[2]: VariableDeclaration[27,33] kind="var"
    declarations: VariableDeclarator[31,32]
      id: Identifier[31,32] name="a"
```

## prints {"mode":"beautify"}: code

```
"use strict";
"use loose";
var a;
```

## prints {"mode":"minify"}: code

```
"use strict";"use loose";var a;
```

## prints {"mode":"copy"}: code

```
"use strict";
"use loose";
var a;

```
