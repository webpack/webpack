## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[19,31|20,30]="use strict" ;[31,32] var[33,36] name[37,44] ;[44,45] }[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: FunctionDeclaration[0,47]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,47]
      body[0]: ExpressionStatement[19,32] directive="use strict"
        expression: Literal[19,31] value="use strict" raw="\"use strict\""
      body[1]: VariableDeclaration[33,45] kind="var"
        declarations: VariableDeclarator[37,44]
          id: Identifier[37,44] name="private"
```

## parses: errors

```
warning[37,44]:unexpected-reserved-word warning[37,44]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'private' is reserved (1:37)
```
