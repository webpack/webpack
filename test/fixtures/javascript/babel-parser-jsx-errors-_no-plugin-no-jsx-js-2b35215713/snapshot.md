## tokenizes: tokens

```
string[0,12|1,11]="use strict" </>/<=/>=[13,14] name[14,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: BinaryExpression[0,17] operator="<"
      left: Literal[0,12] value="use strict" raw="\"use strict\""
      right: Identifier[14,17] name="div"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
"use strict"<div;
```
