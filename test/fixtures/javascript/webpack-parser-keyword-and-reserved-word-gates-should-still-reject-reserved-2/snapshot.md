## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] name[18,28] =[29,30] num[31,32] ;[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,33] kind="var"
    declarations: VariableDeclarator[18,32]
      id: Identifier[18,28] name="implements"
      init: Literal[31,32] value=1 raw="1"
```

## parses: errors

```
warning[18,28]:unexpected-reserved-word warning[18,28]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'implements' is reserved (1:18)
```
