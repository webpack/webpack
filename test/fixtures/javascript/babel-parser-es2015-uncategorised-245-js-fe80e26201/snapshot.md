## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([14,15] name[15,19] ,[19,20] name[21,22] )[22,23] =>[24,26] num[27,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,29]
    expression: ArrowFunctionExpression[14,29] expression
      params[0]: Identifier[15,19] name="eval"
      params[1]: Identifier[21,22] name="a"
      body: Literal[27,29] value=42 raw="42"
```

## parses: errors

```
warning[15,19]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding eval in strict mode (1:15)
```
