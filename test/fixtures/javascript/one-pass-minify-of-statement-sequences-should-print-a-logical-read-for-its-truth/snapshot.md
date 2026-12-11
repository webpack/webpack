## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] [[20,21] ][21,22] ;[22,23] if[23,25] ([25,26] name[26,27] ||[27,29] num[29,30] )[30,31] name[31,32] .[32,33] name[33,37] ([37,38] num[38,39] )[39,40] ;[40,41] if[41,43] ([43,44] name[44,45] &&[45,47] string[47,50|48,49]="s" )[50,51] name[51,52] .[52,53] name[53,57] ([57,58] num[58,59] )[59,60] ;[60,61] if[61,63] ([63,64] name[64,65] ??[65,67] !/~[67,68] num[68,69] )[69,70] name[70,71] .[71,72] name[72,76] ([76,77] num[77,78] )[78,79] ;[79,80] if[80,82] ([82,83] name[83,84] ??[84,86] void[86,90] num[91,92] )[92,93] name[93,94] .[94,95] name[95,99] ([99,100] num[100,101] )[101,102] ;[102,103] if[103,105] ([105,106] name[106,107] ??[107,109] null[109,113] )[113,114] name[114,115] .[115,116] name[116,120] ([120,121] num[121,122] )[122,123] ;[123,124] while[124,129] ([129,130] name[130,131] ??[131,133] string[133,135|134,134]="" )[135,136] break[136,141] ;[141,142] if[142,144] ([144,145] name[145,146] ||[146,148] num[148,149] )[149,150] name[150,151] .[151,152] name[152,156] ([156,157] num[157,158] )[158,159] ;[159,160] if[160,162] ([162,163] name[163,164] ??[164,166] num[166,167] )[167,168] name[168,169] .[169,170] name[170,174] ([174,175] num[175,176] )[176,177] ;[177,178] if[178,180] ([180,181] name[181,182] &&[182,184] name[184,185] ([185,186] )[186,187] )[187,188] name[188,189] .[189,190] name[190,194] ([194,195] num[195,196] )[196,197] ;[197,198] if[198,200] ([200,201] name[201,202] ??[202,204] comment[204,212|206,210|204,206]/* void[212,216] num[217,218] )[218,219] name[219,220] .[220,221] name[221,225] ([225,226] num[226,227] )[227,228] ;[228,229] name[229,230] .[230,231] name[231,235] ([235,236] name[236,237] ||[237,239] num[239,240] )[240,241] ;[241,242] return[242,248] name[249,250] .[250,251] name[251,255] ([255,256] )[256,257] }[257,258] function[258,266] name[267,268] ([268,269] )[269,270] {[270,271] return[271,277] num[278,279] }[279,280] name[280,287] .[287,288] name[288,291] ([291,292] name[292,293] ([293,294] num[294,295] )[295,296] ,[296,297] name[297,298] ([298,299] string[299,301|300,300]="" )[301,302] ,[302,303] name[303,304] ([304,305] null[305,309] )[309,310] ,[310,311] name[311,312] ([312,313] void[313,317] num[318,319] )[319,320] ,[320,321] name[321,322] ([322,323] num[323,324] )[324,325] ,[325,326] name[326,327] ([327,328] string[328,331|329,330]="x" )[331,332] )[332,333] end=333
```

## parses: tree

```
Program[0,333] sourceType="module"
  body[0]: FunctionDeclaration[0,258]
    id: Identifier[9,10] name="t"
    params: Identifier[11,12] name="u"
    body: BlockStatement[13,258]
      body[0]: VariableDeclaration[14,23] kind="var"
        declarations: VariableDeclarator[18,22]
          id: Identifier[18,19] name="r"
          init: ArrayExpression[20,22]
      body[1]: IfStatement[23,41]
        test: LogicalExpression[26,30] operator="||"
          left: Identifier[26,27] name="u"
          right: Literal[29,30] value=0 raw="0"
        consequent: ExpressionStatement[31,41]
          expression: CallExpression[31,40]
            callee: MemberExpression[31,37]
              object: Identifier[31,32] name="r"
              property: Identifier[33,37] name="push"
            arguments: Literal[38,39] value=1 raw="1"
      body[2]: IfStatement[41,61]
        test: LogicalExpression[44,50] operator="&&"
          left: Identifier[44,45] name="u"
          right: Literal[47,50] value="s" raw="\"s\""
        consequent: ExpressionStatement[51,61]
          expression: CallExpression[51,60]
            callee: MemberExpression[51,57]
              object: Identifier[51,52] name="r"
              property: Identifier[53,57] name="push"
            arguments: Literal[58,59] value=2 raw="2"
      body[3]: IfStatement[61,80]
        test: LogicalExpression[64,69] operator="??"
          left: Identifier[64,65] name="u"
          right: UnaryExpression[67,69] prefix operator="!"
            argument: Literal[68,69] value=1 raw="1"
        consequent: ExpressionStatement[70,80]
          expression: CallExpression[70,79]
            callee: MemberExpression[70,76]
              object: Identifier[70,71] name="r"
              property: Identifier[72,76] name="push"
            arguments: Literal[77,78] value=3 raw="3"
      body[4]: IfStatement[80,103]
        test: LogicalExpression[83,92] operator="??"
          left: Identifier[83,84] name="u"
          right: UnaryExpression[86,92] prefix operator="void"
            argument: Literal[91,92] value=0 raw="0"
        consequent: ExpressionStatement[93,103]
          expression: CallExpression[93,102]
            callee: MemberExpression[93,99]
              object: Identifier[93,94] name="r"
              property: Identifier[95,99] name="push"
            arguments: Literal[100,101] value=4 raw="4"
      body[5]: IfStatement[103,124]
        test: LogicalExpression[106,113] operator="??"
          left: Identifier[106,107] name="u"
          right: Literal[109,113] raw="null"
        consequent: ExpressionStatement[114,124]
          expression: CallExpression[114,123]
            callee: MemberExpression[114,120]
              object: Identifier[114,115] name="r"
              property: Identifier[116,120] name="push"
            arguments: Literal[121,122] value=5 raw="5"
      body[6]: WhileStatement[124,142]
        test: LogicalExpression[130,135] operator="??"
          left: Identifier[130,131] name="u"
          right: Literal[133,135] raw="\"\""
        body: BreakStatement[136,142]
      body[7]: IfStatement[142,160]
        test: LogicalExpression[145,149] operator="||"
          left: Identifier[145,146] name="u"
          right: Literal[148,149] value=1 raw="1"
        consequent: ExpressionStatement[150,160]
          expression: CallExpression[150,159]
            callee: MemberExpression[150,156]
              object: Identifier[150,151] name="r"
              property: Identifier[152,156] name="push"
            arguments: Literal[157,158] value=6 raw="6"
      body[8]: IfStatement[160,178]
        test: LogicalExpression[163,167] operator="??"
          left: Identifier[163,164] name="u"
          right: Literal[166,167] value=1 raw="1"
        consequent: ExpressionStatement[168,178]
          expression: CallExpression[168,177]
            callee: MemberExpression[168,174]
              object: Identifier[168,169] name="r"
              property: Identifier[170,174] name="push"
            arguments: Literal[175,176] value=7 raw="7"
      body[9]: IfStatement[178,198]
        test: LogicalExpression[181,187] operator="&&"
          left: Identifier[181,182] name="u"
          right: CallExpression[184,187]
            callee: Identifier[184,185] name="f"
        consequent: ExpressionStatement[188,198]
          expression: CallExpression[188,197]
            callee: MemberExpression[188,194]
              object: Identifier[188,189] name="r"
              property: Identifier[190,194] name="push"
            arguments: Literal[195,196] value=8 raw="8"
      body[10]: IfStatement[198,229]
        test: LogicalExpression[201,218] operator="??"
          left: Identifier[201,202] name="u"
          right: UnaryExpression[212,218] prefix operator="void"
            argument: Literal[217,218] value=0 raw="0"
        consequent: ExpressionStatement[219,229]
          expression: CallExpression[219,228]
            callee: MemberExpression[219,225]
              object: Identifier[219,220] name="r"
              property: Identifier[221,225] name="push"
            arguments: Literal[226,227] value=9 raw="9"
      body[11]: ExpressionStatement[229,242]
        expression: CallExpression[229,241]
          callee: MemberExpression[229,235]
            object: Identifier[229,230] name="r"
            property: Identifier[231,235] name="push"
          arguments: LogicalExpression[236,240] operator="||"
            left: Identifier[236,237] name="u"
            right: Literal[239,240] value=0 raw="0"
      body[12]: ReturnStatement[242,257]
        argument: CallExpression[249,257]
          callee: MemberExpression[249,255]
            object: Identifier[249,250] name="r"
            property: Identifier[251,255] name="join"
  body[1]: FunctionDeclaration[258,280]
    id: Identifier[267,268] name="f"
    body: BlockStatement[270,280]
      body: ReturnStatement[271,279]
        argument: Literal[278,279] value=1 raw="1"
  body[2]: ExpressionStatement[280,333]
    expression: CallExpression[280,333]
      callee: MemberExpression[280,291]
        object: Identifier[280,287] name="console"
        property: Identifier[288,291] name="log"
      arguments[0]: CallExpression[292,296]
        callee: Identifier[292,293] name="t"
        arguments: Literal[294,295] value=0 raw="0"
      arguments[1]: CallExpression[297,302]
        callee: Identifier[297,298] name="t"
        arguments: Literal[299,301] raw="\"\""
      arguments[2]: CallExpression[303,310]
        callee: Identifier[303,304] name="t"
        arguments: Literal[305,309] raw="null"
      arguments[3]: CallExpression[311,320]
        callee: Identifier[311,312] name="t"
        arguments: UnaryExpression[313,319] prefix operator="void"
          argument: Literal[318,319] value=0 raw="0"
      arguments[4]: CallExpression[321,325]
        callee: Identifier[321,322] name="t"
        arguments: Literal[323,324] value=2 raw="2"
      arguments[5]: CallExpression[326,332]
        callee: Identifier[326,327] name="t"
        arguments: Literal[328,331] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
