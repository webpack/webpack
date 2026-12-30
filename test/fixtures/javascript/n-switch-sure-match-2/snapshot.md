## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[28,29] name[30,33] .[33,34] name[34,38] ([38,39] name[39,40] )[40,41] ;[41,42] }[43,44] comment[45,114|47,114|45,47]// function[115,123] name[124,125] ([125,126] name[126,127] )[127,128] {[129,130] switch[131,137] ([138,139] true[139,143] )[143,144] {[145,146] case[147,151] name[152,153] :[153,154] name[155,156] ([156,157] num[157,158] )[158,159] ;[159,160] break[161,166] ;[166,167] case[168,172] false[173,178] :[178,179] name[180,181] ([181,182] num[182,183] )[183,184] ;[184,185] break[186,191] ;[191,192] }[193,194] }[195,196] function[197,205] name[206,207] ([207,208] name[208,209] )[209,210] {[211,212] switch[213,219] ([220,221] num[221,222] )[222,223] {[224,225] case[226,230] num[231,232] :[232,233] name[234,235] ([235,236] num[236,237] )[237,238] ;[238,239] case[240,244] name[245,246] :[246,247] name[248,249] ([249,250] num[250,251] )[251,252] ;[252,253] break[254,259] ;[259,260] case[261,265] num[266,267] :[267,268] name[269,270] ([270,271] num[271,272] )[272,273] ;[273,274] default[275,282] :[282,283] name[284,285] ([285,286] num[286,287] )[287,288] ;[288,289] }[290,291] }[292,293] comment[294,358|296,358|294,296]// function[359,367] name[368,369] ([369,370] name[370,371] )[371,372] {[373,374] switch[375,381] ([382,383] num[383,384] )[384,385] {[386,387] case[388,392] num[393,394] :[394,395] var[396,399] name[400,401] =[402,403] num[404,405] ;[405,406] case[407,411] name[412,413] :[413,414] name[415,416] ([416,417] name[417,418] )[418,419] ;[419,420] }[421,422] }[423,424] name[425,426] ([426,427] true[427,431] )[431,432] ;[432,433] name[434,435] ([435,436] false[436,441] )[441,442] ;[442,443] name[444,445] ([445,446] num[446,447] )[447,448] ;[448,449] name[450,451] ([451,452] num[452,453] )[453,454] ;[454,455] name[456,457] ([457,458] num[458,459] )[459,460] ;[460,461] name[462,469] .[469,470] name[470,473] ([473,474] name[474,477] .[477,478] name[478,482] ([482,483] )[483,484] )[484,485] ;[485,486] end=487
```

## parses: tree

```
Program[0,487] sourceType="module"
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
  body[2]: FunctionDeclaration[115,196]
    id: Identifier[124,125] name="a"
    params: Identifier[126,127] name="t"
    body: BlockStatement[129,196]
      body: SwitchStatement[131,194]
        discriminant: Literal[139,143] value=true raw="true"
        cases[0]: SwitchCase[147,167]
          test: Identifier[152,153] name="t"
          consequent[0]: ExpressionStatement[155,160]
            expression: CallExpression[155,159]
              callee: Identifier[155,156] name="f"
              arguments: Literal[157,158] value=1 raw="1"
          consequent[1]: BreakStatement[161,167]
        cases[1]: SwitchCase[168,192]
          test: Literal[173,178] value=false raw="false"
          consequent[0]: ExpressionStatement[180,185]
            expression: CallExpression[180,184]
              callee: Identifier[180,181] name="f"
              arguments: Literal[182,183] value=2 raw="2"
          consequent[1]: BreakStatement[186,192]
  body[3]: FunctionDeclaration[197,293]
    id: Identifier[206,207] name="b"
    params: Identifier[208,209] name="t"
    body: BlockStatement[211,293]
      body: SwitchStatement[213,291]
        discriminant: Literal[221,222] value=1 raw="1"
        cases[0]: SwitchCase[226,239]
          test: Literal[231,232] value=2 raw="2"
          consequent: ExpressionStatement[234,239]
            expression: CallExpression[234,238]
              callee: Identifier[234,235] name="f"
              arguments: Literal[236,237] value=3 raw="3"
        cases[1]: SwitchCase[240,260]
          test: Identifier[245,246] name="t"
          consequent[0]: ExpressionStatement[248,253]
            expression: CallExpression[248,252]
              callee: Identifier[248,249] name="f"
              arguments: Literal[250,251] value=4 raw="4"
          consequent[1]: BreakStatement[254,260]
        cases[2]: SwitchCase[261,274]
          test: Literal[266,267] value=3 raw="3"
          consequent: ExpressionStatement[269,274]
            expression: CallExpression[269,273]
              callee: Identifier[269,270] name="f"
              arguments: Literal[271,272] value=5 raw="5"
        cases[3]: SwitchCase[275,289]
          consequent: ExpressionStatement[284,289]
            expression: CallExpression[284,288]
              callee: Identifier[284,285] name="f"
              arguments: Literal[286,287] value=6 raw="6"
  body[4]: FunctionDeclaration[359,424]
    id: Identifier[368,369] name="c"
    params: Identifier[370,371] name="t"
    body: BlockStatement[373,424]
      body: SwitchStatement[375,422]
        discriminant: Literal[383,384] value=1 raw="1"
        cases[0]: SwitchCase[388,406]
          test: Literal[393,394] value=2 raw="2"
          consequent: VariableDeclaration[396,406] kind="var"
            declarations: VariableDeclarator[400,405]
              id: Identifier[400,401] name="v"
              init: Literal[404,405] value=1 raw="1"
        cases[1]: SwitchCase[407,420]
          test: Identifier[412,413] name="t"
          consequent: ExpressionStatement[415,420]
            expression: CallExpression[415,419]
              callee: Identifier[415,416] name="f"
              arguments: Identifier[417,418] name="v"
  body[5]: ExpressionStatement[425,433]
    expression: CallExpression[425,432]
      callee: Identifier[425,426] name="a"
      arguments: Literal[427,431] value=true raw="true"
  body[6]: ExpressionStatement[434,443]
    expression: CallExpression[434,442]
      callee: Identifier[434,435] name="a"
      arguments: Literal[436,441] value=false raw="false"
  body[7]: ExpressionStatement[444,449]
    expression: CallExpression[444,448]
      callee: Identifier[444,445] name="b"
      arguments: Literal[446,447] value=1 raw="1"
  body[8]: ExpressionStatement[450,455]
    expression: CallExpression[450,454]
      callee: Identifier[450,451] name="b"
      arguments: Literal[452,453] value=2 raw="2"
  body[9]: ExpressionStatement[456,461]
    expression: CallExpression[456,460]
      callee: Identifier[456,457] name="c"
      arguments: Literal[458,459] value=1 raw="1"
  body[10]: ExpressionStatement[462,486]
    expression: CallExpression[462,485]
      callee: MemberExpression[462,473]
        object: Identifier[462,469] name="console"
        property: Identifier[470,473] name="log"
      arguments: CallExpression[474,484]
        callee: MemberExpression[474,482]
          object: Identifier[474,477] name="log"
          property: Identifier[478,482] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function f(v) {
  log.push(v);
}
function a(t) {
  switch (true) {
    case t:
      f(1);
      break;
    case false:
      f(2);
      break;
  }
}
function b(t) {
  switch (1) {
    case 2:
      f(3);
    case t:
      f(4);
      break;
    case 3:
      f(5);
    default:
      f(6);
  }
}
function c(t) {
  switch (1) {
    case 2:
      var v = 1;
    case t:
      f(v);
  }
}
a(true);
a(false);
b(1);
b(2);
c(1);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function f(v){log.push(v)}function a(t){switch(true){case t:f(1);break;case false:f(2);break}}function b(t){switch(1){case 2:f(3);case t:f(4);break;case 3:f(5);default:f(6)}}function c(t){switch(1){case 2:var v=1;case t:f(v)}}a(true);a(false);b(1);b(2);c(1);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function f(v){log.push(v)}function a(t){t===!0&&f(1)}function b(t){switch(1){case t:f(4);break;default:f(6)}}function c(t){t===1&&f(void 0)}a(!0),a(!1),b(1),b(2),c(1),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function f(v) { log.push(v); }
// A case testing a constant the known value never is labels nothing.
function a(t) { switch (true) { case t: f(1); break; case false: f(2); break; } }
function b(t) { switch (1) { case 2: f(3); case t: f(4); break; case 3: f(5); default: f(6); } }
// One before the first label keeps it where it prints anything.
function c(t) { switch (1) { case 2: var v = 1; case t: f(v); } }
a(true); a(false); b(1); b(2); c(1);
console.log(log.join());

```
