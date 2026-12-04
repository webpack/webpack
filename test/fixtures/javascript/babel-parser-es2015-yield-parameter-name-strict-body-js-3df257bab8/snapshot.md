## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] name[12,17] )[17,18] {[19,20] string[21,33|22,32]="use strict" ;[33,34] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: FunctionDeclaration[0,36]
    id: Identifier[9,11] name="fn"
    params: Identifier[12,17] name="yield"
    body: BlockStatement[19,36]
      body: ExpressionStatement[21,34] directive="use strict"
        expression: Literal[21,33] value="use strict" raw="\"use strict\""
```

## parses: errors

```
warning[12,17]:unexpected-reserved-word warning[12,17]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (1:12)
```
