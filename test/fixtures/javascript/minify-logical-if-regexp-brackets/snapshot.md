## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,33] )[33,34] {[35,36] name[38,41] .[41,42] name[42,46] ([46,47] name[47,53] ([53,54] name[54,59] )[59,60] )[60,61] ;[61,62] }[63,64] function[65,73] name[74,81] ([81,82] name[82,83] )[83,84] {[85,86] if[88,90] ([91,92] ([92,93] name[93,97] ([97,98] regexp[98,107|99,106]=/\),!x\)/ )[107,108] ,[108,109] !/~[110,111] name[111,112] )[112,113] )[113,114] name[115,119] ([119,120] string[120,129|121,128]="bracket" )[129,130] ;[130,131] }[132,133] function[134,142] name[143,150] ([150,151] name[151,152] )[152,153] {[154,155] if[157,159] ([160,161] ([161,162] name[162,166] ([166,167] regexp[167,170|168,169]=/x/ )[170,171] ,[171,172] !/~[173,174] name[174,175] )[175,176] )[176,177] name[178,182] ([182,183] string[183,192|184,191]="control" )[192,193] ;[193,194] }[195,196] function[197,205] name[206,211] ([211,212] name[212,213] )[213,214] {[215,216] if[218,220] ([221,222] name[222,223] )[223,224] return[225,231] ;[231,232] name[234,238] ([238,239] regexp[239,243|240,242]=/\(/ )[243,244] ;[244,245] name[247,251] ([251,252] string[252,259|253,258]="guard" )[259,260] ;[260,261] }[262,263] var[264,267] name[268,269] =[270,271] num[272,273] ;[273,274] function[275,283] name[284,291] ([291,292] name[292,293] )[293,294] {[295,296] if[298,300] ([301,302] name[302,303] )[303,304] return[305,311] ;[311,312] name[314,318] ([318,319] name[319,320] /[321,322] num[323,324] )[324,325] ;[325,326] name[328,332] ([332,333] string[333,342|334,341]="unicode" )[342,343] ;[343,344] }[345,346] name[347,354] ([354,355] false[355,360] )[360,361] ;[361,362] name[363,370] ([370,371] true[371,375] )[375,376] ;[376,377] name[378,385] ([385,386] false[386,391] )[391,392] ;[392,393] name[394,401] ([401,402] true[402,406] )[406,407] ;[407,408] name[409,414] ([414,415] num[415,416] )[416,417] ;[417,418] name[419,424] ([424,425] num[425,426] )[426,427] ;[427,428] name[429,436] ([436,437] num[437,438] )[438,439] ;[439,440] name[441,448] ([448,449] num[449,450] )[450,451] ;[451,452] name[453,460] .[460,461] name[461,464] ([464,465] name[465,468] .[468,469] name[469,473] ([473,474] )[474,475] )[475,476] ;[476,477] end=478
```

## parses: tree

```
Program[0,478] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,64]
    id: Identifier[23,27] name="note"
    params: Identifier[28,33] name="value"
    body: BlockStatement[35,64]
      body: ExpressionStatement[38,62]
        expression: CallExpression[38,61]
          callee: MemberExpression[38,46]
            object: Identifier[38,41] name="log"
            property: Identifier[42,46] name="push"
          arguments: CallExpression[47,60]
            callee: Identifier[47,53] name="String"
            arguments: Identifier[54,59] name="value"
  body[2]: FunctionDeclaration[65,133]
    id: Identifier[74,81] name="bracket"
    params: Identifier[82,83] name="b"
    body: BlockStatement[85,133]
      body: IfStatement[88,131]
        test: SequenceExpression[93,112]
          expressions[0]: CallExpression[93,108]
            callee: Identifier[93,97] name="note"
            arguments: Literal[98,107] raw="/\\),!x\\)/"
          expressions[1]: UnaryExpression[110,112] prefix operator="!"
            argument: Identifier[111,112] name="b"
        consequent: ExpressionStatement[115,131]
          expression: CallExpression[115,130]
            callee: Identifier[115,119] name="note"
            arguments: Literal[120,129] value="bracket" raw="\"bracket\""
  body[3]: FunctionDeclaration[134,196]
    id: Identifier[143,150] name="control"
    params: Identifier[151,152] name="b"
    body: BlockStatement[154,196]
      body: IfStatement[157,194]
        test: SequenceExpression[162,175]
          expressions[0]: CallExpression[162,171]
            callee: Identifier[162,166] name="note"
            arguments: Literal[167,170] raw="/x/"
          expressions[1]: UnaryExpression[173,175] prefix operator="!"
            argument: Identifier[174,175] name="b"
        consequent: ExpressionStatement[178,194]
          expression: CallExpression[178,193]
            callee: Identifier[178,182] name="note"
            arguments: Literal[183,192] value="control" raw="\"control\""
  body[4]: FunctionDeclaration[197,263]
    id: Identifier[206,211] name="guard"
    params: Identifier[212,213] name="t"
    body: BlockStatement[215,263]
      body[0]: IfStatement[218,232]
        test: Identifier[222,223] name="t"
        consequent: ReturnStatement[225,232]
      body[1]: ExpressionStatement[234,245]
        expression: CallExpression[234,244]
          callee: Identifier[234,238] name="note"
          arguments: Literal[239,243] raw="/\\(/"
      body[2]: ExpressionStatement[247,261]
        expression: CallExpression[247,260]
          callee: Identifier[247,251] name="note"
          arguments: Literal[252,259] value="guard" raw="\"guard\""
  body[5]: VariableDeclaration[264,274] kind="var"
    declarations: VariableDeclarator[268,273]
      id: Identifier[268,269] name="α"
      init: Literal[272,273] value=4 raw="4"
  body[6]: FunctionDeclaration[275,346]
    id: Identifier[284,291] name="unicode"
    params: Identifier[292,293] name="t"
    body: BlockStatement[295,346]
      body[0]: IfStatement[298,312]
        test: Identifier[302,303] name="t"
        consequent: ReturnStatement[305,312]
      body[1]: ExpressionStatement[314,326]
        expression: CallExpression[314,325]
          callee: Identifier[314,318] name="note"
          arguments: BinaryExpression[319,324] operator="/"
            left: Identifier[319,320] name="α"
            right: Literal[323,324] value=2 raw="2"
      body[2]: ExpressionStatement[328,344]
        expression: CallExpression[328,343]
          callee: Identifier[328,332] name="note"
          arguments: Literal[333,342] value="unicode" raw="\"unicode\""
  body[7]: ExpressionStatement[347,362]
    expression: CallExpression[347,361]
      callee: Identifier[347,354] name="bracket"
      arguments: Literal[355,360] value=false raw="false"
  body[8]: ExpressionStatement[363,377]
    expression: CallExpression[363,376]
      callee: Identifier[363,370] name="bracket"
      arguments: Literal[371,375] value=true raw="true"
  body[9]: ExpressionStatement[378,393]
    expression: CallExpression[378,392]
      callee: Identifier[378,385] name="control"
      arguments: Literal[386,391] value=false raw="false"
  body[10]: ExpressionStatement[394,408]
    expression: CallExpression[394,407]
      callee: Identifier[394,401] name="control"
      arguments: Literal[402,406] value=true raw="true"
  body[11]: ExpressionStatement[409,418]
    expression: CallExpression[409,417]
      callee: Identifier[409,414] name="guard"
      arguments: Literal[415,416] value=0 raw="0"
  body[12]: ExpressionStatement[419,428]
    expression: CallExpression[419,427]
      callee: Identifier[419,424] name="guard"
      arguments: Literal[425,426] value=1 raw="1"
  body[13]: ExpressionStatement[429,440]
    expression: CallExpression[429,439]
      callee: Identifier[429,436] name="unicode"
      arguments: Literal[437,438] value=0 raw="0"
  body[14]: ExpressionStatement[441,452]
    expression: CallExpression[441,451]
      callee: Identifier[441,448] name="unicode"
      arguments: Literal[449,450] value=1 raw="1"
  body[15]: ExpressionStatement[453,477]
    expression: CallExpression[453,476]
      callee: MemberExpression[453,464]
        object: Identifier[453,460] name="console"
        property: Identifier[461,464] name="log"
      arguments: CallExpression[465,475]
        callee: MemberExpression[465,473]
          object: Identifier[465,468] name="log"
          property: Identifier[469,473] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function note(value) {
  log.push(String(value));
}
function bracket(b) {
  if (note(/\),!x\)/), !b) note("bracket");
}
function control(b) {
  if (note(/x/), !b) note("control");
}
function guard(t) {
  if (t) return;
  note(/\(/);
  note("guard");
}
var α = 4;
function unicode(t) {
  if (t) return;
  note(α / 2);
  note("unicode");
}
bracket(false);
bracket(true);
control(false);
control(true);
guard(0);
guard(1);
unicode(0);
unicode(1);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function note(value){log.push(String(value))}function bracket(b){if(note(/\),!x\)/),!b)note("bracket")}function control(b){if(note(/x/),!b)note("control")}function guard(t){if(t)return;note(/\(/);note("guard")}var α=4;function unicode(t){if(t)return;note(α/2);note("unicode")}bracket(false);bracket(true);control(false);control(true);guard(0);guard(1);unicode(0);unicode(1);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function note(value){log.push(String(value))}function bracket(b){note(/\),!x\)/),b||note("bracket")}function control(b){note(/x/),b||note("control")}function guard(t){t||(note(/\(/),note("guard"))}var α=4;function unicode(t){if(!t)note(α/2),note("unicode")}bracket(!1),bracket(!0),control(!1),control(!0),guard(0),guard(1),unicode(0),unicode(1),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function note(value){log.push(String(value))}function bracket(b){note(/\),!x\)/),b||note(`bracket`)}function control(b){note(/x/),b||note(`control`)}function guard(t){t||(note(/\(/),note(`guard`))}var α=4;function unicode(t){if(!t)note(α/2),note(`unicode`)}bracket(!1),bracket(!0),control(!1),control(!0),guard(0),guard(1),unicode(0),unicode(1),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function note(value) {
	log.push(String(value));
}
function bracket(b) {
	if ((note(/\),!x\)/), !b)) note("bracket");
}
function control(b) {
	if ((note(/x/), !b)) note("control");
}
function guard(t) {
	if (t) return;
	note(/\(/);
	note("guard");
}
var α = 4;
function unicode(t) {
	if (t) return;
	note(α / 2);
	note("unicode");
}
bracket(false);
bracket(true);
control(false);
control(true);
guard(0);
guard(1);
unicode(0);
unicode(1);
console.log(log.join());

```
