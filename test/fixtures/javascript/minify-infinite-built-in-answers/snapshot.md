## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,11] ;[11,12] const[13,18] name[19,20] =[21,22] name[23,27] .[27,28] name[28,31] ([31,32] )[32,33] ;[33,34] name[35,42] .[42,43] name[43,46] ([46,47] name[47,51] .[51,52] name[52,55] ([55,56] )[56,57] ,[57,58] name[59,63] .[63,64] name[64,67] ([67,68] )[68,69] ,[69,70] name[71,75] .[75,76] name[76,80] ([80,81] name[81,89] )[89,90] ,[90,91] name[92,96] .[96,97] name[97,100] ([100,101] +/-[101,102] name[102,110] )[110,111] )[111,112] ;[112,113] name[114,121] .[121,122] name[122,125] ([125,126] name[126,127] /[128,129] name[130,134] .[134,135] name[135,138] ([138,139] )[139,140] ,[140,141] name[142,143] **[144,146] name[147,151] .[151,152] name[152,155] ([155,156] )[156,157] ,[157,158] +/-[159,160] name[160,164] .[164,165] name[165,168] ([168,169] )[169,170] ,[170,171] typeof[172,178] name[179,183] .[183,184] name[184,187] ([187,188] )[188,189] )[189,190] ;[190,191] name[192,199] .[199,200] name[200,203] ([203,204] name[204,208] .[208,209] name[209,212] ([212,213] )[213,214] .[214,215] name[215,222] ([222,223] )[223,224] ,[224,225] ([226,227] num[227,228] ||[229,231] name[232,236] .[236,237] name[237,240] ([240,241] )[241,242] )[242,243] .[243,244] name[244,251] ([251,252] )[252,253] ,[253,254] name[255,256] /[257,258] ([259,260] num[260,261] ||[262,264] name[265,269] .[269,270] name[270,273] ([273,274] )[274,275] )[275,276] )[276,277] ;[277,278] name[279,286] .[286,287] name[287,290] ([290,291] name[291,292] ,[292,293] name[294,295] /[296,297] name[298,299] ,[299,300] name[301,305] .[305,306] name[306,309] ([309,310] )[310,311] in[312,314] {[315,316] string[317,328|318,327]="-Infinity" :[328,329] num[330,331] }[332,333] )[333,334] ;[334,335] end=336
```

## parses: tree

```
Program[0,336] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="const"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="a"
      init: Literal[10,11] value=3 raw="3"
  body[1]: VariableDeclaration[13,34] kind="const"
    declarations: VariableDeclarator[19,33]
      id: Identifier[19,20] name="b"
      init: CallExpression[23,33]
        callee: MemberExpression[23,31]
          object: Identifier[23,27] name="Math"
          property: Identifier[28,31] name="max"
  body[2]: ExpressionStatement[35,113]
    expression: CallExpression[35,112]
      callee: MemberExpression[35,46]
        object: Identifier[35,42] name="console"
        property: Identifier[43,46] name="log"
      arguments[0]: CallExpression[47,57]
        callee: MemberExpression[47,55]
          object: Identifier[47,51] name="Math"
          property: Identifier[52,55] name="max"
      arguments[1]: CallExpression[59,69]
        callee: MemberExpression[59,67]
          object: Identifier[59,63] name="Math"
          property: Identifier[64,67] name="min"
      arguments[2]: CallExpression[71,90]
        callee: MemberExpression[71,80]
          object: Identifier[71,75] name="Math"
          property: Identifier[76,80] name="ceil"
        arguments: Identifier[81,89] name="Infinity"
      arguments[3]: CallExpression[92,111]
        callee: MemberExpression[92,100]
          object: Identifier[92,96] name="Math"
          property: Identifier[97,100] name="abs"
        arguments: UnaryExpression[101,110] prefix operator="-"
          argument: Identifier[102,110] name="Infinity"
  body[3]: ExpressionStatement[114,191]
    expression: CallExpression[114,190]
      callee: MemberExpression[114,125]
        object: Identifier[114,121] name="console"
        property: Identifier[122,125] name="log"
      arguments[0]: BinaryExpression[126,140] operator="/"
        left: Identifier[126,127] name="a"
        right: CallExpression[130,140]
          callee: MemberExpression[130,138]
            object: Identifier[130,134] name="Math"
            property: Identifier[135,138] name="max"
      arguments[1]: BinaryExpression[142,157] operator="**"
        left: Identifier[142,143] name="a"
        right: CallExpression[147,157]
          callee: MemberExpression[147,155]
            object: Identifier[147,151] name="Math"
            property: Identifier[152,155] name="min"
      arguments[2]: UnaryExpression[159,170] prefix operator="-"
        argument: CallExpression[160,170]
          callee: MemberExpression[160,168]
            object: Identifier[160,164] name="Math"
            property: Identifier[165,168] name="max"
      arguments[3]: UnaryExpression[172,189] prefix operator="typeof"
        argument: CallExpression[179,189]
          callee: MemberExpression[179,187]
            object: Identifier[179,183] name="Math"
            property: Identifier[184,187] name="min"
  body[4]: ExpressionStatement[192,278]
    expression: CallExpression[192,277]
      callee: MemberExpression[192,203]
        object: Identifier[192,199] name="console"
        property: Identifier[200,203] name="log"
      arguments[0]: CallExpression[204,224]
        callee: MemberExpression[204,222]
          object: CallExpression[204,214]
            callee: MemberExpression[204,212]
              object: Identifier[204,208] name="Math"
              property: Identifier[209,212] name="min"
          property: Identifier[215,222] name="toFixed"
      arguments[1]: CallExpression[226,253]
        callee: MemberExpression[226,251]
          object: LogicalExpression[227,242] operator="||"
            left: Literal[227,228] value=0 raw="0"
            right: CallExpression[232,242]
              callee: MemberExpression[232,240]
                object: Identifier[232,236] name="Math"
                property: Identifier[237,240] name="max"
          property: Identifier[244,251] name="toFixed"
      arguments[2]: BinaryExpression[255,276] operator="/"
        left: Identifier[255,256] name="a"
        right: LogicalExpression[260,275] operator="||"
          left: Literal[260,261] value=0 raw="0"
          right: CallExpression[265,275]
            callee: MemberExpression[265,273]
              object: Identifier[265,269] name="Math"
              property: Identifier[270,273] name="min"
  body[5]: ExpressionStatement[279,335]
    expression: CallExpression[279,334]
      callee: MemberExpression[279,290]
        object: Identifier[279,286] name="console"
        property: Identifier[287,290] name="log"
      arguments[0]: Identifier[291,292] name="b"
      arguments[1]: BinaryExpression[294,299] operator="/"
        left: Identifier[294,295] name="a"
        right: Identifier[298,299] name="b"
      arguments[2]: BinaryExpression[301,333] operator="in"
        left: CallExpression[301,311]
          callee: MemberExpression[301,309]
            object: Identifier[301,305] name="Math"
            property: Identifier[306,309] name="max"
        right: ObjectExpression[315,333]
          properties: Property[317,331] kind="init"
            key: Literal[317,328] value="-Infinity" raw="\"-Infinity\""
            value: Literal[330,331] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const a = 3;
