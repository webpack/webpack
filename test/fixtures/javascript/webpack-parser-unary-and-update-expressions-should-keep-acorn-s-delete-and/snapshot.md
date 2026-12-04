## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] delete[14,20] name[21,22] ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,23]
    expression: UnaryExpression[14,22] prefix operator="delete"
      argument: Identifier[21,22] name="x"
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
