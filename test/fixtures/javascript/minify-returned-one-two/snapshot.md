## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] )[12,13] {[14,15] var[28,31] name[32,40] =[41,42] name[43,53] ([53,54] )[54,55] ,[55,56] name[57,58] =[59,60] name[61,63] +/-[64,65] name[66,68] ;[68,69] var[82,85] name[86,87] =[88,89] name[90,91] /[92,93] num[94,95] ,[95,96] name[97,98] =[99,100] string[101,106|102,105]="Bar" +/-[107,108] name[109,110] ;[110,111] if[124,126] ([127,128] string[128,131|129,130]="x" ==/!=/===/!==[132,134] name[135,136] )[136,137] {[138,139] return[140,146] name[147,149] ;[149,150] }[151,152] else[165,169] return[170,176] name[177,179] ;[179,180] }[189,190] function[199,207] name[208,210] ([210,211] )[211,212] {[213,214] var[227,230] name[232,233] =[234,235] name[236,238] +/-[239,240] name[241,243] ,[243,244] name[245,253] =[254,255] name[256,266] ([266,267] )[267,268] ;[268,269] var[282,285] name[286,287] =[288,289] name[290,291] /[292,293] num[294,295] var[308,311] name[312,313] =[314,315] string[316,321|317,320]="Bar" +/-[322,323] name[324,325] ;[325,326] if[339,341] ([342,343] string[343,346|344,345]="x" ==/!=/===/!==[347,349] name[350,351] )[351,352] {[353,354] return[355,361] name[362,364] ;[364,365] }[366,367] else[380,384] return[385,391] name[392,394] ;[394,395] }[404,405] function[414,422] name[423,425] ([425,426] name[426,427] )[427,428] {[429,430] if[443,445] ([446,447] name[447,448] )[448,449] {[450,451] var[468,471] name[472,473] =[474,475] num[476,477] ;[477,478] return[495,501] name[502,503] ;[503,504] }[517,518] else[531,535] {[536,537] var[554,557] name[558,559] =[560,561] num[562,563] ;[563,564] return[581,587] name[588,589] ;[589,590] }[603,604] }[613,614] end=615
```

## parses: tree

```
Program[0,615] sourceType="module"
  body[0]: FunctionDeclaration[0,190]
    id: Identifier[9,11] name="f1"
    body: BlockStatement[14,190]
      body[0]: VariableDeclaration[28,69] kind="var"
        declarations[0]: VariableDeclarator[32,55]
          id: Identifier[32,40] name="not_used"
          init: CallExpression[43,55]
            callee: Identifier[43,53] name="sideeffect"
        declarations[1]: VariableDeclarator[57,68]
          id: Identifier[57,58] name="x"
          init: BinaryExpression[61,68] operator="+"
            left: Identifier[61,63] name="g1"
            right: Identifier[66,68] name="g2"
      body[1]: VariableDeclaration[82,111] kind="var"
        declarations[0]: VariableDeclarator[86,95]
          id: Identifier[86,87] name="y"
          init: BinaryExpression[90,95] operator="/"
            left: Identifier[90,91] name="x"
            right: Literal[94,95] value=4 raw="4"
        declarations[1]: VariableDeclarator[97,110]
          id: Identifier[97,98] name="z"
          init: BinaryExpression[101,110] operator="+"
            left: Literal[101,106] value="Bar" raw="'Bar'"
            right: Identifier[109,110] name="y"
      body[2]: IfStatement[124,180]
        test: BinaryExpression[128,136] operator="!="
          left: Literal[128,131] value="x" raw="'x'"
          right: Identifier[135,136] name="z"
        consequent: BlockStatement[138,152]
          body: ReturnStatement[140,150]
            argument: Identifier[147,149] name="g9"
        alternate: ReturnStatement[170,180]
          argument: Identifier[177,179] name="g5"
  body[1]: FunctionDeclaration[199,405]
    id: Identifier[208,210] name="f2"
    body: BlockStatement[213,405]
      body[0]: VariableDeclaration[227,269] kind="var"
        declarations[0]: VariableDeclarator[232,243]
          id: Identifier[232,233] name="x"
          init: BinaryExpression[236,243] operator="+"
            left: Identifier[236,238] name="g1"
            right: Identifier[241,243] name="g2"
        declarations[1]: VariableDeclarator[245,268]
          id: Identifier[245,253] name="not_used"
          init: CallExpression[256,268]
            callee: Identifier[256,266] name="sideeffect"
      body[1]: VariableDeclaration[282,295] kind="var"
        declarations: VariableDeclarator[286,295]
          id: Identifier[286,287] name="y"
          init: BinaryExpression[290,295] operator="/"
            left: Identifier[290,291] name="x"
            right: Literal[294,295] value=4 raw="4"
      body[2]: VariableDeclaration[308,326] kind="var"
        declarations: VariableDeclarator[312,325]
          id: Identifier[312,313] name="z"
          init: BinaryExpression[316,325] operator="+"
            left: Literal[316,321] value="Bar" raw="'Bar'"
            right: Identifier[324,325] name="y"
      body[3]: IfStatement[339,395]
        test: BinaryExpression[343,351] operator="!="
          left: Literal[343,346] value="x" raw="'x'"
          right: Identifier[350,351] name="z"
        consequent: BlockStatement[353,367]
          body: ReturnStatement[355,365]
            argument: Identifier[362,364] name="g9"
        alternate: ReturnStatement[385,395]
          argument: Identifier[392,394] name="g5"
  body[2]: FunctionDeclaration[414,614]
    id: Identifier[423,425] name="f3"
    params: Identifier[426,427] name="x"
    body: BlockStatement[429,614]
      body: IfStatement[443,604]
        test: Identifier[447,448] name="x"
        consequent: BlockStatement[450,518]
          body[0]: VariableDeclaration[468,478] kind="var"
            declarations: VariableDeclarator[472,477]
              id: Identifier[472,473] name="a"
              init: Literal[476,477] value=1 raw="1"
          body[1]: ReturnStatement[495,504]
            argument: Identifier[502,503] name="a"
        alternate: BlockStatement[536,604]
          body[0]: VariableDeclaration[554,564] kind="var"
            declarations: VariableDeclarator[558,563]
              id: Identifier[558,559] name="b"
              init: Literal[562,563] value=2 raw="2"
          body[1]: ReturnStatement[581,590]
            argument: Identifier[588,589] name="b"
