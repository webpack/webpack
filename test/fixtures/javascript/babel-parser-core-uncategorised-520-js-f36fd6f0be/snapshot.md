## tokenizes: tokens

```
([0,1] function[1,9] name[10,11] ([11,12] name[12,16] )[16,17] {[18,19] string[20,32|21,31]="use strict" ;[32,33] }[34,35] )[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,36]
    expression: FunctionExpression[1,35]
      id: Identifier[10,11] name="a"
      params: Identifier[12,16] name="eval"
      body: BlockStatement[18,35]
        body: ExpressionStatement[20,33] directive="use strict"
          expression: Literal[20,32] value="use strict" raw="\"use strict\""
```

## parses: errors

```
warning[12,16]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding eval in strict mode (1:12)
```
