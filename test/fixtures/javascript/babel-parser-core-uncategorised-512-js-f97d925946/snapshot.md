## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] string[20,32|21,31]="use strict" ;[32,33] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,35]
    id: Identifier[9,15] name="static"
    body: BlockStatement[18,35]
      body: ExpressionStatement[20,33] directive="use strict"
        expression: Literal[20,32] value="use strict" raw="\"use strict\""
```

## parses: errors

```
warning[9,15]:unexpected-reserved-word warning[9,15]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'static' is reserved (1:9)
```
