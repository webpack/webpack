## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] delete[14,20] ([21,22] ([22,23] name[23,24] )[24,25] )[25,26] ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
  body[1]: ExpressionStatement[14,27]
    expression: UnaryExpression[14,26] prefix operator="delete"
      argument: Identifier[23,24] name="a"
```

## parses: errors

```
warning[14,20]:strict-delete
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Deleting local variable in strict mode (1:14)
```
