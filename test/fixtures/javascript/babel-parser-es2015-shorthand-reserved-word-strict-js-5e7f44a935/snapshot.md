## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] name[18,19] =[20,21] ([22,23] {[23,24] name[25,35] ,[35,36] name[37,46] ,[46,47] name[48,55] }[56,57] )[57,58] ;[58,59] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,59] kind="var"
    declarations: VariableDeclarator[18,58]
      id: Identifier[18,19] name="x"
      init: ObjectExpression[23,57]
        properties[0]: Property[25,35] shorthand kind="init"
          key: Identifier[25,35] name="implements"
          value: Identifier[25,35] name="implements"
        properties[1]: Property[37,46] shorthand kind="init"
          key: Identifier[37,46] name="interface"
          value: Identifier[37,46] name="interface"
        properties[2]: Property[48,55] shorthand kind="init"
          key: Identifier[48,55] name="package"
          value: Identifier[48,55] name="package"
```

## parses: errors

```
warning[25,35]:unexpected-reserved-word warning[37,46]:unexpected-reserved-word warning[48,55]:unexpected-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'implements' is reserved (2:11)
```
