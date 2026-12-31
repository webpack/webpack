## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,18] )[18,19] {[20,21] name[23,30] .[30,31] name[31,34] ([34,35] name[35,40] )[40,41] ;[41,42] return[44,50] {[51,52] name[53,59] :[59,60] name[61,66] }[67,68] ;[68,69] }[70,71] function[72,80] name[81,86] ([86,87] )[87,88] {[89,90] return[92,98] {[99,100] name[101,107] :[107,108] num[109,110] }[111,112] ;[112,113] }[114,115] name[116,123] .[123,124] name[124,127] ([127,128] comment[128,141|130,139|128,130]/* ([142,143] name[143,146] ([146,147] string[147,157|148,156]="sequence" )[157,158] ,[158,159] num[160,161] )[161,162] )[162,163] ;[163,164] comment[165,178|167,176|165,167]/* ([179,180] name[180,183] ([183,184] string[184,190|185,189]="read" )[190,191] .[191,192] name[192,198] )[198,199] ;[199,200] comment[201,214|203,212|201,203]/* ([215,216] name[216,219] ([219,220] string[220,227|221,226]="added" )[227,228] +/-[229,230] num[231,232] )[232,233] ;[233,234] comment[235,248|237,246|235,237]/* ([249,250] name[250,253] ([253,254] string[254,262|255,261]="tested" )[262,263] ?[264,265] num[266,267] :[268,269] num[270,271] )[271,272] ;[272,273] comment[274,287|276,285|274,276]/* ([288,289] ([289,290] name[290,293] ([293,294] string[294,302|295,301]="nested" )[302,303] )[303,304] .[304,305] name[305,311] )[311,312] ;[312,313] comment[314,327|316,325|314,316]/* ([328,329] new[329,332] name[333,336] ([336,337] string[337,350|338,349]="constructed" )[350,351] .[351,352] name[352,358] )[358,359] ;[359,360] comment[361,374|363,372|361,363]/* ([375,376] name[376,381] ([381,382] )[382,383] )[383,384] ;[384,385] comment[386,399|388,397|386,388]/* ([400,401] ([401,402] name[402,407] ([407,408] )[408,409] )[409,410] )[410,411] ;[411,412] comment[413,426|415,424|413,415]/* ([427,428] name[428,433] ([433,434] )[434,435] )[435,436] .[436,437] name[437,443] ;[443,444] name[445,452] .[452,453] name[453,456] ([456,457] name[457,462] .[462,463] name[463,467] .[467,468] name[468,474] )[474,475] ;[475,476] var[477,480] name[481,485] =[486,487] comment[488,501|490,499|488,490]/* ([502,503] name[503,508] ([508,509] )[509,510] )[510,511] ;[511,512] name[513,520] .[520,521] name[521,524] ([524,525] name[525,529] .[529,530] name[530,536] )[536,537] ;[537,538] end=539
```

## parses: tree

```
Program[0,539] sourceType="module"
  body[0]: FunctionDeclaration[0,71]
    id: Identifier[9,12] name="run"
    params: Identifier[13,18] name="value"
    body: BlockStatement[20,71]
      body[0]: ExpressionStatement[23,42]
        expression: CallExpression[23,41]
          callee: MemberExpression[23,34]
            object: Identifier[23,30] name="console"
            property: Identifier[31,34] name="log"
          arguments: Identifier[35,40] name="value"
      body[1]: ReturnStatement[44,69]
        argument: ObjectExpression[51,68]
          properties: Property[53,66] kind="init"
            key: Identifier[53,59] name="member"
            value: Identifier[61,66] name="value"
  body[1]: FunctionDeclaration[72,115]
    id: Identifier[81,86] name="quiet"
    body: BlockStatement[89,115]
      body: ReturnStatement[92,113]
        argument: ObjectExpression[99,112]
          properties: Property[101,110] kind="init"
            key: Identifier[101,107] name="member"
            value: Literal[109,110] value=1 raw="1"
  body[2]: ExpressionStatement[116,164]
    expression: CallExpression[116,163]
      callee: MemberExpression[116,127]
        object: Identifier[116,123] name="console"
        property: Identifier[124,127] name="log"
      arguments: SequenceExpression[143,161]
        expressions[0]: CallExpression[143,158]
          callee: Identifier[143,146] name="run"
          arguments: Literal[147,157] value="sequence" raw="\"sequence\""
        expressions[1]: Literal[160,161] value=1 raw="1"
  body[3]: ExpressionStatement[179,200]
    expression: MemberExpression[180,198]
      object: CallExpression[180,191]
        callee: Identifier[180,183] name="run"
        arguments: Literal[184,190] value="read" raw="\"read\""
      property: Identifier[192,198] name="member"
  body[4]: ExpressionStatement[215,234]
    expression: BinaryExpression[216,232] operator="+"
      left: CallExpression[216,228]
        callee: Identifier[216,219] name="run"
        arguments: Literal[220,227] value="added" raw="\"added\""
      right: Literal[231,232] value=1 raw="1"
  body[5]: ExpressionStatement[249,273]
    expression: ConditionalExpression[250,271]
      test: CallExpression[250,263]
        callee: Identifier[250,253] name="run"
        arguments: Literal[254,262] value="tested" raw="\"tested\""
      consequent: Literal[266,267] value=1 raw="1"
      alternate: Literal[270,271] value=2 raw="2"
  body[6]: ExpressionStatement[288,313]
    expression: MemberExpression[289,311]
      object: CallExpression[290,303]
        callee: Identifier[290,293] name="run"
        arguments: Literal[294,302] value="nested" raw="\"nested\""
      property: Identifier[305,311] name="member"
  body[7]: ExpressionStatement[328,360]
    expression: MemberExpression[329,358]
      object: NewExpression[329,351]
        callee: Identifier[333,336] name="run"
        arguments: Literal[337,350] value="constructed" raw="\"constructed\""
      property: Identifier[352,358] name="member"
  body[8]: ExpressionStatement[375,385]
    expression: CallExpression[376,383]
      callee: Identifier[376,381] name="quiet"
  body[9]: ExpressionStatement[400,412]
    expression: CallExpression[402,409]
      callee: Identifier[402,407] name="quiet"
  body[10]: ExpressionStatement[427,444]
    expression: MemberExpression[427,443]
      object: CallExpression[428,435]
        callee: Identifier[428,433] name="quiet"
      property: Identifier[437,443] name="member"
  body[11]: ExpressionStatement[445,476]
    expression: CallExpression[445,475]
      callee: MemberExpression[445,456]
        object: Identifier[445,452] name="console"
        property: Identifier[453,456] name="log"
      arguments: MemberExpression[457,474]
        object: MemberExpression[457,467]
          object: Identifier[457,462] name="quiet"
          property: Identifier[463,467] name="name"
        property: Identifier[468,474] name="length"
  body[12]: VariableDeclaration[477,512] kind="var"
    declarations: VariableDeclarator[481,511]
      id: Identifier[481,485] name="kept"
      init: CallExpression[503,510]
        callee: Identifier[503,508] name="quiet"
  body[13]: ExpressionStatement[513,538]
    expression: CallExpression[513,537]
      callee: MemberExpression[513,524]
        object: Identifier[513,520] name="console"
        property: Identifier[521,524] name="log"
      arguments: MemberExpression[525,536]
        object: Identifier[525,529] name="kept"
        property: Identifier[530,536] name="member"
