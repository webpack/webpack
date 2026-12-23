## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] ,[15,16] name[17,21] )[21,22] {[23,24] var[26,29] name[30,31] =[32,33] name[34,38] ([38,39] )[39,40] ,[40,41] name[42,43] =[44,45] name[46,50] ([50,51] )[51,52] ,[52,53] name[54,55] =[56,57] name[58,59] +/-[60,61] name[62,63] ,[63,64] name[65,66] =[67,68] name[69,70] =[71,72] name[73,74] ;[74,75] return[77,83] name[84,85] +/-[86,87] name[88,89] ;[89,90] }[91,92] function[93,101] name[102,107] ([107,108] name[108,109] ,[109,110] name[111,115] )[115,116] {[117,118] var[120,123] name[124,125] =[126,127] name[128,132] ([132,133] )[133,134] ,[134,135] name[136,137] =[138,139] name[140,144] ([144,145] )[145,146] ,[146,147] name[148,149] =[150,151] name[152,153] =[154,155] name[156,157] ,[157,158] name[159,160] =[161,162] name[163,164] +/-[165,166] name[167,168] ;[168,169] return[171,177] name[178,179] +/-[180,181] name[182,183] ;[183,184] }[185,186] function[187,195] name[196,204] ([204,205] name[205,206] ,[206,207] name[208,212] )[212,213] {[214,215] var[217,220] name[221,222] =[223,224] name[225,229] ([229,230] )[230,231] ,[231,232] name[233,234] =[235,236] name[237,241] ([241,242] )[242,243] ,[243,244] name[245,246] =[247,248] name[249,250] =[251,252] name[253,254] ,[254,255] name[256,257] =[258,259] name[260,261] +/-[262,263] name[264,265] ;[265,266] return[268,274] [[275,276] name[276,277] +/-[278,279] name[280,281] ,[281,282] name[283,284] ][284,285] ;[285,286] }[287,288] function[289,297] name[298,305] ([305,306] name[306,307] )[307,308] {[309,310] var[312,315] name[316,317] ,[317,318] name[319,320] =[321,322] name[323,324] =[325,326] name[327,328] ,[328,329] name[330,331] =[332,333] name[334,343] [[343,344] num[344,345] ][345,346] =[347,348] num[349,350] ;[350,351] return[353,359] name[360,361] +/-[362,363] name[364,365] ;[365,366] }[367,368] var[369,372] name[373,378] =[379,380] num[381,382] ;[382,383] function[384,392] name[393,397] ([397,398] )[398,399] {[400,401] return[403,409] ++/--[410,412] name[412,417] ;[417,418] }[419,420] for[421,424] ([425,426] const[426,431] name[432,441] name[442,444] [[445,446] name[446,450] ,[450,451] name[452,457] ,[457,458] name[459,467] ,[467,468] name[469,476] ][476,477] )[477,478] {[479,480] name[482,489] .[489,490] name[490,493] ([493,494] name[494,500] ([500,501] name[501,510] ([510,511] num[511,512] ,[512,513] name[514,518] )[518,519] )[519,520] ,[520,521] name[522,527] )[527,528] ;[528,529] }[530,531] end=532
```

## parses: tree

```
Program[0,532] sourceType="module"
  body[0]: FunctionDeclaration[0,92]
    id: Identifier[9,13] name="left"
    params[0]: Identifier[14,15] name="x"
    params[1]: Identifier[17,21] name="next"
    body: BlockStatement[23,92]
      body[0]: VariableDeclaration[26,75] kind="var"
        declarations[0]: VariableDeclarator[30,40]
          id: Identifier[30,31] name="w"
          init: CallExpression[34,40]
            callee: Identifier[34,38] name="next"
        declarations[1]: VariableDeclarator[42,52]
          id: Identifier[42,43] name="v"
          init: CallExpression[46,52]
            callee: Identifier[46,50] name="next"
        declarations[2]: VariableDeclarator[54,63]
          id: Identifier[54,55] name="c"
          init: BinaryExpression[58,63] operator="-"
            left: Identifier[58,59] name="v"
            right: Identifier[62,63] name="x"
        declarations[3]: VariableDeclarator[65,74]
          id: Identifier[65,66] name="b"
          init: AssignmentExpression[69,74] operator="="
            left: Identifier[69,70] name="w"
            right: Identifier[73,74] name="x"
      body[1]: ReturnStatement[77,90]
        argument: BinaryExpression[84,89] operator="-"
          left: Identifier[84,85] name="b"
          right: Identifier[88,89] name="c"
  body[1]: FunctionDeclaration[93,186]
    id: Identifier[102,107] name="right"
    params[0]: Identifier[108,109] name="x"
    params[1]: Identifier[111,115] name="next"
    body: BlockStatement[117,186]
      body[0]: VariableDeclaration[120,169] kind="var"
        declarations[0]: VariableDeclarator[124,134]
          id: Identifier[124,125] name="w"
          init: CallExpression[128,134]
            callee: Identifier[128,132] name="next"
        declarations[1]: VariableDeclarator[136,146]
          id: Identifier[136,137] name="v"
          init: CallExpression[140,146]
            callee: Identifier[140,144] name="next"
        declarations[2]: VariableDeclarator[148,157]
          id: Identifier[148,149] name="b"
          init: AssignmentExpression[152,157] operator="="
            left: Identifier[152,153] name="w"
            right: Identifier[156,157] name="x"
        declarations[3]: VariableDeclarator[159,168]
          id: Identifier[159,160] name="c"
          init: BinaryExpression[163,168] operator="-"
            left: Identifier[163,164] name="v"
            right: Identifier[167,168] name="x"
      body[1]: ReturnStatement[171,184]
        argument: BinaryExpression[178,183] operator="-"
          left: Identifier[178,179] name="c"
          right: Identifier[182,183] name="b"
  body[2]: FunctionDeclaration[187,288]
    id: Identifier[196,204] name="observed"
    params[0]: Identifier[205,206] name="x"
    params[1]: Identifier[208,212] name="next"
    body: BlockStatement[214,288]
      body[0]: VariableDeclaration[217,266] kind="var"
        declarations[0]: VariableDeclarator[221,231]
          id: Identifier[221,222] name="w"
          init: CallExpression[225,231]
            callee: Identifier[225,229] name="next"
        declarations[1]: VariableDeclarator[233,243]
          id: Identifier[233,234] name="v"
          init: CallExpression[237,243]
            callee: Identifier[237,241] name="next"
        declarations[2]: VariableDeclarator[245,254]
          id: Identifier[245,246] name="b"
          init: AssignmentExpression[249,254] operator="="
            left: Identifier[249,250] name="w"
            right: Identifier[253,254] name="x"
        declarations[3]: VariableDeclarator[256,265]
          id: Identifier[256,257] name="c"
          init: BinaryExpression[260,265] operator="-"
            left: Identifier[260,261] name="v"
            right: Identifier[264,265] name="x"
      body[1]: ReturnStatement[268,286]
        argument: ArrayExpression[275,285]
          elements[0]: BinaryExpression[276,281] operator="-"
            left: Identifier[276,277] name="c"
            right: Identifier[280,281] name="b"
          elements[1]: Identifier[283,284] name="w"
  body[3]: FunctionDeclaration[289,368]
    id: Identifier[298,305] name="aliased"
    params: Identifier[306,307] name="x"
    body: BlockStatement[309,368]
      body[0]: VariableDeclaration[312,351] kind="var"
        declarations[0]: VariableDeclarator[316,317]
          id: Identifier[316,317] name="w"
        declarations[1]: VariableDeclarator[319,328]
          id: Identifier[319,320] name="b"
          init: AssignmentExpression[323,328] operator="="
            left: Identifier[323,324] name="w"
            right: Identifier[327,328] name="x"
        declarations[2]: VariableDeclarator[330,350]
          id: Identifier[330,331] name="c"
          init: AssignmentExpression[334,350] operator="="
            left: MemberExpression[334,346] computed
              object: Identifier[334,343] name="arguments"
              property: Literal[344,345] value=0 raw="0"
            right: Literal[349,350] value=9 raw="9"
      body[1]: ReturnStatement[353,366]
        argument: BinaryExpression[360,365] operator="-"
          left: Identifier[360,361] name="c"
          right: Identifier[364,365] name="b"
  body[4]: VariableDeclaration[369,383] kind="var"
    declarations: VariableDeclarator[373,382]
      id: Identifier[373,378] name="count"
      init: Literal[381,382] value=0 raw="0"
  body[5]: FunctionDeclaration[384,420]
    id: Identifier[393,397] name="next"
    body: BlockStatement[400,420]
      body: ReturnStatement[403,418]
        argument: UpdateExpression[410,417] prefix operator="++"
          argument: Identifier[412,417] name="count"
  body[6]: ForOfStatement[421,531]
    left: VariableDeclaration[426,441] kind="const"
      declarations: VariableDeclarator[432,441]
        id: Identifier[432,441] name="calculate"
    right: ArrayExpression[445,477]
      elements[0]: Identifier[446,450] name="left"
      elements[1]: Identifier[452,457] name="right"
      elements[2]: Identifier[459,467] name="observed"
      elements[3]: Identifier[469,476] name="aliased"
    body: BlockStatement[479,531]
      body: ExpressionStatement[482,529]
        expression: CallExpression[482,528]
          callee: MemberExpression[482,493]
            object: Identifier[482,489] name="console"
            property: Identifier[490,493] name="log"
          arguments[0]: CallExpression[494,520]
            callee: Identifier[494,500] name="String"
            arguments: CallExpression[501,519]
              callee: Identifier[501,510] name="calculate"
              arguments[0]: Literal[511,512] value=4 raw="4"
              arguments[1]: Identifier[514,518] name="next"
          arguments[1]: Identifier[522,527] name="count"
