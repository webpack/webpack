## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[28,29] name[30,33] .[33,34] name[34,38] ([38,39] name[39,40] )[40,41] ;[41,42] return[43,49] name[50,51] ;[51,52] }[53,54] comment[55,137|57,137|55,57]// switch[138,144] ([145,146] name[146,147] ([147,148] num[148,149] )[149,150] )[150,151] {[152,153] default[154,161] :[161,162] var[163,166] name[167,168] ;[168,169] }[170,171] switch[172,178] ([179,180] name[180,181] ([181,182] num[182,183] )[183,184] )[184,185] {[186,187] case[188,192] num[193,194] :[194,195] default[196,203] :[203,204] name[205,206] ([206,207] num[207,208] )[208,209] ;[209,210] var[211,214] name[215,216] ;[216,217] name[218,219] ([219,220] num[220,221] )[221,222] ;[222,223] }[224,225] comment[226,293|228,293|226,228]// if[294,296] ([297,298] !/~[298,299] name[299,302] .[302,303] name[303,309] )[309,310] switch[311,317] ([318,319] name[319,320] ([320,321] num[321,322] )[322,323] )[323,324] {[325,326] default[327,334] :[334,335] name[336,337] ([337,338] num[338,339] )[339,340] ;[340,341] var[342,345] name[346,347] ;[347,348] }[349,350] if[351,353] ([354,355] name[355,358] .[358,359] name[359,365] )[365,366] switch[367,373] ([374,375] name[375,376] ([376,377] num[377,378] )[378,379] )[379,380] {[381,382] default[383,390] :[390,391] var[392,395] name[396,397] ;[397,398] }[399,400] comment[401,460|403,460|401,403]// if[461,463] ([464,465] name[465,468] .[468,469] name[469,475] )[475,476] switch[477,483] ([484,485] num[485,486] )[486,487] {[488,489] default[490,497] :[497,498] name[499,500] ([500,501] num[501,502] )[502,503] ;[503,504] }[505,506] name[507,514] .[514,515] name[515,518] ([518,519] name[519,522] .[522,523] name[523,527] ([527,528] )[528,529] ,[529,530] name[531,532] ,[532,533] name[534,535] ,[535,536] name[537,538] ,[538,539] name[540,541] )[541,542] ;[542,543] end=544
```

## parses: tree

```
Program[0,544] sourceType="module"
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
  body[2]: SwitchStatement[138,171]
    discriminant: CallExpression[146,150]
      callee: Identifier[146,147] name="f"
      arguments: Literal[148,149] value=1 raw="1"
    cases: SwitchCase[154,169]
      consequent: VariableDeclaration[163,169] kind="var"
        declarations: VariableDeclarator[167,168]
          id: Identifier[167,168] name="b"
  body[3]: SwitchStatement[172,225]
    discriminant: CallExpression[180,184]
      callee: Identifier[180,181] name="f"
      arguments: Literal[182,183] value=2 raw="2"
    cases[0]: SwitchCase[188,195]
      test: Literal[193,194] value=1 raw="1"
    cases[1]: SwitchCase[196,223]
      consequent[0]: ExpressionStatement[205,210]
        expression: CallExpression[205,209]
          callee: Identifier[205,206] name="f"
          arguments: Literal[207,208] value=3 raw="3"
      consequent[1]: VariableDeclaration[211,217] kind="var"
        declarations: VariableDeclarator[215,216]
          id: Identifier[215,216] name="c"
      consequent[2]: ExpressionStatement[218,223]
        expression: CallExpression[218,222]
          callee: Identifier[218,219] name="f"
          arguments: Literal[220,221] value=4 raw="4"
  body[4]: IfStatement[294,350]
    test: UnaryExpression[298,309] prefix operator="!"
      argument: MemberExpression[299,309]
        object: Identifier[299,302] name="log"
        property: Identifier[303,309] name="length"
    consequent: SwitchStatement[311,350]
      discriminant: CallExpression[319,323]
        callee: Identifier[319,320] name="f"
        arguments: Literal[321,322] value=5 raw="5"
      cases: SwitchCase[327,348]
        consequent[0]: ExpressionStatement[336,341]
          expression: CallExpression[336,340]
            callee: Identifier[336,337] name="f"
            arguments: Literal[338,339] value=6 raw="6"
        consequent[1]: VariableDeclaration[342,348] kind="var"
          declarations: VariableDeclarator[346,347]
            id: Identifier[346,347] name="d"
  body[5]: IfStatement[351,400]
    test: MemberExpression[355,365]
      object: Identifier[355,358] name="log"
      property: Identifier[359,365] name="length"
    consequent: SwitchStatement[367,400]
      discriminant: CallExpression[375,379]
        callee: Identifier[375,376] name="f"
        arguments: Literal[377,378] value=7 raw="7"
      cases: SwitchCase[383,398]
        consequent: VariableDeclaration[392,398] kind="var"
          declarations: VariableDeclarator[396,397]
            id: Identifier[396,397] name="e"
  body[6]: IfStatement[461,506]
    test: MemberExpression[465,475]
      object: Identifier[465,468] name="log"
      property: Identifier[469,475] name="length"
    consequent: SwitchStatement[477,506]
      discriminant: Literal[485,486] value=1 raw="1"
      cases: SwitchCase[490,504]
        consequent: ExpressionStatement[499,504]
          expression: CallExpression[499,503]
            callee: Identifier[499,500] name="f"
            arguments: Literal[501,502] value=8 raw="8"
  body[7]: ExpressionStatement[507,543]
    expression: CallExpression[507,542]
      callee: MemberExpression[507,518]
        object: Identifier[507,514] name="console"
        property: Identifier[515,518] name="log"
      arguments[0]: CallExpression[519,529]
        callee: MemberExpression[519,527]
          object: Identifier[519,522] name="log"
          property: Identifier[523,527] name="join"
      arguments[1]: Identifier[531,532] name="b"
      arguments[2]: Identifier[534,535] name="c"
      arguments[3]: Identifier[537,538] name="d"
      arguments[4]: Identifier[540,541] name="e"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function f(v) {
  log.push(v);
  return v;
}
switch (f(1)) {
  default:
    var b;
}
switch (f(2)) {
  case 1:
  default:
    f(3);
    var c;
    f(4);
}
if (!log.length) switch (f(5)) {
  default:
    f(6);
    var d;
}
if (log.length) switch (f(7)) {
  default:
    var e;
}
if (log.length) switch (1) {
  default:
    f(8);
}
console.log(log.join(), b, c, d, e);
```

## prints {"mode":"minify"}: code

```
var log=[];function f(v){log.push(v);return v}switch(f(1)){default:var b}switch(f(2)){case 1:default:f(3);var c;f(4)}if(!log.length)switch(f(5)){default:f(6);var d}if(log.length)switch(f(7)){default:var e}if(log.length)switch(1){default:f(8)}console.log(log.join(),b,c,d,e);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
var log=[],b,c;function f(v){return log.push(v),v}if(f(1),f(2),f(3),f(4),!log.length){f(5),f(6);var d}if(log.length){f(7);var e}log.length&&f(8),console.log(log.join(),b,c,d,e);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":true}: code

```
var log=[],b,c;function f(f){return log.push(f),f}if(f(1),f(2),f(3),f(4),!log.length){f(5),f(6);var d}if(log.length){f(7);var e}log.length&&f(8),console.log(log.join(),b,c,d,e);
```

## prints {"mode":"copy"}: code

```
var log = [];
function f(v) { log.push(v); return v; }
// A `var` setting nothing that every case falls into is declared after what runs.
switch (f(1)) { default: var b; }
switch (f(2)) { case 1: default: f(3); var c; f(4); }
// As a body it keeps its braces, or stays where nothing else runs.
if (!log.length) switch (f(5)) { default: f(6); var d; }
if (log.length) switch (f(7)) { default: var e; }
// A call-only branch still prints as a logical expression.
if (log.length) switch (1) { default: f(8); }
console.log(log.join(), b, c, d, e);

```
