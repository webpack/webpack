## tokenizes: tokens

```
new[0,3] name[4,7] ;[7,8] new[8,11] name[12,15] ([15,16] [[16,17] [[17,18] num[18,19] ,[19,20] num[20,21] ][21,22] ][22,23] )[23,24] ;[24,25] new[25,28] name[29,32] ([32,33] [[33,34] num[34,35] ][35,36] )[36,37] ;[37,38] new[38,41] name[42,45] ([45,46] name[46,47] )[47,48] ;[48,49] new[49,52] name[53,60] ([60,61] [[61,62] num[62,63] ][63,64] )[64,65] ;[65,66] new[66,69] name[70,77] ([77,78] [[78,79] [[79,80] num[80,81] ,[81,82] num[82,83] ][83,84] ][84,85] )[85,86] ;[86,87] name[87,93] ([93,94] )[94,95] ;[95,96] new[96,99] name[100,106] ;[106,107] name[107,113] ([113,114] num[114,115] )[115,116] ;[116,117] name[117,123] .[123,124] name[124,132] ([132,133] num[133,134] )[134,135] ;[135,136] name[136,142] .[142,143] name[143,147] ([147,148] num[148,150] )[150,151] ;[151,152] name[152,158] .[158,159] name[159,164] ([164,165] num[165,166] )[166,167] ;[167,168] name[168,169] =[169,170] num[170,171] end=171
```

## parses: tree

```
Program[0,171] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: NewExpression[0,7]
      callee: Identifier[4,7] name="Set"
  body[1]: ExpressionStatement[8,25]
    expression: NewExpression[8,24]
      callee: Identifier[12,15] name="Map"
      arguments: ArrayExpression[16,23]
        elements: ArrayExpression[17,22]
          elements[0]: Literal[18,19] value=1 raw="1"
          elements[1]: Literal[20,21] value=2 raw="2"
  body[2]: ExpressionStatement[25,38]
    expression: NewExpression[25,37]
      callee: Identifier[29,32] name="Map"
      arguments: ArrayExpression[33,36]
        elements: Literal[34,35] value=1 raw="1"
  body[3]: ExpressionStatement[38,49]
    expression: NewExpression[38,48]
      callee: Identifier[42,45] name="Map"
      arguments: Identifier[46,47] name="a"
  body[4]: ExpressionStatement[49,66]
    expression: NewExpression[49,65]
      callee: Identifier[53,60] name="WeakSet"
      arguments: ArrayExpression[61,64]
        elements: Literal[62,63] value=1 raw="1"
  body[5]: ExpressionStatement[66,87]
    expression: NewExpression[66,86]
      callee: Identifier[70,77] name="WeakMap"
      arguments: ArrayExpression[78,85]
        elements: ArrayExpression[79,84]
          elements[0]: Literal[80,81] value=1 raw="1"
          elements[1]: Literal[82,83] value=1 raw="1"
  body[6]: ExpressionStatement[87,96]
    expression: CallExpression[87,95]
      callee: Identifier[87,93] name="Symbol"
  body[7]: ExpressionStatement[96,107]
    expression: NewExpression[96,106]
      callee: Identifier[100,106] name="Symbol"
  body[8]: ExpressionStatement[107,117]
    expression: CallExpression[107,116]
      callee: Identifier[107,113] name="BigInt"
      arguments: Literal[114,115] value=1 raw="1"
  body[9]: ExpressionStatement[117,136]
    expression: CallExpression[117,135]
      callee: MemberExpression[117,132]
        object: Identifier[117,123] name="Object"
        property: Identifier[124,132] name="isFrozen"
      arguments: Literal[133,134] value=1 raw="1"
  body[10]: ExpressionStatement[136,152]
    expression: CallExpression[136,151]
      callee: MemberExpression[136,147]
        object: Identifier[136,142] name="Object"
        property: Identifier[143,147] name="keys"
      arguments: Literal[148,150] value=42 raw="42"
  body[11]: ExpressionStatement[152,168]
    expression: CallExpression[152,167]
      callee: MemberExpression[152,164]
        object: Identifier[152,158] name="Number"
        property: Identifier[159,164] name="isNaN"
      arguments: Literal[165,166] value=1 raw="1"
  body[12]: ExpressionStatement[168,171]
    expression: AssignmentExpression[168,171] operator="="
      left: Identifier[168,169] name="x"
      right: Literal[170,171] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
new Set();
new Map([[1, 2]]);
new Map([1]);
new Map(a);
new WeakSet([1]);
new WeakMap([[1, 1]]);
Symbol();
new Symbol();
BigInt(1);
Object.isFrozen(1);
Object.keys(42);
Number.isNaN(1);
x = 1;
```

## prints {"mode":"minify"}: code

```
new Set;new Map([[1,2]]);new Map([1]);new Map(a);new WeakSet([1]);new WeakMap([[1,1]]);Symbol();new Symbol;BigInt(1);Object.isFrozen(1);Object.keys(42);Number.isNaN(1);x=1;
```

## prints {"mode":"minify","compress":{"toplevel":false,"builtinsEcma":2020},"mangle":{"toplevel":false}}: code

```
new Map([1]),new Map(a),new WeakSet([1]),new WeakMap([[1,1]]),new Symbol,x=1;
```

## prints {"mode":"copy"}: code

```
new Set;new Map([[1,2]]);new Map([1]);new Map(a);new WeakSet([1]);new WeakMap([[1,1]]);Symbol();new Symbol;BigInt(1);Object.isFrozen(1);Object.keys(42);Number.isNaN(1);x=1
```
