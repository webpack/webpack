## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] {[3,4] name[4,5] ,[5,6] ...[6,9] {[9,10] name[10,11] ([11,12] )[12,13] {[13,14] }[14,15] }[15,16] ,[16,17] name[17,18] }[18,19] ,[19,20] {[20,21] ...[21,24] {[24,25] [[25,26] name[26,27] ][27,28] ([28,29] )[29,30] {[30,31] }[31,32] }[32,33] }[33,34] ,[34,35] {[35,36] ...[36,39] {[39,40] name[40,41] ,[41,42] name[42,51] ([51,52] )[52,53] {[53,54] }[54,55] }[55,56] }[56,57] ,[57,58] {[58,59] ...[59,62] {[62,63] name[63,64] ([64,65] )[65,66] {[66,67] return[67,73] super[74,79] .[79,80] name[80,81] }[81,82] }[82,83] }[83,84] ,[84,85] {[85,86] ...[86,89] {[89,90] name[90,93] name[94,95] ([95,96] )[96,97] {[97,98] return[98,104] num[105,106] }[106,107] }[107,108] }[108,109] ,[109,110] {[110,111] ...[111,114] {[114,115] name[115,124] :[124,125] name[125,126] }[126,127] }[127,128] ][128,129] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body: ExpressionStatement[0,129]
    expression: AssignmentExpression[0,129] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,129]
        elements[0]: ObjectExpression[3,19]
          properties[0]: Property[4,5] shorthand kind="init"
            key: Identifier[4,5] name="a"
            value: Identifier[4,5] name="a"
          properties[1]: SpreadElement[6,16]
            argument: ObjectExpression[9,16]
              properties: Property[10,15] method kind="init"
                key: Identifier[10,11] name="b"
                value: FunctionExpression[11,15]
                  body: BlockStatement[13,15]
          properties[2]: Property[17,18] shorthand kind="init"
            key: Identifier[17,18] name="c"
            value: Identifier[17,18] name="c"
        elements[1]: ObjectExpression[20,34]
          properties: SpreadElement[21,33]
            argument: ObjectExpression[24,33]
              properties: Property[25,32] computed method kind="init"
                key: Identifier[26,27] name="b"
                value: FunctionExpression[28,32]
                  body: BlockStatement[30,32]
        elements[2]: ObjectExpression[35,57]
          properties: SpreadElement[36,56]
            argument: ObjectExpression[39,56]
              properties[0]: Property[40,41] shorthand kind="init"
                key: Identifier[40,41] name="d"
                value: Identifier[40,41] name="d"
              properties[1]: Property[42,55] method kind="init"
                key: Identifier[42,51] name="__proto__"
                value: FunctionExpression[51,55]
                  body: BlockStatement[53,55]
        elements[3]: ObjectExpression[58,84]
          properties: SpreadElement[59,83]
            argument: ObjectExpression[62,83]
              properties: Property[63,82] method kind="init"
                key: Identifier[63,64] name="e"
                value: FunctionExpression[64,82]
                  body: BlockStatement[66,82]
                    body: ReturnStatement[67,81]
                      argument: MemberExpression[74,81]
                        object: Super[74,79]
                        property: Identifier[80,81] name="x"
        elements[4]: ObjectExpression[85,109]
          properties: SpreadElement[86,108]
            argument: ObjectExpression[89,108]
              properties: Property[90,107] kind="get"
                key: Identifier[94,95] name="f"
                value: FunctionExpression[95,107]
                  body: BlockStatement[97,107]
                    body: ReturnStatement[98,106]
                      argument: Literal[105,106] value=1 raw="1"
        elements[5]: ObjectExpression[110,128]
          properties: SpreadElement[111,127]
            argument: ObjectExpression[114,127]
              properties: Property[115,126] kind="init"
                key: Identifier[115,124] name="__proto__"
                value: Identifier[125,126] name="p"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    { a: a, ...{ b() {} }, c: c },
    { ...{ [b]() {} } },
    { ...{ d: d, __proto__() {} } },
    {
      ...{
        e() {
          return super.x;
        }
      }
    },
    {
      ...{
        get f() {
          return 1;
        }
      }
    },
    { ...{ __proto__: p } }
  ];
```

## prints {"mode":"minify"}: code

```
x=[{a:a,...{b(){}},c:c},{...{[b](){}}},{...{d:d,__proto__(){}}},{...{e(){return super.x}}},{...{get f(){return 1}}},{...{__proto__:p}}];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[{a:a,b(){},c:c},{[b](){}},{d:d,__proto__(){}},{...{e(){return super.x}}},{...{get f(){return 1}}},{...{__proto__:p}}];
```

## prints {"mode":"copy"}: code

```
x=[{a,...{b(){}},c},{...{[b](){}}},{...{d,__proto__(){}}},{...{e(){return super.x}}},{...{get f(){return 1}}},{...{__proto__:p}}]

```
