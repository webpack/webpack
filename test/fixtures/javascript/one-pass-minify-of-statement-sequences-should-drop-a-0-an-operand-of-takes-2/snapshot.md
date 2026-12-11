## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,21] ([21,22] )[22,23] {[24,25] name[27,28] ++/--[28,30] ;[30,31] return[33,39] num[40,41] ;[41,42] }[43,44] function[45,53] name[54,55] ([55,56] name[56,57] ,[57,58] name[59,60] )[60,61] {[62,63] try[65,68] {[69,70] return[73,79] [[80,81] ([81,82] !/~[82,83] name[83,84] |[85,86] num[87,88] )[88,89] <</>>/>>>[90,93] name[94,95] ([95,96] )[96,97] ,[97,98] ([99,100] +/-[100,101] name[101,102] |[103,104] num[105,106] )[106,107] <</>>/>>>[108,111] name[112,113] ([113,114] )[114,115] ,[115,116] ([117,118] name[118,119] *[120,121] name[122,123] |[124,125] num[126,127] )[127,128] <</>>/>>>[129,132] name[133,134] ([134,135] )[135,136] ,[136,137] ([138,139] ++/--[139,141] name[141,142] |[143,144] num[145,146] )[146,147] <</>>/>>>[148,151] name[152,153] ([153,154] )[154,155] ,[155,156] ([157,158] num[158,160]=1n |[161,162] num[163,164] )[164,165] <</>>/>>>[166,169] name[170,171] ([171,172] )[172,173] ][173,174] ;[174,175] }[177,178] catch[179,184] ([185,186] name[186,187] )[187,188] {[189,190] return[193,199] name[200,201] ;[201,202] }[204,205] }[206,207] function[208,216] name[217,218] ([218,219] name[219,220] ,[220,221] name[222,223] )[223,224] {[225,226] return[228,234] [[235,236] ([236,237] !/~[237,238] name[238,239] |[240,241] num[242,243] )[243,244] <</>>/>>>[245,248] name[249,250] ,[250,251] ([252,253] typeof[253,259] name[260,261] |[262,263] num[264,265] )[265,266] <</>>/>>>[267,270] name[271,272] ,[272,273] ([274,275] +/-[275,276] num[276,277] |[278,279] num[280,281] )[281,282] <</>>/>>>[283,286] name[287,288] ,[288,289] ([290,291] !/~[291,292] num[292,293] |[294,295] num[296,297] )[297,298] <</>>/>>>[299,302] name[303,304] ][304,305] ;[305,306] }[307,308] name[309,316] .[316,317] name[317,320] ([320,321] name[321,322] ([322,323] num[323,325]=1n )[325,326] ,[326,327] name[328,329] ([329,330] num[330,331] )[331,332] ,[332,333] name[334,335] ([335,336] num[336,337] ,[337,338] num[339,340] )[340,341] .[341,342] name[342,346] ([346,347] )[347,348] )[348,349] ;[349,350] end=351
```

## parses: tree

```
Program[0,351] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="n"
      init: Literal[8,9] value=0 raw="0"
  body[1]: FunctionDeclaration[11,44]
    id: Identifier[20,21] name="c"
    body: BlockStatement[24,44]
      body[0]: ExpressionStatement[27,31]
        expression: UpdateExpression[27,30] operator="++"
          argument: Identifier[27,28] name="n"
      body[1]: ReturnStatement[33,42]
        argument: Literal[40,41] value=1 raw="1"
  body[2]: FunctionDeclaration[45,207]
    id: Identifier[54,55] name="f"
    params[0]: Identifier[56,57] name="v"
    params[1]: Identifier[59,60] name="s"
    body: BlockStatement[62,207]
      body: TryStatement[65,205]
        block: BlockStatement[69,178]
          body: ReturnStatement[73,175]
            argument: ArrayExpression[80,174]
              elements[0]: BinaryExpression[81,97] operator=">>>"
                left: BinaryExpression[82,88] operator="|"
                  left: UnaryExpression[82,84] prefix operator="~"
                    argument: Identifier[83,84] name="v"
                  right: Literal[87,88] value=0 raw="0"
                right: CallExpression[94,97]
                  callee: Identifier[94,95] name="c"
              elements[1]: BinaryExpression[99,115] operator=">>>"
                left: BinaryExpression[100,106] operator="|"
                  left: UnaryExpression[100,102] prefix operator="-"
                    argument: Identifier[101,102] name="v"
                  right: Literal[105,106] value=0 raw="0"
                right: CallExpression[112,115]
                  callee: Identifier[112,113] name="c"
              elements[2]: BinaryExpression[117,136] operator=">>>"
                left: BinaryExpression[118,127] operator="|"
                  left: BinaryExpression[118,123] operator="*"
                    left: Identifier[118,119] name="v"
                    right: Identifier[122,123] name="v"
                  right: Literal[126,127] value=0 raw="0"
                right: CallExpression[133,136]
                  callee: Identifier[133,134] name="c"
              elements[3]: BinaryExpression[138,155] operator=">>>"
                left: BinaryExpression[139,146] operator="|"
                  left: UpdateExpression[139,142] prefix operator="++"
                    argument: Identifier[141,142] name="v"
                  right: Literal[145,146] value=0 raw="0"
                right: CallExpression[152,155]
                  callee: Identifier[152,153] name="c"
              elements[4]: BinaryExpression[157,173] operator=">>>"
                left: BinaryExpression[158,164] operator="|"
                  left: Literal[158,160] value=1n raw="1n"
                  right: Literal[163,164] value=0 raw="0"
                right: CallExpression[170,173]
                  callee: Identifier[170,171] name="c"
        handler: CatchClause[179,205]
          param: Identifier[186,187] name="e"
          body: BlockStatement[189,205]
            body: ReturnStatement[193,202]
              argument: Identifier[200,201] name="n"
  body[3]: FunctionDeclaration[208,308]
    id: Identifier[217,218] name="g"
    params[0]: Identifier[219,220] name="v"
    params[1]: Identifier[222,223] name="s"
    body: BlockStatement[225,308]
      body: ReturnStatement[228,306]
        argument: ArrayExpression[235,305]
          elements[0]: BinaryExpression[236,250] operator=">>>"
            left: BinaryExpression[237,243] operator="|"
              left: UnaryExpression[237,239] prefix operator="!"
                argument: Identifier[238,239] name="v"
              right: Literal[242,243] value=0 raw="0"
            right: Identifier[249,250] name="s"
          elements[1]: BinaryExpression[252,272] operator=">>>"
            left: BinaryExpression[253,265] operator="|"
              left: UnaryExpression[253,261] prefix operator="typeof"
                argument: Identifier[260,261] name="v"
              right: Literal[264,265] value=0 raw="0"
            right: Identifier[271,272] name="s"
          elements[2]: BinaryExpression[274,288] operator=">>>"
            left: BinaryExpression[275,281] operator="|"
              left: UnaryExpression[275,277] prefix operator="-"
                argument: Literal[276,277] value=1 raw="1"
              right: Literal[280,281] value=0 raw="0"
            right: Identifier[287,288] name="s"
          elements[3]: BinaryExpression[290,304] operator=">>>"
            left: BinaryExpression[291,297] operator="|"
              left: UnaryExpression[291,293] prefix operator="~"
                argument: Literal[292,293] value=5 raw="5"
              right: Literal[296,297] value=0 raw="0"
            right: Identifier[303,304] name="s"
  body[4]: ExpressionStatement[309,350]
    expression: CallExpression[309,349]
      callee: MemberExpression[309,320]
        object: Identifier[309,316] name="console"
        property: Identifier[317,320] name="log"
      arguments[0]: CallExpression[321,326]
        callee: Identifier[321,322] name="f"
        arguments: Literal[323,325] value=1n raw="1n"
      arguments[1]: CallExpression[328,332]
        callee: Identifier[328,329] name="f"
        arguments: Literal[330,331] value=2 raw="2"
      arguments[2]: CallExpression[334,348]
        callee: MemberExpression[334,346]
          object: CallExpression[334,341]
            callee: Identifier[334,335] name="g"
            arguments[0]: Literal[336,337] value=1 raw="1"
            arguments[1]: Literal[339,340] value=1 raw="1"
          property: Identifier[342,346] name="join"
