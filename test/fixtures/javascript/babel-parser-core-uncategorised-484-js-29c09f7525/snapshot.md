## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] string[17,29|18,28]="use strict" ;[29,30] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: FunctionDeclaration[0,32]
    id: Identifier[9,13] name="eval"
    body: BlockStatement[16,32]
      body: ExpressionStatement[17,30] directive="use strict"
        expression: Literal[17,29] value="use strict" raw="'use strict'"
```

## parses: errors

```
warning[9,13]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding eval in strict mode (1:9)
```
