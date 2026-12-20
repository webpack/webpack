## tokenizes: tokens

```
try[0,3] {[4,5] }[5,6] catch[7,12] ([13,14] [[14,15] name[15,16] ,[16,17] name[17,18] ,[18,19] {[20,21] name[21,22] ,[22,23] name[24,25] :[25,26] name[26,27] =[27,28] num[28,29] ,[29,30] [[31,32] name[32,33] ][33,34] :[34,35] name[35,36] =[36,37] num[37,38] ,[38,39] name[40,41] =[41,42] name[42,43] }[43,44] ][44,45] )[45,46] {[47,48] }[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: TryStatement[0,49]
    block: BlockStatement[4,6]
    handler: CatchClause[7,49]
      param: ArrayPattern[14,45]
        elements[0]: Identifier[15,16] name="a"
        elements[1]: Identifier[17,18] name="b"
        elements[2]: ObjectPattern[20,44]
          properties[0]: Property[21,22] shorthand kind="init"
            key: Identifier[21,22] name="c"
            value: Identifier[21,22] name="c"
          properties[1]: Property[24,29] kind="init"
            key: Identifier[24,25] name="d"
            value: AssignmentPattern[26,29]
              left: Identifier[26,27] name="e"
              right: Literal[28,29] value=0 raw="0"
          properties[2]: Property[31,38] computed kind="init"
            key: Identifier[32,33] name="f"
            value: AssignmentPattern[35,38]
              left: Identifier[35,36] name="g"
              right: Literal[37,38] value=0 raw="0"
          properties[3]: Property[40,43] shorthand kind="init"
            key: Identifier[40,41] name="h"
            value: AssignmentPattern[40,43]
              left: Identifier[40,41] name="h"
              right: Identifier[42,43] name="i"
      body: BlockStatement[47,49]
```

## prints {"mode":"beautify"}: code

```
try {} catch ([a, b, { c, d: e = 0, [f]: g = 0, h = i }]) {}
```

## prints {"mode":"minify"}: code

```
try{}catch([a,b,{c,d:e=0,[f]:g=0,h=i}]){}
```

## prints {"mode":"copy"}: code

```
try {} catch ([a,b, {c, d:e=0, [f]:g=0, h=i}]) {}

```
