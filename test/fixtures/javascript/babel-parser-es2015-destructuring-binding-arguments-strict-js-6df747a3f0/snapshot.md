## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] const[14,19] {[20,21] name[22,31] }[32,33] =[34,35] name[36,39] ([39,40] )[40,41] ;[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,42] kind="const"
    declarations: VariableDeclarator[20,41]
      id: ObjectPattern[20,33]
        properties: Property[22,31] shorthand kind="init"
          key: Identifier[22,31] name="arguments"
          value: Identifier[22,31] name="arguments"
      init: CallExpression[36,41]
        callee: Identifier[36,39] name="foo"
```

## parses: errors

```
warning[22,31]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding arguments in strict mode (2:8)
```