```

## prints {"mode":"beautify"}: code

```
function left(x, next) {
  var w = next(), v = next(), c = v - x, b = w = x;
  return b - c;
}
function right(x, next) {
  var w = next(), v = next(), b = w = x, c = v - x;
  return c - b;
}
function observed(x, next) {
  var w = next(), v = next(), b = w = x, c = v - x;
  return [c - b, w];
}
function aliased(x) {
  var w, b = w = x, c = arguments[0] = 9;
  return c - b;
}
var count = 0;
function next() {
  return ++count;
}
for (const calculate of [left, right, observed, aliased]) {
  console.log(String(calculate(4, next)), count);
}
```

## prints {"mode":"minify"}: code

```
function left(x,next){var w=next(),v=next(),c=v-x,b=w=x;return b-c}function right(x,next){var w=next(),v=next(),b=w=x,c=v-x;return c-b}function observed(x,next){var w=next(),v=next(),b=w=x,c=v-x;return[c-b,w]}function aliased(x){var w,b=w=x,c=arguments[0]=9;return c-b}var count=0;function next(){return++count}for(const calculate of[left,right,observed,aliased]){console.log(String(calculate(4,next)),count)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function left(x,next){return next(),x-(next()-x)}function right(x,next){return next(),next()-x-x}function observed(x,next){var w=next(),v=next(),b=w=x;return[v-x-b,w]}function aliased(x){var b=x;return(arguments[0]=9)-b}var count=0;function next(){return++count}for(let calculate of[left,right,observed,aliased])console.log(String(calculate(4,next)),count);
```

## prints {"mode":"copy"}: code

```
function left(x, next) {
	var w = next(), v = next(), c = v - x, b = w = x;
	return b - c;
}
function right(x, next) {
	var w = next(), v = next(), b = w = x, c = v - x;
	return c - b;
}
function observed(x, next) {
	var w = next(), v = next(), b = w = x, c = v - x;
	return [c - b, w];
}
function aliased(x) {
	var w, b = w = x, c = arguments[0] = 9;
	return c - b;
}
var count = 0;
function next() {
	return ++count;
}
for (const calculate of [left, right, observed, aliased]) {
	console.log(String(calculate(4, next)), count);
}

```
