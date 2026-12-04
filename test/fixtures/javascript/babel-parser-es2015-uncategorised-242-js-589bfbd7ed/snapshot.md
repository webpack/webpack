## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([14,15] name[15,19] =[20,21] num[22,24] )[24,25] =>[26,28] num[29,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,31]
    expression: ArrowFunctionExpression[14,31] expression
      params: AssignmentPattern[15,24]
        left: Identifier[15,19] name="eval"
        right: Literal[22,24] value=10 raw="10"
      body: Literal[29,31] value=42 raw="42"
```

## parses: errors

```
warning[15,19]:strict-eval-arguments warning[15,19]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to eval in strict mode (1:15)
```
