## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] string[15,27|16,26]="use strict" ;[27,28] ([29,30] function[30,38] name[39,40] ([40,41] name[41,42] ,[42,43] name[44,45] )[45,46] {[47,48] }[49,50] )[50,51] ;[51,52] }[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: FunctionDeclaration[0,54]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,54]
      body[0]: ExpressionStatement[15,28] directive="use strict"
        expression: Literal[15,27] value="use strict" raw="\"use strict\""
      body[1]: ExpressionStatement[29,52]
        expression: FunctionExpression[30,50]
          id: Identifier[39,40] name="b"
          params[0]: Identifier[41,42] name="t"
          params[1]: Identifier[44,45] name="t"
          body: BlockStatement[47,50]
```

## parses: errors

```
warning[44,45]:param-dupe
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Argument name clash (1:44)
```
