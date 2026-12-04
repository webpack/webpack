## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,24] ([24,25] ...[25,28] name[28,33] )[33,34] {[35,36] }[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,37]
    id: Identifier[23,24] name="f"
    params: RestElement[25,33]
      argument: Identifier[28,33] name="yield"
    body: BlockStatement[35,37]
```

## parses: errors

```
warning[28,33]:unexpected-reserved-word warning[28,33]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (1:28)
```
