## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[14,17] name[18,23] =[24,25] num[26,28] ;[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,29] kind="let"
    declarations: VariableDeclarator[18,28]
      id: Identifier[18,23] name="yield"
      init: Literal[26,28] value=42 raw="42"
```

## parses: errors

```
warning[18,23]:unexpected-reserved-word warning[18,23]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (1:18)
```
