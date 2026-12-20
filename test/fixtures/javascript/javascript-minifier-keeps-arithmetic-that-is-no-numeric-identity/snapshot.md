## tokenizes: tokens

```
name[0,6] .[6,7] name[7,13] ([13,14] name[14,24] ,[24,25] {[26,27] name[28,29] :[29,30] string[31,34|32,33]="3" ,[34,35] name[36,37] :[37,38] +/-[39,40] num[40,41] ,[41,42] name[43,44] :[44,45] num[46,48]=2n ,[48,49] name[50,51] :[51,52] num[53,54] }[55,56] )[56,57] ;[57,58] name[59,66] .[66,67] name[67,70] ([70,71] name[71,72] +/-[73,74] num[75,76] ,[76,77] name[78,79] *[80,81] num[82,84]=1n ,[84,85] name[86,87] +/-[88,89] +/-[90,91] num[91,92] ,[92,93] num[94,95] /[96,97] ([98,99] name[99,100] +/-[101,102] +/-[103,104] num[104,105] )[105,106] ,[106,107] name[108,109] *[110,111] string[112,115|113,114]="1" ,[115,116] num[117,118] +/-[119,120] name[121,122] ,[122,123] num[124,125] /[126,127] name[128,129] )[129,130] ;[130,131] name[132,139] .[139,140] name[140,143] ([143,144] name[144,145] %[146,147] num[148,149] ,[149,150] name[151,152] *[153,154] name[155,156] *[157,158] num[159,160] ,[160,161] ([162,163] name[163,164] ,[164,165] name[166,167] )[167,168] *[169,170] num[171,172] ,[172,173] name[174,175] *[176,177] comment[178,187|180,185|178,180]/* num[188,189] ,[189,190] ([191,192] +/-[192,193] name[193,194] +/-[195,196] name[197,198] )[198,199] +/-[200,201] num[202,203] )[203,204] ;[204,205] try[206,209] {[210,211] name[213,220] .[220,221] name[221,224] ([224,225] num[225,227]=1n *[228,229] num[230,231] )[231,232] ;[232,233] }[234,235] catch[236,241] ([242,243] name[243,244] )[244,245] {[246,247] name[249,256] .[256,257] name[257,260] ([260,261] name[261,262] .[262,263] name[263,270] )[270,271] ;[271,272] }[273,274] name[275,276] *[277,278] num[279,280] ;[280,281] end=282
```

## parses: tree

