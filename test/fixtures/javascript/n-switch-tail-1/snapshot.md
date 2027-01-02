## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[28,29] name[30,33] .[33,34] name[34,38] ([38,39] name[39,40] )[40,41] ;[41,42] return[43,49] name[50,51] ;[51,52] }[53,54] comment[55,120|57,120|55,57]// function[121,129] name[130,131] ([131,132] name[132,133] )[133,134] {[135,136] switch[137,143] ([144,145] name[145,146] )[146,147] {[148,149] case[150,154] num[155,156] :[156,157] return[158,164] ;[164,165] }[166,167] }[168,169] function[170,178] name[179,180] ([180,181] name[181,182] )[182,183] {[184,185] switch[186,192] ([193,194] name[194,195] )[195,196] {[197,198] case[199,203] num[204,205] :[205,206] name[207,208] ([208,209] num[209,210] )[210,211] ;[211,212] return[213,219] ;[219,220] case[221,225] num[226,227] :[227,228] name[229,230] ([230,231] num[231,232] )[232,233] ;[233,234] return[235,241] ;[241,242] }[243,244] }[245,246] function[247,255] name[256,257] ([257,258] name[258,259] )[259,260] {[261,262] switch[263,269] ([270,271] name[271,272] )[272,273] {[274,275] case[276,280] num[281,282] :[282,283] {[284,285] name[286,287] ([287,288] num[288,289] )[289,290] ;[290,291] return[292,298] ;[298,299] }[300,301] }[302,303] }[304,305] function[306,314] name[315,316] ([316,317] name[317,318] )[318,319] {[320,321] for[322,325] ([326,327] var[327,330] name[331,332] =[333,334] num[335,336] ;[336,337] name[338,339] </>/<=/>=[340,341] num[342,343] ;[343,344] name[345,346] ++/--[346,348] )[348,349] {[350,351] switch[352,358] ([359,360] name[360,361] )[361,362] {[363,364] case[365,369] num[370,371] :[371,372] name[373,374] ([374,375] num[375,376] )[376,377] ;[377,378] continue[379,387] ;[387,388] }[389,390] }[391,392] }[393,394] comment[395,460|397,460|395,397]// function[461,469] name[470,471] ([471,472] name[472,473] )[473,474] {[475,476] switch[477,483] ([484,485] name[485,486] )[486,487] {[488,489] case[490,494] num[495,496] :[496,497] {[498,499] for[500,503] ([504,505] var[505,508] name[509,510] name[511,513] [[514,515] num[515,516] ][516,517] )[517,518] {[519,520] name[521,522] ([522,523] name[523,524] )[524,525] ;[525,526] break[527,532] ;[532,533] }[534,535] }[536,537] }[538,539] }[540,541] name[542,543] ([543,544] num[544,545] )[545,546] ;[546,547] name[548,549] ([549,550] num[550,551] )[551,552] ;[552,553] name[554,555] ([555,556] num[556,557] )[557,558] ;[558,559] name[560,561] ([561,562] num[562,563] )[563,564] ;[564,565] name[566,567] ([567,568] num[568,569] )[569,570] ;[570,571] name[572,573] ([573,574] num[574,575] )[575,576] ;[576,577] name[578,585] .[585,586] name[586,589] ([589,590] name[590,593] .[593,594] name[594,598] ([598,599] )[599,600] )[600,601] ;[601,602] end=603
```

## parses: tree

```
Program[0,603] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,54]
    id: Identifier[23,24] name="f"
    params: Identifier[25,26] name="v"
    body: BlockStatement[28,54]
      body[0]: ExpressionStatement[30,42]
        expression: CallExpression[30,41]
          callee: MemberExpression[30,38]
            object: Identifier[30,33] name="log"
            property: Identifier[34,38] name="push"
          arguments: Identifier[39,40] name="v"
      body[1]: ReturnStatement[43,52]
        argument: Identifier[50,51] name="v"
  body[2]: FunctionDeclaration[121,169]
    id: Identifier[130,131] name="a"
    params: Identifier[132,133] name="x"
    body: BlockStatement[135,169]
      body: SwitchStatement[137,167]
        discriminant: Identifier[145,146] name="x"
        cases: SwitchCase[150,165]
          test: Literal[155,156] value=1 raw="1"
          consequent: ReturnStatement[158,165]
  body[3]: FunctionDeclaration[170,246]
    id: Identifier[179,180] name="b"
    params: Identifier[181,182] name="x"
    body: BlockStatement[184,246]
      body: SwitchStatement[186,244]
        discriminant: Identifier[194,195] name="x"
        cases[0]: SwitchCase[199,220]
          test: Literal[204,205] value=1 raw="1"
          consequent[0]: ExpressionStatement[207,212]
            expression: CallExpression[207,211]
              callee: Identifier[207,208] name="f"
              arguments: Literal[209,210] value=1 raw="1"
          consequent[1]: ReturnStatement[213,220]
        cases[1]: SwitchCase[221,242]
          test: Literal[226,227] value=2 raw="2"
          consequent[0]: ExpressionStatement[229,234]
            expression: CallExpression[229,233]
              callee: Identifier[229,230] name="f"
              arguments: Literal[231,232] value=2 raw="2"
          consequent[1]: ReturnStatement[235,242]
  body[4]: FunctionDeclaration[247,305]
    id: Identifier[256,257] name="c"
    params: Identifier[258,259] name="x"
    body: BlockStatement[261,305]
      body: SwitchStatement[263,303]
        discriminant: Identifier[271,272] name="x"
        cases: SwitchCase[276,301]
          test: Literal[281,282] value=1 raw="1"
          consequent: BlockStatement[284,301]
            body[0]: ExpressionStatement[286,291]
              expression: CallExpression[286,290]
                callee: Identifier[286,287] name="f"
                arguments: Literal[288,289] value=3 raw="3"
            body[1]: ReturnStatement[292,299]
  body[5]: FunctionDeclaration[306,394]
    id: Identifier[315,316] name="d"
    params: Identifier[317,318] name="x"
    body: BlockStatement[320,394]
      body: ForStatement[322,392]
        init: VariableDeclaration[327,336] kind="var"
          declarations: VariableDeclarator[331,336]
            id: Identifier[331,332] name="i"
            init: Literal[335,336] value=0 raw="0"
        test: BinaryExpression[338,343] operator="<"
          left: Identifier[338,339] name="i"
          right: Literal[342,343] value=2 raw="2"
        update: UpdateExpression[345,348] operator="++"
          argument: Identifier[345,346] name="i"
        body: BlockStatement[350,392]
          body: SwitchStatement[352,390]
            discriminant: Identifier[360,361] name="x"
            cases: SwitchCase[365,388]
              test: Literal[370,371] value=1 raw="1"
              consequent[0]: ExpressionStatement[373,378]
                expression: CallExpression[373,377]
                  callee: Identifier[373,374] name="f"
                  arguments: Literal[375,376] value=4 raw="4"
              consequent[1]: ContinueStatement[379,388]
  body[6]: FunctionDeclaration[461,541]
    id: Identifier[470,471] name="e"
    params: Identifier[472,473] name="x"
    body: BlockStatement[475,541]
      body: SwitchStatement[477,539]
        discriminant: Identifier[485,486] name="x"
        cases: SwitchCase[490,537]
          test: Literal[495,496] value=3 raw="3"
          consequent: BlockStatement[498,537]
            body: ForOfStatement[500,535]
              left: VariableDeclaration[505,510] kind="var"
                declarations: VariableDeclarator[509,510]
                  id: Identifier[509,510] name="y"
              right: ArrayExpression[514,517]
                elements: Literal[515,516] value=5 raw="5"
              body: BlockStatement[519,535]
                body[0]: ExpressionStatement[521,526]
                  expression: CallExpression[521,525]
                    callee: Identifier[521,522] name="f"
                    arguments: Identifier[523,524] name="y"
                body[1]: BreakStatement[527,533]
  body[7]: ExpressionStatement[542,547]
    expression: CallExpression[542,546]
      callee: Identifier[542,543] name="a"
      arguments: Literal[544,545] value=1 raw="1"
  body[8]: ExpressionStatement[548,553]
    expression: CallExpression[548,552]
      callee: Identifier[548,549] name="b"
      arguments: Literal[550,551] value=1 raw="1"
  body[9]: ExpressionStatement[554,559]
    expression: CallExpression[554,558]
      callee: Identifier[554,555] name="b"
      arguments: Literal[556,557] value=2 raw="2"
  body[10]: ExpressionStatement[560,565]
    expression: CallExpression[560,564]
      callee: Identifier[560,561] name="c"
      arguments: Literal[562,563] value=1 raw="1"
  body[11]: ExpressionStatement[566,571]
    expression: CallExpression[566,570]
      callee: Identifier[566,567] name="d"
      arguments: Literal[568,569] value=1 raw="1"
  body[12]: ExpressionStatement[572,577]
    expression: CallExpression[572,576]
      callee: Identifier[572,573] name="e"
      arguments: Literal[574,575] value=3 raw="3"
  body[13]: ExpressionStatement[578,602]
    expression: CallExpression[578,601]
      callee: MemberExpression[578,589]
        object: Identifier[578,585] name="console"
        property: Identifier[586,589] name="log"
      arguments: CallExpression[590,600]
        callee: MemberExpression[590,598]
          object: Identifier[590,593] name="log"
          property: Identifier[594,598] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function f(v) {
  log.push(v);
  return v;
}
function a(x) {
  switch (x) {
    case 1:
      return;
  }
}
function b(x) {
  switch (x) {
    case 1:
      f(1);
      return;
    case 2:
      f(2);
      return;
  }
}
function c(x) {
  switch (x) {
    case 1: {
      f(3);
      return;
    }
  }
}
function d(x) {
  for (var i = 0; i < 2; i++) {
    switch (x) {
      case 1:
        f(4);
        continue;
    }
  }
}
function e(x) {
  switch (x) {
    case 3: {
      for (var y of [5]) {
        f(y);
        break;
      }
    }
  }
}
a(1);
b(1);
b(2);
c(1);
d(1);
e(3);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function f(v){log.push(v);return v}function a(x){switch(x){case 1:return}}function b(x){switch(x){case 1:f(1);return;case 2:f(2);return}}function c(x){switch(x){case 1:{f(3);return}}}function d(x){for(var i=0;i<2;i++){switch(x){case 1:f(4);continue}}}function e(x){switch(x){case 3:{for(var y of[5]){f(y);break}}}}a(1);b(1);b(2);c(1);d(1);e(3);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function f(v){return log.push(v),v}function a(x){}function b(x){switch(x){case 1:f(1);return;case 2:f(2)}}function c(x){x===1&&f(3)}function d(x){for(var i=0;i<2;i++)x===1&&f(4)}function e(x){if(x===3)for(var y of[5]){f(y);break}}a(1);b(1);b(2);c(1);d(1);e(3);console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function f(v) { log.push(v); return v; }
// The last case of a `switch` ending a function falls out of it.
function a(x) { switch (x) { case 1: return; } }
function b(x) { switch (x) { case 1: f(1); return; case 2: f(2); return; } }
function c(x) { switch (x) { case 1: { f(3); return; } } }
function d(x) { for (var i = 0; i < 2; i++) { switch (x) { case 1: f(4); continue; } } }
// A case's block of one statement prints bare as an `if`'s body.
function e(x) { switch (x) { case 3: { for (var y of [5]) { f(y); break; } } } }
a(1); b(1); b(2); c(1); d(1); e(3);
console.log(log.join());

```
