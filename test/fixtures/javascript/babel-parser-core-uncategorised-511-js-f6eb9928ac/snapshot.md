## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,21] )[21,22] {[23,24] string[25,37|26,36]="use strict" ;[37,38] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,14] name="hello"
    params: Identifier[15,21] name="static"
    body: BlockStatement[23,40]
      body: ExpressionStatement[25,38] directive="use strict"
        expression: Literal[25,37] value="use strict" raw="\"use strict\""
```

## parses: errors

```
warning[15,21]:unexpected-reserved-word warning[15,21]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'static' is reserved (1:15)
```
