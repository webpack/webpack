## tokenizes: tokens

```
new[0,3] name[4,11] ;[11,12] new[12,15] name[16,23] ([23,24] null[24,28] )[28,29] ;[29,30] new[30,33] name[34,41] ([41,42] string[42,44|43,43]="" )[44,45] ;[45,46] new[46,49] name[50,57] ([57,58] string[58,61|59,60]="a" )[61,62] ;[62,63] new[63,66] name[67,70] ([70,71] string[71,73|72,72]="" )[73,74] ;[74,75] new[75,78] name[79,82] ([82,83] string[83,86|84,85]="a" )[86,87] ;[87,88] new[88,91] name[92,95] ([95,96] string[96,100|97,99]="ab" )[100,101] ;[101,102] new[102,105] name[106,117] ([117,118] null[118,122] )[122,123] ;[123,124] new[124,127] name[128,137] ([137,138] string[138,142|139,141]="ab" )[142,143] ;[143,144] new[144,147] name[148,157] ([157,158] !/~[158,159] num[159,160] )[160,161] ;[161,162] new[162,165] name[166,177] ([177,178] +/-[178,179] num[179,180] )[180,181] ;[181,182] new[182,185] name[186,199] ([199,200] num[200,201] )[201,202] ;[202,203] new[203,206] name[207,220] ([220,221] [[221,222] num[222,223] ][223,224] )[224,225] ;[225,226] new[226,229] name[230,244] ([244,245] string[245,248|246,247]="2" )[248,249] ;[249,250] name[250,255] ([255,256] num[256,258]=1n )[258,259] ;[259,260] new[260,263] name[264,270] ([270,271] num[271,273]=1n )[273,274] ;[274,275] name[275,280] ([280,281] num[281,283]=1n )[283,284] ;[284,285] name[285,291] ([291,292] num[292,293] )[293,294] ;[294,295] name[295,301] ([301,302] !/~[302,303] num[303,304] )[304,305] ;[305,306] name[306,312] ([312,313] string[313,317|314,316]="12" )[317,318] ;[318,319] name[319,325] ([325,326] num[326,328]=3n )[328,329] ;[329,330] name[330,336] ([336,337] num[337,340] )[340,341] ;[341,342] name[342,348] ([348,349] string[349,352|350,351]="x" )[352,353] ;[353,354] name[354,360] ([360,361] {[361,362] }[362,363] )[363,364] ;[364,365] name[365,371] ([371,372] )[372,373] ;[373,374] new[374,377] name[378,384] ([384,385] num[385,386] )[386,387] ;[387,388] name[388,394] .[394,395] name[395,399] ([399,400] num[400,401] )[401,402] ;[402,403] name[403,409] .[409,410] name[410,424] ([424,425] string[425,428|426,427]="a" )[428,429] ;[429,430] name[430,436] .[436,437] name[437,441] ([441,442] num[442,444]=1n )[444,445] ;[445,446] name[446,452] .[452,453] name[453,457] ([457,458] null[458,462] )[462,463] ;[463,464] name[464,470] .[470,471] name[471,477] ([477,478] num[478,479] )[479,480] ;[480,481] name[481,482] =[482,483] num[483,484] end=484
```

## parses: tree

