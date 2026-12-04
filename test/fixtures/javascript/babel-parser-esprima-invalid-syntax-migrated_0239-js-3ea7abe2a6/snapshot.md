## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,29] ([29,30] )[30,31] {[32,33] }[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,35]
    id: Identifier[23,29] name="static"
    body: BlockStatement[32,35]
```

## parses: errors

```
warning[23,29]:unexpected-reserved-word warning[23,29]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'static' is reserved (1:23)
```
