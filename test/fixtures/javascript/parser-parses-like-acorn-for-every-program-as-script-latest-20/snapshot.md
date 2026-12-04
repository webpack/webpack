## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] name[18,21] =[22,23] num[24,25] ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
  body[1]: VariableDeclaration[14,26] kind="var"
    declarations: VariableDeclarator[18,25]
      id: Identifier[18,21] name="let"
      init: Literal[24,25] value=1 raw="1"
```

## parses: errors

```
warning[18,21]:unexpected-reserved-word warning[18,21]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (1:18)
```
