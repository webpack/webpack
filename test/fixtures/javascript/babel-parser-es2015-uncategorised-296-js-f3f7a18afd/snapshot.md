## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([14,15] name[15,19] )[19,20] =>[21,23] num[24,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,26]
    expression: ArrowFunctionExpression[14,26] expression
      params: Identifier[15,19] name="eval"
      body: Literal[24,26] value=42 raw="42"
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
