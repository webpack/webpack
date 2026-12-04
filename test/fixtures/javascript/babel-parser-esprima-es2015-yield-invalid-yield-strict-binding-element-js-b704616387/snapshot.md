## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] {[18,19] name[20,21] :[21,22] name[23,28] }[29,30] =[31,32] name[33,36] ;[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,37] kind="var"
    declarations: VariableDeclarator[18,36]
      id: ObjectPattern[18,30]
        properties: Property[20,28] kind="init"
          key: Identifier[20,21] name="x"
          value: Identifier[23,28] name="yield"
      init: Identifier[33,36] name="foo"
```

## parses: errors

```
warning[23,28]:unexpected-reserved-word warning[23,28]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (1:23)
```
