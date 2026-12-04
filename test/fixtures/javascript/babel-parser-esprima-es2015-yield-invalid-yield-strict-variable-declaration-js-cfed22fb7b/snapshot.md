## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] name[18,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,24] kind="var"
    declarations: VariableDeclarator[18,23]
      id: Identifier[18,23] name="yield"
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
