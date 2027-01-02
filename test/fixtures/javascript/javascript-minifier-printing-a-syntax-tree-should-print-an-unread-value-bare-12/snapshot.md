## tokenizes: tokens

```
([0,1] {[1,2] [[2,3] num[3,4] ?[4,5] string[5,10|6,9]="foo" :[10,11] name[11,12] ][12,13] :[13,14] num[14,15] }[15,16] )[16,17] ;[17,18] ([18,19] {[19,20] [[20,21] string[21,24|22,23]="a" ][24,25] :[25,26] name[26,27] ([27,28] )[28,29] }[29,30] )[30,31] ;[31,32] ([32,33] {[33,34] [[34,35] num[35,36] +/-[36,37] num[37,38] ][38,39] :[39,40] name[40,41] ([41,42] )[42,43] }[43,44] )[44,45] ;[45,46] ([46,47] {[47,48] [[48,49] string[49,52|50,51]="c" ][52,53] :[53,54] num[54,55] ,[55,56] name[56,57] :[57,58] name[58,59] ([59,60] )[60,61] }[61,62] )[62,63] ;[63,64] ([64,65] {[65,66] [[66,67] name[67,68] ][68,69] :[69,70] num[70,71] }[71,72] )[72,73] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body[0]: ExpressionStatement[0,18]
    expression: ObjectExpression[1,16]
      properties: Property[2,15] computed kind="init"
        key: ConditionalExpression[3,12]
          test: Literal[3,4] value=1 raw="1"
          consequent: Literal[5,10] value="foo" raw="'foo'"
          alternate: Identifier[11,12] name="b"
        value: Literal[14,15] value=1 raw="1"
  body[1]: ExpressionStatement[18,32]
    expression: ObjectExpression[19,30]
      properties: Property[20,29] computed kind="init"
        key: Literal[21,24] value="a" raw="'a'"
        value: CallExpression[26,29]
          callee: Identifier[26,27] name="f"
  body[2]: ExpressionStatement[32,46]
    expression: ObjectExpression[33,44]
      properties: Property[34,43] computed kind="init"
        key: BinaryExpression[35,38] operator="+"
          left: Literal[35,36] value=1 raw="1"
          right: Literal[37,38] value=1 raw="1"
        value: CallExpression[40,43]
          callee: Identifier[40,41] name="g"
  body[3]: ExpressionStatement[46,64]
    expression: ObjectExpression[47,62]
      properties[0]: Property[48,55] computed kind="init"
        key: Literal[49,52] value="c" raw="'c'"
        value: Literal[54,55] value=1 raw="1"
      properties[1]: Property[56,61] kind="init"
        key: Identifier[56,57] name="d"
        value: CallExpression[58,61]
          callee: Identifier[58,59] name="e"
  body[4]: ExpressionStatement[64,73]
    expression: ObjectExpression[65,72]
      properties: Property[66,71] computed kind="init"
        key: Identifier[67,68] name="h"
        value: Literal[70,71] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
({ [1 ? "foo" : b]: 1 });
({ ["a"]: f() });
({ [1 + 1]: g() });
({ ["c"]: 1, d: e() });
({ [h]: 1 });
```

## prints {"mode":"minify"}: code

```
({[1?"foo":b]:1});({["a"]:f()});({[1+1]:g()});({["c"]:1,d:e()});({[h]:1});
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
f(),g(),e(),{[h]:1};
```

## prints {"mode":"copy"}: code

```
({[1?'foo':b]:1});({['a']:f()});({[1+1]:g()});({['c']:1,d:e()});({[h]:1})
```
