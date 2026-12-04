## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([14,15] name[15,16] =[17,18] name[19,24] )[24,25] =>[26,28] {[29,30] }[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,31]
    expression: ArrowFunctionExpression[14,31]
      params: AssignmentPattern[15,24]
        left: Identifier[15,16] name="x"
        right: Identifier[19,24] name="yield"
      body: BlockStatement[29,31]
```

## parses: errors

```
warning[19,24]:unexpected-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (1:19)
```
