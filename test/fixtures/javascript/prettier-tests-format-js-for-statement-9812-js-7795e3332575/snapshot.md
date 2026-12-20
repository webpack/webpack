## tokenizes: tokens

```
for[0,3] ([4,5] const[5,10] name[11,12] name[13,15] [[16,17] string[17,27|18,26]="fullName" ,[27,28] string[29,36|30,35]="organ" ,[36,37] string[38,48|39,47]="position" ,[48,49] string[50,56|51,55]="rank" ][56,57] )[57,58] comment[61,71|63,71|61,63]// name[74,78] .[78,79] name[79,87] ([87,88] `[88,89] template[89,89] ${[89,91] name[91,97] }[97,98] template[98,104] ${[104,106] name[106,107] }[107,108] template[108,108] `[108,109] ,[109,110] name[111,119] [[119,120] name[120,121] ][121,122] )[122,123] for[125,128] ([128,129] name[129,130] name[131,133] name[134,135] )[135,136] comment[139,149|141,149|139,141]// name[152,155] ([155,156] )[156,157] ;[157,158] for[160,163] ([163,164] name[164,165] in[166,168] name[169,170] )[170,171] comment[174,184|176,184|174,176]// name[187,190] ([190,191] )[191,192] ;[192,193] for[195,198] ([198,199] ;[199,200] ;[200,201] )[201,202] comment[205,215|207,215|205,207]// name[218,221] ([221,222] )[222,223] ;[223,224] for[226,229] ([229,230] name[230,231] name[232,234] name[235,236] )[236,237] comment[240,251|242,251|240,242]// comment[254,265|256,265|254,256]// name[268,271] ([271,272] )[272,273] ;[273,274] for[276,279] ([279,280] name[280,281] in[282,284] name[285,286] )[286,287] comment[290,301|292,301|290,292]// comment[304,315|306,315|304,306]// name[318,321] ([321,322] )[322,323] ;[323,324] for[326,329] ([329,330] ;[330,331] ;[331,332] )[332,333] comment[336,347|338,347|336,338]// comment[350,361|352,361|350,352]// name[364,367] ([367,368] )[368,369] ;[369,370] for[372,375] ([375,376] name[376,377] name[378,380] name[381,382] )[382,383] comment[386,399|388,397|386,388]/* name[402,405] ([405,406] )[406,407] ;[407,408] for[410,413] ([413,414] name[414,415] in[416,418] name[419,420] )[420,421] comment[424,437|426,435|424,426]/* name[440,443] ([443,444] )[444,445] ;[445,446] for[448,451] ([451,452] ;[452,453] ;[453,454] )[454,455] comment[458,471|460,469|458,460]/* name[474,477] ([477,478] )[478,479] ;[479,480] for[482,485] ([486,487] name[490,491] =[492,493] num[494,495] ;[495,496] comment[499,527|501,527|499,501]// name[530,531] ==/!=/===/!==[532,535] name[536,537] ||[538,540] name[541,542] ==/!=/===/!==[543,546] name[547,548] ;[548,549] name[552,553] ++/--[553,555] )[556,557] {[558,559] name[562,569] .[569,570] name[570,573] ([573,574] )[574,575] }[576,577] end=578
```

## parses: tree

