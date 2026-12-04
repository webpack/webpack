## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([14,15] [[15,16] name[16,21] ][21,22] =[23,24] name[25,26] )[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,27]
    expression: AssignmentExpression[15,26] operator="="
      left: ArrayPattern[15,22]
        elements: Identifier[16,21] name="yield"
      right: Identifier[25,26] name="x"
```

## parses: errors

```
warning[16,21]:unexpected-reserved-word warning[16,21]:strict-eval-arguments
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (1:16)
```