```

## prints {"mode":"beautify"}: code

```
function f1() {
  var not_used = sideeffect(), x = g1 + g2;
  var y = x / 4, z = "Bar" + y;
  if ("x" != z) {
    return g9;
  } else return g5;
}
function f2() {
  var x = g1 + g2, not_used = sideeffect();
  var y = x / 4;
  var z = "Bar" + y;
  if ("x" != z) {
    return g9;
  } else return g5;
}
function f3(x) {
  if (x) {
    var a = 1;
    return a;
  } else {
    var b = 2;
    return b;
  }
}
```

## prints {"mode":"minify"}: code

```
function f1(){var not_used=sideeffect(),x=g1+g2;var y=x/4,z="Bar"+y;if("x"!=z){return g9}else return g5}function f2(){var x=g1+g2,not_used=sideeffect();var y=x/4;var z="Bar"+y;if("x"!=z){return g9}else return g5}function f3(x){if(x){var a=1;return a}else{var b=2;return b}}
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify"}: code

```
function f1(){return sideeffect(),`Bar`+(g1+g2)/4!=`x`?g9:g5}function f2(){var r=g1+g2;return sideeffect(),`Bar`+r/4!=`x`?g9:g5}function f3(r){return!r+1}
```

## prints {"mode":"copy"}: code

```
function f1() {
            var not_used = sideeffect(), x = g1 + g2;
            var y = x / 4, z = 'Bar' + y;
            if ('x' != z) { return g9; }
            else return g5;
        }
        function f2() {
            var  x = g1 + g2, not_used = sideeffect();
            var y = x / 4
            var z = 'Bar' + y;
            if ('x' != z) { return g9; }
            else return g5;
        }
        function f3(x) {
            if (x) {
                var a = 1;
                return a;
            }
            else {
                var b = 2;
                return b;
            }
        }

```
