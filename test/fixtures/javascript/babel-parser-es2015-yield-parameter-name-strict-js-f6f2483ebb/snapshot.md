## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,25] ([25,26] name[26,31] )[31,32] {[33,34] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,35]
    id: Identifier[23,25] name="fn"
    params: Identifier[26,31] name="yield"
    body: BlockStatement[33,35]
```

## parses: errors

```
warning[26,31]:unexpected-reserved-word warning[26,31]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (2:12)
```
