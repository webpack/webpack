## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] string[15,27|16,26]="use strict" ;[27,28] ([29,30] {[30,31] name[32,33] ([33,34] name[34,35] ,[35,36] name[37,38] )[38,39] {[40,41] }[42,43] }[44,45] )[45,46] ;[46,47] }[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,49]
      body[0]: ExpressionStatement[15,28] directive="use strict"
        expression: Literal[15,27] value="use strict" raw="\"use strict\""
      body[1]: ExpressionStatement[29,47]
        expression: ObjectExpression[30,45]
          properties: Property[32,43] method kind="init"
            key: Identifier[32,33] name="b"
            value: FunctionExpression[33,43]
              params[0]: Identifier[34,35] name="t"
              params[1]: Identifier[37,38] name="t"
              body: BlockStatement[40,43]
```

## parses: errors

```
warning[37,38]:param-dupe
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Argument name clash (1:37)
```
