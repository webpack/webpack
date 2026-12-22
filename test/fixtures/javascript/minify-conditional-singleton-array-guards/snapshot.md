## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,29] ([29,30] name[30,35] )[35,36] {[37,38] name[39,44] .[44,45] name[45,49] ([49,50] string[50,56|51,55]="test" )[56,57] ;[57,58] return[59,65] name[66,71] ;[71,72] }[73,74] function[75,83] name[84,88] ([88,89] )[89,90] {[91,92] name[93,98] .[98,99] name[99,103] ([103,104] string[104,110|105,109]="left" )[110,111] ;[111,112] return[113,119] num[120,121] ;[121,122] }[123,124] function[125,133] name[134,139] ([139,140] )[140,141] {[142,143] name[144,149] .[149,150] name[150,154] ([154,155] string[155,162|156,161]="right" )[162,163] ;[163,164] return[165,171] num[172,173] ;[173,174] }[175,176] for[177,180] ([181,182] var[182,185] name[186,191] name[192,194] [[195,196] true[196,200] ,[200,201] false[202,207] ][207,208] )[208,209] {[210,211] name[213,220] .[220,221] name[221,224] ([224,225] name[225,229] ([229,230] name[230,235] )[235,236] ?[237,238] [[239,240] num[240,241] ][241,242] :[243,244] [[245,246] num[246,247] ][247,248] )[248,249] ;[249,250] name[252,259] .[259,260] name[260,263] ([263,264] name[264,268] ([268,269] name[269,274] )[274,275] ?[276,277] [[278,279] name[279,283] ([283,284] )[284,285] ][285,286] :[287,288] [[289,290] name[290,295] ([295,296] )[296,297] ][297,298] )[298,299] ;[299,300] name[302,309] .[309,310] name[310,313] ([313,314] name[314,318] ([318,319] name[319,324] )[324,325] ?[326,327] [[328,329] ,[329,330] ][330,331] :[332,333] [[334,335] num[335,336] ][336,337] )[337,338] ;[338,339] name[341,348] .[348,349] name[349,352] ([352,353] name[353,357] ([357,358] name[358,363] )[363,364] ?[365,366] [[367,368] num[368,369] ,[369,370] num[371,372] ][372,373] :[374,375] [[376,377] num[377,378] ,[378,379] num[380,381] ][381,382] )[382,383] ;[383,384] name[386,393] .[393,394] name[394,397] ([397,398] name[398,402] ([402,403] name[403,408] )[408,409] ?[410,411] [[412,413] regexp[413,416|414,415]=/a/ ][416,417] :[418,419] [[420,421] regexp[421,424|422,423]=/b/ ][424,425] )[425,426] ;[426,427] }[428,429] name[430,437] .[437,438] name[438,441] ([441,442] name[442,447] .[447,448] name[448,452] ([452,453] string[453,456|454,455]="," )[456,457] )[457,458] ;[458,459] end=460
```

## parses: tree

```
Program[0,460] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,9] name="trace"
      init: ArrayExpression[12,14]
  body[1]: FunctionDeclaration[16,74]
    id: Identifier[25,29] name="test"
    params: Identifier[30,35] name="value"
    body: BlockStatement[37,74]
      body[0]: ExpressionStatement[39,58]
        expression: CallExpression[39,57]
          callee: MemberExpression[39,49]
            object: Identifier[39,44] name="trace"
            property: Identifier[45,49] name="push"
          arguments: Literal[50,56] value="test" raw="\"test\""
      body[1]: ReturnStatement[59,72]
        argument: Identifier[66,71] name="value"
  body[2]: FunctionDeclaration[75,124]
    id: Identifier[84,88] name="left"
    body: BlockStatement[91,124]
      body[0]: ExpressionStatement[93,112]
        expression: CallExpression[93,111]
          callee: MemberExpression[93,103]
            object: Identifier[93,98] name="trace"
            property: Identifier[99,103] name="push"
          arguments: Literal[104,110] value="left" raw="\"left\""
      body[1]: ReturnStatement[113,122]
        argument: Literal[120,121] value=1 raw="1"
  body[3]: FunctionDeclaration[125,176]
    id: Identifier[134,139] name="right"
    body: BlockStatement[142,176]
      body[0]: ExpressionStatement[144,164]
        expression: CallExpression[144,163]
          callee: MemberExpression[144,154]
            object: Identifier[144,149] name="trace"
            property: Identifier[150,154] name="push"
          arguments: Literal[155,162] value="right" raw="\"right\""
      body[1]: ReturnStatement[165,174]
        argument: Literal[172,173] value=2 raw="2"
  body[4]: ForOfStatement[177,429]
    left: VariableDeclaration[182,191] kind="var"
      declarations: VariableDeclarator[186,191]
        id: Identifier[186,191] name="value"
    right: ArrayExpression[195,208]
      elements[0]: Literal[196,200] value=true raw="true"
      elements[1]: Literal[202,207] value=false raw="false"
    body: BlockStatement[210,429]
      body[0]: ExpressionStatement[213,250]
        expression: CallExpression[213,249]
          callee: MemberExpression[213,224]
            object: Identifier[213,220] name="console"
            property: Identifier[221,224] name="log"
          arguments: ConditionalExpression[225,248]
            test: CallExpression[225,236]
              callee: Identifier[225,229] name="test"
              arguments: Identifier[230,235] name="value"
            consequent: ArrayExpression[239,242]
              elements: Literal[240,241] value=1 raw="1"
            alternate: ArrayExpression[245,248]
              elements: Literal[246,247] value=2 raw="2"
      body[1]: ExpressionStatement[252,300]
        expression: CallExpression[252,299]
          callee: MemberExpression[252,263]
            object: Identifier[252,259] name="console"
            property: Identifier[260,263] name="log"
          arguments: ConditionalExpression[264,298]
            test: CallExpression[264,275]
              callee: Identifier[264,268] name="test"
              arguments: Identifier[269,274] name="value"
            consequent: ArrayExpression[278,286]
              elements: CallExpression[279,285]
                callee: Identifier[279,283] name="left"
            alternate: ArrayExpression[289,298]
              elements: CallExpression[290,297]
                callee: Identifier[290,295] name="right"
      body[2]: ExpressionStatement[302,339]
        expression: CallExpression[302,338]
          callee: MemberExpression[302,313]
            object: Identifier[302,309] name="console"
            property: Identifier[310,313] name="log"
          arguments: ConditionalExpression[314,337]
            test: CallExpression[314,325]
              callee: Identifier[314,318] name="test"
              arguments: Identifier[319,324] name="value"
            consequent: ArrayExpression[328,331]
              elements: null
            alternate: ArrayExpression[334,337]
              elements: Literal[335,336] value=2 raw="2"
      body[3]: ExpressionStatement[341,384]
        expression: CallExpression[341,383]
          callee: MemberExpression[341,352]
            object: Identifier[341,348] name="console"
            property: Identifier[349,352] name="log"
          arguments: ConditionalExpression[353,382]
            test: CallExpression[353,364]
              callee: Identifier[353,357] name="test"
              arguments: Identifier[358,363] name="value"
            consequent: ArrayExpression[367,373]
              elements[0]: Literal[368,369] value=1 raw="1"
              elements[1]: Literal[371,372] value=2 raw="2"
            alternate: ArrayExpression[376,382]
              elements[0]: Literal[377,378] value=3 raw="3"
              elements[1]: Literal[380,381] value=4 raw="4"
      body[4]: ExpressionStatement[386,427]
        expression: CallExpression[386,426]
          callee: MemberExpression[386,397]
            object: Identifier[386,393] name="console"
            property: Identifier[394,397] name="log"
          arguments: ConditionalExpression[398,425]
            test: CallExpression[398,409]
              callee: Identifier[398,402] name="test"
              arguments: Identifier[403,408] name="value"
            consequent: ArrayExpression[412,417]
              elements: Literal[413,416] raw="/a/"
            alternate: ArrayExpression[420,425]
              elements: Literal[421,424] raw="/b/"
  body[5]: ExpressionStatement[430,459]
    expression: CallExpression[430,458]
      callee: MemberExpression[430,441]
        object: Identifier[430,437] name="console"
        property: Identifier[438,441] name="log"
      arguments: CallExpression[442,457]
        callee: MemberExpression[442,452]
          object: Identifier[442,447] name="trace"
          property: Identifier[448,452] name="join"
        arguments: Literal[453,456] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var trace = [];
