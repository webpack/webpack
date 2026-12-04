## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] delete[14,20] ([21,22] name[22,23] )[23,24] ;[24,25] delete[26,32] ([33,34] ([34,35] name[35,36] )[36,37] )[37,38] ;[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,25]
    expression: UnaryExpression[14,24] prefix operator="delete"
      argument: Identifier[22,23] name="a"
  body[2]: ExpressionStatement[26,39]
    expression: UnaryExpression[26,38] prefix operator="delete"
      argument: Identifier[35,36] name="a"
```

## parses: errors

```
warning[14,20]:strict-delete warning[26,32]:strict-delete
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Deleting local variable in strict mode (2:0)
```
