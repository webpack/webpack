## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ,[9,10] name[11,12] =[13,14] {[15,16] name[17,18] :[18,19] {[20,21] name[22,23] :[23,24] num[25,26] }[27,28] }[29,30] ;[30,31] name[32,39] .[39,40] name[40,43] ([43,44] [[44,45] void[45,49] num[50,51] ][51,52] [[52,53] num[53,54] ][54,55] ,[55,56] [[57,58] +/-[58,59] name[59,60] ][60,61] [[61,62] num[62,63] ][63,64] ,[64,65] {[66,67] name[68,69] :[69,70] !/~[71,72] name[72,73] }[74,75] .[75,76] name[76,77] ,[77,78] [[79,80] name[80,81] ?.[81,83] name[83,84] ][84,85] [[85,86] num[86,87] ][87,88] ,[88,89] [[90,91] name[91,92] ?.[92,94] name[94,95] ][95,96] [[96,97] num[97,98] ][98,99] .[99,100] name[100,101] ,[101,102] [[103,104] +/-[104,105] name[105,106] ][106,107] [[107,108] num[108,109] ][109,110] **[111,113] num[114,115] ,[115,116] [[117,118] name[118,119] ][119,120] ?.[120,122] [[122,123] num[123,124] ][124,125] ,[125,126] {[127,128] name[129,130] :[130,131] name[132,133] }[134,135] ?.[135,137] name[137,138] )[138,139] ;[139,140] end=141
```

## parses: tree

```
Program[0,141] sourceType="module"
  body[0]: VariableDeclaration[0,31] kind="var"
    declarations[0]: VariableDeclarator[4,9]
      id: Identifier[4,5] name="x"
      init: Literal[8,9] value=1 raw="1"
    declarations[1]: VariableDeclarator[11,30]
      id: Identifier[11,12] name="a"
      init: ObjectExpression[15,30]
        properties: Property[17,28] kind="init"
          key: Identifier[17,18] name="b"
          value: ObjectExpression[20,28]
            properties: Property[22,26] kind="init"
              key: Identifier[22,23] name="c"
              value: Literal[25,26] value=2 raw="2"
  body[1]: ExpressionStatement[32,140]
    expression: CallExpression[32,139]
      callee: MemberExpression[32,43]
        object: Identifier[32,39] name="console"
        property: Identifier[40,43] name="log"
      arguments[0]: MemberExpression[44,55] computed
        object: ArrayExpression[44,52]
          elements: UnaryExpression[45,51] prefix operator="void"
            argument: Literal[50,51] value=0 raw="0"
        property: Literal[53,54] value=0 raw="0"
      arguments[1]: MemberExpression[57,64] computed
        object: ArrayExpression[57,61]
          elements: UnaryExpression[58,60] prefix operator="-"
            argument: Identifier[59,60] name="x"
        property: Literal[62,63] value=0 raw="0"
      arguments[2]: MemberExpression[66,77]
        object: ObjectExpression[66,75]
          properties: Property[68,73] kind="init"
            key: Identifier[68,69] name="v"
            value: UnaryExpression[71,73] prefix operator="!"
              argument: Identifier[72,73] name="x"
        property: Identifier[76,77] name="v"
      arguments[3]: MemberExpression[79,88] computed
        object: ArrayExpression[79,85]
          elements: ChainExpression[80,84]
            expression: MemberExpression[80,84] optional
              object: Identifier[80,81] name="a"
              property: Identifier[83,84] name="b"
        property: Literal[86,87] value=0 raw="0"
      arguments[4]: MemberExpression[90,101]
        object: MemberExpression[90,99] computed
          object: ArrayExpression[90,96]
            elements: ChainExpression[91,95]
              expression: MemberExpression[91,95] optional
                object: Identifier[91,92] name="a"
                property: Identifier[94,95] name="b"
          property: Literal[97,98] value=0 raw="0"
        property: Identifier[100,101] name="c"
      arguments[5]: BinaryExpression[103,115] operator="**"
        left: MemberExpression[103,110] computed
          object: ArrayExpression[103,107]
            elements: UnaryExpression[104,106] prefix operator="-"
              argument: Identifier[105,106] name="x"
          property: Literal[108,109] value=0 raw="0"
        right: Literal[114,115] value=2 raw="2"
      arguments[6]: ChainExpression[117,125]
        expression: MemberExpression[117,125] computed optional
          object: ArrayExpression[117,120]
            elements: Identifier[118,119] name="x"
          property: Literal[123,124] value=0 raw="0"
      arguments[7]: ChainExpression[127,138]
        expression: MemberExpression[127,138] optional
          object: ObjectExpression[127,135]
            properties: Property[129,133] kind="init"
              key: Identifier[129,130] name="v"
              value: Identifier[132,133] name="x"
          property: Identifier[137,138] name="v"
```

## prints {"mode":"beautify"}: code

```
var x = 1, a = { b: { c: 2 } };
console.log(
  [void 0][0],
  [-x][0],
  { v: !x }.v,
  [a?.b][0],
  [a?.b][0].c,
  [-x][0] ** 2,
  [x]?.[0],
  { v: x }?.v
);
```

## prints {"mode":"minify"}: code

```
var x=1,a={b:{c:2}};console.log([void 0][0],[-x][0],{v:!x}.v,[a?.b][0],[a?.b][0].c,[-x][0]**2,[x]?.[0],{v:x}?.v);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x=1,a={b:{c:2}};console.log(void 0,-x,!x,a?.b,[a?.b][0].c,[-x][0]**2,x,x);
```

## prints {"mode":"copy"}: code

```
var x = 1, a = { b: { c: 2 } };
console.log([void 0][0], [-x][0], { v: !x }.v, [a?.b][0], [a?.b][0].c, [-x][0] ** 2, [x]?.[0], { v: x }?.v);

```
