## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] delete[14,20] ([21,22] name[22,23] )[23,24] ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
  body[1]: ExpressionStatement[14,25]
    expression: UnaryExpression[14,24] prefix operator="delete"
      argument: Identifier[22,23] name="a"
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
