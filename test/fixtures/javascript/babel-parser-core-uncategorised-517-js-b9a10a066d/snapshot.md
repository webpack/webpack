## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] string[15,27|16,26]="use strict" ;[27,28] function[29,37] name[38,39] ([39,40] name[40,41] ,[41,42] name[43,44] )[44,45] {[46,47] }[48,49] ;[49,50] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,52]
      body[0]: ExpressionStatement[15,28] directive="use strict"
        expression: Literal[15,27] value="use strict" raw="\"use strict\""
      body[1]: FunctionDeclaration[29,49]
        id: Identifier[38,39] name="b"
        params[0]: Identifier[40,41] name="t"
        params[1]: Identifier[43,44] name="t"
        body: BlockStatement[46,49]
      body[2]: EmptyStatement[49,50]
```

## parses: errors

```
warning[43,44]:param-dupe
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Argument name clash (1:43)
```
