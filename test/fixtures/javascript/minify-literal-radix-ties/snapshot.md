## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ([12,13] num[13,29] )[29,30] .[30,31] name[31,39] ([39,40] num[40,41] )[41,42] )[42,43] ;[43,44] name[45,52] .[52,53] name[53,56] ([56,57] ([57,58] num[58,74] )[74,75] .[75,76] name[76,84] ([84,85] num[85,86] )[86,87] )[87,88] ;[88,89] name[90,97] .[97,98] name[98,101] ([101,102] ([102,103] +/-[103,104] num[104,120] )[120,121] .[121,122] name[122,130] ([130,131] num[131,132] )[132,133] )[133,134] ;[134,135] name[136,143] .[143,144] name[144,147] ([147,148] num[148,152]=100000000000000000000 .[152,153] name[153,161] ([161,162] num[162,164] )[164,165] ,[165,166] num[167,174] ,[174,175] name[176,182] .[182,183] name[183,185] ([185,186] +/-[186,187] num[187,188] ,[188,189] num[190,191] )[191,192] )[192,193] ;[193,194] end=195
```

## parses: tree

```
Program[0,195] sourceType="module"
  body[0]: ExpressionStatement[0,44]
    expression: CallExpression[0,43]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,42]
        callee: MemberExpression[12,39]
          object: Literal[13,29] value=9007199254740991 raw="9007199254740991"
          property: Identifier[31,39] name="toString"
        arguments: Literal[40,41] value=3 raw="3"
  body[1]: ExpressionStatement[45,89]
    expression: CallExpression[45,88]
      callee: MemberExpression[45,56]
        object: Identifier[45,52] name="console"
        property: Identifier[53,56] name="log"
      arguments: CallExpression[57,87]
        callee: MemberExpression[57,84]
          object: Literal[58,74] value=9007199254740994 raw="9007199254740994"
          property: Identifier[76,84] name="toString"
        arguments: Literal[85,86] value=3 raw="3"
  body[2]: ExpressionStatement[90,135]
    expression: CallExpression[90,134]
      callee: MemberExpression[90,101]
        object: Identifier[90,97] name="console"
        property: Identifier[98,101] name="log"
      arguments: CallExpression[102,133]
        callee: MemberExpression[102,130]
          object: UnaryExpression[103,120] prefix operator="-"
            argument: Literal[104,120] value=9007199254740994 raw="9007199254740994"
          property: Identifier[122,130] name="toString"
        arguments: Literal[131,132] value=3 raw="3"
  body[3]: ExpressionStatement[136,194]
    expression: CallExpression[136,193]
      callee: MemberExpression[136,147]
        object: Identifier[136,143] name="console"
        property: Identifier[144,147] name="log"
      arguments[0]: CallExpression[148,165]
        callee: MemberExpression[148,161]
          object: Literal[148,152] value=100000000000000000000 raw="1e20"
          property: Identifier[153,161] name="toString"
        arguments: Literal[162,164] value=36 raw="36"
      arguments[1]: Literal[167,174] value=0.00025 raw="0.00025"
      arguments[2]: CallExpression[176,192]
        callee: MemberExpression[176,185]
          object: Identifier[176,182] name="Object"
          property: Identifier[183,185] name="is"
        arguments[0]: UnaryExpression[186,188] prefix operator="-"
          argument: Literal[187,188] value=0 raw="0"
        arguments[1]: Literal[190,191] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
console.log((9007199254740991).toString(3));
console.log((9007199254740994).toString(3));
console.log((-9007199254740994).toString(3));
console.log(1e20.toString(36), 25e-5, Object.is(-0, 0));
```

## prints {"mode":"minify"}: code

```
console.log((0x1fffffffffffff).toString(3));console.log((0x20000000000002).toString(3));console.log((-0x20000000000002).toString(3));console.log(1e20.toString(36),25e-5,Object.is(-0,0));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log((0x1fffffffffffff).toString(3)),console.log((0x20000000000002).toString(3)),console.log((-0x20000000000002).toString(3)),console.log(1e20.toString(36),25e-5,Object.is(-0,0));
```

## prints {"mode":"copy"}: code

```
console.log((9007199254740991).toString(3));
console.log((9007199254740994).toString(3));
console.log((-9007199254740994).toString(3));
console.log(1e20.toString(36), 0.00025, Object.is(-0, 0));

```
