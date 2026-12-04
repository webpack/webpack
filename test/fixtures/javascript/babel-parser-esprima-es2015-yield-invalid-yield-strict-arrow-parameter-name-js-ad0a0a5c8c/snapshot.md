## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([14,15] name[15,20] )[20,21] =>[22,24] num[25,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,27]
    expression: ArrowFunctionExpression[14,27] expression
      params: Identifier[15,20] name="yield"
      body: Literal[25,27] value=42 raw="42"
```

## parses: errors

```
warning[15,20]:unexpected-reserved-word warning[15,20]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (1:15)
```
