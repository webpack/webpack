## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[28,29] name[30,33] .[33,34] name[34,38] ([38,39] name[39,40] )[40,41] ;[41,42] }[43,44] comment[45,121|47,121|45,47]// function[122,130] name[131,132] ([132,133] name[133,134] )[134,135] {[136,137] switch[138,144] ([145,146] num[146,147] )[147,148] {[149,150] case[151,155] name[156,157] :[157,158] name[159,160] ([160,161] string[161,164|162,163]="t" )[164,165] ;[165,166] break[167,172] ;[172,173] case[174,178] num[179,180] :[180,181] name[182,183] ([183,184] string[184,189|185,188]="one" )[189,190] ;[190,191] }[192,193] }[194,195] function[196,204] name[205,206] ([206,207] name[207,208] )[208,209] {[210,211] switch[212,218] ([219,220] num[220,221] )[221,222] {[223,224] case[225,229] name[230,231] :[231,232] name[233,234] ([234,235] string[235,238|236,237]="t" )[238,239] ;[239,240] case[241,245] num[246,247] :[247,248] name[249,250] ([250,251] string[251,256|252,255]="one" )[256,257] ;[257,258] }[259,260] }[261,262] comment[263,350|265,350|263,265]// function[351,359] name[360,361] ([361,362] name[362,363] ,[363,364] name[365,366] )[366,367] {[368,369] switch[370,376] ([377,378] true[378,382] )[382,383] {[384,385] case[386,390] name[391,392] :[392,393] name[394,395] ([395,396] string[396,399|397,398]="u" )[399,400] ;[400,401] break[402,407] ;[407,408] case[409,413] name[414,415] :[415,416] default[417,424] :[424,425] name[426,427] ([427,428] string[428,431|429,430]="d" )[431,432] ;[432,433] }[434,435] }[436,437] comment[438,484|440,484|438,440]// function[485,493] name[494,495] ([495,496] name[496,497] ,[497,498] name[499,500] )[500,501] {[502,503] switch[504,510] ([511,512] name[512,513] )[513,514] {[515,516] case[517,521] name[522,523] :[523,524] default[525,532] :[532,533] name[534,535] ([535,536] string[536,539|537,538]="e" )[539,540] ;[540,541] break[542,547] ;[547,548] case[549,553] num[554,555] :[555,556] name[557,558] ([558,559] string[559,562|560,561]="1" )[562,563] ;[563,564] }[565,566] }[567,568] name[569,570] ([570,571] num[571,572] )[572,573] ;[573,574] name[575,576] ([576,577] num[577,578] )[578,579] ;[579,580] name[581,582] ([582,583] num[583,584] )[584,585] ;[585,586] name[587,588] ([588,589] num[589,590] )[590,591] ;[591,592] name[593,594] ([594,595] true[595,599] ,[599,600] false[601,606] )[606,607] ;[607,608] name[609,610] ([610,611] false[611,616] ,[616,617] true[618,622] )[622,623] ;[623,624] name[625,626] ([626,627] num[627,628] ,[628,629] num[630,631] )[631,632] ;[632,633] name[634,635] ([635,636] num[636,637] ,[637,638] num[639,640] )[640,641] ;[641,642] name[643,650] .[650,651] name[651,654] ([654,655] name[655,658] .[658,659] name[659,663] ([663,664] )[664,665] )[665,666] ;[666,667] end=668
```

## parses: tree

```
Program[0,668] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,44]
    id: Identifier[23,24] name="f"
    params: Identifier[25,26] name="v"
    body: BlockStatement[28,44]
      body: ExpressionStatement[30,42]
        expression: CallExpression[30,41]
          callee: MemberExpression[30,38]
            object: Identifier[30,33] name="log"
            property: Identifier[34,38] name="push"
          arguments: Identifier[39,40] name="v"
  body[2]: FunctionDeclaration[122,195]
    id: Identifier[131,132] name="a"
    params: Identifier[133,134] name="t"
    body: BlockStatement[136,195]
      body: SwitchStatement[138,193]
        discriminant: Literal[146,147] value=1 raw="1"
        cases[0]: SwitchCase[151,173]
          test: Identifier[156,157] name="t"
          consequent[0]: ExpressionStatement[159,166]
            expression: CallExpression[159,165]
              callee: Identifier[159,160] name="f"
              arguments: Literal[161,164] value="t" raw="\"t\""
          consequent[1]: BreakStatement[167,173]
        cases[1]: SwitchCase[174,191]
          test: Literal[179,180] value=1 raw="1"
          consequent: ExpressionStatement[182,191]
            expression: CallExpression[182,190]
              callee: Identifier[182,183] name="f"
              arguments: Literal[184,189] value="one" raw="\"one\""
  body[3]: FunctionDeclaration[196,262]
    id: Identifier[205,206] name="b"
    params: Identifier[207,208] name="t"
    body: BlockStatement[210,262]
      body: SwitchStatement[212,260]
        discriminant: Literal[220,221] value=1 raw="1"
        cases[0]: SwitchCase[225,240]
          test: Identifier[230,231] name="t"
          consequent: ExpressionStatement[233,240]
            expression: CallExpression[233,239]
              callee: Identifier[233,234] name="f"
              arguments: Literal[235,238] value="t" raw="\"t\""
        cases[1]: SwitchCase[241,258]
          test: Literal[246,247] value=1 raw="1"
          consequent: ExpressionStatement[249,258]
            expression: CallExpression[249,257]
              callee: Identifier[249,250] name="f"
              arguments: Literal[251,256] value="one" raw="\"one\""
  body[4]: FunctionDeclaration[351,437]
    id: Identifier[360,361] name="c"
    params[0]: Identifier[362,363] name="t"
    params[1]: Identifier[365,366] name="u"
    body: BlockStatement[368,437]
      body: SwitchStatement[370,435]
        discriminant: Literal[378,382] value=true raw="true"
        cases[0]: SwitchCase[386,408]
          test: Identifier[391,392] name="u"
          consequent[0]: ExpressionStatement[394,401]
            expression: CallExpression[394,400]
              callee: Identifier[394,395] name="f"
              arguments: Literal[396,399] value="u" raw="\"u\""
          consequent[1]: BreakStatement[402,408]
        cases[1]: SwitchCase[409,416]
          test: Identifier[414,415] name="t"
        cases[2]: SwitchCase[417,433]
          consequent: ExpressionStatement[426,433]
            expression: CallExpression[426,432]
              callee: Identifier[426,427] name="f"
              arguments: Literal[428,431] value="d" raw="\"d\""
  body[5]: FunctionDeclaration[485,568]
    id: Identifier[494,495] name="d"
    params[0]: Identifier[496,497] name="t"
    params[1]: Identifier[499,500] name="u"
    body: BlockStatement[502,568]
      body: SwitchStatement[504,566]
        discriminant: Identifier[512,513] name="u"
        cases[0]: SwitchCase[517,524]
          test: Identifier[522,523] name="t"
        cases[1]: SwitchCase[525,548]
          consequent[0]: ExpressionStatement[534,541]
            expression: CallExpression[534,540]
              callee: Identifier[534,535] name="f"
              arguments: Literal[536,539] value="e" raw="\"e\""
          consequent[1]: BreakStatement[542,548]
        cases[2]: SwitchCase[549,564]
          test: Literal[554,555] value=1 raw="1"
          consequent: ExpressionStatement[557,564]
            expression: CallExpression[557,563]
              callee: Identifier[557,558] name="f"
              arguments: Literal[559,562] value="1" raw="\"1\""
  body[6]: ExpressionStatement[569,574]
    expression: CallExpression[569,573]
      callee: Identifier[569,570] name="a"
      arguments: Literal[571,572] value=1 raw="1"
  body[7]: ExpressionStatement[575,580]
    expression: CallExpression[575,579]
      callee: Identifier[575,576] name="a"
      arguments: Literal[577,578] value=2 raw="2"
  body[8]: ExpressionStatement[581,586]
    expression: CallExpression[581,585]
      callee: Identifier[581,582] name="b"
      arguments: Literal[583,584] value=1 raw="1"
  body[9]: ExpressionStatement[587,592]
    expression: CallExpression[587,591]
      callee: Identifier[587,588] name="b"
      arguments: Literal[589,590] value=2 raw="2"
  body[10]: ExpressionStatement[593,608]
    expression: CallExpression[593,607]
      callee: Identifier[593,594] name="c"
      arguments[0]: Literal[595,599] value=true raw="true"
      arguments[1]: Literal[601,606] value=false raw="false"
  body[11]: ExpressionStatement[609,624]
    expression: CallExpression[609,623]
      callee: Identifier[609,610] name="c"
      arguments[0]: Literal[611,616] value=false raw="false"
      arguments[1]: Literal[618,622] value=true raw="true"
  body[12]: ExpressionStatement[625,633]
    expression: CallExpression[625,632]
      callee: Identifier[625,626] name="d"
      arguments[0]: Literal[627,628] value=1 raw="1"
      arguments[1]: Literal[630,631] value=1 raw="1"
  body[13]: ExpressionStatement[634,642]
    expression: CallExpression[634,641]
      callee: Identifier[634,635] name="d"
      arguments[0]: Literal[636,637] value=2 raw="2"
      arguments[1]: Literal[639,640] value=1 raw="1"
  body[14]: ExpressionStatement[643,667]
    expression: CallExpression[643,666]
      callee: MemberExpression[643,654]
        object: Identifier[643,650] name="console"
        property: Identifier[651,654] name="log"
      arguments: CallExpression[655,665]
        callee: MemberExpression[655,663]
          object: Identifier[655,658] name="log"
          property: Identifier[659,663] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function f(v) {
  log.push(v);
}
function a(t) {
  switch (1) {
    case t:
      f("t");
      break;
    case 1:
      f("one");
  }
}
function b(t) {
  switch (1) {
    case t:
      f("t");
    case 1:
      f("one");
  }
}
function c(t, u) {
  switch (true) {
    case u:
      f("u");
      break;
    case t:
    default:
      f("d");
  }
}
function d(t, u) {
  switch (u) {
    case t:
    default:
      f("e");
      break;
    case 1:
      f("1");
  }
}
a(1);
a(2);
b(1);
b(2);
c(true, false);
c(false, true);
d(1, 1);
d(2, 1);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function f(v){log.push(v)}function a(t){switch(1){case t:f("t");break;case 1:f("one")}}function b(t){switch(1){case t:f("t");case 1:f("one")}}function c(t,u){switch(true){case u:f("u");break;case t:default:f("d")}}function d(t,u){switch(u){case t:default:f("e");break;case 1:f("1")}}a(1);a(2);b(1);b(2);c(true,false);c(false,true);d(1,1);d(2,1);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function f(v){log.push(v)}function a(t){f(t===1?"t":"one")}function b(t){t===1&&f("t"),f("one")}function c(t,u){f(u===!0?"u":"d")}function d(t,u){switch(u){case t:default:f("e");break;case 1:f("1")}}a(1),a(2),b(1),b(2),c(!0,!1),c(!1,!0),d(1,1),d(2,1),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function f(v) { log.push(v); }
// A case surely matching where the one before does not runs as a `default`.
function a(t) { switch (1) { case t: f("t"); break; case 1: f("one"); } }
function b(t) { switch (1) { case t: f("t"); case 1: f("one"); } }
// An empty case testing what runs nothing falls into the `default` after it, the last.
function c(t, u) { switch (true) { case u: f("u"); break; case t: default: f("d"); } }
// Before a case after it, it keeps its label.
function d(t, u) { switch (u) { case t: default: f("e"); break; case 1: f("1"); } }
a(1); a(2); b(1); b(2); c(true, false); c(false, true); d(1, 1); d(2, 1);
console.log(log.join());

```