```
Program[0,484] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: NewExpression[0,11]
      callee: Identifier[4,11] name="WeakMap"
  body[1]: ExpressionStatement[12,30]
    expression: NewExpression[12,29]
      callee: Identifier[16,23] name="WeakSet"
      arguments: Literal[24,28] raw="null"
  body[2]: ExpressionStatement[30,46]
    expression: NewExpression[30,45]
      callee: Identifier[34,41] name="WeakSet"
      arguments: Literal[42,44] raw="\"\""
  body[3]: ExpressionStatement[46,63]
    expression: NewExpression[46,62]
      callee: Identifier[50,57] name="WeakSet"
      arguments: Literal[58,61] value="a" raw="\"a\""
  body[4]: ExpressionStatement[63,75]
    expression: NewExpression[63,74]
      callee: Identifier[67,70] name="Map"
      arguments: Literal[71,73] raw="\"\""
  body[5]: ExpressionStatement[75,88]
    expression: NewExpression[75,87]
      callee: Identifier[79,82] name="Map"
      arguments: Literal[83,86] value="a" raw="\"a\""
  body[6]: ExpressionStatement[88,102]
    expression: NewExpression[88,101]
      callee: Identifier[92,95] name="Set"
      arguments: Literal[96,100] value="ab" raw="\"ab\""
  body[7]: ExpressionStatement[102,124]
    expression: NewExpression[102,123]
      callee: Identifier[106,117] name="ArrayBuffer"
      arguments: Literal[118,122] raw="null"
  body[8]: ExpressionStatement[124,144]
    expression: NewExpression[124,143]
      callee: Identifier[128,137] name="Int8Array"
      arguments: Literal[138,142] value="ab" raw="\"ab\""
  body[9]: ExpressionStatement[144,162]
    expression: NewExpression[144,161]
      callee: Identifier[148,157] name="Int8Array"
      arguments: UnaryExpression[158,160] prefix operator="!"
        argument: Literal[159,160] value=0 raw="0"
  body[10]: ExpressionStatement[162,182]
    expression: NewExpression[162,181]
      callee: Identifier[166,177] name="ArrayBuffer"
      arguments: UnaryExpression[178,180] prefix operator="-"
        argument: Literal[179,180] value=1 raw="1"
  body[11]: ExpressionStatement[182,203]
    expression: NewExpression[182,202]
      callee: Identifier[186,199] name="BigInt64Array"
      arguments: Literal[200,201] value=0 raw="0"
  body[12]: ExpressionStatement[203,226]
    expression: NewExpression[203,225]
      callee: Identifier[207,220] name="BigInt64Array"
      arguments: ArrayExpression[221,224]
        elements: Literal[222,223] value=1 raw="1"
  body[13]: ExpressionStatement[226,250]
    expression: NewExpression[226,249]
      callee: Identifier[230,244] name="BigUint64Array"
      arguments: Literal[245,248] value="2" raw="\"2\""
  body[14]: ExpressionStatement[250,260]
    expression: CallExpression[250,259]
      callee: Identifier[250,255] name="Error"
      arguments: Literal[256,258] value=1n raw="1n"
  body[15]: ExpressionStatement[260,275]
    expression: NewExpression[260,274]
      callee: Identifier[264,270] name="Number"
      arguments: Literal[271,273] value=1n raw="1n"
  body[16]: ExpressionStatement[275,285]
    expression: CallExpression[275,284]
      callee: Identifier[275,280] name="isNaN"
      arguments: Literal[281,283] value=1n raw="1n"
  body[17]: ExpressionStatement[285,295]
    expression: CallExpression[285,294]
      callee: Identifier[285,291] name="BigInt"
      arguments: Literal[292,293] value=2 raw="2"
  body[18]: ExpressionStatement[295,306]
    expression: CallExpression[295,305]
      callee: Identifier[295,301] name="BigInt"
      arguments: UnaryExpression[302,304] prefix operator="!"
        argument: Literal[303,304] value=0 raw="0"
  body[19]: ExpressionStatement[306,319]
    expression: CallExpression[306,318]
      callee: Identifier[306,312] name="BigInt"
      arguments: Literal[313,317] value="12" raw="\"12\""
  body[20]: ExpressionStatement[319,330]
    expression: CallExpression[319,329]
      callee: Identifier[319,325] name="BigInt"
      arguments: Literal[326,328] value=3n raw="3n"
  body[21]: ExpressionStatement[330,342]
    expression: CallExpression[330,341]
      callee: Identifier[330,336] name="BigInt"
      arguments: Literal[337,340] value=1.5 raw="1.5"
  body[22]: ExpressionStatement[342,354]
    expression: CallExpression[342,353]
      callee: Identifier[342,348] name="BigInt"
      arguments: Literal[349,352] value="x" raw="\"x\""
  body[23]: ExpressionStatement[354,365]
    expression: CallExpression[354,364]
      callee: Identifier[354,360] name="BigInt"
      arguments: ObjectExpression[361,363]
  body[24]: ExpressionStatement[365,374]
    expression: CallExpression[365,373]
      callee: Identifier[365,371] name="BigInt"
  body[25]: ExpressionStatement[374,388]
    expression: NewExpression[374,387]
      callee: Identifier[378,384] name="BigInt"
      arguments: Literal[385,386] value=1 raw="1"
  body[26]: ExpressionStatement[388,403]
    expression: CallExpression[388,402]
      callee: MemberExpression[388,399]
        object: Identifier[388,394] name="Object"
        property: Identifier[395,399] name="keys"
      arguments: Literal[400,401] value=1 raw="1"
  body[27]: ExpressionStatement[403,430]
    expression: CallExpression[403,429]
      callee: MemberExpression[403,424]
        object: Identifier[403,409] name="Object"
        property: Identifier[410,424] name="getPrototypeOf"
      arguments: Literal[425,428] value="a" raw="\"a\""
  body[28]: ExpressionStatement[430,446]
    expression: CallExpression[430,445]
      callee: MemberExpression[430,441]
        object: Identifier[430,436] name="Object"
        property: Identifier[437,441] name="keys"
      arguments: Literal[442,444] value=1n raw="1n"
  body[29]: ExpressionStatement[446,464]
    expression: CallExpression[446,463]
      callee: MemberExpression[446,457]
        object: Identifier[446,452] name="Object"
        property: Identifier[453,457] name="keys"
      arguments: Literal[458,462] raw="null"
  body[30]: ExpressionStatement[464,481]
    expression: CallExpression[464,480]
      callee: MemberExpression[464,477]
        object: Identifier[464,470] name="Object"
        property: Identifier[471,477] name="create"
      arguments: Literal[478,479] value=1 raw="1"
  body[31]: ExpressionStatement[481,484]
    expression: AssignmentExpression[481,484] operator="="
      left: Identifier[481,482] name="x"
      right: Literal[483,484] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
new WeakMap();
new WeakSet(null);
new WeakSet("");
new WeakSet("a");
new Map("");
new Map("a");
new Set("ab");
new ArrayBuffer(null);
new Int8Array("ab");
new Int8Array(!0);
new ArrayBuffer(-1);
new BigInt64Array(0);
new BigInt64Array([1]);
new BigUint64Array("2");
Error(1n);
new Number(1n);
isNaN(1n);
BigInt(2);
BigInt(!0);
BigInt("12");
BigInt(3n);
BigInt(1.5);
BigInt("x");
BigInt({});
BigInt();
new BigInt(1);
Object.keys(1);
Object.getPrototypeOf("a");
Object.keys(1n);
Object.keys(null);
Object.create(1);
x = 1;
```

