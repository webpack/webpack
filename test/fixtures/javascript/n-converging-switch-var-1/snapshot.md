## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[28,29] name[30,33] .[33,34] name[34,38] ([38,39] name[39,40] )[40,41] ;[41,42] return[43,49] name[50,51] ;[51,52] }[53,54] comment[55,137|57,137|55,57]// switch[138,144] ([145,146] name[146,147] ([147,148] num[148,149] )[149,150] )[150,151] {[152,153] default[154,161] :[161,162] var[163,166] name[167,168] ;[168,169] }[170,171] switch[172,178] ([179,180] name[180,181] ([181,182] num[182,183] )[183,184] )[184,185] {[186,187] case[188,192] num[193,194] :[194,195] default[196,203] :[203,204] name[205,206] ([206,207] num[207,208] )[208,209] ;[209,210] var[211,214] name[215,216] ;[216,217] name[218,219] ([219,220] num[220,221] )[221,222] ;[222,223] }[224,225] comment[226,293|228,293|226,228]// if[294,296] ([297,298] name[298,301] .[301,302] name[302,308] )[308,309] switch[310,316] ([317,318] name[318,319] ([319,320] num[320,321] )[321,322] )[322,323] {[324,325] default[326,333] :[333,334] name[335,336] ([336,337] num[337,338] )[338,339] ;[339,340] var[341,344] name[345,346] ;[346,347] }[348,349] if[350,352] ([353,354] name[354,357] .[357,358] name[358,364] )[364,365] switch[366,372] ([373,374] name[374,375] ([375,376] num[376,377] )[377,378] )[378,379] {[380,381] default[382,389] :[389,390] var[391,394] name[395,396] ;[396,397] }[398,399] name[400,407] .[407,408] name[408,411] ([411,412] name[412,415] .[415,416] name[416,420] ([420,421] )[421,422] ,[422,423] name[424,425] ,[425,426] name[427,428] ,[428,429] name[430,431] ,[431,432] name[433,434] )[434,435] ;[435,436] end=437
```

## parses: tree

```
Program[0,437] sourceType="module"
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
  body[4]: IfStatement[294,349]
    test: MemberExpression[298,308]
      object: Identifier[298,301] name="log"
      property: Identifier[302,308] name="length"
    consequent: SwitchStatement[310,349]
      discriminant: CallExpression[318,322]
        callee: Identifier[318,319] name="f"
        arguments: Literal[320,321] value=5 raw="5"
      cases: SwitchCase[326,347]
        consequent[0]: ExpressionStatement[335,340]
          expression: CallExpression[335,339]
            callee: Identifier[335,336] name="f"
            arguments: Literal[337,338] value=6 raw="6"
        consequent[1]: VariableDeclaration[341,347] kind="var"
          declarations: VariableDeclarator[345,346]
            id: Identifier[345,346] name="d"
  body[5]: IfStatement[350,399]
    test: MemberExpression[354,364]
      object: Identifier[354,357] name="log"
      property: Identifier[358,364] name="length"
    consequent: SwitchStatement[366,399]
      discriminant: CallExpression[374,378]
        callee: Identifier[374,375] name="f"
        arguments: Literal[376,377] value=7 raw="7"
      cases: SwitchCase[382,397]
        consequent: VariableDeclaration[391,397] kind="var"
          declarations: VariableDeclarator[395,396]
            id: Identifier[395,396] name="e"
  body[6]: ExpressionStatement[400,436]
    expression: CallExpression[400,435]
      callee: MemberExpression[400,411]
        object: Identifier[400,407] name="console"
        property: Identifier[408,411] name="log"
      arguments[0]: CallExpression[412,422]
        callee: MemberExpression[412,420]
          object: Identifier[412,415] name="log"
          property: Identifier[416,420] name="join"
      arguments[1]: Identifier[424,425] name="b"
      arguments[2]: Identifier[427,428] name="c"
      arguments[3]: Identifier[430,431] name="d"
      arguments[4]: Identifier[433,434] name="e"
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
if (log.length) switch (f(5)) {
  default:
    f(6);
    var d;
}
if (log.length) switch (f(7)) {
  default:
    var e;
}
console.log(log.join(), b, c, d, e);
```

## prints {"mode":"minify"}: code

```
var log=[];function f(v){log.push(v);return v}switch(f(1)){default:var b}switch(f(2)){case 1:default:f(3);var c;f(4)}if(log.length)switch(f(5)){default:f(6);var d}if(log.length)switch(f(7)){default:var e}console.log(log.join(),b,c,d,e);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],b,c;function f(v){return log.push(v),v}f(1),f(2),f(3),f(4);if(log.length){f(5),f(6);var d}if(log.length){f(7);var e}console.log(log.join(),b,c,d,e);
```

## prints {"mode":"copy"}: code

```
var log = [];
function f(v) { log.push(v); return v; }
// A `var` setting nothing that every case falls into is declared after what runs.
switch (f(1)) { default: var b; }
switch (f(2)) { case 1: default: f(3); var c; f(4); }
// As a body it keeps its braces, or stays where nothing else runs.
if (log.length) switch (f(5)) { default: f(6); var d; }
if (log.length) switch (f(7)) { default: var e; }
console.log(log.join(), b, c, d, e);

```
