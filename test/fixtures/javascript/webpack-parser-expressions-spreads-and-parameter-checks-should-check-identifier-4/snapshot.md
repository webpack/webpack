## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,24] ([24,25] name[25,29] )[29,30] {[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
  body[1]: FunctionDeclaration[14,33]
    id: Identifier[23,24] name="f"
    params: Identifier[25,29] name="eval"
    body: BlockStatement[31,33]
```

## parses: errors

```
warning[25,29]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding eval in strict mode (1:25)
```
