## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] *[23,24] name[24,25] ([25,26] )[26,27] {[27,28] var[29,32] name[33,34] =[35,36] function[37,45] name[46,51] ([51,52] )[52,53] {[53,54] }[54,55] ;[55,56] }[57,58] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,58] generator
    id: Identifier[24,25] name="g"
    body: BlockStatement[27,58]
      body: VariableDeclaration[29,56] kind="var"
        declarations: VariableDeclarator[33,55]
          id: Identifier[33,34] name="y"
          init: FunctionExpression[37,55]
            id: Identifier[46,51] name="yield"
            body: BlockStatement[53,55]
```

## parses: errors

```
warning[46,51]:unexpected-reserved-word warning[46,51]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (1:46)
```
