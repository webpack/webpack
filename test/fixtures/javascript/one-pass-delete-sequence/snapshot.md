## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,27] ([27,28] )[28,29] {[30,31] name[33,38] ++/--[38,40] ;[40,41] }[42,43] var[44,47] name[48,54] =[55,56] {[57,58] name[59,62] :[62,63] num[64,65] }[66,67] ;[67,68] name[69,76] .[76,77] name[77,80] ([80,81] delete[81,87] ([88,89] name[89,92] ([92,93] )[93,94] ,[94,95] name[96,105] )[105,106] )[106,107] ;[107,108] name[109,116] .[116,117] name[117,120] ([120,121] delete[121,127] ([128,129] name[129,132] ([132,133] )[133,134] ,[134,135] void[136,140] num[141,142] )[142,143] )[143,144] ;[144,145] name[146,153] .[153,154] name[154,157] ([157,158] delete[158,164] ([165,166] name[166,169] ([169,170] )[170,171] ,[171,172] name[173,181] )[181,182] )[182,183] ;[183,184] name[185,192] .[192,193] name[193,196] ([196,197] delete[197,203] ([204,205] name[205,208] ([208,209] )[209,210] ,[210,211] name[212,215] )[215,216] )[216,217] ;[217,218] name[219,226] .[226,227] name[227,230] ([230,231] delete[231,237] ([238,239] name[239,242] ([242,243] )[243,244] ,[244,245] num[246,247] /[248,249] num[250,251] )[251,252] )[252,253] ;[253,254] name[255,262] .[262,263] name[263,266] ([266,267] delete[267,273] ([274,275] name[275,278] ([278,279] )[279,280] ,[280,281] name[282,288] .[288,289] name[289,292] )[292,293] ,[293,294] name[295,301] .[301,302] name[302,305] )[305,306] ;[306,307] name[308,315] .[315,316] name[316,319] ([319,320] delete[320,326] ([327,328] num[328,329] ,[329,330] name[331,340] )[340,341] ,[341,342] name[343,348] )[348,349] ;[349,350] end=351
```

## parses: tree

```
Program[0,351] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="calls"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,43]
    id: Identifier[24,27] name="run"
    body: BlockStatement[30,43]
      body: ExpressionStatement[33,41]
        expression: UpdateExpression[33,40] operator="++"
          argument: Identifier[33,38] name="calls"
  body[2]: VariableDeclaration[44,68] kind="var"
    declarations: VariableDeclarator[48,67]
      id: Identifier[48,54] name="object"
      init: ObjectExpression[57,67]
        properties: Property[59,65] kind="init"
          key: Identifier[59,62] name="key"
          value: Literal[64,65] value=1 raw="1"
  body[3]: ExpressionStatement[69,108]
    expression: CallExpression[69,107]
      callee: MemberExpression[69,80]
        object: Identifier[69,76] name="console"
        property: Identifier[77,80] name="log"
      arguments: UnaryExpression[81,106] prefix operator="delete"
        argument: SequenceExpression[89,105]
          expressions[0]: CallExpression[89,94]
            callee: Identifier[89,92] name="run"
          expressions[1]: Identifier[96,105] name="undefined"
  body[4]: ExpressionStatement[109,145]
    expression: CallExpression[109,144]
      callee: MemberExpression[109,120]
        object: Identifier[109,116] name="console"
        property: Identifier[117,120] name="log"
      arguments: UnaryExpression[121,143] prefix operator="delete"
        argument: SequenceExpression[129,142]
          expressions[0]: CallExpression[129,134]
            callee: Identifier[129,132] name="run"
          expressions[1]: UnaryExpression[136,142] prefix operator="void"
            argument: Literal[141,142] value=0 raw="0"
  body[5]: ExpressionStatement[146,184]
    expression: CallExpression[146,183]
      callee: MemberExpression[146,157]
        object: Identifier[146,153] name="console"
        property: Identifier[154,157] name="log"
      arguments: UnaryExpression[158,182] prefix operator="delete"
        argument: SequenceExpression[166,181]
          expressions[0]: CallExpression[166,171]
            callee: Identifier[166,169] name="run"
          expressions[1]: Identifier[173,181] name="Infinity"
  body[6]: ExpressionStatement[185,218]
    expression: CallExpression[185,217]
      callee: MemberExpression[185,196]
        object: Identifier[185,192] name="console"
        property: Identifier[193,196] name="log"
      arguments: UnaryExpression[197,216] prefix operator="delete"
        argument: SequenceExpression[205,215]
          expressions[0]: CallExpression[205,210]
            callee: Identifier[205,208] name="run"
          expressions[1]: Identifier[212,215] name="NaN"
  body[7]: ExpressionStatement[219,254]
    expression: CallExpression[219,253]
      callee: MemberExpression[219,230]
        object: Identifier[219,226] name="console"
        property: Identifier[227,230] name="log"
      arguments: UnaryExpression[231,252] prefix operator="delete"
        argument: SequenceExpression[239,251]
          expressions[0]: CallExpression[239,244]
            callee: Identifier[239,242] name="run"
          expressions[1]: BinaryExpression[246,251] operator="/"
            left: Literal[246,247] value=1 raw="1"
            right: Literal[250,251] value=0 raw="0"
  body[8]: ExpressionStatement[255,307]
    expression: CallExpression[255,306]
      callee: MemberExpression[255,266]
        object: Identifier[255,262] name="console"
        property: Identifier[263,266] name="log"
      arguments[0]: UnaryExpression[267,293] prefix operator="delete"
        argument: SequenceExpression[275,292]
          expressions[0]: CallExpression[275,280]
            callee: Identifier[275,278] name="run"
          expressions[1]: MemberExpression[282,292]
            object: Identifier[282,288] name="object"
            property: Identifier[289,292] name="key"
      arguments[1]: MemberExpression[295,305]
        object: Identifier[295,301] name="object"
        property: Identifier[302,305] name="key"
  body[9]: ExpressionStatement[308,350]
    expression: CallExpression[308,349]
      callee: MemberExpression[308,319]
        object: Identifier[308,315] name="console"
        property: Identifier[316,319] name="log"
      arguments[0]: UnaryExpression[320,341] prefix operator="delete"
        argument: SequenceExpression[328,340]
          expressions[0]: Literal[328,329] value=1 raw="1"
          expressions[1]: Identifier[331,340] name="undefined"
      arguments[1]: Identifier[343,348] name="calls"
