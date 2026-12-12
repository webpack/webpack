## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] name[3,11] ([11,12] string[12,16|13,15]="12" )[16,17] ,[17,18] name[18,23] ([23,24] string[24,27|25,26]="a" )[27,28] ,[28,29] name[29,33] .[33,34] name[34,37] ([37,38] num[38,39] ,[39,40] num[40,41] )[41,42] ,[42,43] name[43,49] .[49,50] name[50,62] ([62,63] num[63,65] )[65,66] ,[66,67] string[67,71|68,70]="Ab" .[71,72] name[72,83] ([83,84] )[84,85] ,[85,86] ([86,87] num[87,89] )[89,90] .[90,91] name[91,99] ([99,100] num[100,102] )[102,103] ,[103,104] string[104,108|105,107]="ab" .[108,109] name[109,115] ([115,116] string[116,119|117,118]="c" )[119,120] .[120,121] name[121,132] ([132,133] )[133,134] ][134,135] ;[135,136] if[136,138] ([138,139] name[139,144] ([144,145] num[145,146] )[146,147] )[147,148] name[148,149] ([149,150] )[150,151] end=151
```

## parses: tree

```
Program[0,151] sourceType="module"
  body[0]: ExpressionStatement[0,136]
    expression: AssignmentExpression[0,135] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,135]
        elements[0]: CallExpression[3,17]
          callee: Identifier[3,11] name="parseInt"
          arguments: Literal[12,16] value="12" raw="\"12\""
        elements[1]: CallExpression[18,28]
          callee: Identifier[18,23] name="isNaN"
          arguments: Literal[24,27] value="a" raw="\"a\""
        elements[2]: CallExpression[29,42]
          callee: MemberExpression[29,37]
            object: Identifier[29,33] name="Math"
            property: Identifier[34,37] name="max"
          arguments[0]: Literal[38,39] value=1 raw="1"
          arguments[1]: Literal[40,41] value=2 raw="2"
        elements[3]: CallExpression[43,66]
          callee: MemberExpression[43,62]
            object: Identifier[43,49] name="String"
            property: Identifier[50,62] name="fromCharCode"
          arguments: Literal[63,65] value=65 raw="65"
        elements[4]: CallExpression[67,85]
          callee: MemberExpression[67,83]
            object: Literal[67,71] value="Ab" raw="\"Ab\""
            property: Identifier[72,83] name="toLowerCase"
        elements[5]: CallExpression[86,103]
          callee: MemberExpression[86,99]
            object: Literal[87,89] value=12 raw="12"
            property: Identifier[91,99] name="toString"
          arguments: Literal[100,102] value=16 raw="16"
        elements[6]: CallExpression[104,134]
          callee: MemberExpression[104,132]
            object: CallExpression[104,120]
              callee: MemberExpression[104,115]
                object: Literal[104,108] value="ab" raw="\"ab\""
                property: Identifier[109,115] name="concat"
              arguments: Literal[116,119] value="c" raw="\"c\""
            property: Identifier[121,132] name="toUpperCase"
  body[1]: IfStatement[136,151]
    test: CallExpression[139,147]
      callee: Identifier[139,144] name="isNaN"
      arguments: Literal[145,146] value=1 raw="1"
    consequent: ExpressionStatement[148,151]
      expression: CallExpression[148,151]
        callee: Identifier[148,149] name="f"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    parseInt("12"),
    isNaN("a"),
    Math.max(1, 2),
    String.fromCharCode(65),
    "Ab".toLowerCase(),
    12..toString(16),
    "ab".concat("c").toUpperCase()
  ];
if (isNaN(1)) f();
```

## prints {"mode":"minify"}: code

```
x=[parseInt("12"),isNaN("a"),Math.max(1,2),String.fromCharCode(65),"Ab".toLowerCase(),12..toString(16),"ab".concat("c").toUpperCase()];if(isNaN(1))f();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[12,!0,2,"A","ab","c","ABC"];
```

## prints {"mode":"copy"}: code

```
x=[parseInt("12"),isNaN("a"),Math.max(1,2),String.fromCharCode(65),"Ab".toLowerCase(),(12).toString(16),"ab".concat("c").toUpperCase()];if(isNaN(1))f()
```
