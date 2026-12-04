## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] name[18,28] ;[28,29] var[30,33] name[34,41] =[42,43] num[44,45] ;[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
  body[1]: VariableDeclaration[14,29] kind="var"
    declarations: VariableDeclarator[18,28]
      id: Identifier[18,28] name="implements"
  body[2]: VariableDeclaration[30,46] kind="var"
    declarations: VariableDeclarator[34,45]
      id: Identifier[34,41] name="package"
      init: Literal[44,45] value=1 raw="1"
```

## parses: errors

```
warning[18,28]:unexpected-reserved-word warning[18,28]:strict-eval-arguments-binding warning[34,41]:unexpected-reserved-word warning[34,41]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'implements' is reserved (1:18)
```
