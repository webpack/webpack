## tokenizes: tokens

```
name[0,4] =>[5,7] {[8,9] string[9,21|10,20]="use strict" }[21,22] ;[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: ArrowFunctionExpression[0,22]
      params: Identifier[0,4] name="eval"
      body: BlockStatement[8,22]
        body: ExpressionStatement[9,21] directive="use strict"
          expression: Literal[9,21] value="use strict" raw="\"use strict\""
```

## parses: errors

```
warning[0,4]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding eval in strict mode (1:0)
```