```

## prints {"mode":"beautify"}: code

```
function run(value) {
  console.log(value);
  return { member: value };
}
function quiet() {
  return { member: 1 };
}
console.log((run("sequence"), 1));
run("read").member;
run("added") + 1;
run("tested") ? 1 : 2;
run("nested").member;
new run("constructed").member;
quiet();
quiet();
quiet().member;
console.log(quiet.name.length);
var kept = quiet();
console.log(kept.member);
```

## prints {"mode":"minify"}: code

```
function run(value){console.log(value);return{member:value}}function quiet(){return{member:1}}console.log((run("sequence"),1));run("read").member;run("added")+1;run("tested")?1:2;run("nested").member;new run("constructed").member;quiet();quiet();quiet().member;console.log(quiet.name.length);var kept=quiet();console.log(kept.member);
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function run(e){return console.log(e),{member:e}}function quiet(){return{member:1}}console.log((run("sequence"),1)),run("read").member,run("added")+1,run("tested"),run("nested").member,new run("constructed").member,quiet().member,console.log(quiet.name.length);var kept=quiet();console.log(kept.member);
```

## prints {"mode":"minify","compress":{"pure_getters":true},"mangle":{}}: code

```
function run(e){return console.log(e),{member:e}}function quiet(){return{member:1}}console.log((run("sequence"),1)),run("read"),run("added")+1,run("tested"),run("nested"),new run("constructed"),console.log(quiet.name.length);var kept=quiet();console.log(kept.member);
```

## prints {"mode":"minify","compress":{},"mangle":{},"format":{"preserve_annotations":true}}: code

```
function run(e){return console.log(e),{member:e}}function quiet(){return{member:1}}console.log((run("sequence"),1)),run("read").member,run("added")+1,run("tested"),run("nested").member,new run("constructed").member;
/*#__PURE__*/quiet().member;console.log(quiet.name.length);var kept=/*#__PURE__*/quiet();console.log(kept.member);
```

## prints {"mode":"copy"}: code

```
function run(value) {
	console.log(value);
	return { member: value };
}
function quiet() {
	return { member: 1 };
}
console.log(/*#__PURE__*/ (run("sequence"), 1));
/*#__PURE__*/ (run("read").member);
/*#__PURE__*/ (run("added") + 1);
/*#__PURE__*/ (run("tested") ? 1 : 2);
/*#__PURE__*/ ((run("nested")).member);
/*#__PURE__*/ (new run("constructed").member);
/*#__PURE__*/ (quiet());
/*#__PURE__*/ ((quiet()));
/*#__PURE__*/ (quiet()).member;
console.log(quiet.name.length);
var kept = /*#__PURE__*/ (quiet());
console.log(kept.member);

```
