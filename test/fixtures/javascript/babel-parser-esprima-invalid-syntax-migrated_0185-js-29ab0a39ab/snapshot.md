## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[18,30|19,29]="use strict" ;[30,31] var[32,35] name[36,40] =[41,42] num[43,45] ;[45,46] }[47,48] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: FunctionDeclaration[0,48]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,48]
      body[0]: ExpressionStatement[18,31] directive="use strict"
        expression: Literal[18,30] value="use strict" raw="'use strict'"
      body[1]: VariableDeclaration[32,46] kind="var"
        declarations: VariableDeclarator[36,45]
          id: Identifier[36,40] name="eval"
          init: Literal[43,45] value=10 raw="10"
```

## parses: errors

```
warning[36,40]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding eval in strict mode (1:36)
```
