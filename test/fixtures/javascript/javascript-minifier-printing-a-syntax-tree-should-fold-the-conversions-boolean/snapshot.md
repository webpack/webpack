## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] name[3,10] ([10,11] )[11,12] ,[12,13] name[13,19] ([19,20] )[20,21] ,[21,22] name[22,28] ([28,29] +/-[29,30] num[30,33] )[33,34] ,[34,35] name[35,41] ([41,42] !/~[42,43] num[43,44] )[44,45] ,[45,46] name[46,52] ([52,53] null[53,57] )[57,58] ,[58,59] name[59,65] ([65,66] string[66,69|67,68]="x" )[69,70] ,[70,71] name[71,77] ([77,78] num[78,79] )[79,80] ,[80,81] name[81,87] ([87,88] string[88,96|89,95]=" 0x1f " )[96,97] ,[97,98] name[98,104] ([104,105] void[105,109] num[110,111] )[111,112] ,[112,113] name[113,119] ([119,120] {[120,121] }[121,122] )[122,123] ][123,124] end=124
```

## parses: tree

```
Program[0,124] sourceType="module"
  body: ExpressionStatement[0,124]
    expression: AssignmentExpression[0,124] operator="="
      left: Identifier[0,1] name="a"
      right: ArrayExpression[2,124]
        elements[0]: CallExpression[3,12]
          callee: Identifier[3,10] name="Boolean"
        elements[1]: CallExpression[13,21]
          callee: Identifier[13,19] name="Number"
        elements[2]: CallExpression[22,34]
          callee: Identifier[22,28] name="Number"
          arguments: UnaryExpression[29,33] prefix operator="-"
            argument: Literal[30,33] value=123 raw="123"
        elements[3]: CallExpression[35,45]
          callee: Identifier[35,41] name="Number"
          arguments: UnaryExpression[42,44] prefix operator="!"
            argument: Literal[43,44] value=1 raw="1"
        elements[4]: CallExpression[46,58]
          callee: Identifier[46,52] name="Number"
          arguments: Literal[53,57] raw="null"
        elements[5]: CallExpression[59,70]
          callee: Identifier[59,65] name="String"
          arguments: Literal[66,69] value="x" raw="\"x\""
        elements[6]: CallExpression[71,80]
          callee: Identifier[71,77] name="String"
          arguments: Literal[78,79] value=1 raw="1"
        elements[7]: CallExpression[81,97]
          callee: Identifier[81,87] name="Number"
          arguments: Literal[88,96] value=" 0x1f " raw="\" 0x1f \""
        elements[8]: CallExpression[98,112]
          callee: Identifier[98,104] name="Number"
          arguments: UnaryExpression[105,111] prefix operator="void"
            argument: Literal[110,111] value=0 raw="0"
        elements[9]: CallExpression[113,123]
          callee: Identifier[113,119] name="Number"
          arguments: ObjectExpression[120,122]
```

## prints {"mode":"beautify"}: code

```
a =
  [
    Boolean(),
    Number(),
    Number(-123),
    Number(!1),
    Number(null),
    String("x"),
    String(1),
    Number(" 0x1f "),
    Number(void 0),
    Number({})
  ];
```

## prints {"mode":"minify"}: code

```
a=[Boolean(),Number(),Number(-123),Number(!1),Number(null),String("x"),String(1),Number(" 0x1f "),Number(void 0),Number({})];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"format":{"comments":"some"}}: code

```
a=[!1,0,-123,0,0,"x","1",31,NaN,Number({})];
```

## prints {"mode":"copy"}: code

```
a=[Boolean(),Number(),Number(-123),Number(!1),Number(null),String("x"),String(1),Number(" 0x1f "),Number(void 0),Number({})]
```