const b = Math.max();
console.log(Math.max(), Math.min(), Math.ceil(Infinity), Math.abs(-Infinity));
console.log(a / Math.max(), a ** Math.min(), -Math.max(), typeof Math.min());
console.log(
  Math.min().toFixed(),
  (0 || Math.max()).toFixed(),
  a / (0 || Math.min())
);
console.log(b, a / b, Math.max() in { "-Infinity": 1 });
```

## prints {"mode":"minify"}: code

```
const a=3;const b=Math.max();console.log(Math.max(),Math.min(),Math.ceil(Infinity),Math.abs(-Infinity));console.log(a/Math.max(),a**Math.min(),-Math.max(),typeof Math.min());console.log(Math.min().toFixed(),(0||Math.max()).toFixed(),a/(0||Math.min()));console.log(b,a/b,Math.max()in{"-Infinity":1});
```

## prints {"mode":"minify","mangle":false}: code

```
const a=3,b=-1/0;console.log(-1/0,1/0,1/0,1/0),console.log(a/(-1/0),1/0,-(-1/0),"number"),console.log("Infinity","-Infinity",0),console.log(b,a/b,-1/0 in{"-Infinity":1});
```

## prints {"mode":"copy"}: code

```
const a = 3;
const b = Math.max();
console.log(Math.max(), Math.min(), Math.ceil(Infinity), Math.abs(-Infinity));
console.log(a / Math.max(), a ** Math.min(), -Math.max(), typeof Math.min());
console.log(Math.min().toFixed(), (0 || Math.max()).toFixed(), a / (0 || Math.min()));
console.log(b, a / b, Math.max() in { "-Infinity": 1 });

```

## prints {"mode":"minify","compress":{"keep_infinity":true},"mangle":false}: code

```
const a=3,b=Math.max();console.log(Math.max(),Math.min(),Math.ceil(Infinity),Math.abs(-Infinity)),console.log(a/Math.max(),a**Math.min(),-Math.max(),typeof Math.min()),console.log(Math.min().toFixed(),Math.max().toFixed(),a/Math.min()),console.log(b,a/b,Math.max()in{"-Infinity":1});
```
