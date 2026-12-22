## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] string[12,22|13,21]="identity" ,[22,23] ([24,25] ([25,26] name[26,31] )[31,32] =>[33,35] name[36,41] )[41,42] ([42,43] true[43,47] )[47,48] .[48,49] name[49,55] )[55,56] ;[56,57] name[58,65] .[65,66] name[66,69] ([69,70] string[70,86|71,85]="identity false" ,[86,87] ([88,89] ([89,90] name[90,95] )[95,96] =>[97,99] name[100,105] )[105,106] ([106,107] false[107,112] )[112,113] .[113,114] name[114,120] )[120,121] ;[121,122] name[123,130] .[130,131] name[131,134] ([134,135] string[135,145|136,144]="constant" ,[145,146] ([147,148] ([148,149] )[149,150] =>[151,153] true[154,158] )[158,159] ([159,160] num[160,161] )[161,162] .[162,163] name[163,169] )[169,170] ;[170,171] name[172,179] .[179,180] name[180,183] ([183,184] string[184,200|185,199]="constant false" ,[200,201] ([202,203] ([203,204] )[204,205] =>[206,208] false[209,214] )[214,215] ([215,216] num[216,217] )[217,218] .[218,219] name[219,225] )[225,226] ;[226,227] name[228,235] .[235,236] name[236,239] ([239,240] string[240,250|241,249]="negative" ,[250,251] ([252,253] ([253,254] )[254,255] =>[256,258] +/-[259,260] num[260,261] )[261,262] ([262,263] num[263,264] )[264,265] .[265,266] name[266,272] )[272,273] ;[273,274] name[275,282] .[282,283] name[283,286] ([286,287] string[287,302|288,301]="negative zero" ,[302,303] ([304,305] ([305,306] )[306,307] =>[308,310] +/-[311,312] num[312,313] )[313,314] ([314,315] num[315,316] )[316,317] .[317,318] name[318,324] )[324,325] ;[325,326] name[327,334] .[334,335] name[335,338] ([338,339] string[339,349|340,348]="optional" ,[349,350] ([351,352] ([352,353] name[353,358] )[358,359] =>[360,362] name[363,368] )[368,369] ([369,370] true[370,374] )[374,375] ?.[375,377] name[377,383] )[383,384] ;[384,385] name[386,393] .[393,394] name[394,397] ([397,398] string[398,408|399,407]="exponent" ,[408,409] ([410,411] ([411,412] name[412,417] )[417,418] =>[419,421] name[422,427] )[427,428] ([428,429] true[429,433] )[433,434] **[435,437] num[438,439] )[439,440] ;[440,441] end=442
```

## parses: tree

```
Program[0,442] sourceType="module"
  body[0]: ExpressionStatement[0,57]
    expression: CallExpression[0,56]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: Literal[12,22] value="identity" raw="\"identity\""
      arguments[1]: MemberExpression[24,55]
        object: CallExpression[24,48]
          callee: ArrowFunctionExpression[25,41] expression
            params: Identifier[26,31] name="value"
            body: Identifier[36,41] name="value"
          arguments: Literal[43,47] value=true raw="true"
        property: Identifier[49,55] name="length"
  body[1]: ExpressionStatement[58,122]
    expression: CallExpression[58,121]
      callee: MemberExpression[58,69]
        object: Identifier[58,65] name="console"
        property: Identifier[66,69] name="log"
      arguments[0]: Literal[70,86] value="identity false" raw="\"identity false\""
      arguments[1]: MemberExpression[88,120]
        object: CallExpression[88,113]
          callee: ArrowFunctionExpression[89,105] expression
            params: Identifier[90,95] name="value"
            body: Identifier[100,105] name="value"
          arguments: Literal[107,112] value=false raw="false"
        property: Identifier[114,120] name="length"
  body[2]: ExpressionStatement[123,171]
    expression: CallExpression[123,170]
      callee: MemberExpression[123,134]
        object: Identifier[123,130] name="console"
        property: Identifier[131,134] name="log"
      arguments[0]: Literal[135,145] value="constant" raw="\"constant\""
      arguments[1]: MemberExpression[147,169]
        object: CallExpression[147,162]
          callee: ArrowFunctionExpression[148,158] expression
            body: Literal[154,158] value=true raw="true"
          arguments: Literal[160,161] value=0 raw="0"
        property: Identifier[163,169] name="length"
  body[3]: ExpressionStatement[172,227]
    expression: CallExpression[172,226]
      callee: MemberExpression[172,183]
        object: Identifier[172,179] name="console"
        property: Identifier[180,183] name="log"
      arguments[0]: Literal[184,200] value="constant false" raw="\"constant false\""
      arguments[1]: MemberExpression[202,225]
        object: CallExpression[202,218]
          callee: ArrowFunctionExpression[203,214] expression
            body: Literal[209,214] value=false raw="false"
          arguments: Literal[216,217] value=0 raw="0"
        property: Identifier[219,225] name="length"
  body[4]: ExpressionStatement[228,274]
    expression: CallExpression[228,273]
      callee: MemberExpression[228,239]
        object: Identifier[228,235] name="console"
        property: Identifier[236,239] name="log"
      arguments[0]: Literal[240,250] value="negative" raw="\"negative\""
      arguments[1]: MemberExpression[252,272]
        object: CallExpression[252,265]
          callee: ArrowFunctionExpression[253,261] expression
            body: UnaryExpression[259,261] prefix operator="-"
              argument: Literal[260,261] value=1 raw="1"
          arguments: Literal[263,264] value=0 raw="0"
        property: Identifier[266,272] name="length"
  body[5]: ExpressionStatement[275,326]
    expression: CallExpression[275,325]
      callee: MemberExpression[275,286]
        object: Identifier[275,282] name="console"
        property: Identifier[283,286] name="log"
      arguments[0]: Literal[287,302] value="negative zero" raw="\"negative zero\""
      arguments[1]: MemberExpression[304,324]
        object: CallExpression[304,317]
          callee: ArrowFunctionExpression[305,313] expression
            body: UnaryExpression[311,313] prefix operator="-"
              argument: Literal[312,313] value=0 raw="0"
          arguments: Literal[315,316] value=0 raw="0"
        property: Identifier[318,324] name="length"
  body[6]: ExpressionStatement[327,385]
    expression: CallExpression[327,384]
      callee: MemberExpression[327,338]
        object: Identifier[327,334] name="console"
        property: Identifier[335,338] name="log"
      arguments[0]: Literal[339,349] value="optional" raw="\"optional\""
      arguments[1]: ChainExpression[351,383]
        expression: MemberExpression[351,383] optional
          object: CallExpression[351,375]
            callee: ArrowFunctionExpression[352,368] expression
              params: Identifier[353,358] name="value"
              body: Identifier[363,368] name="value"
            arguments: Literal[370,374] value=true raw="true"
          property: Identifier[377,383] name="length"
  body[7]: ExpressionStatement[386,441]
    expression: CallExpression[386,440]
      callee: MemberExpression[386,397]
        object: Identifier[386,393] name="console"
        property: Identifier[394,397] name="log"
      arguments[0]: Literal[398,408] value="exponent" raw="\"exponent\""
      arguments[1]: BinaryExpression[410,439] operator="**"
        left: CallExpression[410,434]
          callee: ArrowFunctionExpression[411,427] expression
            params: Identifier[412,417] name="value"
            body: Identifier[422,427] name="value"
          arguments: Literal[429,433] value=true raw="true"
        right: Literal[438,439] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
