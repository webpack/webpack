## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,24] ([24,25] {[25,26] name[27,28] :[28,29] {[30,31] name[32,33] }[34,35] }[36,37] ,[37,38] [[39,40] {[40,41] name[42,43] :[43,44] {[45,46] name[47,48] }[49,50] }[51,52] ][52,53] )[53,54] {[54,55] }[55,56] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,56]
    id: Identifier[23,24] name="x"
    params[0]: ObjectPattern[25,37]
      properties: Property[27,35] kind="init"
        key: Identifier[27,28] name="b"
        value: ObjectPattern[30,35]
          properties: Property[32,33] shorthand kind="init"
            key: Identifier[32,33] name="a"
            value: Identifier[32,33] name="a"
    params[1]: ArrayPattern[39,53]
      elements: ObjectPattern[40,52]
        properties: Property[42,50] kind="init"
          key: Identifier[42,43] name="b"
          value: ObjectPattern[45,50]
            properties: Property[47,48] shorthand kind="init"
              key: Identifier[47,48] name="a"
              value: Identifier[47,48] name="a"
    body: BlockStatement[54,56]
```

## parses: errors

```
warning[47,48]:param-dupe
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Argument name clash (1:47)
```
