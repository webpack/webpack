## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,24] ([24,25] name[25,26] ,[26,27] {[28,29] name[30,31] }[32,33] )[33,34] {[34,35] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,36]
    id: Identifier[23,24] name="x"
    params[0]: Identifier[25,26] name="a"
    params[1]: ObjectPattern[28,33]
      properties: Property[30,31] shorthand kind="init"
        key: Identifier[30,31] name="a"
        value: Identifier[30,31] name="a"
    body: BlockStatement[34,36]
```

## parses: errors

```
warning[30,31]:param-dupe
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Argument name clash (1:30)
```
