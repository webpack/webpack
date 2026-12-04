## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,24] ([24,25] [[25,26] {[26,27] name[27,28] }[28,29] ,[29,30] ...[30,33] name[33,34] ][34,35] )[35,36] {[36,37] }[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,39]
    id: Identifier[23,24] name="a"
    params: ArrayPattern[25,35]
      elements[0]: ObjectPattern[26,29]
        properties: Property[27,28] shorthand kind="init"
          key: Identifier[27,28] name="a"
          value: Identifier[27,28] name="a"
      elements[1]: RestElement[30,34]
        argument: Identifier[33,34] name="a"
    body: BlockStatement[36,39]
```

## parses: errors

```
warning[33,34]:param-dupe
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Argument name clash (2:19)
```