```
Program[0,578] sourceType="module"
  body[0]: ForOfStatement[0,123]
    left: VariableDeclaration[5,12] kind="const"
      declarations: VariableDeclarator[11,12]
        id: Identifier[11,12] name="p"
    right: ArrayExpression[16,57]
      elements[0]: Literal[17,27] value="fullName" raw="'fullName'"
      elements[1]: Literal[29,36] value="organ" raw="'organ'"
      elements[2]: Literal[38,48] value="position" raw="'position'"
      elements[3]: Literal[50,56] value="rank" raw="'rank'"
    body: ExpressionStatement[74,123]
      expression: CallExpression[74,123]
        callee: MemberExpression[74,87]
          object: Identifier[74,78] name="form"
          property: Identifier[79,87] name="setValue"
        arguments[0]: TemplateLiteral[88,109]
          quasis[0]: TemplateElement[89,89] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[98,104] value={"raw":".data.","cooked":".data."}
          quasis[2]: TemplateElement[108,108] value={"raw":"","cooked":""} tail
          expressions[0]: Identifier[91,97] name="prefix"
          expressions[1]: Identifier[106,107] name="p"
        arguments[1]: MemberExpression[111,122] computed
          object: Identifier[111,119] name="response"
          property: Identifier[120,121] name="p"
  body[1]: ForOfStatement[125,158]
    left: Identifier[129,130] name="x"
    right: Identifier[134,135] name="y"
    body: ExpressionStatement[152,158]
      expression: CallExpression[152,157]
        callee: Identifier[152,155] name="bar"
  body[2]: ForInStatement[160,193]
    left: Identifier[164,165] name="x"
    right: Identifier[169,170] name="y"
    body: ExpressionStatement[187,193]
      expression: CallExpression[187,192]
        callee: Identifier[187,190] name="bar"
  body[3]: ForStatement[195,224]
    body: ExpressionStatement[218,224]
      expression: CallExpression[218,223]
        callee: Identifier[218,221] name="bar"
  body[4]: ForOfStatement[226,274]
    left: Identifier[230,231] name="x"
    right: Identifier[235,236] name="y"
    body: ExpressionStatement[268,274]
      expression: CallExpression[268,273]
        callee: Identifier[268,271] name="bar"
  body[5]: ForInStatement[276,324]
    left: Identifier[280,281] name="x"
    right: Identifier[285,286] name="y"
    body: ExpressionStatement[318,324]
      expression: CallExpression[318,323]
        callee: Identifier[318,321] name="bar"
  body[6]: ForStatement[326,370]
    body: ExpressionStatement[364,370]
      expression: CallExpression[364,369]
        callee: Identifier[364,367] name="bar"
  body[7]: ForOfStatement[372,408]
    left: Identifier[376,377] name="x"
    right: Identifier[381,382] name="y"
    body: ExpressionStatement[402,408]
      expression: CallExpression[402,407]
        callee: Identifier[402,405] name="bar"
  body[8]: ForInStatement[410,446]
    left: Identifier[414,415] name="x"
    right: Identifier[419,420] name="y"
    body: ExpressionStatement[440,446]
      expression: CallExpression[440,445]
        callee: Identifier[440,443] name="bar"
  body[9]: ForStatement[448,480]
    body: ExpressionStatement[474,480]
      expression: CallExpression[474,479]
        callee: Identifier[474,477] name="bar"
  body[10]: ForStatement[482,577]
    init: AssignmentExpression[490,495] operator="="
      left: Identifier[490,491] name="a"
      right: Literal[494,495] value=1 raw="1"
    test: LogicalExpression[530,548] operator="||"
      left: BinaryExpression[530,537] operator="==="
        left: Identifier[530,531] name="a"
        right: Identifier[536,537] name="b"
      right: BinaryExpression[541,548] operator="==="
        left: Identifier[541,542] name="a"
        right: Identifier[547,548] name="c"
    update: UpdateExpression[552,555] operator="++"
      argument: Identifier[552,553] name="a"
    body: BlockStatement[558,577]
      body: ExpressionStatement[562,575]
        expression: CallExpression[562,575]
          callee: MemberExpression[562,573]
            object: Identifier[562,569] name="console"
            property: Identifier[570,573] name="log"
```

## prints {"mode":"beautify"}: code

```
for (const p of ["fullName", "organ", "position", "rank"]) form.setValue(
  `${prefix}.data.${p}`,
  response[p]
);

for (x of y) bar();

for (x in y) bar();

for (;;) bar();

for (x of y) bar();

for (x in y) bar();

for (;;) bar();

for (x of y) bar();

for (x in y) bar();

for (;;) bar();

for (a = 1; a === b || a === c; a++) {
  console.log();
}
```

## prints {"mode":"minify"}: code

```
for(const p of["fullName","organ","position","rank"])form.setValue(`${prefix}.data.${p}`,response[p]);for(x of y)bar();for(x in y)bar();for(;;)bar();for(x of y)bar();for(x in y)bar();for(;;)bar();for(x of y)bar();for(x in y)bar();for(;;)bar();for(a=1;a===b||a===c;a++){console.log()}
```

## prints {"mode":"copy"}: code

```
for (const p of ['fullName', 'organ', 'position', 'rank'])
  // comment
  form.setValue(`${prefix}.data.${p}`, response[p])

for(x of y)
  // comment
  bar();

for(x in y)
  // comment
  bar();

for(;;)
  // comment
  bar();

for(x of y)
  // comment1
  // comment2
  bar();

for(x in y)
  // comment1
  // comment2
  bar();

for(;;)
  // comment1
  // comment2
  bar();

for(x of y)
  /* comment */
  bar();

for(x in y)
  /* comment */
  bar();

for(;;)
  /* comment */
  bar();

for (
  a = 1;
  // this condition is tricky:
  a === b || a === c;
  a++
) {
  console.log()
}

```
