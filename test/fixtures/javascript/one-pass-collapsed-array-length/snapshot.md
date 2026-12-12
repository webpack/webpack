## tokenizes: tokens

```
comment[0,72|2,72|0,2]// var[73,76] name[77,81] =[82,83] [[84,85] num[85,86] ,[86,87] num[88,89] ][89,90] ;[90,91] name[92,99] .[99,100] name[100,103] ([103,104] name[104,108] .[108,109] name[109,115] )[115,116] ;[116,117] var[118,121] name[122,127] =[128,129] [[130,131] num[131,132] ,[132,133] ,[134,135] num[136,137] ,[137,138] ,[139,140] ][140,141] ;[141,142] name[143,150] .[150,151] name[151,154] ([154,155] name[155,160] [[160,161] string[161,169|162,168]="length" ][169,170] )[170,171] ;[171,172] comment[173,236|175,236|173,175]// function[237,245] name[246,250] ([250,251] )[251,252] {[253,254] name[256,263] .[263,264] name[264,267] ([267,268] string[268,274|269,273]="side" )[274,275] ;[275,276] return[278,284] num[285,286] ;[286,287] }[288,289] var[290,293] name[294,300] =[301,302] [[303,304] name[304,308] ([308,309] )[309,310] ,[310,311] num[312,313] ][313,314] ;[314,315] name[316,323] .[323,324] name[324,327] ([327,328] name[328,334] .[334,335] name[335,341] )[341,342] ;[342,343] var[344,347] name[348,354] =[355,356] [[357,358] num[358,359] ,[359,360] num[361,362] ][362,363] ;[363,364] name[365,371] .[371,372] name[372,376] ([376,377] num[377,378] )[378,379] ;[379,380] name[381,388] .[388,389] name[389,392] ([392,393] name[393,399] .[399,400] name[400,406] )[406,407] ;[407,408] function[409,417] name[418,423] ([423,424] )[424,425] {[426,427] var[429,432] name[433,438] =[439,440] [[441,442] num[442,443] ,[443,444] num[445,446] ,[446,447] num[448,449] ][449,450] ;[450,451] return[453,459] name[460,465] .[465,466] name[466,472] ;[472,473] }[474,475] name[476,483] .[483,484] name[484,487] ([487,488] name[488,493] ([493,494] )[494,495] )[495,496] ;[496,497] end=498
```

## parses: tree

