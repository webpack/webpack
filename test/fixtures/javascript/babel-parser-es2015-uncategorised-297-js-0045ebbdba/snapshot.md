## tokenizes: tokens

```
([0,1] name[1,5] )[5,6] =>[7,9] {[10,11] string[12,24|13,23]="use strict" ;[24,25] num[26,28] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: ArrowFunctionExpression[0,30]
      params: Identifier[1,5] name="eval"
      body: BlockStatement[10,30]
        body[0]: ExpressionStatement[12,25] directive="use strict"
          expression: Literal[12,24] value="use strict" raw="\"use strict\""
        body[1]: ExpressionStatement[26,28]
          expression: Literal[26,28] value=42 raw="42"
```

## parses: errors

```
warning[1,5]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding eval in strict mode (1:1)
```
