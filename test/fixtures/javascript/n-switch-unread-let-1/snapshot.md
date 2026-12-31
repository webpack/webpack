## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[28,29] name[30,33] .[33,34] name[34,38] ([38,39] name[39,40] )[40,41] ;[41,42] return[43,49] name[50,51] ;[51,52] }[53,54] function[55,63] name[64,65] ([65,66] name[66,67] )[67,68] {[69,70] switch[71,77] ([78,79] name[79,80] )[80,81] {[82,83] case[84,88] num[89,90] :[90,91] const[92,97] name[98,105] =[106,107] string[108,111|109,110]="x" ;[111,112] name[113,114] ([114,115] num[115,116] )[116,117] ;[117,118] name[119,120] ([120,121] num[121,122] )[122,123] ;[123,124] }[125,126] }[127,128] function[129,137] name[138,139] ([139,140] name[140,141] )[141,142] {[143,144] switch[145,151] ([152,153] name[153,154] )[154,155] {[156,157] case[158,162] num[163,164] :[164,165] name[166,169] name[170,171] =[172,173] name[174,175] ([175,176] num[176,177] )[177,178] ;[178,179] name[180,181] ([181,182] num[182,183] )[183,184] ;[184,185] break[186,191] ;[191,192] case[193,197] num[198,199] :[199,200] name[201,202] ([202,203] num[203,204] )[204,205] ;[205,206] }[207,208] }[209,210] comment[211,279|213,279|211,213]// function[280,288] name[289,290] ([290,291] name[291,292] )[292,293] {[294,295] switch[296,302] ([303,304] name[304,305] )[305,306] {[307,308] case[309,313] num[314,315] :[315,316] name[317,320] name[321,322] =[323,324] num[325,326] ;[326,327] name[328,329] ([329,330] name[330,331] )[331,332] ;[332,333] break[334,339] ;[339,340] case[341,345] num[346,347] :[347,348] try[349,352] {[353,354] name[355,356] ([356,357] name[357,358] )[358,359] ;[359,360] }[361,362] catch[363,368] ([369,370] name[370,371] )[371,372] {[373,374] name[375,376] ([376,377] string[377,382|378,381]="tdz" )[382,383] ;[383,384] }[385,386] }[387,388] }[389,390] name[391,394] name[395,396] =[397,398] num[399,400] ;[400,401] switch[402,408] ([409,410] string[410,413|411,412]="w" )[413,414] {[415,416] case[417,421] string[422,425|423,424]="w" :[425,426] name[427,430] name[431,432] =[433,434] num[435,436] ;[436,437] break[438,443] ;[443,444] }[445,446] switch[447,453] ([454,455] num[455,456] )[456,457] {[458,459] case[460,464] num[465,466] :[466,467] name[468,471] name[472,473] =[474,475] num[476,477] ;[477,478] name[479,480] ([480,481] num[481,482] )[482,483] ;[483,484] }[485,486] name[487,488] ([488,489] num[489,490] )[490,491] ;[491,492] name[493,494] ([494,495] num[495,496] )[496,497] ;[497,498] name[499,500] ([500,501] num[501,502] )[502,503] ;[503,504] name[505,506] ([506,507] num[507,508] )[508,509] ;[509,510] name[511,512] ([512,513] num[513,514] )[514,515] ;[515,516] name[517,524] .[524,525] name[525,528] ([528,529] name[529,532] .[532,533] name[533,537] ([537,538] )[538,539] ,[539,540] name[541,542] )[542,543] ;[543,544] end=545
```

## parses: tree

```
Program[0,545] sourceType="module"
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
  body[2]: FunctionDeclaration[55,128]
    id: Identifier[64,65] name="a"
    params: Identifier[66,67] name="x"
    body: BlockStatement[69,128]
      body: SwitchStatement[71,126]
        discriminant: Identifier[79,80] name="x"
        cases: SwitchCase[84,124]
          test: Literal[89,90] value=1 raw="1"
          consequent[0]: VariableDeclaration[92,112] kind="const"
            declarations: VariableDeclarator[98,111]
              id: Identifier[98,105] name="ignored"
              init: Literal[108,111] value="x" raw="\"x\""
          consequent[1]: ExpressionStatement[113,118]
            expression: CallExpression[113,117]
              callee: Identifier[113,114] name="f"
              arguments: Literal[115,116] value=1 raw="1"
          consequent[2]: ExpressionStatement[119,124]
            expression: CallExpression[119,123]
              callee: Identifier[119,120] name="f"
              arguments: Literal[121,122] value=2 raw="2"
  body[3]: FunctionDeclaration[129,210]
    id: Identifier[138,139] name="b"
    params: Identifier[140,141] name="x"
    body: BlockStatement[143,210]
      body: SwitchStatement[145,208]
        discriminant: Identifier[153,154] name="x"
        cases[0]: SwitchCase[158,192]
          test: Literal[163,164] value=1 raw="1"
          consequent[0]: VariableDeclaration[166,179] kind="let"
            declarations: VariableDeclarator[170,178]
              id: Identifier[170,171] name="y"
              init: CallExpression[174,178]
                callee: Identifier[174,175] name="f"
                arguments: Literal[176,177] value=3 raw="3"
          consequent[1]: ExpressionStatement[180,185]
            expression: CallExpression[180,184]
              callee: Identifier[180,181] name="f"
              arguments: Literal[182,183] value=4 raw="4"
          consequent[2]: BreakStatement[186,192]
        cases[1]: SwitchCase[193,206]
          test: Literal[198,199] value=2 raw="2"
          consequent: ExpressionStatement[201,206]
            expression: CallExpression[201,205]
              callee: Identifier[201,202] name="f"
              arguments: Literal[203,204] value=5 raw="5"
  body[4]: FunctionDeclaration[280,390]
    id: Identifier[289,290] name="c"
    params: Identifier[291,292] name="x"
    body: BlockStatement[294,390]
      body: SwitchStatement[296,388]
        discriminant: Identifier[304,305] name="x"
        cases[0]: SwitchCase[309,340]
          test: Literal[314,315] value=1 raw="1"
          consequent[0]: VariableDeclaration[317,327] kind="let"
            declarations: VariableDeclarator[321,326]
              id: Identifier[321,322] name="z"
              init: Literal[325,326] value=6 raw="6"
          consequent[1]: ExpressionStatement[328,333]
            expression: CallExpression[328,332]
              callee: Identifier[328,329] name="f"
              arguments: Identifier[330,331] name="z"
          consequent[2]: BreakStatement[334,340]
        cases[1]: SwitchCase[341,386]
          test: Literal[346,347] value=2 raw="2"
          consequent: TryStatement[349,386]
            block: BlockStatement[353,362]
              body: ExpressionStatement[355,360]
                expression: CallExpression[355,359]
                  callee: Identifier[355,356] name="f"
                  arguments: Identifier[357,358] name="z"
            handler: CatchClause[363,386]
              param: Identifier[370,371] name="e"
              body: BlockStatement[373,386]
                body: ExpressionStatement[375,384]
                  expression: CallExpression[375,383]
                    callee: Identifier[375,376] name="f"
                    arguments: Literal[377,382] value="tdz" raw="\"tdz\""
  body[5]: VariableDeclaration[391,401] kind="let"
    declarations: VariableDeclarator[395,400]
      id: Identifier[395,396] name="w"
      init: Literal[399,400] value=1 raw="1"
  body[6]: SwitchStatement[402,446]
    discriminant: Literal[410,413] value="w" raw="\"w\""
    cases: SwitchCase[417,444]
      test: Literal[422,425] value="w" raw="\"w\""
      consequent[0]: VariableDeclaration[427,437] kind="let"
        declarations: VariableDeclarator[431,436]
          id: Identifier[431,432] name="w"
          init: Literal[435,436] value=2 raw="2"
      consequent[1]: BreakStatement[438,444]
  body[7]: SwitchStatement[447,486]
    discriminant: Literal[455,456] value=1 raw="1"
    cases: SwitchCase[460,484]
      test: Literal[465,466] value=1 raw="1"
      consequent[0]: VariableDeclaration[468,478] kind="let"
        declarations: VariableDeclarator[472,477]
          id: Identifier[472,473] name="v"
          init: Literal[476,477] value=7 raw="7"
      consequent[1]: ExpressionStatement[479,484]
        expression: CallExpression[479,483]
          callee: Identifier[479,480] name="f"
          arguments: Literal[481,482] value=8 raw="8"
  body[8]: ExpressionStatement[487,492]
    expression: CallExpression[487,491]
      callee: Identifier[487,488] name="a"
      arguments: Literal[489,490] value=1 raw="1"
  body[9]: ExpressionStatement[493,498]
    expression: CallExpression[493,497]
      callee: Identifier[493,494] name="b"
      arguments: Literal[495,496] value=1 raw="1"
  body[10]: ExpressionStatement[499,504]
    expression: CallExpression[499,503]
      callee: Identifier[499,500] name="b"
      arguments: Literal[501,502] value=2 raw="2"
  body[11]: ExpressionStatement[505,510]
    expression: CallExpression[505,509]
      callee: Identifier[505,506] name="c"
      arguments: Literal[507,508] value=1 raw="1"
  body[12]: ExpressionStatement[511,516]
    expression: CallExpression[511,515]
      callee: Identifier[511,512] name="c"
      arguments: Literal[513,514] value=2 raw="2"
  body[13]: ExpressionStatement[517,544]
    expression: CallExpression[517,543]
      callee: MemberExpression[517,528]
        object: Identifier[517,524] name="console"
        property: Identifier[525,528] name="log"
      arguments[0]: CallExpression[529,539]
        callee: MemberExpression[529,537]
          object: Identifier[529,532] name="log"
          property: Identifier[533,537] name="join"
      arguments[1]: Identifier[541,542] name="w"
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
      const ignored = "x";
      f(1);
      f(2);
  }
}
function b(x) {
  switch (x) {
    case 1:
      let y = f(3);
      f(4);
      break;
    case 2:
      f(5);
  }
}
function c(x) {
  switch (x) {
    case 1:
      let z = 6;
      f(z);
      break;
    case 2:
      try {
        f(z);
      } catch (e) {
        f("tdz");
      }
  }
}
let w = 1;
switch ("w") {
  case "w":
    let w = 2;
    break;
}
switch (1) {
  case 1:
    let v = 7;
    f(8);
}
a(1);
b(1);
b(2);
c(1);
c(2);
console.log(log.join(), w);
```

## prints {"mode":"minify"}: code

```
var log=[];function f(v){log.push(v);return v}function a(x){switch(x){case 1:const ignored="x";f(1);f(2)}}function b(x){switch(x){case 1:let y=f(3);f(4);break;case 2:f(5)}}function c(x){switch(x){case 1:let z=6;f(z);break;case 2:try{f(z)}catch(e){f("tdz")}}}let w=1;switch("w"){case"w":let w=2;break}switch(1){case 1:let v=7;f(8)}a(1);b(1);b(2);c(1);c(2);console.log(log.join(),w);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function f(v){return log.push(v),v}function a(x){if(x===1)f(1),f(2)}function b(x){switch(x){case 1:f(3),f(4);break;case 2:f(5)}}function c(x){switch(x){case 1:let z=6;f(6);break;case 2:try{f(z)}catch(e){f("tdz")}}}let w=1;f(8),a(1),b(1),b(2),c(1),c(2),console.log(log.join(),w);
```

## prints {"mode":"copy"}: code

```
var log = [];
function f(v) { log.push(v); return v; }
function a(x) { switch (x) { case 1: const ignored = "x"; f(1); f(2); } }
function b(x) { switch (x) { case 1: let y = f(3); f(4); break; case 2: f(5); } }
// A name another case reads in its dead zone keeps its declaration.
function c(x) { switch (x) { case 1: let z = 6; f(z); break; case 2: try { f(z); } catch (e) { f("tdz"); } } }
let w = 1;
switch ("w") { case "w": let w = 2; break; }
switch (1) { case 1: let v = 7; f(8); }
a(1); b(1); b(2); c(1); c(2);
console.log(log.join(), w);

```
