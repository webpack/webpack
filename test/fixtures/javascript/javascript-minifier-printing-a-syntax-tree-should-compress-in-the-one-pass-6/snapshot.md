## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] name[7,8] =[9,10] [[11,12] num[12,13] ,[13,14] ,[15,16] {[17,18] name[18,19] :[19,20] num[21,22] ,[22,23] name[24,25] :[25,26] function[27,35] ([35,36] )[36,37] {[37,38] }[38,39] }[39,40] ,[40,41] ([42,43] )[43,44] =>[45,47] num[48,49] ][49,50] ;[50,51] name[52,55] name[56,57] ;[57,58] name[59,60] =[61,62] [[63,64] name[64,65] ][65,66] ;[66,67] name[68,71] name[72,73] ;[73,74] name[75,76] =[77,78] {[79,80] [[80,81] name[81,82] ][82,83] :[83,84] num[85,86] }[86,87] ;[87,88] name[89,92] name[93,94] ;[94,95] name[96,97] =[98,99] {[100,101] ...[101,104] name[104,105] }[105,106] ;[106,107] name[108,111] name[112,114] ;[114,115] name[116,118] =[119,120] {[121,122] name[122,123] :[123,124] name[125,126] }[126,127] ;[127,128] name[129,130] ([130,131] name[131,132] ,[132,133] name[133,134] ,[134,135] name[135,136] ,[136,137] name[137,138] ,[138,139] name[139,141] )[141,142] end=142
```

## parses: tree

```
Program[0,142] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ExpressionStatement[7,51]
    expression: AssignmentExpression[7,50] operator="="
      left: Identifier[7,8] name="a"
      right: ArrayExpression[11,50]
        elements[0]: Literal[12,13] value=1 raw="1"
        elements[1]: null
        elements[2]: ObjectExpression[17,40]
          properties[0]: Property[18,22] kind="init"
            key: Identifier[18,19] name="b"
            value: Literal[21,22] value=2 raw="2"
          properties[1]: Property[24,39] kind="init"
            key: Identifier[24,25] name="c"
            value: FunctionExpression[27,39]
              body: BlockStatement[37,39]
        elements[3]: ArrowFunctionExpression[42,49] expression
          body: Literal[48,49] value=3 raw="3"
  body[2]: VariableDeclaration[52,58] kind="let"
    declarations: VariableDeclarator[56,57]
      id: Identifier[56,57] name="b"
  body[3]: ExpressionStatement[59,67]
    expression: AssignmentExpression[59,66] operator="="
      left: Identifier[59,60] name="b"
      right: ArrayExpression[63,66]
        elements: Identifier[64,65] name="x"
  body[4]: VariableDeclaration[68,74] kind="let"
    declarations: VariableDeclarator[72,73]
      id: Identifier[72,73] name="c"
  body[5]: ExpressionStatement[75,88]
    expression: AssignmentExpression[75,87] operator="="
      left: Identifier[75,76] name="c"
      right: ObjectExpression[79,87]
        properties: Property[80,86] computed kind="init"
          key: Identifier[81,82] name="k"
          value: Literal[85,86] value=1 raw="1"
  body[6]: VariableDeclaration[89,95] kind="let"
    declarations: VariableDeclarator[93,94]
      id: Identifier[93,94] name="d"
  body[7]: ExpressionStatement[96,107]
    expression: AssignmentExpression[96,106] operator="="
      left: Identifier[96,97] name="d"
      right: ObjectExpression[100,106]
        properties: SpreadElement[101,105]
          argument: Identifier[104,105] name="e"
  body[8]: VariableDeclaration[108,115] kind="let"
    declarations: VariableDeclarator[112,114]
      id: Identifier[112,114] name="e2"
  body[9]: ExpressionStatement[116,128]
    expression: AssignmentExpression[116,127] operator="="
      left: Identifier[116,118] name="e2"
      right: ObjectExpression[121,127]
        properties: Property[122,126] kind="init"
          key: Identifier[122,123] name="b"
          value: Identifier[125,126] name="x"
  body[10]: ExpressionStatement[129,142]
    expression: CallExpression[129,142]
      callee: Identifier[129,130] name="f"
      arguments[0]: Identifier[131,132] name="a"
      arguments[1]: Identifier[133,134] name="b"
      arguments[2]: Identifier[135,136] name="c"
      arguments[3]: Identifier[137,138] name="d"
      arguments[4]: Identifier[139,141] name="e2"
```

## prints {"mode":"beautify"}: code

```
let a;
a = [1, , { b: 2, c: function () {} }, () => 3];
let b;
b = [x];
let c;
c = { [k]: 1 };
let d;
d = { ...e };
let e2;
e2 = { b: x };
f(a, b, c, d, e2);
```

## prints {"mode":"minify"}: code

```
let a;a=[1,,{b:2,c:function(){}},()=>3];let b;b=[x];let c;c={[k]:1};let d;d={...e};let e2;e2={b:x};f(a,b,c,d,e2);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
let a=[1,,{b:2,c:function(){}},()=>3],b;b=[x];let c;c={[k]:1};let d;d={...e};let e2;e2={b:x},f(a,b,c,d,e2);
```

## prints {"mode":"copy"}: code

```
let a; a = [1, , {b: 2, c: function(){}}, () => 3]; let b; b = [x]; let c; c = {[k]: 1}; let d; d = {...e}; let e2; e2 = {b: x}; f(a,b,c,d,e2)
```
