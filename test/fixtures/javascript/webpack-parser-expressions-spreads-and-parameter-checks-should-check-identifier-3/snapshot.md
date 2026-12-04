## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,24] ([24,25] name[25,26] ,[26,27] name[28,29] )[29,30] {[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
  body[1]: FunctionDeclaration[14,33]
    id: Identifier[23,24] name="f"
    params[0]: Identifier[25,26] name="a"
    params[1]: Identifier[28,29] name="a"
    body: BlockStatement[31,33]
```

## parses: errors

```
warning[28,29]:param-dupe
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Argument name clash (1:28)
```
