## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] const[14,19] {[20,21] name[22,28] }[29,30] =[31,32] name[33,36] ([36,37] )[37,38] ;[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,39] kind="const"
    declarations: VariableDeclarator[20,38]
      id: ObjectPattern[20,30]
        properties: Property[22,28] shorthand kind="init"
          key: Identifier[22,28] name="public"
          value: Identifier[22,28] name="public"
      init: CallExpression[33,38]
        callee: Identifier[33,36] name="foo"
```

## parses: errors

```
warning[22,28]:unexpected-reserved-word warning[22,28]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'public' is reserved (2:8)
```
