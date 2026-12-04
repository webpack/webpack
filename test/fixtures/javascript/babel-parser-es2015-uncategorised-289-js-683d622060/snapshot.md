## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] ([4,5] name[5,9] )[9,10] {[11,12] string[13,25|14,24]="use strict" ;[25,26] }[27,28] }[29,30] )[30,31] ;[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: ObjectExpression[1,30]
      properties: Property[3,28] method kind="init"
        key: Identifier[3,4] name="t"
        value: FunctionExpression[4,28]
          params: Identifier[5,9] name="eval"
          body: BlockStatement[11,28]
            body: ExpressionStatement[13,26] directive="use strict"
              expression: Literal[13,25] value="use strict" raw="\"use strict\""
```

## parses: errors

```
warning[5,9]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding eval in strict mode (1:5)
```
