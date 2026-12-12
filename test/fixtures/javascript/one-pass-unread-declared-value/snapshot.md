## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[28,29] name[31,34] .[34,35] name[35,39] ([39,40] name[40,41] )[41,42] ;[42,43] return[45,51] name[52,53] ;[53,54] }[55,56] function[57,65] name[66,77] ([77,78] name[78,79] )[79,80] {[81,82] var[84,87] name[88,89] =[90,91] name[92,93] ?[94,95] name[96,97] ([97,98] num[98,99] )[99,100] :[101,102] num[103,104] ;[104,105] name[107,108] ([108,109] num[109,110] )[110,111] ;[111,112] }[113,114] function[115,123] name[124,131] ([131,132] name[132,133] )[133,134] {[135,136] var[138,141] name[142,143] =[144,145] name[146,147] ||[148,150] name[151,152] ([152,153] num[153,154] )[154,155] ,[155,156] name[159,160] =[161,162] name[163,164] &&[165,167] name[168,169] ([169,170] num[170,171] )[171,172] ;[172,173] name[175,176] ([176,177] num[177,178] )[178,179] ;[179,180] }[181,182] function[183,191] name[192,200] ([200,201] name[201,202] )[202,203] {[204,205] var[207,210] name[211,212] =[213,214] ([215,216] name[216,217] ([217,218] num[218,219] )[219,220] ,[220,221] name[222,223] ?[224,225] name[226,227] ([227,228] num[228,229] )[229,230] :[231,232] num[233,234] )[234,235] ;[235,236] return[238,244] name[245,246] ;[246,247] }[248,249] function[250,258] name[259,263] ([263,264] name[264,265] )[265,266] {[267,268] var[270,273] name[274,275] =[276,277] name[278,279] ?[280,281] name[282,283] ([283,284] num[284,285] )[285,286] :[287,288] num[289,290] ;[290,291] return[293,299] name[300,301] ;[301,302] }[303,304] name[305,316] ([316,317] num[317,318] )[318,319] ;[319,320] name[321,332] ([332,333] num[333,334] )[334,335] ;[335,336] name[337,344] ([344,345] num[345,346] )[346,347] ;[347,348] name[349,356] ([356,357] num[357,358] )[358,359] ;[359,360] name[361,368] .[368,369] name[369,372] ([372,373] name[373,381] ([381,382] num[382,383] )[383,384] ,[384,385] name[386,394] ([394,395] num[395,396] )[396,397] ,[397,398] name[399,403] ([403,404] num[404,405] )[405,406] ,[406,407] name[408,412] ([412,413] num[413,414] )[414,415] ,[415,416] name[417,420] .[420,421] name[421,425] ([425,426] )[426,427] )[427,428] ;[428,429] end=430
```

## parses: tree

```
Program[0,430] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,56]
    id: Identifier[23,24] name="f"
    params: Identifier[25,26] name="n"
    body: BlockStatement[28,56]
      body[0]: ExpressionStatement[31,43]
        expression: CallExpression[31,42]
          callee: MemberExpression[31,39]
            object: Identifier[31,34] name="log"
            property: Identifier[35,39] name="push"
          arguments: Identifier[40,41] name="n"
      body[1]: ReturnStatement[45,54]
        argument: Identifier[52,53] name="n"
  body[2]: FunctionDeclaration[57,114]
    id: Identifier[66,77] name="conditional"
    params: Identifier[78,79] name="x"
    body: BlockStatement[81,114]
      body[0]: VariableDeclaration[84,105] kind="var"
        declarations: VariableDeclarator[88,104]
          id: Identifier[88,89] name="b"
          init: ConditionalExpression[92,104]
            test: Identifier[92,93] name="x"
            consequent: CallExpression[96,100]
              callee: Identifier[96,97] name="f"
              arguments: Literal[98,99] value=1 raw="1"
            alternate: Literal[103,104] value=0 raw="0"
      body[1]: ExpressionStatement[107,112]
        expression: CallExpression[107,111]
          callee: Identifier[107,108] name="f"
          arguments: Literal[109,110] value=2 raw="2"
  body[3]: FunctionDeclaration[115,182]
    id: Identifier[124,131] name="logical"
    params: Identifier[132,133] name="x"
    body: BlockStatement[135,182]
      body[0]: VariableDeclaration[138,173] kind="var"
        declarations[0]: VariableDeclarator[142,155]
          id: Identifier[142,143] name="b"
          init: LogicalExpression[146,155] operator="||"
            left: Identifier[146,147] name="x"
            right: CallExpression[151,155]
              callee: Identifier[151,152] name="f"
              arguments: Literal[153,154] value=3 raw="3"
        declarations[1]: VariableDeclarator[159,172]
          id: Identifier[159,160] name="c"
          init: LogicalExpression[163,172] operator="&&"
            left: Identifier[163,164] name="x"
            right: CallExpression[168,172]
              callee: Identifier[168,169] name="f"
              arguments: Literal[170,171] value=4 raw="4"
      body[1]: ExpressionStatement[175,180]
        expression: CallExpression[175,179]
          callee: Identifier[175,176] name="f"
          arguments: Literal[177,178] value=5 raw="5"
  body[4]: FunctionDeclaration[183,249]
    id: Identifier[192,200] name="sequence"
    params: Identifier[201,202] name="x"
    body: BlockStatement[204,249]
      body[0]: VariableDeclaration[207,236] kind="var"
        declarations: VariableDeclarator[211,235]
          id: Identifier[211,212] name="b"
          init: SequenceExpression[216,234]
            expressions[0]: CallExpression[216,220]
              callee: Identifier[216,217] name="f"
              arguments: Literal[218,219] value=6 raw="6"
            expressions[1]: ConditionalExpression[222,234]
              test: Identifier[222,223] name="x"
              consequent: CallExpression[226,230]
                callee: Identifier[226,227] name="f"
                arguments: Literal[228,229] value=7 raw="7"
              alternate: Literal[233,234] value=0 raw="0"
      body[1]: ReturnStatement[238,247]
        argument: Identifier[245,246] name="x"
  body[5]: FunctionDeclaration[250,304]
    id: Identifier[259,263] name="kept"
    params: Identifier[264,265] name="x"
    body: BlockStatement[267,304]
      body[0]: VariableDeclaration[270,291] kind="var"
        declarations: VariableDeclarator[274,290]
          id: Identifier[274,275] name="b"
          init: ConditionalExpression[278,290]
            test: Identifier[278,279] name="x"
            consequent: CallExpression[282,286]
              callee: Identifier[282,283] name="f"
              arguments: Literal[284,285] value=8 raw="8"
            alternate: Literal[289,290] value=0 raw="0"
      body[1]: ReturnStatement[293,302]
        argument: Identifier[300,301] name="b"
  body[6]: ExpressionStatement[305,320]
    expression: CallExpression[305,319]
      callee: Identifier[305,316] name="conditional"
      arguments: Literal[317,318] value=0 raw="0"
  body[7]: ExpressionStatement[321,336]
    expression: CallExpression[321,335]
      callee: Identifier[321,332] name="conditional"
      arguments: Literal[333,334] value=1 raw="1"
  body[8]: ExpressionStatement[337,348]
    expression: CallExpression[337,347]
      callee: Identifier[337,344] name="logical"
      arguments: Literal[345,346] value=0 raw="0"
  body[9]: ExpressionStatement[349,360]
    expression: CallExpression[349,359]
      callee: Identifier[349,356] name="logical"
      arguments: Literal[357,358] value=1 raw="1"
  body[10]: ExpressionStatement[361,429]
    expression: CallExpression[361,428]
      callee: MemberExpression[361,372]
        object: Identifier[361,368] name="console"
        property: Identifier[369,372] name="log"
      arguments[0]: CallExpression[373,384]
        callee: Identifier[373,381] name="sequence"
        arguments: Literal[382,383] value=0 raw="0"
      arguments[1]: CallExpression[386,397]
        callee: Identifier[386,394] name="sequence"
        arguments: Literal[395,396] value=1 raw="1"
      arguments[2]: CallExpression[399,406]
        callee: Identifier[399,403] name="kept"
        arguments: Literal[404,405] value=0 raw="0"
      arguments[3]: CallExpression[408,415]
        callee: Identifier[408,412] name="kept"
        arguments: Literal[413,414] value=1 raw="1"
      arguments[4]: CallExpression[417,427]
        callee: MemberExpression[417,425]
          object: Identifier[417,420] name="log"
          property: Identifier[421,425] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function f(n) {
  log.push(n);
  return n;
}
function conditional(x) {
  var b = x ? f(1) : 0;
  f(2);
}
function logical(x) {
  var b = x || f(3), c = x && f(4);
  f(5);
}
function sequence(x) {
  var b = (f(6), x ? f(7) : 0);
  return x;
}
function kept(x) {
  var b = x ? f(8) : 0;
  return b;
}
conditional(0);
conditional(1);
logical(0);
logical(1);
console.log(sequence(0), sequence(1), kept(0), kept(1), log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function f(n){log.push(n);return n}function conditional(x){var b=x?f(1):0;f(2)}function logical(x){var b=x||f(3),c=x&&f(4);f(5)}function sequence(x){var b=(f(6),x?f(7):0);return x}function kept(x){var b=x?f(8):0;return b}conditional(0);conditional(1);logical(0);logical(1);console.log(sequence(0),sequence(1),kept(0),kept(1),log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function f(n){return log.push(n),n}function conditional(x){x&&f(1),f(2)}function logical(x){x||f(3),x&&f(4),f(5)}function sequence(x){return f(6),x&&f(7),x}function kept(x){return x?f(8):0}conditional(0),conditional(1),logical(0),logical(1),console.log(sequence(0),sequence(1),kept(0),kept(1),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function f(n){return log.push(n),n}function conditional(x){x&&f(1),f(2)}function logical(x){x||f(3),x&&f(4),f(5)}function sequence(x){return f(6),x&&f(7),x}function kept(x){return x?f(8):0}conditional(0),conditional(1),logical(0),logical(1),console.log(sequence(0),sequence(1),kept(0),kept(1),log.join());
```

## prints {"mode":"minify","compress":{"keep_fnames":true},"mangle":{"keep_fnames":true}}: code

```
var log=[];function f(n){return log.push(n),n}function conditional(n){n&&f(1),f(2)}function logical(n){n||f(3),n&&f(4),f(5)}function sequence(n){return f(6),n&&f(7),n}function kept(n){return n?f(8):0}conditional(0),conditional(1),logical(0),logical(1),console.log(sequence(0),sequence(1),kept(0),kept(1),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function f(n) {
	log.push(n);
	return n;
}
function conditional(x) {
	var b = x ? f(1) : 0;
	f(2);
}
function logical(x) {
	var b = x || f(3),
		c = x && f(4);
	f(5);
}
function sequence(x) {
	var b = (f(6), x ? f(7) : 0);
	return x;
}
function kept(x) {
	var b = x ? f(8) : 0;
	return b;
}
conditional(0);
conditional(1);
logical(0);
logical(1);
console.log(sequence(0), sequence(1), kept(0), kept(1), log.join());

```
