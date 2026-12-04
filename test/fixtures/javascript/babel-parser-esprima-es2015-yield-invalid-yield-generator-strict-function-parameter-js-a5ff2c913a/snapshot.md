## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] *[23,24] name[24,25] ([25,26] )[26,27] {[28,29] var[30,33] name[34,35] =[36,37] function[38,46] ([46,47] name[47,52] )[52,53] {[54,55] }[55,56] }[57,58] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,58] generator
    id: Identifier[24,25] name="g"
    body: BlockStatement[28,58]
      body: VariableDeclaration[30,56] kind="var"
        declarations: VariableDeclarator[34,56]
          id: Identifier[34,35] name="z"
          init: FunctionExpression[38,56]
            params: Identifier[47,52] name="yield"
            body: BlockStatement[54,56]
```

## parses: errors

```
warning[47,52]:unexpected-reserved-word warning[47,52]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (1:47)
```
