## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[19,31|20,30]="use strict" ;[31,32] var[33,36] name[37,40] ;[40,41] }[42,43] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: FunctionDeclaration[0,43]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,43]
      body[0]: ExpressionStatement[19,32] directive="use strict"
        expression: Literal[19,31] value="use strict" raw="\"use strict\""
      body[1]: VariableDeclaration[33,41] kind="var"
        declarations: VariableDeclarator[37,40]
          id: Identifier[37,40] name="let"
```

## parses: errors

```
warning[37,40]:unexpected-reserved-word warning[37,40]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (1:37)
```
