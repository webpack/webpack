## tokenizes: tokens

```
comment[0,80|2,80|0,2]// var[81,84] name[85,86] =[87,88] num[89,90] ,[90,91] name[92,93] =[94,95] num[96,97] ;[97,98] for[99,102] ([103,104] const[104,109] name[110,111] =[112,113] num[114,115] ;[115,116] name[117,118] </>/<=/>=[119,120] num[121,122] ;[122,123] ++/--[124,126] name[126,127] )[127,128] break[129,134] ;[134,135] name[136,143] .[143,144] name[144,147] ([147,148] name[148,149] ,[149,150] name[151,152] )[152,153] ;[153,154] var[155,158] name[159,160] =[161,162] num[163,164] ;[164,165] for[166,169] ([170,171] ;[171,172] ;[172,173] ++/--[173,175] name[175,176] )[176,177] {[178,179] break[181,186] ;[186,187] }[188,189] name[190,197] .[197,198] name[198,201] ([201,202] name[202,203] )[203,204] ;[204,205] var[206,209] name[210,211] =[212,213] num[214,215] ;[215,216] for[217,220] ([221,222] ;[222,223] num[224,225] ;[225,226] name[227,228] ++/--[228,230] )[230,231] name[232,233] =[234,235] num[236,237] ;[237,238] name[239,246] .[246,247] name[247,250] ([250,251] name[251,252] )[252,253] ;[253,254] var[255,258] name[259,260] =[261,262] num[263,264] ;[264,265] for[266,269] ([270,271] var[271,274] name[275,276] =[277,278] num[279,280] ;[280,281] ;[282,283] name[284,285] ++/--[285,287] )[287,288] {[289,290] if[292,294] ([295,296] name[296,297] ++/--[297,299] </>/<=/>=[300,301] num[302,303] )[303,304] break[305,310] ;[310,311] }[312,313] name[314,321] .[321,322] name[322,325] ([325,326] name[326,327] ,[327,328] name[329,330] )[330,331] ;[331,332] var[333,336] name[337,338] =[339,340] num[341,342] ;[342,343] name[344,345] :[345,346] for[347,350] ([351,352] ;[352,353] ;[353,354] name[355,356] ++/--[356,358] )[358,359] {[360,361] if[363,365] ([366,367] name[367,368] </>/<=/>=[369,370] num[371,372] )[372,373] break[374,379] name[380,381] ;[381,382] }[383,384] name[385,392] .[392,393] name[393,396] ([396,397] name[397,398] )[398,399] ;[399,400] function[401,409] name[410,411] ([411,412] )[412,413] {[414,415] var[417,420] name[421,422] =[423,424] num[425,426] ;[426,427] for[429,432] ([433,434] ;[434,435] ;[435,436] name[437,438] ++/--[438,440] )[440,441] break[442,447] ;[447,448] return[450,456] name[457,458] ;[458,459] }[460,461] name[462,469] .[469,470] name[470,473] ([473,474] name[474,475] ([475,476] )[476,477] )[477,478] ;[478,479] end=480
```

## parses: tree

