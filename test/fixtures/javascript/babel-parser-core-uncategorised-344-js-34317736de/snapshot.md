## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[14,20] .[20,21] name[21,27] ([27,28] )[28,29] ;[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
  body[1]: ExpressionStatement[14,30]
    expression: CallExpression[14,29]
      callee: MemberExpression[14,27]
        object: Identifier[14,20] name="object"
        property: Identifier[21,27] name="static"
```

## prints {"mode":"beautify"}: code

```
"use strict";
object.static();
```

## prints {"mode":"minify"}: code

```
"use strict";object.static();
```

## prints {"mode":"copy"}: code

```
'use strict';
object.static();
```