```
Program[0,498] sourceType="module"
  body[0]: VariableDeclaration[73,91] kind="var"
    declarations: VariableDeclarator[77,90]
      id: Identifier[77,81] name="pair"
      init: ArrayExpression[84,90]
        elements[0]: Literal[85,86] value=1 raw="1"
        elements[1]: Literal[88,89] value=2 raw="2"
  body[1]: ExpressionStatement[92,117]
    expression: CallExpression[92,116]
      callee: MemberExpression[92,103]
        object: Identifier[92,99] name="console"
        property: Identifier[100,103] name="log"
      arguments: MemberExpression[104,115]
        object: Identifier[104,108] name="pair"
        property: Identifier[109,115] name="length"
  body[2]: VariableDeclaration[118,142] kind="var"
    declarations: VariableDeclarator[122,141]
      id: Identifier[122,127] name="holes"
      init: ArrayExpression[130,141]
        elements[0]: Literal[131,132] value=1 raw="1"
        elements[1]: null
        elements[2]: Literal[136,137] value=3 raw="3"
        elements[3]: null
  body[3]: ExpressionStatement[143,172]
    expression: CallExpression[143,171]
      callee: MemberExpression[143,154]
        object: Identifier[143,150] name="console"
        property: Identifier[151,154] name="log"
      arguments: MemberExpression[155,170] computed
        object: Identifier[155,160] name="holes"
        property: Literal[161,169] value="length" raw="\"length\""
  body[4]: FunctionDeclaration[237,289]
    id: Identifier[246,250] name="side"
    body: BlockStatement[253,289]
      body[0]: ExpressionStatement[256,276]
        expression: CallExpression[256,275]
          callee: MemberExpression[256,267]
            object: Identifier[256,263] name="console"
            property: Identifier[264,267] name="log"
          arguments: Literal[268,274] value="side" raw="\"side\""
      body[1]: ReturnStatement[278,287]
        argument: Literal[285,286] value=0 raw="0"
  body[5]: VariableDeclaration[290,315] kind="var"
    declarations: VariableDeclarator[294,314]
      id: Identifier[294,300] name="called"
      init: ArrayExpression[303,314]
        elements[0]: CallExpression[304,310]
          callee: Identifier[304,308] name="side"
        elements[1]: Literal[312,313] value=2 raw="2"
  body[6]: ExpressionStatement[316,343]
    expression: CallExpression[316,342]
      callee: MemberExpression[316,327]
        object: Identifier[316,323] name="console"
        property: Identifier[324,327] name="log"
      arguments: MemberExpression[328,341]
        object: Identifier[328,334] name="called"
        property: Identifier[335,341] name="length"
  body[7]: VariableDeclaration[344,364] kind="var"
    declarations: VariableDeclarator[348,363]
      id: Identifier[348,354] name="pushed"
      init: ArrayExpression[357,363]
        elements[0]: Literal[358,359] value=1 raw="1"
        elements[1]: Literal[361,362] value=2 raw="2"
  body[8]: ExpressionStatement[365,380]
    expression: CallExpression[365,379]
      callee: MemberExpression[365,376]
        object: Identifier[365,371] name="pushed"
        property: Identifier[372,376] name="push"
      arguments: Literal[377,378] value=3 raw="3"
  body[9]: ExpressionStatement[381,408]
    expression: CallExpression[381,407]
      callee: MemberExpression[381,392]
        object: Identifier[381,388] name="console"
        property: Identifier[389,392] name="log"
      arguments: MemberExpression[393,406]
        object: Identifier[393,399] name="pushed"
        property: Identifier[400,406] name="length"
  body[10]: FunctionDeclaration[409,475]
    id: Identifier[418,423] name="later"
    body: BlockStatement[426,475]
      body[0]: VariableDeclaration[429,451] kind="var"
        declarations: VariableDeclarator[433,450]
          id: Identifier[433,438] name="inner"
          init: ArrayExpression[441,450]
            elements[0]: Literal[442,443] value=1 raw="1"
            elements[1]: Literal[445,446] value=2 raw="2"
            elements[2]: Literal[448,449] value=3 raw="3"
      body[1]: ReturnStatement[453,473]
        argument: MemberExpression[460,472]
          object: Identifier[460,465] name="inner"
          property: Identifier[466,472] name="length"
  body[11]: ExpressionStatement[476,497]
    expression: CallExpression[476,496]
      callee: MemberExpression[476,487]
        object: Identifier[476,483] name="console"
        property: Identifier[484,487] name="log"
      arguments: CallExpression[488,495]
        callee: Identifier[488,493] name="later"
```

## prints {"mode":"beautify"}: code

```
var pair = [1, 2];
console.log(pair.length);
var holes = [1, , 3, ,];
console.log(holes["length"]);
function side() {
  console.log("side");
  return 0;
}
var called = [side(), 2];
console.log(called.length);
var pushed = [1, 2];
pushed.push(3);
console.log(pushed.length);
function later() {
  var inner = [1, 2, 3];
  return inner.length;
}
console.log(later());
```

## prints {"mode":"minify"}: code

```
var pair=[1,2];console.log(pair.length);var holes=[1,,3,,];console.log(holes["length"]);function side(){console.log("side");return 0}var called=[side(),2];console.log(called.length);var pushed=[1,2];pushed.push(3);console.log(pushed.length);function later(){var inner=[1,2,3];return inner.length}console.log(later());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(2),console.log(4);var called=[(console.log("side"),0),2];console.log(called.length);var pushed=[1,2];pushed.push(3),console.log(pushed.length),console.log(3);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var pair=[1,2];console.log(pair.length);var holes=[1,,3,,];console.log(holes.length);function side(){return console.log("side"),0}var called=[side(),2];console.log(called.length);var pushed=[1,2];pushed.push(3),console.log(pushed.length);function later(){return 3}console.log(later());
```

## prints {"mode":"copy"}: code

```
// A name an array of literals collapses into reads that array's length.
var pair = [1, 2];
console.log(pair.length);
var holes = [1, , 3, ,];
console.log(holes["length"]);
// An element running code, or a write between, keeps the read.
function side() {
	console.log("side");
	return 0;
}
var called = [side(), 2];
console.log(called.length);
var pushed = [1, 2];
pushed.push(3);
console.log(pushed.length);
function later() {
	var inner = [1, 2, 3];
	return inner.length;
}
console.log(later());

```
