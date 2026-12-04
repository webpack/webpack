## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,24] ([24,25] [[25,26] name[26,27] ,[27,28] name[28,29] ][29,30] )[30,31] {[31,32] }[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,34]
    id: Identifier[23,24] name="a"
    params: ArrayPattern[25,30]
      elements[0]: Identifier[26,27] name="a"
      elements[1]: Identifier[28,29] name="a"
    body: BlockStatement[31,34]
```

## parses: errors

```
warning[28,29]:param-dupe
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Argument name clash (2:14)
```
