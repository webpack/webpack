## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ([12,13] name[13,21] ||[21,23] num[23,24] )[24,25] .[25,26] name[26,34] ([34,35] )[35,36] ,[36,37] ([37,38] name[38,46] ||[46,48] name[48,49] ||[49,51] num[51,52] )[52,53] .[53,54] name[54,61] ([61,62] )[62,63] ,[63,64] ([64,65] num[65,66] ?[66,67] name[67,73] .[73,74] name[74,91] :[91,92] num[92,93] )[93,94] .[94,95] name[95,103] ([103,104] )[104,105] ,[105,106] new[106,109] ([109,110] num[110,111] ||[111,113] ([113,114] num[114,115] &&[115,117] name[117,125] )[125,126] )[126,127] ,[127,128] ([128,129] num[129,130] ||[130,132] ([132,133] num[133,134] &&[134,136] num[136,141]=null )[141,142] )[142,143] .[143,144] name[144,145] ,[145,146] [[146,147] name[147,155] ][155,156] [[156,157] num[157,158] ][158,159] .[159,160] name[160,167] ([167,168] )[168,169] ,[169,170] {[170,171] name[171,172] :[172,173] name[173,181] }[181,182] .[182,183] name[183,184] .[184,185] name[185,192] ([192,193] )[193,194] ,[194,195] typeof[195,201] [[201,202] name[202,210] ][210,211] [[211,212] num[212,213] ][213,214] ,[214,215] num[215,216] /[216,217] [[217,218] name[218,226] ][226,227] [[227,228] num[228,229] ][229,230] ,[230,231] [[231,232] name[232,240] ][240,241] [[241,242] num[242,243] ][243,244] )[244,245] end=245
```

## parses: tree

```
Program[0,245] sourceType="module"
  body: ExpressionStatement[0,245]
    expression: CallExpression[0,245]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: CallExpression[12,36]
        callee: MemberExpression[12,34]
          object: LogicalExpression[13,24] operator="||"
            left: Identifier[13,21] name="Infinity"
            right: Literal[23,24] value=3 raw="3"
          property: Identifier[26,34] name="toString"
      arguments[1]: CallExpression[37,63]
        callee: MemberExpression[37,61]
          object: LogicalExpression[38,52] operator="||"
            left: LogicalExpression[38,49] operator="||"
              left: Identifier[38,46] name="Infinity"
              right: Identifier[48,49] name="a"
            right: Literal[51,52] value=3 raw="3"
          property: Identifier[54,61] name="toFixed"
      arguments[2]: CallExpression[64,105]
        callee: MemberExpression[64,103]
          object: ConditionalExpression[65,93]
            test: Literal[65,66] value=1 raw="1"
            consequent: MemberExpression[67,91]
              object: Identifier[67,73] name="Number"
              property: Identifier[74,91] name="NEGATIVE_INFINITY"
            alternate: Literal[92,93] value=2 raw="2"
          property: Identifier[95,103] name="toString"
      arguments[3]: NewExpression[106,127]
        callee: LogicalExpression[110,126] operator="||"
          left: Literal[110,111] value=0 raw="0"
          right: LogicalExpression[114,125] operator="&&"
            left: Literal[114,115] value=1 raw="1"
            right: Identifier[117,125] name="Infinity"
      arguments[4]: MemberExpression[128,145]
        object: LogicalExpression[129,142] operator="||"
          left: Literal[129,130] value=0 raw="0"
          right: LogicalExpression[133,141] operator="&&"
            left: Literal[133,134] value=1 raw="1"
            right: Literal[136,141] value=null raw="1e400"
        property: Identifier[144,145] name="x"
      arguments[5]: CallExpression[146,169]
        callee: MemberExpression[146,167]
          object: MemberExpression[146,159] computed
            object: ArrayExpression[146,156]
              elements: Identifier[147,155] name="Infinity"
            property: Literal[157,158] value=0 raw="0"
          property: Identifier[160,167] name="toFixed"
      arguments[6]: CallExpression[170,194]
        callee: MemberExpression[170,192]
          object: MemberExpression[170,184]
            object: ObjectExpression[170,182]
              properties: Property[171,181] kind="init"
                key: Identifier[171,172] name="a"
                value: Identifier[173,181] name="Infinity"
            property: Identifier[183,184] name="a"
          property: Identifier[185,192] name="toFixed"
      arguments[7]: UnaryExpression[195,214] prefix operator="typeof"
        argument: MemberExpression[201,214] computed
          object: ArrayExpression[201,211]
            elements: Identifier[202,210] name="Infinity"
          property: Literal[212,213] value=0 raw="0"
      arguments[8]: BinaryExpression[215,230] operator="/"
        left: Literal[215,216] value=2 raw="2"
        right: MemberExpression[217,230] computed
          object: ArrayExpression[217,227]
            elements: Identifier[218,226] name="Infinity"
          property: Literal[228,229] value=0 raw="0"
      arguments[9]: MemberExpression[231,244] computed
        object: ArrayExpression[231,241]
          elements: Identifier[232,240] name="Infinity"
        property: Literal[242,243] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
console.log(
  (Infinity || 3).toString(),
  (Infinity || a || 3).toFixed(),
  (1 ? Number.NEGATIVE_INFINITY : 2).toString(),
  new (0 || 1 && Infinity)(),
  (0 || 1 && 1 / 0).x,
  [Infinity][0].toFixed(),
  { a: Infinity }.a.toFixed(),
  typeof [Infinity][0],
  2 / [Infinity][0],
  [Infinity][0]
);
```

## prints {"mode":"minify"}: code

```
console.log((Infinity||3).toString(),(Infinity||a||3).toFixed(),(1?Number.NEGATIVE_INFINITY:2).toString(),new(0||1&&Infinity),(0||1&&1/0).x,[Infinity][0].toFixed(),{a:Infinity}.a.toFixed(),typeof[Infinity][0],2/[Infinity][0],[Infinity][0]);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("Infinity","Infinity","-Infinity",new(1/0),(1/0).x,"Infinity","Infinity","number",0,1/0);
```

## prints {"mode":"copy"}: code

```
console.log((Infinity||3).toString(),(Infinity||a||3).toFixed(),(1?Number.NEGATIVE_INFINITY:2).toString(),new(0||(1&&Infinity)),(0||(1&&1e400)).x,[Infinity][0].toFixed(),{a:Infinity}.a.toFixed(),typeof[Infinity][0],2/[Infinity][0],[Infinity][0])
```
