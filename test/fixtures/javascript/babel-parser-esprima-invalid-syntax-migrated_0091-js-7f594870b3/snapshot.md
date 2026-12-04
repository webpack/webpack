## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([14,15] name[15,24] ,[24,25] name[26,27] )[27,28] =>[29,31] num[32,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,34]
    expression: ArrowFunctionExpression[14,34] expression
      params[0]: Identifier[15,24] name="arguments"
      params[1]: Identifier[26,27] name="a"
      body: Literal[32,34] value=42 raw="42"
```

## parses: errors

```
warning[15,24]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding arguments in strict mode (1:15)
```
