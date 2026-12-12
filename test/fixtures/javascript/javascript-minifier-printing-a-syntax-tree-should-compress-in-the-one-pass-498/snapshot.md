## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] ([3,4] num[4,5] &&[5,7] ([7,8] num[8,9] ,[9,10] name[10,11] .[11,12] name[12,13] )[13,14] )[14,15] ([15,16] )[16,17] ,[17,18] ([18,19] num[19,20] &&[20,22] ([22,23] num[23,24] &&[24,26] name[26,27] .[27,28] name[28,29] )[29,30] )[30,31] `[31,32] template[32,32] `[32,33] ,[33,34] typeof[34,40] ([40,41] num[41,42] &&[42,44] ([44,45] num[45,46] &&[46,48] name[48,49] )[49,50] )[50,51] ,[51,52] delete[52,58] ([58,59] num[59,60] ?[60,61] ([61,62] num[62,63] ,[63,64] name[64,65] .[65,66] name[66,67] )[67,68] :[68,69] num[69,70] )[70,71] ,[71,72] ([72,73] num[73,74] &&[74,76] ([76,77] num[77,78] &&[78,80] name[80,81] )[81,82] )[82,83] ([83,84] )[84,85] ,[85,86] ([86,87] num[87,88] &&[88,90] ([90,91] num[91,92] &&[92,94] name[94,98] )[98,99] )[99,100] ([100,101] num[101,102] )[102,103] ,[103,104] new[104,107] ([107,108] num[108,109] &&[109,111] ([111,112] name[112,113] ?[113,114] name[114,115] :[115,116] name[116,117] )[117,118] )[118,119] ][119,120] end=120
```

## parses: tree

```
Program[0,120] sourceType="module"
  body: ExpressionStatement[0,120]
    expression: AssignmentExpression[0,120] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,120]
        elements[0]: CallExpression[3,17]
          callee: LogicalExpression[4,14] operator="&&"
            left: Literal[4,5] value=1 raw="1"
            right: SequenceExpression[8,13]
              expressions[0]: Literal[8,9] value=0 raw="0"
              expressions[1]: MemberExpression[10,13]
                object: Identifier[10,11] name="f"
                property: Identifier[12,13] name="g"
        elements[1]: TaggedTemplateExpression[18,33]
          tag: LogicalExpression[19,30] operator="&&"
            left: Literal[19,20] value=1 raw="1"
            right: LogicalExpression[23,29] operator="&&"
              left: Literal[23,24] value=1 raw="1"
              right: MemberExpression[26,29]
                object: Identifier[26,27] name="f"
                property: Identifier[28,29] name="g"
          quasi: TemplateLiteral[31,33]
            quasis: TemplateElement[32,32] value={"raw":"","cooked":""} tail
        elements[2]: UnaryExpression[34,51] prefix operator="typeof"
          argument: LogicalExpression[41,50] operator="&&"
            left: Literal[41,42] value=1 raw="1"
            right: LogicalExpression[45,49] operator="&&"
              left: Literal[45,46] value=1 raw="1"
              right: Identifier[48,49] name="f"
        elements[3]: UnaryExpression[52,71] prefix operator="delete"
          argument: ConditionalExpression[59,70]
            test: Literal[59,60] value=1 raw="1"
            consequent: SequenceExpression[62,67]
              expressions[0]: Literal[62,63] value=0 raw="0"
              expressions[1]: MemberExpression[64,67]
                object: Identifier[64,65] name="f"
                property: Identifier[66,67] name="g"
            alternate: Literal[69,70] value=2 raw="2"
        elements[4]: CallExpression[72,85]
          callee: LogicalExpression[73,82] operator="&&"
            left: Literal[73,74] value=1 raw="1"
            right: LogicalExpression[77,81] operator="&&"
              left: Literal[77,78] value=1 raw="1"
              right: Identifier[80,81] name="g"
        elements[5]: CallExpression[86,103]
          callee: LogicalExpression[87,99] operator="&&"
            left: Literal[87,88] value=1 raw="1"
            right: LogicalExpression[91,98] operator="&&"
              left: Literal[91,92] value=1 raw="1"
              right: Identifier[94,98] name="eval"
          arguments: Literal[101,102] value=1 raw="1"
        elements[6]: NewExpression[104,119]
          callee: LogicalExpression[108,118] operator="&&"
            left: Literal[108,109] value=1 raw="1"
            right: ConditionalExpression[112,117]
              test: Identifier[112,113] name="a"
              consequent: Identifier[114,115] name="f"
              alternate: Identifier[116,117] name="f"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    (1 && (0, f.g))(),
    (1 && (1 && f.g))``,
    typeof (1 && (1 && f)),
    delete (1 ? (0, f.g) : 2),
    (1 && (1 && g))(),
    (1 && (1 && eval))(1),
    new (1 && (a ? f : f))
  ];
```

## prints {"mode":"minify"}: code

```
x=[(1&&(0,f.g))(),(1&&(1&&f.g))``,typeof(1&&(1&&f)),delete(1?(0,f.g):2),(1&&(1&&g))(),(1&&(1&&eval))(1),new(1&&(a?f:f))];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[(0,f.g)(),(0,f.g)``,typeof(0,f),(f.g,!0),g(),(0,eval)(1),new(a?f:f)];
```

## prints {"mode":"copy"}: code

```
x=[(1&&(0,f.g))(),(1&&(1&&f.g))``,typeof(1&&(1&&f)),delete(1?(0,f.g):2),(1&&(1&&g))(),(1&&(1&&eval))(1),new(1&&(a?f:f))]
```
