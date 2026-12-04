## tokenizes: tokens

```
([0,1] function[1,9] name[10,15] ([15,16] )[16,17] {[17,18] string[19,31|20,30]="use strict" ;[31,32] }[33,34] )[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,35]
    expression: FunctionExpression[1,34]
      id: Identifier[10,15] name="yield"
      body: BlockStatement[17,34]
        body: ExpressionStatement[19,32] directive="use strict"
          expression: Literal[19,31] value="use strict" raw="\"use strict\""
```

## parses: errors

```
warning[10,15]:unexpected-reserved-word warning[10,15]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (1:10)
```
