## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[14,23] =>[24,26] num[27,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,29]
    expression: ArrowFunctionExpression[14,29] expression
      params: Identifier[14,23] name="arguments"
      body: Literal[27,29] value=42 raw="42"
```

## parses: errors

```
warning[14,23]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding arguments in strict mode (1:14)
```