console.log("identity", ((value) => value)(true).length);
console.log("identity false", ((value) => value)(false).length);
console.log("constant", (() => true)(0).length);
console.log("constant false", (() => false)(0).length);
console.log("negative", (() => -1)(0).length);
console.log("negative zero", (() => -0)(0).length);
console.log("optional", ((value) => value)(true)?.length);
console.log("exponent", ((value) => value)(true) ** 2);
```

## prints {"mode":"minify"}: code

```
console.log("identity",(value=>value)(true).length);console.log("identity false",(value=>value)(false).length);console.log("constant",(()=>true)(0).length);console.log("constant false",(()=>false)(0).length);console.log("negative",(()=>-1)(0).length);console.log("negative zero",(()=>-0)(0).length);console.log("optional",(value=>value)(true)?.length);console.log("exponent",(value=>value)(true)**2);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("identity",(!0).length),console.log("identity false",(!1).length),console.log("constant",(!0).length),console.log("constant false",(!1).length),console.log("negative",(-1).length),console.log("negative zero",(-0).length),console.log("optional",(!0)?.length),console.log("exponent",1);
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":true,"toplevel":true}: code

```
console.log("identity",(!0).length),console.log("identity false",(!1).length),console.log("constant",(!0).length),console.log("constant false",(!1).length),console.log("negative",(-1).length),console.log("negative zero",(-0).length),console.log("optional",(!0)?.length),console.log("exponent",1);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"semicolons":false}}: code

```
console.log("identity",(!0).length),console.log("identity false",(!1).length),console.log("constant",(!0).length),console.log("constant false",(!1).length),console.log("negative",(-1).length),console.log("negative zero",(-0).length),console.log("optional",(!0)?.length),console.log("exponent",1)

```

## prints {"mode":"copy"}: code

```
console.log("identity", ((value) => value)(true).length);
console.log("identity false", ((value) => value)(false).length);
console.log("constant", (() => true)(0).length);
console.log("constant false", (() => false)(0).length);
console.log("negative", (() => -1)(0).length);
console.log("negative zero", (() => -0)(0).length);
console.log("optional", ((value) => value)(true)?.length);
console.log("exponent", ((value) => value)(true) ** 2);

```

## prints {"mode":"minify","compress":{"toplevel":true},"module":true,"mangle":false}: code

```
console.log("identity",(!0).length),console.log("identity false",(!1).length),console.log("constant",(!0).length),console.log("constant false",(!1).length),console.log("negative",(-1).length),console.log("negative zero",(-0).length),console.log("optional",(!0)?.length),console.log("exponent",1);
```