```
Program[0,282] sourceType="module"
  body[0]: ExpressionStatement[0,58]
    expression: CallExpression[0,57]
      callee: MemberExpression[0,13]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,13] name="assign"
      arguments[0]: Identifier[14,24] name="globalThis"
      arguments[1]: ObjectExpression[26,56]
        properties[0]: Property[28,34] kind="init"
          key: Identifier[28,29] name="a"
          value: Literal[31,34] value="3" raw="\"3\""
        properties[1]: Property[36,41] kind="init"
          key: Identifier[36,37] name="c"
          value: UnaryExpression[39,41] prefix operator="-"
            argument: Literal[40,41] value=0 raw="0"
        properties[2]: Property[43,48] kind="init"
          key: Identifier[43,44] name="y"
          value: Literal[46,48] value=2n raw="2n"
        properties[3]: Property[50,54] kind="init"
          key: Identifier[50,51] name="z"
          value: Literal[53,54] value=1 raw="1"
  body[1]: ExpressionStatement[59,131]
    expression: CallExpression[59,130]
      callee: MemberExpression[59,70]
        object: Identifier[59,66] name="console"
        property: Identifier[67,70] name="log"
      arguments[0]: BinaryExpression[71,76] operator="+"
        left: Identifier[71,72] name="a"
        right: Literal[75,76] value=0 raw="0"
      arguments[1]: BinaryExpression[78,84] operator="*"
        left: Identifier[78,79] name="y"
        right: Literal[82,84] value=1n raw="1n"
      arguments[2]: BinaryExpression[86,92] operator="-"
        left: Identifier[86,87] name="a"
        right: UnaryExpression[90,92] prefix operator="-"
          argument: Literal[91,92] value=0 raw="0"
      arguments[3]: BinaryExpression[94,106] operator="/"
        left: Literal[94,95] value=1 raw="1"
        right: BinaryExpression[99,105] operator="-"
          left: Identifier[99,100] name="c"
          right: UnaryExpression[103,105] prefix operator="-"
            argument: Literal[104,105] value=0 raw="0"
      arguments[4]: BinaryExpression[108,115] operator="*"
        left: Identifier[108,109] name="a"
        right: Literal[112,115] value="1" raw="\"1\""
      arguments[5]: BinaryExpression[117,122] operator="-"
        left: Literal[117,118] value=0 raw="0"
        right: Identifier[121,122] name="a"
      arguments[6]: BinaryExpression[124,129] operator="/"
        left: Literal[124,125] value=1 raw="1"
        right: Identifier[128,129] name="a"
  body[2]: ExpressionStatement[132,205]
    expression: CallExpression[132,204]
      callee: MemberExpression[132,143]
        object: Identifier[132,139] name="console"
        property: Identifier[140,143] name="log"
      arguments[0]: BinaryExpression[144,149] operator="%"
        left: Identifier[144,145] name="a"
        right: Literal[148,149] value=1 raw="1"
      arguments[1]: BinaryExpression[151,160] operator="*"
        left: BinaryExpression[151,156] operator="*"
          left: Identifier[151,152] name="a"
          right: Identifier[155,156] name="z"
        right: Literal[159,160] value=1 raw="1"
      arguments[2]: BinaryExpression[162,172] operator="*"
        left: SequenceExpression[163,167]
          expressions[0]: Identifier[163,164] name="a"
          expressions[1]: Identifier[166,167] name="z"
        right: Literal[171,172] value=1 raw="1"
      arguments[3]: BinaryExpression[174,189] operator="*"
        left: Identifier[174,175] name="a"
        right: Literal[188,189] value=1 raw="1"
      arguments[4]: BinaryExpression[191,203] operator="-"
        left: BinaryExpression[192,198] operator="+"
          left: UnaryExpression[192,194] prefix operator="+"
            argument: Identifier[193,194] name="a"
          right: Identifier[197,198] name="a"
        right: Literal[202,203] value=0 raw="0"
  body[3]: TryStatement[206,274]
    block: BlockStatement[210,235]
      body: ExpressionStatement[213,233]
        expression: CallExpression[213,232]
          callee: MemberExpression[213,224]
            object: Identifier[213,220] name="console"
            property: Identifier[221,224] name="log"
          arguments: BinaryExpression[225,231] operator="*"
            left: Literal[225,227] value=1n raw="1n"
            right: Literal[230,231] value=1 raw="1"
    handler: CatchClause[236,274]
      param: Identifier[243,244] name="e"
      body: BlockStatement[246,274]
        body: ExpressionStatement[249,272]
          expression: CallExpression[249,271]
            callee: MemberExpression[249,260]
              object: Identifier[249,256] name="console"
              property: Identifier[257,260] name="log"
            arguments: MemberExpression[261,270]
              object: Identifier[261,262] name="e"
              property: Identifier[263,270] name="message"
  body[4]: ExpressionStatement[275,281]
    expression: BinaryExpression[275,280] operator="*"
      left: Identifier[275,276] name="a"
      right: Literal[279,280] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Object.assign(globalThis, { a: "3", c: -0, y: 2n, z: 1 });
console.log(a + 0, y * 1n, a - -0, 1 / (c - -0), a * "1", 0 - a, 1 / a);
console.log(a % 1, a * z * 1, (a, z) * 1, a * 1, +a + a - 0);
try {
  console.log(1n * 1);
} catch (e) {
  console.log(e.message);
}
a * 1;
```

## prints {"mode":"minify"}: code

```
Object.assign(globalThis,{a:"3",c:-0,y:2n,z:1});console.log(a+0,y*1n,a- -0,1/(c- -0),a*"1",0-a,1/a);console.log(a%1,a*z*1,(a,z)*1,a*1,+a+a-0);try{console.log(1n*1)}catch(e){console.log(e.message)}a*1;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Object.assign(globalThis,{a:"3",c:-0,y:2n,z:1}),console.log(a+0,y*1n,a- -0,1/(c- -0),a*"1",0-a,1/a),console.log(a%1,a*z*1,(a,z)*1,a*1,+a+a-0);try{console.log(1n*1)}catch(e){console.log(e.message)}a*1;
```

## prints {"mode":"copy"}: code

```
Object.assign(globalThis, { a: "3", c: -0, y: 2n, z: 1 });
console.log(a + 0, y * 1n, a - -0, 1 / (c - -0), a * "1", 0 - a, 1 / a);
console.log(a % 1, a * z * 1, (a, z) * 1, a * /* one */ 1, (+a + a) - 0);
try {
	console.log(1n * 1);
} catch (e) {
	console.log(e.message);
}
a * 1;

```
