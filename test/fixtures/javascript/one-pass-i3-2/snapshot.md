## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,17] )[17,18] {[19,20] var[22,25] name[26,27] =[28,29] name[30,31] ([31,32] name[32,33] )[33,34] ;[34,35] return[37,43] [[44,45] [[45,46] num[46,47] ][47,48] ,[48,49] [[50,51] name[51,52] ,[52,53] name[54,55] ][55,56] ][56,57] ;[57,58] }[59,60] function[61,69] name[70,75] ([75,76] name[76,77] )[77,78] {[79,80] var[82,85] name[86,87] =[88,89] name[90,91] ([91,92] name[92,93] )[93,94] ;[94,95] return[97,103] [[104,105] [[105,106] ,[106,107] num[108,109] ][109,110] ,[110,111] name[112,113] ][113,114] ;[114,115] }[116,117] function[118,126] name[127,133] ([133,134] name[134,135] )[135,136] {[137,138] var[140,143] name[144,145] =[146,147] name[148,149] ([149,150] name[150,151] )[151,152] ;[152,153] return[155,161] [[162,163] [[163,164] ...[164,167] name[167,168] ][168,169] ,[169,170] name[171,172] ][172,173] ;[173,174] }[175,176] function[177,185] name[186,190] ([190,191] name[191,192] )[192,193] {[194,195] var[197,200] name[201,202] =[203,204] name[205,206] ([206,207] name[207,208] )[208,209] ;[209,210] return[212,218] [[219,220] [[220,221] name[221,222] ([222,223] )[223,224] ][224,225] ,[225,226] name[227,228] ][228,229] ;[229,230] }[231,232] function[233,241] name[242,243] ([243,244] name[244,245] )[245,246] {[247,248] return[250,256] name[257,258] +/-[259,260] num[261,262] ;[262,263] }[264,265] function[266,274] name[275,276] ([276,277] )[277,278] {[279,280] return[282,288] name[289,290] ([290,291] num[291,292] )[292,293] ;[293,294] }[295,296] name[297,304] .[304,305] name[305,308] ([308,309] name[309,315] ([315,316] num[316,317] )[317,318] ,[318,319] name[320,325] ([325,326] num[326,327] )[327,328] ,[328,329] name[330,336] ([336,337] [[337,338] num[338,339] ][339,340] )[340,341] ,[341,342] name[343,347] ([347,348] num[348,349] )[349,350] )[350,351] ;[351,352] end=353
```

## parses: tree

```
Program[0,353] sourceType="module"
  body[0]: FunctionDeclaration[0,60]
    id: Identifier[9,15] name="nested"
    params: Identifier[16,17] name="x"
    body: BlockStatement[19,60]
      body[0]: VariableDeclaration[22,35] kind="var"
        declarations: VariableDeclarator[26,34]
          id: Identifier[26,27] name="y"
          init: CallExpression[30,34]
            callee: Identifier[30,31] name="g"
            arguments: Identifier[32,33] name="x"
      body[1]: ReturnStatement[37,58]
        argument: ArrayExpression[44,57]
          elements[0]: ArrayExpression[45,48]
            elements: Literal[46,47] value=3 raw="3"
          elements[1]: ArrayExpression[50,56]
            elements[0]: Identifier[51,52] name="y"
            elements[1]: Identifier[54,55] name="x"
  body[1]: FunctionDeclaration[61,117]
    id: Identifier[70,75] name="holes"
    params: Identifier[76,77] name="x"
    body: BlockStatement[79,117]
      body[0]: VariableDeclaration[82,95] kind="var"
        declarations: VariableDeclarator[86,94]
          id: Identifier[86,87] name="y"
          init: CallExpression[90,94]
            callee: Identifier[90,91] name="g"
            arguments: Identifier[92,93] name="x"
      body[1]: ReturnStatement[97,115]
        argument: ArrayExpression[104,114]
          elements[0]: ArrayExpression[105,110]
            elements[0]: null
            elements[1]: Literal[108,109] value=1 raw="1"
          elements[1]: Identifier[112,113] name="y"
  body[2]: FunctionDeclaration[118,176]
    id: Identifier[127,133] name="spread"
    params: Identifier[134,135] name="x"
    body: BlockStatement[137,176]
      body[0]: VariableDeclaration[140,153] kind="var"
        declarations: VariableDeclarator[144,152]
          id: Identifier[144,145] name="y"
          init: CallExpression[148,152]
            callee: Identifier[148,149] name="g"
            arguments: Identifier[150,151] name="x"
      body[1]: ReturnStatement[155,174]
        argument: ArrayExpression[162,173]
          elements[0]: ArrayExpression[163,169]
            elements: SpreadElement[164,168]
              argument: Identifier[167,168] name="x"
          elements[1]: Identifier[171,172] name="y"
  body[3]: FunctionDeclaration[177,232]
    id: Identifier[186,190] name="call"
    params: Identifier[191,192] name="x"
    body: BlockStatement[194,232]
      body[0]: VariableDeclaration[197,210] kind="var"
        declarations: VariableDeclarator[201,209]
          id: Identifier[201,202] name="y"
          init: CallExpression[205,209]
            callee: Identifier[205,206] name="g"
            arguments: Identifier[207,208] name="x"
      body[1]: ReturnStatement[212,230]
        argument: ArrayExpression[219,229]
          elements[0]: ArrayExpression[220,225]
            elements: CallExpression[221,224]
              callee: Identifier[221,222] name="h"
          elements[1]: Identifier[227,228] name="y"
  body[4]: FunctionDeclaration[233,265]
    id: Identifier[242,243] name="g"
    params: Identifier[244,245] name="v"
    body: BlockStatement[247,265]
      body: ReturnStatement[250,263]
        argument: BinaryExpression[257,262] operator="+"
          left: Identifier[257,258] name="v"
          right: Literal[261,262] value=1 raw="1"
  body[5]: FunctionDeclaration[266,296]
    id: Identifier[275,276] name="h"
    body: BlockStatement[279,296]
      body: ReturnStatement[282,294]
        argument: CallExpression[289,293]
          callee: Identifier[289,290] name="g"
          arguments: Literal[291,292] value=0 raw="0"
  body[6]: ExpressionStatement[297,352]
    expression: CallExpression[297,351]
      callee: MemberExpression[297,308]
        object: Identifier[297,304] name="console"
        property: Identifier[305,308] name="log"
      arguments[0]: CallExpression[309,318]
        callee: Identifier[309,315] name="nested"
        arguments: Literal[316,317] value=1 raw="1"
      arguments[1]: CallExpression[320,328]
        callee: Identifier[320,325] name="holes"
        arguments: Literal[326,327] value=2 raw="2"
      arguments[2]: CallExpression[330,341]
        callee: Identifier[330,336] name="spread"
        arguments: ArrayExpression[337,340]
          elements: Literal[338,339] value=3 raw="3"
      arguments[3]: CallExpression[343,350]
        callee: Identifier[343,347] name="call"
        arguments: Literal[348,349] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function nested(x) {
  var y = g(x);
  return [[3], [y, x]];
}
function holes(x) {
  var y = g(x);
  return [[, 1], y];
}
function spread(x) {
  var y = g(x);
  return [[...x], y];
}
function call(x) {
  var y = g(x);
  return [[h()], y];
}
function g(v) {
  return v + 1;
}
function h() {
  return g(0);
}
console.log(nested(1), holes(2), spread([3]), call(4));
```

## prints {"mode":"minify"}: code

```
function nested(x){var y=g(x);return[[3],[y,x]]}function holes(x){var y=g(x);return[[,1],y]}function spread(x){var y=g(x);return[[...x],y]}function call(x){var y=g(x);return[[h()],y]}function g(v){return v+1}function h(){return g(0)}console.log(nested(1),holes(2),spread([3]),call(4));
```

## prints {"mode":"copy"}: code

```
function nested(x) {
	var y = g(x);
	return [[3], [y, x]];
}
function holes(x) {
	var y = g(x);
	return [[, 1], y];
}
function spread(x) {
	var y = g(x);
	return [[...x], y];
}
function call(x) {
	var y = g(x);
	return [[h()], y];
}
function g(v) {
	return v + 1;
}
function h() {
	return g(0);
}
console.log(nested(1), holes(2), spread([3]), call(4));

```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function nested(x){return[[3],[g(x),x]]}function holes(x){return[[,1],g(x)]}function spread(x){var y=g(x);return[[...x],y]}function call(x){var y=g(x);return[[h()],y]}function g(v){return v+1}function h(){return g(0)}console.log(nested(1),holes(2),spread([3]),call(4));
```
