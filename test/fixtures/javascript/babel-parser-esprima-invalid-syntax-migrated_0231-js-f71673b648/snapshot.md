## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[19,31|20,30]="use strict" ;[31,32] var[33,36] name[37,42] ;[42,43] }[44,45] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: FunctionDeclaration[0,45]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,45]
      body[0]: ExpressionStatement[19,32] directive="use strict"
        expression: Literal[19,31] value="use strict" raw="\"use strict\""
      body[1]: VariableDeclaration[33,43] kind="var"
        declarations: VariableDeclarator[37,42]
          id: Identifier[37,42] name="yield"
```

## parses: errors

```
warning[37,42]:unexpected-reserved-word warning[37,42]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (1:37)
```