```

## prints {"mode":"beautify"}: code

```
var calls = 0;
function run() {
  calls++;
}
var object = { key: 1 };
console.log(delete (run(), undefined));
console.log(delete (run(), void 0));
console.log(delete (run(), Infinity));
console.log(delete (run(), NaN));
console.log(delete (run(), 1 / 0));
console.log(delete (run(), object.key), object.key);
console.log(delete (1, undefined), calls);
```

## prints {"mode":"minify"}: code

```
var calls=0;function run(){calls++}var object={key:1};console.log(delete(run(),undefined));console.log(delete(run(),void 0));console.log(delete(run(),Infinity));console.log(delete(run(),NaN));console.log(delete(run(),1/0));console.log(delete(run(),object.key),object.key);console.log(delete(1,undefined),calls);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var calls=0;function run(){calls++}console.log((run(),!0)),console.log((run(),!0)),console.log((run(),!0)),console.log((run(),!0)),console.log((run(),!0)),console.log((run(),!0),1),console.log(!0,calls);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var calls=0;function run(){calls++}var object={key:1};console.log((run(),!0)),console.log((run(),!0)),console.log((run(),!0)),console.log((run(),!0)),console.log((run(),!0)),console.log((run(),object.key,!0),object.key),console.log(!0,calls);
```

## prints {"mode":"copy"}: code

```
var calls = 0;
function run() {
	calls++;
}
var object = { key: 1 };
console.log(delete (run(), undefined));
console.log(delete (run(), void 0));
console.log(delete (run(), Infinity));
console.log(delete (run(), NaN));
console.log(delete (run(), 1 / 0));
console.log(delete (run(), object.key), object.key);
console.log(delete (1, undefined), calls);

```
