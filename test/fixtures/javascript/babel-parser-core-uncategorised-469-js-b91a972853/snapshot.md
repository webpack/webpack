## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[18,30|19,29]="use strict" ;[30,31] var[32,35] name[36,45] =[46,47] num[48,50] ;[50,51] }[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: FunctionDeclaration[0,53]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,53]
      body[0]: ExpressionStatement[18,31] directive="use strict"
        expression: Literal[18,30] value="use strict" raw="'use strict'"
      body[1]: VariableDeclaration[32,51] kind="var"
        declarations: VariableDeclarator[36,50]
          id: Identifier[36,45] name="arguments"
          init: Literal[48,50] value=10 raw="10"
```

## parses: errors

```
warning[36,45]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding arguments in strict mode (1:36)
```
