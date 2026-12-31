## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[28,29] name[30,33] .[33,34] name[34,38] ([38,39] name[39,40] )[40,41] ;[41,42] return[43,49] name[50,51] +/-[52,53] num[54,55] ;[55,56] }[57,58] function[59,67] name[68,69] ([69,70] name[70,73] )[73,74] {[75,76] switch[78,84] ([85,86] num[86,87] )[87,88] {[89,90] case[91,95] num[96,97] :[97,98] name[99,100] ([100,101] string[101,104|102,103]="x" )[104,105] ;[105,106] if[107,109] ([110,111] name[111,114] )[114,115] break[116,121] ;[121,122] name[123,124] ([124,125] string[125,128|126,127]="y" )[128,129] ;[129,130] break[131,136] ;[136,137] case[138,142] num[143,144] +/-[145,146] num[147,148] :[148,149] name[150,151] ([151,152] string[152,157|153,156]="bar" )[157,158] ;[158,159] default[160,167] :[167,168] name[169,170] ([170,171] string[171,176|172,175]="def" )[176,177] ;[177,178] }[179,180] }[181,182] comment[183,260|185,260|183,185]// function[261,269] name[270,271] ([271,272] )[272,273] {[274,275] switch[277,283] ([284,285] num[285,286] )[286,287] {[288,289] case[290,294] name[295,296] ([296,297] num[297,298] )[298,299] :[299,300] case[301,305] name[306,307] ([307,308] num[308,309] )[309,310] :[310,311] name[312,313] ([313,314] num[314,315] )[315,316] ;[316,317] case[318,322] num[323,324] :[324,325] case[326,330] name[331,332] ([332,333] num[333,334] )[334,335] :[335,336] case[337,341] name[342,343] ([343,344] num[344,345] )[345,346] :[346,347] name[348,349] ([349,350] num[350,351] )[351,352] ;[352,353] }[354,355] }[356,357] comment[358,402|360,402|358,360]// function[403,411] name[412,413] ([413,414] name[414,415] )[415,416] {[417,418] switch[420,426] ([427,428] num[428,429] )[429,430] {[431,432] case[433,437] name[438,439] ([439,440] )[440,441] :[441,442] name[443,444] ([444,445] string[445,449|446,448]="at" )[449,450] ;[450,451] case[452,456] num[457,458] :[458,459] name[460,461] ([461,462] string[462,467|463,466]="one" )[467,468] ;[468,469] break[470,475] ;[475,476] default[477,484] :[484,485] name[486,487] ([487,488] string[488,491|489,490]="d" )[491,492] ;[492,493] var[494,497] name[498,499] ;[499,500] }[501,502] return[504,510] typeof[511,517] name[518,519] ;[519,520] }[521,522] name[523,524] ([524,525] num[525,526] )[526,527] ;[527,528] name[529,530] ([530,531] num[531,532] )[532,533] ;[533,534] name[535,536] ([536,537] )[537,538] ;[538,539] name[540,547] .[547,548] name[548,551] ([551,552] name[552,555] .[555,556] name[556,560] ([560,561] )[561,562] ,[562,563] name[564,565] ([565,566] function[566,574] ([575,576] )[576,577] {[578,579] return[580,586] num[587,588] ;[588,589] }[590,591] )[591,592] )[592,593] ;[593,594] end=595
```

## parses: tree

```
Program[0,595] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,58]
    id: Identifier[23,24] name="f"
    params: Identifier[25,26] name="v"
    body: BlockStatement[28,58]
      body[0]: ExpressionStatement[30,42]
        expression: CallExpression[30,41]
          callee: MemberExpression[30,38]
            object: Identifier[30,33] name="log"
            property: Identifier[34,38] name="push"
          arguments: Identifier[39,40] name="v"
      body[1]: ReturnStatement[43,56]
        argument: BinaryExpression[50,55] operator="+"
          left: Identifier[50,51] name="v"
          right: Literal[54,55] value=1 raw="1"
  body[2]: FunctionDeclaration[59,182]
    id: Identifier[68,69] name="a"
    params: Identifier[70,73] name="foo"
    body: BlockStatement[75,182]
      body: SwitchStatement[78,180]
        discriminant: Literal[86,87] value=1 raw="1"
        cases[0]: SwitchCase[91,137]
          test: Literal[96,97] value=1 raw="1"
          consequent[0]: ExpressionStatement[99,106]
            expression: CallExpression[99,105]
              callee: Identifier[99,100] name="f"
              arguments: Literal[101,104] value="x" raw="\"x\""
          consequent[1]: IfStatement[107,122]
            test: Identifier[111,114] name="foo"
            consequent: BreakStatement[116,122]
          consequent[2]: ExpressionStatement[123,130]
            expression: CallExpression[123,129]
              callee: Identifier[123,124] name="f"
              arguments: Literal[125,128] value="y" raw="\"y\""
          consequent[3]: BreakStatement[131,137]
        cases[1]: SwitchCase[138,159]
          test: BinaryExpression[143,148] operator="+"
            left: Literal[143,144] value=1 raw="1"
            right: Literal[147,148] value=1 raw="1"
          consequent: ExpressionStatement[150,159]
            expression: CallExpression[150,158]
              callee: Identifier[150,151] name="f"
              arguments: Literal[152,157] value="bar" raw="\"bar\""
        cases[2]: SwitchCase[160,178]
          consequent: ExpressionStatement[169,178]
            expression: CallExpression[169,177]
              callee: Identifier[169,170] name="f"
              arguments: Literal[171,176] value="def" raw="\"def\""
  body[3]: FunctionDeclaration[261,357]
    id: Identifier[270,271] name="b"
    body: BlockStatement[274,357]
      body: SwitchStatement[277,355]
        discriminant: Literal[285,286] value=2 raw="2"
        cases[0]: SwitchCase[290,300]
          test: CallExpression[295,299]
            callee: Identifier[295,296] name="f"
            arguments: Literal[297,298] value=0 raw="0"
        cases[1]: SwitchCase[301,317]
          test: CallExpression[306,310]
            callee: Identifier[306,307] name="f"
            arguments: Literal[308,309] value=1 raw="1"
          consequent: ExpressionStatement[312,317]
            expression: CallExpression[312,316]
              callee: Identifier[312,313] name="f"
              arguments: Literal[314,315] value=2 raw="2"
        cases[2]: SwitchCase[318,325]
          test: Literal[323,324] value=2 raw="2"
        cases[3]: SwitchCase[326,336]
          test: CallExpression[331,335]
            callee: Identifier[331,332] name="f"
            arguments: Literal[333,334] value=3 raw="3"
        cases[4]: SwitchCase[337,353]
          test: CallExpression[342,346]
            callee: Identifier[342,343] name="f"
            arguments: Literal[344,345] value=4 raw="4"
          consequent: ExpressionStatement[348,353]
            expression: CallExpression[348,352]
              callee: Identifier[348,349] name="f"
              arguments: Literal[350,351] value=5 raw="5"
  body[4]: FunctionDeclaration[403,522]
    id: Identifier[412,413] name="c"
    params: Identifier[414,415] name="t"
    body: BlockStatement[417,522]
      body[0]: SwitchStatement[420,502]
        discriminant: Literal[428,429] value=1 raw="1"
        cases[0]: SwitchCase[433,451]
          test: CallExpression[438,441]
            callee: Identifier[438,439] name="t"
          consequent: ExpressionStatement[443,451]
            expression: CallExpression[443,450]
              callee: Identifier[443,444] name="f"
              arguments: Literal[445,449] value="at" raw="\"at\""
        cases[1]: SwitchCase[452,476]
          test: Literal[457,458] value=1 raw="1"
          consequent[0]: ExpressionStatement[460,469]
            expression: CallExpression[460,468]
              callee: Identifier[460,461] name="f"
              arguments: Literal[462,467] value="one" raw="\"one\""
          consequent[1]: BreakStatement[470,476]
        cases[2]: SwitchCase[477,500]
          consequent[0]: ExpressionStatement[486,493]
            expression: CallExpression[486,492]
              callee: Identifier[486,487] name="f"
              arguments: Literal[488,491] value="d" raw="\"d\""
          consequent[1]: VariableDeclaration[494,500] kind="var"
            declarations: VariableDeclarator[498,499]
              id: Identifier[498,499] name="q"
      body[1]: ReturnStatement[504,520]
        argument: UnaryExpression[511,519] prefix operator="typeof"
          argument: Identifier[518,519] name="q"
  body[5]: ExpressionStatement[523,528]
    expression: CallExpression[523,527]
      callee: Identifier[523,524] name="a"
      arguments: Literal[525,526] value=0 raw="0"
  body[6]: ExpressionStatement[529,534]
    expression: CallExpression[529,533]
      callee: Identifier[529,530] name="a"
      arguments: Literal[531,532] value=1 raw="1"
  body[7]: ExpressionStatement[535,539]
    expression: CallExpression[535,538]
      callee: Identifier[535,536] name="b"
  body[8]: ExpressionStatement[540,594]
    expression: CallExpression[540,593]
      callee: MemberExpression[540,551]
        object: Identifier[540,547] name="console"
        property: Identifier[548,551] name="log"
      arguments[0]: CallExpression[552,562]
        callee: MemberExpression[552,560]
          object: Identifier[552,555] name="log"
          property: Identifier[556,560] name="join"
      arguments[1]: CallExpression[564,592]
        callee: Identifier[564,565] name="c"
        arguments: FunctionExpression[566,591]
          body: BlockStatement[578,591]
            body: ReturnStatement[580,589]
              argument: Literal[587,588] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function f(v) {
  log.push(v);
  return v + 1;
}
function a(foo) {
  switch (1) {
    case 1:
      f("x");
      if (foo) break;
      f("y");
      break;
    case 1 + 1:
      f("bar");
    default:
      f("def");
  }
}
function b() {
  switch (2) {
    case f(0):
    case f(1):
      f(2);
    case 2:
    case f(3):
    case f(4):
      f(5);
  }
}
function c(t) {
  switch (1) {
    case t():
      f("at");
    case 1:
      f("one");
      break;
    default:
      f("d");
      var q;
  }
  return typeof q;
}
a(0);
a(1);
b();
console.log(
  log.join(),
  c(function () {
    return 0;
  })
);
```

## prints {"mode":"minify"}: code

```
var log=[];function f(v){log.push(v);return v+1}function a(foo){switch(1){case 1:f("x");if(foo)break;f("y");break;case 1+1:f("bar");default:f("def")}}function b(){switch(2){case f(0):case f(1):f(2);case 2:case f(3):case f(4):f(5)}}function c(t){switch(1){case t():f("at");case 1:f("one");break;default:f("d");var q}return typeof q}a(0);a(1);b();console.log(log.join(),c(function(){return 0}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function f(v){return log.push(v),v+1}function a(foo){switch(1){case 1:if(f("x"),foo)break;f("y")}}function b(){switch(2){case f(0):case f(1):f(2);case 2:f(5)}}function c(t){return t()===1&&f("at"),f("one"),"undefined"}a(0),a(1),b(),console.log(log.join(),c(function(){return 0}));
```

## prints {"mode":"copy"}: code

```
var log = [];
function f(v) { log.push(v); return v + 1; }
function a(foo) {
	switch (1) { case 1: f("x"); if (foo) break; f("y"); break; case 1 + 1: f("bar"); default: f("def"); }
}
// Past a case surely matching, none tests: those after are only fallen into.
function b() {
	switch (2) { case f(0): case f(1): f(2); case 2: case f(3): case f(4): f(5); }
}
// A `var` past the match is declared still.
function c(t) {
	switch (1) { case t(): f("at"); case 1: f("one"); break; default: f("d"); var q; }
	return typeof q;
}
a(0); a(1); b();
console.log(log.join(), c(function () { return 0; }));

```
