## tokenizes: tokens

```
[[0,1] [[1,2] name[2,3] ([3,4] )[4,5] ][5,6] ][6,7] ;[7,8] ([8,9] {[9,10] name[10,11] :[11,12] {[12,13] name[13,14] :[14,15] name[15,16] ([16,17] )[17,18] }[18,19] }[19,20] )[20,21] ;[21,22] [[22,23] [[23,24] num[24,25] ,[25,26] [[26,27] name[27,28] ([28,29] )[29,30] ][30,31] ][31,32] ,[32,33] {[33,34] name[34,35] :[35,36] name[36,37] ([37,38] )[38,39] ,[39,40] name[40,41] :[41,42] [[42,43] num[43,44] ][44,45] }[45,46] ][46,47] ;[47,48] name[48,49] =[49,50] [[50,51] [[51,52] name[52,53] ([53,54] )[54,55] ][55,56] ][56,57] ;[57,58] [[58,59] {[59,60] name[60,61] :[61,62] {[62,63] name[63,64] :[64,65] name[65,66] ([66,67] )[67,68] }[68,69] ,[69,70] name[70,71] :[71,72] [[72,73] num[73,74] ,[74,75] name[75,76] ([76,77] )[77,78] ][78,79] }[79,80] ][80,81] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: ArrayExpression[0,7]
      elements: ArrayExpression[1,6]
        elements: CallExpression[2,5]
          callee: Identifier[2,3] name="f"
  body[1]: ExpressionStatement[8,22]
    expression: ObjectExpression[9,20]
      properties: Property[10,19] kind="init"
        key: Identifier[10,11] name="a"
        value: ObjectExpression[12,19]
          properties: Property[13,18] kind="init"
            key: Identifier[13,14] name="b"
            value: CallExpression[15,18]
              callee: Identifier[15,16] name="f"
  body[2]: ExpressionStatement[22,48]
    expression: ArrayExpression[22,47]
      elements[0]: ArrayExpression[23,32]
        elements[0]: Literal[24,25] value=1 raw="1"
        elements[1]: ArrayExpression[26,31]
          elements: CallExpression[27,30]
            callee: Identifier[27,28] name="g"
      elements[1]: ObjectExpression[33,46]
        properties[0]: Property[34,39] kind="init"
          key: Identifier[34,35] name="a"
          value: CallExpression[36,39]
            callee: Identifier[36,37] name="h"
        properties[1]: Property[40,45] kind="init"
          key: Identifier[40,41] name="b"
          value: ArrayExpression[42,45]
            elements: Literal[43,44] value=1 raw="1"
  body[3]: ExpressionStatement[48,58]
    expression: AssignmentExpression[48,57] operator="="
      left: Identifier[48,49] name="x"
      right: ArrayExpression[50,57]
        elements: ArrayExpression[51,56]
          elements: CallExpression[52,55]
            callee: Identifier[52,53] name="f"
  body[4]: ExpressionStatement[58,81]
    expression: ArrayExpression[58,81]
      elements: ObjectExpression[59,80]
        properties[0]: Property[60,69] kind="init"
          key: Identifier[60,61] name="a"
          value: ObjectExpression[62,69]
            properties: Property[63,68] kind="init"
              key: Identifier[63,64] name="b"
              value: CallExpression[65,68]
                callee: Identifier[65,66] name="f"
        properties[1]: Property[70,79] kind="init"
          key: Identifier[70,71] name="c"
          value: ArrayExpression[72,79]
            elements[0]: Literal[73,74] value=1 raw="1"
            elements[1]: CallExpression[75,78]
              callee: Identifier[75,76] name="g"
```

## prints {"mode":"beautify"}: code

```
[[f()]];
({ a: { b: f() } });
[[1, [g()]], { a: h(), b: [1] }];
x = [[f()]];
[{ a: { b: f() }, c: [1, g()] }];
```

## prints {"mode":"minify"}: code

```
[[f()]];({a:{b:f()}});[[1,[g()]],{a:h(),b:[1]}];x=[[f()]];[{a:{b:f()},c:[1,g()]}];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
f(),f(),g(),h(),x=[[f()]],f(),g();
```

## prints {"mode":"copy"}: code

```
[[f()]];({a:{b:f()}});[[1,[g()]],{a:h(),b:[1]}];x=[[f()]];[{a:{b:f()},c:[1,g()]}]
```