## prints {"mode":"minify"}: code

```
new WeakMap;new WeakSet(null);new WeakSet("");new WeakSet("a");new Map("");new Map("a");new Set("ab");new ArrayBuffer(null);new Int8Array("ab");new Int8Array(!0);new ArrayBuffer(-1);new BigInt64Array(0);new BigInt64Array([1]);new BigUint64Array("2");Error(1n);new Number(1n);isNaN(1n);BigInt(2);BigInt(!0);BigInt("12");BigInt(3n);BigInt(1.5);BigInt("x");BigInt({});BigInt();new BigInt(1);Object.keys(1);Object.getPrototypeOf("a");Object.keys(1n);Object.keys(null);Object.create(1);x=1;
```

## prints {"mode":"minify","compress":{"toplevel":false,"builtinsEcma":2020},"mangle":{"toplevel":false}}: code

```
new WeakSet("a"),new Map("a"),new ArrayBuffer(-1),new BigInt64Array([1]),isNaN(1n),BigInt(1.5),BigInt("x"),BigInt({}),BigInt(),new BigInt(1),Object.keys(null),Object.create(1),x=1;
```

## prints {"mode":"copy"}: code

```
new WeakMap;new WeakSet(null);new WeakSet("");new WeakSet("a");new Map("");new Map("a");new Set("ab");new ArrayBuffer(null);new Int8Array("ab");new Int8Array(!0);new ArrayBuffer(-1);new BigInt64Array(0);new BigInt64Array([1]);new BigUint64Array("2");Error(1n);new Number(1n);isNaN(1n);BigInt(2);BigInt(!0);BigInt("12");BigInt(3n);BigInt(1.5);BigInt("x");BigInt({});BigInt();new BigInt(1);Object.keys(1);Object.getPrototypeOf("a");Object.keys(1n);Object.keys(null);Object.create(1);x=1
```