function t(u) {
  var r = [];
  if (u || 0) r.push(1);
  if (u && "s") r.push(2);
  if (u ?? !1) r.push(3);
  if (u ?? void 0) r.push(4);
  if (u ?? null) r.push(5);
  while (u ?? "") break;
  if (u || 1) r.push(6);
  if (u ?? 1) r.push(7);
  if (u && f()) r.push(8);
  if (u ?? void 0) r.push(9);
  r.push(u || 0);
  return r.join();
}
function f() {
  return 1;
}
console.log(t(0), t(""), t(null), t(void 0), t(2), t("x"));
```

## prints {"mode":"minify"}: code

```
function t(u){var r=[];if(u||0)r.push(1);if(u&&"s")r.push(2);if(u??!1)r.push(3);if(u??void 0)r.push(4);if(u??null)r.push(5);while(u??"")break;if(u||1)r.push(6);if(u??1)r.push(7);if(u&&f())r.push(8);if(u??void 0)r.push(9);r.push(u||0);return r.join()}function f(){return 1}console.log(t(0),t(""),t(null),t(void 0),t(2),t("x"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function t(u){var r=[];if(u)r.push(1);if(u)r.push(2);if(u)r.push(3);if(u)r.push(4);if(u)r.push(5);r.push(6);if(u??1)r.push(7);if(u&&f())r.push(8);if(u??/*! k */void 0)r.push(9);return r.push(u||0),r.join()}function f(){return 1}console.log(t(0),t(""),t(null),t(void 0),t(2),t("x"));
```

## prints {"mode":"copy"}: code

```
function t(u){var r=[];if(u||0)r.push(1);if(u&&"s")r.push(2);if(u??!1)r.push(3);if(u??void 0)r.push(4);if(u??null)r.push(5);while(u??"")break;if(u||1)r.push(6);if(u??1)r.push(7);if(u&&f())r.push(8);if(u??/*! k */void 0)r.push(9);r.push(u||0);return r.join()}function f(){return 1}console.log(t(0),t(""),t(null),t(void 0),t(2),t("x"))
```