function test(value) {
  trace.push("test");
  return value;
}
function left() {
  trace.push("left");
  return 1;
}
function right() {
  trace.push("right");
  return 2;
}
for (var value of [true, false]) {
  console.log(test(value) ? [1] : [2]);
  console.log(test(value) ? [left()] : [right()]);
  console.log(test(value) ? [,] : [2]);
  console.log(test(value) ? [1, 2] : [3, 4]);
  console.log(test(value) ? [/a/] : [/b/]);
}
console.log(trace.join(","));
```

## prints {"mode":"minify"}: code

```
var trace=[];function test(value){trace.push("test");return value}function left(){trace.push("left");return 1}function right(){trace.push("right");return 2}for(var value of[true,false]){console.log(test(value)?[1]:[2]);console.log(test(value)?[left()]:[right()]);console.log(test(value)?[,]:[2]);console.log(test(value)?[1,2]:[3,4]);console.log(test(value)?[/a/]:[/b/])}console.log(trace.join(","));
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":true,"ecma":2020}: code

```
var trace=[];function test(e){return trace.push(`test`),e}function left(){return trace.push(`left`),1}function right(){return trace.push(`right`),2}for(var value of[!0,!1])console.log([test(value)?1:2]),console.log(test(value)?[left()]:[right()]),console.log(test(value)?[,]:[2]),console.log(test(value)?[1,2]:[3,4]),console.log(test(value)?[/a/]:[/b/]);console.log(trace.join(`,`));
```

## prints {"mode":"copy"}: code

```
var trace = [];
function test(value) { trace.push("test"); return value; }
function left() { trace.push("left"); return 1; }
function right() { trace.push("right"); return 2; }
for (var value of [true, false]) {
 console.log(test(value) ? [1] : [2]);
 console.log(test(value) ? [left()] : [right()]);
 console.log(test(value) ? [,] : [2]);
 console.log(test(value) ? [1, 2] : [3, 4]);
 console.log(test(value) ? [/a/] : [/b/]);
}
console.log(trace.join(","));

```
