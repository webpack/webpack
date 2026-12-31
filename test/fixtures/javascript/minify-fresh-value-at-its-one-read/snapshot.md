## tokenizes: tokens

```
comment[0,78|2,78|0,2]// comment[79,115|81,115|79,81]// function[116,124] name[125,126] ([126,127] )[127,128] {[129,130] }[130,131] function[132,140] name[141,143] ([143,144] )[144,145] {[146,147] var[148,151] name[152,153] =[154,155] {[156,157] }[157,158] ;[158,159] name[160,161] ([161,162] )[162,163] ;[163,164] return[165,171] name[172,173] ;[173,174] }[175,176] function[177,185] name[186,188] ([188,189] )[189,190] {[191,192] var[193,196] name[197,198] =[199,200] [[201,202] ][202,203] ;[203,204] for[205,208] ([209,210] ;[210,211] ;[211,212] )[212,213] {[214,215] return[216,222] name[223,224] ;[224,225] }[226,227] }[228,229] function[230,238] name[239,241] ([241,242] )[242,243] {[244,245] var[246,249] name[250,251] =[252,253] [[254,255] num[255,256] ][256,257] ;[257,258] {[259,260] name[261,262] ([262,263] )[263,264] ;[264,265] }[266,267] return[268,274] name[275,276] ;[276,277] }[278,279] function[280,288] name[289,291] ([291,292] )[292,293] {[294,295] var[296,299] name[300,301] =[302,303] {[304,305] }[305,306] ;[306,307] return[308,314] comment[315,325|317,323|315,317]/* name[326,327] ;[327,328] }[329,330] function[331,339] name[340,342] ([342,343] )[343,344] {[345,346] var[347,350] name[351,352] =[353,354] [[355,356] ][356,357] ;[357,358] return[359,365] function[366,374] ([375,376] )[376,377] {[378,379] return[380,386] name[387,388] ;[388,389] }[390,391] ;[391,392] }[393,394] name[395,402] .[402,403] name[403,406] ([406,407] name[407,409] ([409,410] )[410,411] ,[411,412] name[413,415] ([415,416] )[416,417] ,[417,418] name[419,421] ([421,422] )[422,423] ,[423,424] name[425,427] ([427,428] )[428,429] ,[429,430] name[431,433] ([433,434] )[434,435] ([435,436] )[436,437] )[437,438] ;[438,439] end=440
```

## parses: tree

