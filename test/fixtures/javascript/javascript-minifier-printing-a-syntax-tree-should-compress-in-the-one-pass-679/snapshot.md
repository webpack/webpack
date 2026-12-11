## tokenizes: tokens

```
name[0,5] ([5,6] +/-[6,7] num[7,8] )[8,9] ;[9,10] new[10,13] name[14,19] ([19,20] num[20,21] **[21,23] num[23,25] )[25,26] ;[26,27] name[27,32] ([32,33] name[33,34] )[34,35] ;[35,36] name[36,42] ([42,43] {[43,44] name[44,52] ([52,53] )[53,54] {[54,55] return[55,61] name[62,63] ([63,64] )[64,65] }[65,66] }[66,67] )[67,68] ;[68,69] name[69,75] ([75,76] {[76,77] name[77,84] :[84,85] name[85,86] }[86,87] )[87,88] ;[88,89] name[89,95] ([95,96] {[96,97] name[97,106] :[106,107] name[107,108] }[108,109] )[109,110] ;[110,111] name[111,117] ([117,118] {[118,119] [[119,120] name[120,121] ][121,122] :[122,123] num[123,124] }[124,125] )[125,126] ;[126,127] name[127,133] ([133,134] {[134,135] ...[135,138] name[138,139] }[139,140] )[140,141] ;[141,142] name[142,148] ([148,149] num[149,151]=1n )[151,152] ;[152,153] name[153,158] ([158,159] string[159,162|160,161]="m" ,[162,163] {[163,164] name[164,167] name[168,173] ([173,174] )[174,175] {[175,176] name[176,177] ([177,178] )[178,179] }[179,180] }[180,181] )[181,182] ;[182,183] name[183,188] ([188,189] string[189,192|190,191]="m" ,[192,193] {[193,194] name[194,199] :[199,200] num[200,201] }[201,202] )[202,203] ;[203,204] name[204,208] .[208,209] name[209,212] ([212,213] name[213,214] )[214,215] ;[215,216] name[216,220] .[220,221] name[221,227] ([227,228] )[228,229] ;[229,230] name[230,231] =[231,232] num[232,233] end=233
```

## parses: tree

```
Program[0,233] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: CallExpression[0,9]
      callee: Identifier[0,5] name="Array"
      arguments: UnaryExpression[6,8] prefix operator="-"
        argument: Literal[7,8] value=1 raw="1"
  body[1]: ExpressionStatement[10,27]
    expression: NewExpression[10,26]
      callee: Identifier[14,19] name="Array"
      arguments: BinaryExpression[20,25] operator="**"
        left: Literal[20,21] value=2 raw="2"
        right: Literal[23,25] value=32 raw="32"
  body[2]: ExpressionStatement[27,36]
    expression: CallExpression[27,35]
      callee: Identifier[27,32] name="Array"
      arguments: Identifier[33,34] name="a"
  body[3]: ExpressionStatement[36,69]
    expression: CallExpression[36,68]
      callee: Identifier[36,42] name="String"
      arguments: ObjectExpression[43,67]
        properties: Property[44,66] method kind="init"
          key: Identifier[44,52] name="toString"
          value: FunctionExpression[52,66]
            body: BlockStatement[54,66]
              body: ReturnStatement[55,65]
                argument: CallExpression[62,65]
                  callee: Identifier[62,63] name="f"
  body[4]: ExpressionStatement[69,89]
    expression: CallExpression[69,88]
      callee: Identifier[69,75] name="String"
      arguments: ObjectExpression[76,87]
        properties: Property[77,86] kind="init"
          key: Identifier[77,84] name="valueOf"
          value: Identifier[85,86] name="f"
  body[5]: ExpressionStatement[89,111]
    expression: CallExpression[89,110]
      callee: Identifier[89,95] name="String"
      arguments: ObjectExpression[96,109]
        properties: Property[97,108] kind="init"
          key: Identifier[97,106] name="__proto__"
          value: Identifier[107,108] name="p"
  body[6]: ExpressionStatement[111,127]
    expression: CallExpression[111,126]
      callee: Identifier[111,117] name="String"
      arguments: ObjectExpression[118,125]
        properties: Property[119,124] computed kind="init"
          key: Identifier[120,121] name="k"
          value: Literal[123,124] value=1 raw="1"
  body[7]: ExpressionStatement[127,142]
    expression: CallExpression[127,141]
      callee: Identifier[127,133] name="String"
      arguments: ObjectExpression[134,140]
        properties: SpreadElement[135,139]
          argument: Identifier[138,139] name="o"
  body[8]: ExpressionStatement[142,153]
    expression: CallExpression[142,152]
      callee: Identifier[142,148] name="String"
      arguments: Literal[149,151] value=1n raw="1n"
  body[9]: ExpressionStatement[153,183]
    expression: CallExpression[153,182]
      callee: Identifier[153,158] name="Error"
      arguments[0]: Literal[159,162] value="m" raw="\"m\""
      arguments[1]: ObjectExpression[163,181]
        properties: Property[164,180] kind="get"
          key: Identifier[168,173] name="cause"
          value: FunctionExpression[173,180]
            body: BlockStatement[175,180]
              body: ExpressionStatement[176,179]
                expression: CallExpression[176,179]
                  callee: Identifier[176,177] name="f"
  body[10]: ExpressionStatement[183,204]
    expression: CallExpression[183,203]
      callee: Identifier[183,188] name="Error"
      arguments[0]: Literal[189,192] value="m" raw="\"m\""
      arguments[1]: ObjectExpression[193,202]
        properties: Property[194,201] kind="init"
          key: Identifier[194,199] name="cause"
          value: Literal[200,201] value=1 raw="1"
  body[11]: ExpressionStatement[204,216]
    expression: CallExpression[204,215]
      callee: MemberExpression[204,212]
        object: Identifier[204,208] name="Math"
        property: Identifier[209,212] name="abs"
      arguments: Identifier[213,214] name="a"
  body[12]: ExpressionStatement[216,230]
    expression: CallExpression[216,229]
      callee: MemberExpression[216,227]
        object: Identifier[216,220] name="Math"
        property: Identifier[221,227] name="random"
  body[13]: ExpressionStatement[230,233]
    expression: AssignmentExpression[230,233] operator="="
      left: Identifier[230,231] name="x"
      right: Literal[232,233] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Array(-1);
new Array(2 ** 32);
Array(a);
String(
  {
    toString() {
      return f();
    }
  }
);
String({ valueOf: f });
String({ __proto__: p });
String({ [k]: 1 });
String({ ...o });
String(1n);
Error(
  "m",
  {
    get cause() {
      f();
    }
  }
);
Error("m", { cause: 1 });
Math.abs(a);
Math.random();
x = 1;
```

## prints {"mode":"minify"}: code

```
Array(-1);new Array(2**32);Array(a);String({toString(){return f()}});String({valueOf:f});String({__proto__:p});String({[k]:1});String({...o});String(1n);Error("m",{get cause(){f()}});Error("m",{cause:1});Math.abs(a);Math.random();x=1;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
Array(-1),Array(2**32),Array(a),String({toString:()=>f()}),String({valueOf:f}),String({__proto__:p}),String({[k]:1}),String({...o}),Error("m",{get cause(){f()}}),Math.abs(a),x=1;
```

## prints {"mode":"copy"}: code

```
Array(-1);new Array(2**32);Array(a);String({toString(){return f()}});String({valueOf:f});String({__proto__:p});String({[k]:1});String({...o});String(1n);Error("m",{get cause(){f()}});Error("m",{cause:1});Math.abs(a);Math.random();x=1
```