```

## prints {"mode":"beautify"}: code

```
var n = 0;
function c() {
  n++;
  return 1;
}
function f(v, s) {
  try {
    return [
      (~v | 0) >>> c(),
      (-v | 0) >>> c(),
      (v * v | 0) >>> c(),
      (++v | 0) >>> c(),
      (1n | 0) >>> c()
    ];
  } catch (e) {
    return n;
  }
}
function g(v, s) {
  return [(!v | 0) >>> s, (typeof v | 0) >>> s, (-1 | 0) >>> s, (~5 | 0) >>> s];
}
console.log(f(1n), f(2), g(1, 1).join());
```

## prints {"mode":"minify"}: code

```
var n=0;function c(){n++;return 1}function f(v,s){try{return[(~v|0)>>>c(),(-v|0)>>>c(),(v*v|0)>>>c(),(++v|0)>>>c(),(1n|0)>>>c()]}catch(e){return n}}function g(v,s){return[(!v|0)>>>s,(typeof v|0)>>>s,(-1|0)>>>s,(~5|0)>>>s]}console.log(f(1n),f(2),g(1,1).join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var n=0;function c(){return n++,1}function f(v,s){try{return[(~v|0)>>>c(),(-v|0)>>>c(),(v*v|0)>>>c(),(++v|0)>>>c(),(1n|0)>>>c()]}catch(e){return n}}function g(v,s){return[!v>>>s,typeof v>>>s,-1>>>s,-6>>>s]}console.log(f(1n),f(2),g(1,1).join());
```

## prints {"mode":"copy"}: code

```
var n = 0;
function c() {
	n++;
	return 1;
}
function f(v, s) {
	try {
		return [(~v | 0) >>> c(), (-v | 0) >>> c(), (v * v | 0) >>> c(), (++v | 0) >>> c(), (1n | 0) >>> c()];
	} catch (e) {
		return n;
	}
}
function g(v, s) {
	return [(!v | 0) >>> s, (typeof v | 0) >>> s, (-1 | 0) >>> s, (~5 | 0) >>> s];
}
console.log(f(1n), f(2), g(1, 1).join());

```
