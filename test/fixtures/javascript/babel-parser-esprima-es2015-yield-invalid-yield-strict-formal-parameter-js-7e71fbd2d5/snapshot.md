## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,24] ([24,25] name[25,30] )[30,31] {[32,33] }[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,34]
    id: Identifier[23,24] name="f"
    params: Identifier[25,30] name="yield"
    body: BlockStatement[32,34]
```

## parses: errors

```
warning[25,30]:unexpected-reserved-word warning[25,30]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (1:25)
```