```
Program[0,480] sourceType="module"
  body[0]: VariableDeclaration[81,98] kind="var"
    declarations[0]: VariableDeclarator[85,90]
      id: Identifier[85,86] name="a"
      init: Literal[89,90] value=9 raw="9"
    declarations[1]: VariableDeclarator[92,97]
      id: Identifier[92,93] name="b"
      init: Literal[96,97] value=0 raw="0"
  body[1]: ForStatement[99,135]
    init: VariableDeclaration[104,115] kind="const"
      declarations: VariableDeclarator[110,115]
        id: Identifier[110,111] name="a"
        init: Literal[114,115] value=1 raw="1"
    test: BinaryExpression[117,122] operator="<"
      left: Identifier[117,118] name="a"
      right: Literal[121,122] value=3 raw="3"
    update: UpdateExpression[124,127] prefix operator="++"
      argument: Identifier[126,127] name="b"
    body: BreakStatement[129,135]
  body[2]: ExpressionStatement[136,154]
    expression: CallExpression[136,153]
      callee: MemberExpression[136,147]
        object: Identifier[136,143] name="console"
        property: Identifier[144,147] name="log"
      arguments[0]: Identifier[148,149] name="a"
      arguments[1]: Identifier[151,152] name="b"
  body[3]: VariableDeclaration[155,165] kind="var"
    declarations: VariableDeclarator[159,164]
      id: Identifier[159,160] name="c"
      init: Literal[163,164] value=0 raw="0"
  body[4]: ForStatement[166,189]
    update: UpdateExpression[173,176] prefix operator="++"
      argument: Identifier[175,176] name="c"
    body: BlockStatement[178,189]
      body: BreakStatement[181,187]
  body[5]: ExpressionStatement[190,205]
    expression: CallExpression[190,204]
      callee: MemberExpression[190,201]
        object: Identifier[190,197] name="console"
        property: Identifier[198,201] name="log"
      arguments: Identifier[202,203] name="c"
  body[6]: VariableDeclaration[206,216] kind="var"
    declarations: VariableDeclarator[210,215]
      id: Identifier[210,211] name="d"
      init: Literal[214,215] value=1 raw="1"
  body[7]: ForStatement[217,238]
    test: Literal[224,225] value=0 raw="0"
    update: UpdateExpression[227,230] operator="++"
      argument: Identifier[227,228] name="d"
    body: ExpressionStatement[232,238]
      expression: AssignmentExpression[232,237] operator="="
        left: Identifier[232,233] name="d"
        right: Literal[236,237] value=5 raw="5"
  body[8]: ExpressionStatement[239,254]
    expression: CallExpression[239,253]
      callee: MemberExpression[239,250]
        object: Identifier[239,246] name="console"
        property: Identifier[247,250] name="log"
      arguments: Identifier[251,252] name="d"
  body[9]: VariableDeclaration[255,265] kind="var"
    declarations: VariableDeclarator[259,264]
      id: Identifier[259,260] name="e"
      init: Literal[263,264] value=0 raw="0"
  body[10]: ForStatement[266,313]
    init: VariableDeclaration[271,280] kind="var"
      declarations: VariableDeclarator[275,280]
        id: Identifier[275,276] name="i"
        init: Literal[279,280] value=0 raw="0"
    update: UpdateExpression[284,287] operator="++"
      argument: Identifier[284,285] name="e"
    body: BlockStatement[289,313]
      body: IfStatement[292,311]
        test: BinaryExpression[296,303] operator=">"
          left: UpdateExpression[296,299] operator="++"
            argument: Identifier[296,297] name="i"
          right: Literal[302,303] value=2 raw="2"
        consequent: BreakStatement[305,311]
  body[11]: ExpressionStatement[314,332]
    expression: CallExpression[314,331]
      callee: MemberExpression[314,325]
        object: Identifier[314,321] name="console"
        property: Identifier[322,325] name="log"
      arguments[0]: Identifier[326,327] name="e"
      arguments[1]: Identifier[329,330] name="i"
  body[12]: VariableDeclaration[333,343] kind="var"
    declarations: VariableDeclarator[337,342]
      id: Identifier[337,338] name="f"
      init: Literal[341,342] value=0 raw="0"
  body[13]: LabeledStatement[344,384]
    label: Identifier[344,345] name="L"
    body: ForStatement[347,384]
      update: UpdateExpression[355,358] operator="++"
        argument: Identifier[355,356] name="f"
      body: BlockStatement[360,384]
        body: IfStatement[363,382]
          test: BinaryExpression[367,372] operator=">"
            left: Identifier[367,368] name="f"
            right: Literal[371,372] value=1 raw="1"
          consequent: BreakStatement[374,382]
            label: Identifier[380,381] name="L"
  body[14]: ExpressionStatement[385,400]
    expression: CallExpression[385,399]
      callee: MemberExpression[385,396]
        object: Identifier[385,392] name="console"
        property: Identifier[393,396] name="log"
      arguments: Identifier[397,398] name="f"
  body[15]: FunctionDeclaration[401,461]
    id: Identifier[410,411] name="g"
    body: BlockStatement[414,461]
      body[0]: VariableDeclaration[417,427] kind="var"
        declarations: VariableDeclarator[421,426]
          id: Identifier[421,422] name="n"
          init: Literal[425,426] value=2 raw="2"
      body[1]: ForStatement[429,448]
        update: UpdateExpression[437,440] operator="--"
          argument: Identifier[437,438] name="n"
        body: BreakStatement[442,448]
      body[2]: ReturnStatement[450,459]
        argument: Identifier[457,458] name="n"
  body[16]: ExpressionStatement[462,479]
    expression: CallExpression[462,478]
      callee: MemberExpression[462,473]
        object: Identifier[462,469] name="console"
        property: Identifier[470,473] name="log"
      arguments: CallExpression[474,477]
        callee: Identifier[474,475] name="g"
```

## prints {"mode":"beautify"}: code

```
var a = 9, b = 0;
for (const a = 1; a < 3; ++b) break;
console.log(a, b);
var c = 0;
for (;;++c) {
  break;
}
console.log(c);
var d = 1;
for (;0; d++) d = 5;
console.log(d);
var e = 0;
for (var i = 0; ;e++) {
  if (i++ > 2) break;
}
console.log(e, i);
var f = 0;
L: for (;;f++) {
  if (f > 1) break L;
}
console.log(f);
function g() {
  var n = 2;
  for (;;n--) break;
  return n;
}
console.log(g());
```

## prints {"mode":"minify"}: code

```
var a=9,b=0;for(const a=1;a<3;++b)break;console.log(a,b);var c=0;for(;;++c){break}console.log(c);var d=1;for(;0;d++)d=5;console.log(d);var e=0;for(var i=0;;e++){if(i++>2)break}console.log(e,i);var f=0;L:for(;;f++){if(f>1)break L}console.log(f);function g(){var n=2;for(;;n--)break;return n}console.log(g());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(9,0),console.log(0),console.log(1);for(var e=0,i=0;!(i++>2);e++);console.log(e,i);for(var f=0;!(f>1);f++);console.log(f),console.log(2);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a=9,b=0;console.log(a,b);var c=0;console.log(c);var d=1;console.log(d);for(var e=0,i=0;!(i++>2);e++);console.log(e,i);for(var f=0;!(f>1);f++);console.log(f);function g(){return 2}console.log(g());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
console.log(9,0),console.log(0),console.log(1);for(var o=0,r=0;!(r++>2);o++);console.log(o,r);for(var a=0;!(a>1);a++);console.log(a),console.log(2);
```

## prints {"mode":"copy"}: code

```
// A loop leaving at once never runs its update, nor one testing false its body.
var a = 9, b = 0;
for (const a = 1; a < 3; ++b) break;
console.log(a, b);
var c = 0;
for (;;++c) {
	break;
}
console.log(c);
var d = 1;
for (; 0; d++) d = 5;
console.log(d);
var e = 0;
for (var i = 0; ; e++) {
	if (i++ > 2) break;
}
console.log(e, i);
var f = 0;
L: for (;; f++) {
	if (f > 1) break L;
}
console.log(f);
function g() {
	var n = 2;
	for (;; n--) break;
	return n;
}
console.log(g());

```