```
Program[0,440] sourceType="module"
  body[0]: FunctionDeclaration[116,131]
    id: Identifier[125,126] name="h"
    body: BlockStatement[129,131]
  body[1]: FunctionDeclaration[132,176]
    id: Identifier[141,143] name="g1"
    body: BlockStatement[146,176]
      body[0]: VariableDeclaration[148,159] kind="var"
        declarations: VariableDeclarator[152,158]
          id: Identifier[152,153] name="o"
          init: ObjectExpression[156,158]
      body[1]: ExpressionStatement[160,164]
        expression: CallExpression[160,163]
          callee: Identifier[160,161] name="h"
      body[2]: ReturnStatement[165,174]
        argument: Identifier[172,173] name="o"
  body[2]: FunctionDeclaration[177,229]
    id: Identifier[186,188] name="g2"
    body: BlockStatement[191,229]
      body[0]: VariableDeclaration[193,204] kind="var"
        declarations: VariableDeclarator[197,203]
          id: Identifier[197,198] name="o"
          init: ArrayExpression[201,203]
      body[1]: ForStatement[205,227]
        body: BlockStatement[214,227]
          body: ReturnStatement[216,225]
            argument: Identifier[223,224] name="o"
  body[3]: FunctionDeclaration[230,279]
    id: Identifier[239,241] name="g3"
    body: BlockStatement[244,279]
      body[0]: VariableDeclaration[246,258] kind="var"
        declarations: VariableDeclarator[250,257]
          id: Identifier[250,251] name="o"
          init: ArrayExpression[254,257]
            elements: Literal[255,256] value=1 raw="1"
      body[1]: BlockStatement[259,267]
        body: ExpressionStatement[261,265]
          expression: CallExpression[261,264]
            callee: Identifier[261,262] name="h"
      body[2]: ReturnStatement[268,277]
        argument: Identifier[275,276] name="o"
  body[4]: FunctionDeclaration[280,330]
    id: Identifier[289,291] name="g5"
    body: BlockStatement[294,330]
      body[0]: VariableDeclaration[296,307] kind="var"
        declarations: VariableDeclarator[300,306]
          id: Identifier[300,301] name="o"
          init: ObjectExpression[304,306]
      body[1]: ReturnStatement[308,328]
        argument: Identifier[326,327] name="o"
  body[5]: FunctionDeclaration[331,394]
    id: Identifier[340,342] name="g6"
    body: BlockStatement[345,394]
      body[0]: VariableDeclaration[347,358] kind="var"
        declarations: VariableDeclarator[351,357]
          id: Identifier[351,352] name="o"
          init: ArrayExpression[355,357]
      body[1]: ReturnStatement[359,392]
        argument: FunctionExpression[366,391]
          body: BlockStatement[378,391]
            body: ReturnStatement[380,389]
              argument: Identifier[387,388] name="o"
  body[6]: ExpressionStatement[395,439]
    expression: CallExpression[395,438]
      callee: MemberExpression[395,406]
        object: Identifier[395,402] name="console"
        property: Identifier[403,406] name="log"
      arguments[0]: CallExpression[407,411]
        callee: Identifier[407,409] name="g1"
      arguments[1]: CallExpression[413,417]
        callee: Identifier[413,415] name="g2"
      arguments[2]: CallExpression[419,423]
        callee: Identifier[419,421] name="g3"
      arguments[3]: CallExpression[425,429]
        callee: Identifier[425,427] name="g5"
      arguments[4]: CallExpression[431,437]
        callee: CallExpression[431,435]
          callee: Identifier[431,433] name="g6"
```

## prints {"mode":"beautify"}: code

```
function h() {}
function g1() {
  var o = {};
  h();
  return o;
}
function g2() {
  var o = [];
  for (;;) {
    return o;
  }
}
function g3() {
  var o = [1];
  {
    h();
  }
  return o;
}
function g5() {
  var o = {};
  return o;
}
function g6() {
  var o = [];
  return function () {
    return o;
  };
}
console.log(g1(), g2(), g3(), g5(), g6()());
```

## prints {"mode":"minify"}: code

```
function h(){}function g1(){var o={};h();return o}function g2(){var o=[];for(;;){return o}}function g3(){var o=[1];{h()}return o}function g5(){var o={};return o}function g6(){var o=[];return function(){return o}}console.log(g1(),g2(),g3(),g5(),g6()());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function h(){}function g1(){return h(),{}}function g2(){for(var o=[];;)return o}function g3(){return h(),[1]}function g5(){return{}}function g6(){var o=[];return function(){return o}}console.log(g1(),g2(),g3(),g5(),g6()());
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"all"}}: code

```
// A fresh object or array a name holds prints at its one read, where no loop,
// function or block stands between.
function h(){}function g1(){return h(),{}}function g2(){for(var o=[];;)return o}function g3(){return h(),[1]}function g5(){var o={};/* kept */return o}function g6(){var o=[];return function(){return o}}console.log(g1(),g2(),g3(),g5(),g6()());
```

## prints {"mode":"copy"}: code

```
// A fresh object or array a name holds prints at its one read, where no loop,
// function or block stands between.
function h() {}
function g1() { var o = {}; h(); return o; }
function g2() { var o = []; for (;;) { return o; } }
function g3() { var o = [1]; { h(); } return o; }
function g5() { var o = {}; return /* kept */ o; }
function g6() { var o = []; return function () { return o; }; }
console.log(g1(), g2(), g3(), g5(), g6()());

```
