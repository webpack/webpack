## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,32] )[32,33] {[34,35] name[37,40] .[40,41] name[41,45] ([45,46] name[46,50] )[50,51] ;[51,52] }[53,54] function[55,63] name[64,68] ([68,69] name[69,70] ,[70,71] name[72,73] )[73,74] {[75,76] if[78,80] ([81,82] !/~[82,83] name[83,84] &&[85,87] !/~[88,89] name[89,90] )[90,91] name[92,96] ([96,97] string[97,106|98,105]="neither" )[106,107] ;[107,108] }[109,110] function[111,119] name[120,126] ([126,127] name[127,128] ,[128,129] name[130,131] )[131,132] {[133,134] if[136,138] ([139,140] !/~[140,141] name[141,142] ||[143,145] !/~[146,147] name[147,148] )[148,149] name[150,154] ([154,155] string[155,165|156,164]="not both" )[165,166] ;[166,167] }[168,169] function[170,178] name[179,182] ([182,183] name[183,184] ,[184,185] name[186,187] )[187,188] {[189,190] if[192,194] ([195,196] !/~[196,197] ([197,198] name[198,199] +/-[200,201] name[202,203] )[203,204] )[204,205] name[206,210] ([210,211] string[211,217|212,216]="zero" )[217,218] ;[218,219] }[220,221] function[222,230] name[231,238] ([238,239] name[239,240] ,[240,241] name[242,243] )[243,244] {[245,246] if[248,250] ([251,252] !/~[252,253] ([253,254] name[254,255] ??[256,258] name[259,260] )[260,261] )[261,262] name[263,267] ([267,268] string[268,277|269,276]="nullish" )[277,278] ;[278,279] }[280,281] name[282,286] ([286,287] num[287,288] ,[288,289] num[290,291] )[291,292] ;[292,293] name[294,298] ([298,299] num[299,300] ,[300,301] num[302,303] )[303,304] ;[304,305] name[306,312] ([312,313] num[313,314] ,[314,315] num[316,317] )[317,318] ;[318,319] name[320,326] ([326,327] num[327,328] ,[328,329] num[330,331] )[331,332] ;[332,333] name[334,337] ([337,338] num[338,339] ,[339,340] +/-[341,342] num[342,343] )[343,344] ;[344,345] name[346,349] ([349,350] num[350,351] ,[351,352] num[353,354] )[354,355] ;[355,356] name[357,364] ([364,365] null[365,369] ,[369,370] num[371,372] )[372,373] ;[373,374] name[375,382] .[382,383] name[383,386] ([386,387] name[387,390] .[390,391] name[391,395] ([395,396] )[396,397] )[397,398] ;[398,399] end=400
```

## parses: tree

```
Program[0,400] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,54]
    id: Identifier[23,27] name="note"
    params: Identifier[28,32] name="name"
    body: BlockStatement[34,54]
      body: ExpressionStatement[37,52]
        expression: CallExpression[37,51]
          callee: MemberExpression[37,45]
            object: Identifier[37,40] name="log"
            property: Identifier[41,45] name="push"
          arguments: Identifier[46,50] name="name"
  body[2]: FunctionDeclaration[55,110]
    id: Identifier[64,68] name="both"
    params[0]: Identifier[69,70] name="a"
    params[1]: Identifier[72,73] name="b"
    body: BlockStatement[75,110]
      body: IfStatement[78,108]
        test: LogicalExpression[82,90] operator="&&"
          left: UnaryExpression[82,84] prefix operator="!"
            argument: Identifier[83,84] name="a"
          right: UnaryExpression[88,90] prefix operator="!"
            argument: Identifier[89,90] name="b"
        consequent: ExpressionStatement[92,108]
          expression: CallExpression[92,107]
            callee: Identifier[92,96] name="note"
            arguments: Literal[97,106] value="neither" raw="\"neither\""
  body[3]: FunctionDeclaration[111,169]
    id: Identifier[120,126] name="either"
    params[0]: Identifier[127,128] name="a"
    params[1]: Identifier[130,131] name="b"
    body: BlockStatement[133,169]
      body: IfStatement[136,167]
        test: LogicalExpression[140,148] operator="||"
          left: UnaryExpression[140,142] prefix operator="!"
            argument: Identifier[141,142] name="a"
          right: UnaryExpression[146,148] prefix operator="!"
            argument: Identifier[147,148] name="b"
        consequent: ExpressionStatement[150,167]
          expression: CallExpression[150,166]
            callee: Identifier[150,154] name="note"
            arguments: Literal[155,165] value="not both" raw="\"not both\""
  body[4]: FunctionDeclaration[170,221]
    id: Identifier[179,182] name="sum"
    params[0]: Identifier[183,184] name="a"
    params[1]: Identifier[186,187] name="b"
    body: BlockStatement[189,221]
      body: IfStatement[192,219]
        test: UnaryExpression[196,204] prefix operator="!"
          argument: BinaryExpression[198,203] operator="+"
            left: Identifier[198,199] name="a"
            right: Identifier[202,203] name="b"
        consequent: ExpressionStatement[206,219]
          expression: CallExpression[206,218]
            callee: Identifier[206,210] name="note"
            arguments: Literal[211,217] value="zero" raw="\"zero\""
  body[5]: FunctionDeclaration[222,281]
    id: Identifier[231,238] name="nullish"
    params[0]: Identifier[239,240] name="a"
    params[1]: Identifier[242,243] name="b"
    body: BlockStatement[245,281]
      body: IfStatement[248,279]
        test: UnaryExpression[252,261] prefix operator="!"
          argument: LogicalExpression[254,260] operator="??"
            left: Identifier[254,255] name="a"
            right: Identifier[259,260] name="b"
        consequent: ExpressionStatement[263,279]
          expression: CallExpression[263,278]
            callee: Identifier[263,267] name="note"
            arguments: Literal[268,277] value="nullish" raw="\"nullish\""
  body[6]: ExpressionStatement[282,293]
    expression: CallExpression[282,292]
      callee: Identifier[282,286] name="both"
      arguments[0]: Literal[287,288] value=0 raw="0"
      arguments[1]: Literal[290,291] value=0 raw="0"
  body[7]: ExpressionStatement[294,305]
    expression: CallExpression[294,304]
      callee: Identifier[294,298] name="both"
      arguments[0]: Literal[299,300] value=1 raw="1"
      arguments[1]: Literal[302,303] value=0 raw="0"
  body[8]: ExpressionStatement[306,319]
    expression: CallExpression[306,318]
      callee: Identifier[306,312] name="either"
      arguments[0]: Literal[313,314] value=1 raw="1"
      arguments[1]: Literal[316,317] value=1 raw="1"
  body[9]: ExpressionStatement[320,333]
    expression: CallExpression[320,332]
      callee: Identifier[320,326] name="either"
      arguments[0]: Literal[327,328] value=1 raw="1"
      arguments[1]: Literal[330,331] value=0 raw="0"
  body[10]: ExpressionStatement[334,345]
    expression: CallExpression[334,344]
      callee: Identifier[334,337] name="sum"
      arguments[0]: Literal[338,339] value=1 raw="1"
      arguments[1]: UnaryExpression[341,343] prefix operator="-"
        argument: Literal[342,343] value=1 raw="1"
  body[11]: ExpressionStatement[346,356]
    expression: CallExpression[346,355]
      callee: Identifier[346,349] name="sum"
      arguments[0]: Literal[350,351] value=1 raw="1"
      arguments[1]: Literal[353,354] value=1 raw="1"
  body[12]: ExpressionStatement[357,374]
    expression: CallExpression[357,373]
      callee: Identifier[357,364] name="nullish"
      arguments[0]: Literal[365,369] raw="null"
      arguments[1]: Literal[371,372] value=0 raw="0"
  body[13]: ExpressionStatement[375,399]
    expression: CallExpression[375,398]
      callee: MemberExpression[375,386]
        object: Identifier[375,382] name="console"
        property: Identifier[383,386] name="log"
      arguments: CallExpression[387,397]
        callee: MemberExpression[387,395]
          object: Identifier[387,390] name="log"
          property: Identifier[391,395] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function note(name) {
  log.push(name);
}
function both(a, b) {
  if (!a && !b) note("neither");
}
function either(a, b) {
  if (!a || !b) note("not both");
}
function sum(a, b) {
  if (!(a + b)) note("zero");
}
function nullish(a, b) {
  if (!(a ?? b)) note("nullish");
}
both(0, 0);
both(1, 0);
either(1, 1);
either(1, 0);
sum(1, -1);
sum(1, 1);
nullish(null, 0);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function note(name){log.push(name)}function both(a,b){if(!a&&!b)note("neither")}function either(a,b){if(!a||!b)note("not both")}function sum(a,b){if(!(a+b))note("zero")}function nullish(a,b){if(!(a??b))note("nullish")}both(0,0);both(1,0);either(1,1);either(1,0);sum(1,-1);sum(1,1);nullish(null,0);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function note(name){log.push(name)}function both(a,b){a||b||note("neither")}function either(a,b){a&&b||note("not both")}function sum(a,b){a+b||note("zero")}function nullish(a,b){!(a??b)&&note("nullish")}both(0,0),both(1,0),either(1,1),either(1,0),sum(1,-1),sum(1,1),nullish(null,0),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function note(name){log.push(name)}function both(a,b){a||b||note(`neither`)}function either(a,b){a&&b||note(`not both`)}function sum(a,b){a+b||note(`zero`)}function nullish(a,b){!(a??b)&&note(`nullish`)}both(0,0),both(1,0),either(1,1),either(1,0),sum(1,-1),sum(1,1),nullish(null,0),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function note(name) {
	log.push(name);
}
function both(a, b) {
	if (!a && !b) note("neither");
}
function either(a, b) {
	if (!a || !b) note("not both");
}
function sum(a, b) {
	if (!(a + b)) note("zero");
}
function nullish(a, b) {
	if (!(a ?? b)) note("nullish");
}
both(0, 0);
both(1, 0);
either(1, 1);
either(1, 0);
sum(1, -1);
sum(1, 1);
nullish(null, 0);
console.log(log.join());

```
