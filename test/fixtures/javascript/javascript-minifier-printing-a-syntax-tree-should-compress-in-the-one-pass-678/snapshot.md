## tokenizes: tokens

```
name[0,4] ([4,5] )[5,6] ;[6,7] new[7,10] name[11,16] ([16,17] num[17,18] )[18,19] ;[19,20] name[20,26] ([26,27] {[27,28] name[28,29] :[29,30] num[30,31] ,[31,32] name[32,33] :[33,34] [[34,35] num[35,36] ][36,37] }[37,38] )[38,39] ;[39,40] name[40,46] ([46,47] [[47,48] num[48,49] ][49,50] )[50,51] ;[51,52] name[52,59] ([59,60] function[60,68] ([68,69] )[69,70] {[70,71] }[71,72] )[72,73] ;[73,74] new[74,77] name[78,83] ([83,84] string[84,87|85,86]="m" )[87,88] ;[88,89] name[89,93] .[93,94] name[94,97] ([97,98] num[98,99] ,[99,100] string[100,103|101,102]="2" )[103,104] ;[104,105] name[105,109] .[109,110] name[110,113] ([113,114] )[114,115] ;[115,116] name[116,122] .[122,123] name[123,131] ([131,132] {[132,133] }[133,134] )[134,135] ;[135,136] name[136,142] .[142,143] name[143,151] ([151,152] )[152,153] ;[153,154] new[154,157] name[158,162] .[162,163] name[163,166] ([166,167] num[167,168] )[168,169] ;[169,170] new[170,173] name[174,178] .[178,179] name[179,182] ;[182,183] name[183,184] =[184,185] num[185,186] end=186
```

## parses: tree

```
Program[0,186] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: CallExpression[0,6]
      callee: Identifier[0,4] name="Date"
  body[1]: ExpressionStatement[7,20]
    expression: NewExpression[7,19]
      callee: Identifier[11,16] name="Array"
      arguments: Literal[17,18] value=4 raw="4"
  body[2]: ExpressionStatement[20,40]
    expression: CallExpression[20,39]
      callee: Identifier[20,26] name="String"
      arguments: ObjectExpression[27,38]
        properties[0]: Property[28,31] kind="init"
          key: Identifier[28,29] name="a"
          value: Literal[30,31] value=1 raw="1"
        properties[1]: Property[32,37] kind="init"
          key: Identifier[32,33] name="b"
          value: ArrayExpression[34,37]
            elements: Literal[35,36] value=2 raw="2"
  body[3]: ExpressionStatement[40,52]
    expression: CallExpression[40,51]
      callee: Identifier[40,46] name="Number"
      arguments: ArrayExpression[47,50]
        elements: Literal[48,49] value=1 raw="1"
  body[4]: ExpressionStatement[52,74]
    expression: CallExpression[52,73]
      callee: Identifier[52,59] name="Boolean"
      arguments: FunctionExpression[60,72]
        body: BlockStatement[70,72]
  body[5]: ExpressionStatement[74,89]
    expression: NewExpression[74,88]
      callee: Identifier[78,83] name="Error"
      arguments: Literal[84,87] value="m" raw="\"m\""
  body[6]: ExpressionStatement[89,105]
    expression: CallExpression[89,104]
      callee: MemberExpression[89,97]
        object: Identifier[89,93] name="Math"
        property: Identifier[94,97] name="max"
      arguments[0]: Literal[98,99] value=1 raw="1"
      arguments[1]: Literal[100,103] value="2" raw="\"2\""
  body[7]: ExpressionStatement[105,116]
    expression: CallExpression[105,115]
      callee: MemberExpression[105,113]
        object: Identifier[105,109] name="Date"
        property: Identifier[110,113] name="now"
  body[8]: ExpressionStatement[116,136]
    expression: CallExpression[116,135]
      callee: MemberExpression[116,131]
        object: Identifier[116,122] name="Object"
        property: Identifier[123,131] name="isFrozen"
      arguments: ObjectExpression[132,134]
  body[9]: ExpressionStatement[136,154]
    expression: CallExpression[136,153]
      callee: MemberExpression[136,151]
        object: Identifier[136,142] name="Object"
        property: Identifier[143,151] name="isFrozen"
  body[10]: ExpressionStatement[154,170]
    expression: NewExpression[154,169]
      callee: MemberExpression[158,166]
        object: Identifier[158,162] name="Math"
        property: Identifier[163,166] name="abs"
      arguments: Literal[167,168] value=1 raw="1"
  body[11]: ExpressionStatement[170,183]
    expression: NewExpression[170,182]
      callee: MemberExpression[174,182]
        object: Identifier[174,178] name="Date"
        property: Identifier[179,182] name="now"
  body[12]: ExpressionStatement[183,186]
    expression: AssignmentExpression[183,186] operator="="
      left: Identifier[183,184] name="x"
      right: Literal[185,186] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Date();
new Array(4);
String({ a: 1, b: [2] });
Number([1]);
Boolean(function () {});
new Error("m");
Math.max(1, "2");
Date.now();
Object.isFrozen({});
Object.isFrozen();
new Math.abs(1);
new Date.now();
x = 1;
```

## prints {"mode":"minify"}: code

```
Date();new Array(4);String({a:1,b:[2]});Number([1]);Boolean(function(){});new Error("m");Math.max(1,"2");Date.now();Object.isFrozen({});Object.isFrozen();new Math.abs(1);new Date.now;x=1;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
Object.isFrozen(),new Math.abs(1),new Date.now,x=1;
```

## prints {"mode":"copy"}: code

```
Date();new Array(4);String({a:1,b:[2]});Number([1]);Boolean(function(){});new Error("m");Math.max(1,"2");Date.now();Object.isFrozen({});Object.isFrozen();new Math.abs(1);new Date.now;x=1
```
