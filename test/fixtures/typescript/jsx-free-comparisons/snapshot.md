## blanks: code

```
const less = a < b;
const greater = a > b;
const shift = a >> b;
const unsigned = a >>> b;
const lessEqual = a <= b;
const both = a < b && b > c;
const generic = a   (c);

```

## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] name[13,14] </>/<=/>=[15,16] name[17,18] ;[18,19] const[20,25] name[26,33] =[34,35] name[36,37] </>/<=/>=[38,39] name[40,41] ;[41,42] const[43,48] name[49,54] =[55,56] name[57,58] <</>>/>>>[59,61] name[62,63] ;[63,64] const[65,70] name[71,79] =[80,81] name[82,83] <</>>/>>>[84,87] name[88,89] ;[89,90] const[91,96] name[97,106] =[107,108] name[109,110] </>/<=/>=[111,113] name[114,115] ;[115,116] const[117,122] name[123,127] =[128,129] name[130,131] </>/<=/>=[132,133] name[134,135] &&[136,138] name[139,140] </>/<=/>=[141,142] name[143,144] ;[144,145] const[146,151] name[152,159] =[160,161] name[162,163] ([166,167] name[167,168] )[168,169] ;[169,170] end=171
```

## parses: tree

```
Program[0,171] sourceType="module"
  body[0]: VariableDeclaration[0,19] kind="const"
    declarations: VariableDeclarator[6,18]
      id: Identifier[6,10] name="less"
      init: BinaryExpression[13,18] operator="<"
        left: Identifier[13,14] name="a"
        right: Identifier[17,18] name="b"
  body[1]: VariableDeclaration[20,42] kind="const"
    declarations: VariableDeclarator[26,41]
      id: Identifier[26,33] name="greater"
      init: BinaryExpression[36,41] operator=">"
        left: Identifier[36,37] name="a"
        right: Identifier[40,41] name="b"
  body[2]: VariableDeclaration[43,64] kind="const"
    declarations: VariableDeclarator[49,63]
      id: Identifier[49,54] name="shift"
      init: BinaryExpression[57,63] operator=">>"
        left: Identifier[57,58] name="a"
        right: Identifier[62,63] name="b"
  body[3]: VariableDeclaration[65,90] kind="const"
    declarations: VariableDeclarator[71,89]
      id: Identifier[71,79] name="unsigned"
      init: BinaryExpression[82,89] operator=">>>"
        left: Identifier[82,83] name="a"
        right: Identifier[88,89] name="b"
  body[4]: VariableDeclaration[91,116] kind="const"
    declarations: VariableDeclarator[97,115]
      id: Identifier[97,106] name="lessEqual"
      init: BinaryExpression[109,115] operator="<="
        left: Identifier[109,110] name="a"
        right: Identifier[114,115] name="b"
  body[5]: VariableDeclaration[117,145] kind="const"
    declarations: VariableDeclarator[123,144]
      id: Identifier[123,127] name="both"
      init: LogicalExpression[130,144] operator="&&"
        left: BinaryExpression[130,135] operator="<"
          left: Identifier[130,131] name="a"
          right: Identifier[134,135] name="b"
        right: BinaryExpression[139,144] operator=">"
          left: Identifier[139,140] name="b"
          right: Identifier[143,144] name="c"
  body[6]: VariableDeclaration[146,170] kind="const"
    declarations: VariableDeclarator[152,169]
      id: Identifier[152,159] name="generic"
      init: CallExpression[162,169]
        callee: Identifier[162,163] name="a"
        arguments: Identifier[167,168] name="c"
```

## prints {"mode":"beautify"}: code

```
const less = a < b;
const greater = a > b;
const shift = a >> b;
const unsigned = a >>> b;
const lessEqual = a <= b;
const both = a < b && b > c;
const generic = a(c);
```

## prints {"mode":"minify"}: code

```
const less=a<b;const greater=a>b;const shift=a>>b;const unsigned=a>>>b;const lessEqual=a<=b;const both=a<b&&b>c;const generic=a(c);
```

## prints {"mode":"copy"}: code

```
const less = a < b;
const greater = a > b;
const shift = a >> b;
const unsigned = a >>> b;
const lessEqual = a <= b;
const both = a < b && b > c;
const generic = a   (c);

```

## writes TypeScript's nodes: tree

```
Program[0,171] sourceType="module"
  body[0]: VariableDeclaration[0,19] kind="const"
    declarations: VariableDeclarator[6,18]
      id: Identifier[6,10] name="less"
      init: BinaryExpression[13,18] operator="<"
        left: Identifier[13,14] name="a"
        right: Identifier[17,18] name="b"
  body[1]: VariableDeclaration[20,42] kind="const"
    declarations: VariableDeclarator[26,41]
      id: Identifier[26,33] name="greater"
      init: BinaryExpression[36,41] operator=">"
        left: Identifier[36,37] name="a"
        right: Identifier[40,41] name="b"
  body[2]: VariableDeclaration[43,64] kind="const"
    declarations: VariableDeclarator[49,63]
      id: Identifier[49,54] name="shift"
      init: BinaryExpression[57,63] operator=">>"
        left: Identifier[57,58] name="a"
        right: Identifier[62,63] name="b"
  body[3]: VariableDeclaration[65,90] kind="const"
    declarations: VariableDeclarator[71,89]
      id: Identifier[71,79] name="unsigned"
      init: BinaryExpression[82,89] operator=">>>"
        left: Identifier[82,83] name="a"
        right: Identifier[88,89] name="b"
  body[4]: VariableDeclaration[91,116] kind="const"
    declarations: VariableDeclarator[97,115]
      id: Identifier[97,106] name="lessEqual"
      init: BinaryExpression[109,115] operator="<="
        left: Identifier[109,110] name="a"
        right: Identifier[114,115] name="b"
  body[5]: VariableDeclaration[117,145] kind="const"
    declarations: VariableDeclarator[123,144]
      id: Identifier[123,127] name="both"
      init: LogicalExpression[130,144] operator="&&"
        left: BinaryExpression[130,135] operator="<"
          left: Identifier[130,131] name="a"
          right: Identifier[134,135] name="b"
        right: BinaryExpression[139,144] operator=">"
          left: Identifier[139,140] name="b"
          right: Identifier[143,144] name="c"
  body[6]: VariableDeclaration[146,170] kind="const"
    declarations: VariableDeclarator[152,169]
      id: Identifier[152,159] name="generic"
      init: CallExpression[162,169]
        callee: Identifier[162,163] name="a"
        typeArguments: TSTypeParameterInstantiation[163,166]
          params: TSTypeReference[164,165]
            typeName: Identifier[164,165] name="b"
        arguments: Identifier[167,168] name="c"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const less = a < b;
const greater = a > b;
const shift = a >> b;
const unsigned = a >>> b;
const lessEqual = a <= b;
const both = a < b && b > c;
const generic = a<b>(c);
```

## prints {"typescript":true,"mode":"minify"}: code

```
const less=a<b;const greater=a>b;const shift=a>>b;const unsigned=a>>>b;const lessEqual=a<=b;const both=a<b&&b>c;const generic=a<b>(c);
```
