## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([14,15] name[15,19] ,[19,20] name[21,22] =[23,24] num[25,27] )[27,28] =>[29,31] num[32,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,34]
    expression: ArrowFunctionExpression[14,34] expression
      params[0]: Identifier[15,19] name="eval"
      params[1]: AssignmentPattern[21,27]
        left: Identifier[21,22] name="a"
        right: Literal[25,27] value=10 raw="10"
      body: Literal[32,34] value=42 raw="42"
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
