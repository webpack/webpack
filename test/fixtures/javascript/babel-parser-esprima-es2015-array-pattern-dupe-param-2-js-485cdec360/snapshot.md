## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,24] ([24,25] [[25,26] name[26,27] ,[27,28] ...[28,31] name[31,32] ][32,33] )[33,34] {[34,35] }[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,37]
    id: Identifier[23,24] name="a"
    params: ArrayPattern[25,33]
      elements[0]: Identifier[26,27] name="a"
      elements[1]: RestElement[28,32]
        argument: Identifier[31,32] name="a"
    body: BlockStatement[34,37]
```

## parses: errors

```
warning[31,32]:param-dupe
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Argument name clash (2:17)
```
