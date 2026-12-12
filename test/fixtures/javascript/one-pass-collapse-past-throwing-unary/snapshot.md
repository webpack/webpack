## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] )[28,29] {[30,31] name[33,36] .[36,37] name[37,41] ([41,42] string[42,48|43,47]="tick" )[48,49] ;[49,50] return[52,58] num[59,60] ;[60,61] }[62,63] function[64,72] name[73,78] ([78,79] )[79,80] {[81,82] var[84,87] name[88,93] =[94,95] name[96,100] ([100,101] )[101,102] ,[102,103] name[106,112] =[113,114] +/-[115,116] num[116,118]=1n ;[118,119] return[121,127] name[128,133] ;[133,134] }[135,136] try[137,140] {[141,142] name[144,149] ([149,150] )[150,151] ;[151,152] }[153,154] catch[155,160] ([161,162] name[162,167] )[167,168] {[169,170] name[172,175] .[175,176] name[176,180] ([180,181] name[181,186] .[186,187] name[187,191] )[191,192] ;[192,193] }[194,195] function[196,204] name[205,211] ([211,212] )[212,213] {[214,215] var[217,220] name[221,226] =[227,228] name[229,233] ([233,234] )[234,235] ,[235,236] name[239,245] =[246,247] [[248,249] +/-[249,250] num[250,252]=1n ][252,253] ;[253,254] return[256,262] name[263,268] ;[268,269] }[270,271] try[272,275] {[276,277] name[279,285] ([285,286] )[286,287] ;[287,288] }[289,290] catch[291,296] ([297,298] name[298,303] )[303,304] {[305,306] name[308,311] .[311,312] name[312,316] ([316,317] name[317,322] .[322,323] name[323,327] )[327,328] ;[328,329] }[330,331] function[332,340] name[341,348] ([348,349] )[349,350] {[351,352] var[354,357] name[358,363] =[364,365] name[366,370] ([370,371] )[371,372] ,[372,373] name[376,382] =[383,384] +/-[385,386] num[386,388]=1n ;[388,389] return[391,397] name[398,403] ;[403,404] }[405,406] name[407,410] .[410,411] name[411,415] ([415,416] name[416,423] ([423,424] )[424,425] )[425,426] ;[426,427] function[428,436] name[437,443] ([443,444] name[444,452] )[452,453] {[454,455] name[457,461] ([461,462] )[462,463] ;[463,464] return[466,472] name[473,481] ;[481,482] }[483,484] try[485,488] {[489,490] name[492,498] ([498,499] [[499,500] +/-[500,501] num[501,503]=1n ][503,504] )[504,505] ;[505,506] }[507,508] catch[509,514] ([515,516] name[516,521] )[521,522] {[523,524] name[526,529] .[529,530] name[530,534] ([534,535] name[535,540] .[540,541] name[541,545] )[545,546] ;[546,547] }[548,549] name[550,557] .[557,558] name[558,561] ([561,562] name[562,565] .[565,566] name[566,570] ([570,571] )[571,572] )[572,573] ;[573,574] end=575
```

## parses: tree

```
Program[0,575] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,63]
    id: Identifier[23,27] name="tick"
    body: BlockStatement[30,63]
      body[0]: ExpressionStatement[33,50]
        expression: CallExpression[33,49]
          callee: MemberExpression[33,41]
            object: Identifier[33,36] name="log"
            property: Identifier[37,41] name="push"
          arguments: Literal[42,48] value="tick" raw="\"tick\""
      body[1]: ReturnStatement[52,61]
        argument: Literal[59,60] value=1 raw="1"
  body[2]: FunctionDeclaration[64,136]
    id: Identifier[73,78] name="plain"
    body: BlockStatement[81,136]
      body[0]: VariableDeclaration[84,119] kind="var"
        declarations[0]: VariableDeclarator[88,102]
          id: Identifier[88,93] name="value"
          init: CallExpression[96,102]
            callee: Identifier[96,100] name="tick"
        declarations[1]: VariableDeclarator[106,118]
          id: Identifier[106,112] name="unused"
          init: UnaryExpression[115,118] prefix operator="+"
            argument: Literal[116,118] value=1n raw="1n"
      body[1]: ReturnStatement[121,134]
        argument: Identifier[128,133] name="value"
  body[3]: TryStatement[137,195]
    block: BlockStatement[141,154]
      body: ExpressionStatement[144,152]
        expression: CallExpression[144,151]
          callee: Identifier[144,149] name="plain"
    handler: CatchClause[155,195]
      param: Identifier[162,167] name="error"
      body: BlockStatement[169,195]
        body: ExpressionStatement[172,193]
          expression: CallExpression[172,192]
            callee: MemberExpression[172,180]
              object: Identifier[172,175] name="log"
              property: Identifier[176,180] name="push"
            arguments: MemberExpression[181,191]
              object: Identifier[181,186] name="error"
              property: Identifier[187,191] name="name"
  body[4]: FunctionDeclaration[196,271]
    id: Identifier[205,211] name="nested"
    body: BlockStatement[214,271]
      body[0]: VariableDeclaration[217,254] kind="var"
        declarations[0]: VariableDeclarator[221,235]
          id: Identifier[221,226] name="value"
          init: CallExpression[229,235]
            callee: Identifier[229,233] name="tick"
        declarations[1]: VariableDeclarator[239,253]
          id: Identifier[239,245] name="unused"
          init: ArrayExpression[248,253]
            elements: UnaryExpression[249,252] prefix operator="+"
              argument: Literal[250,252] value=1n raw="1n"
      body[1]: ReturnStatement[256,269]
        argument: Identifier[263,268] name="value"
  body[5]: TryStatement[272,331]
    block: BlockStatement[276,290]
      body: ExpressionStatement[279,288]
        expression: CallExpression[279,287]
          callee: Identifier[279,285] name="nested"
    handler: CatchClause[291,331]
      param: Identifier[298,303] name="error"
      body: BlockStatement[305,331]
        body: ExpressionStatement[308,329]
          expression: CallExpression[308,328]
            callee: MemberExpression[308,316]
              object: Identifier[308,311] name="log"
              property: Identifier[312,316] name="push"
            arguments: MemberExpression[317,327]
              object: Identifier[317,322] name="error"
              property: Identifier[323,327] name="name"
  body[6]: FunctionDeclaration[332,406]
    id: Identifier[341,348] name="negated"
    body: BlockStatement[351,406]
      body[0]: VariableDeclaration[354,389] kind="var"
        declarations[0]: VariableDeclarator[358,372]
          id: Identifier[358,363] name="value"
          init: CallExpression[366,372]
            callee: Identifier[366,370] name="tick"
        declarations[1]: VariableDeclarator[376,388]
          id: Identifier[376,382] name="unused"
          init: UnaryExpression[385,388] prefix operator="-"
            argument: Literal[386,388] value=1n raw="1n"
      body[1]: ReturnStatement[391,404]
        argument: Identifier[398,403] name="value"
  body[7]: ExpressionStatement[407,427]
    expression: CallExpression[407,426]
      callee: MemberExpression[407,415]
        object: Identifier[407,410] name="log"
        property: Identifier[411,415] name="push"
      arguments: CallExpression[416,425]
        callee: Identifier[416,423] name="negated"
  body[8]: FunctionDeclaration[428,484]
    id: Identifier[437,443] name="passed"
    params: Identifier[444,452] name="argument"
    body: BlockStatement[454,484]
      body[0]: ExpressionStatement[457,464]
        expression: CallExpression[457,463]
          callee: Identifier[457,461] name="tick"
      body[1]: ReturnStatement[466,482]
        argument: Identifier[473,481] name="argument"
  body[9]: TryStatement[485,549]
    block: BlockStatement[489,508]
      body: ExpressionStatement[492,506]
        expression: CallExpression[492,505]
          callee: Identifier[492,498] name="passed"
          arguments: ArrayExpression[499,504]
            elements: UnaryExpression[500,503] prefix operator="+"
              argument: Literal[501,503] value=1n raw="1n"
    handler: CatchClause[509,549]
      param: Identifier[516,521] name="error"
      body: BlockStatement[523,549]
        body: ExpressionStatement[526,547]
          expression: CallExpression[526,546]
            callee: MemberExpression[526,534]
              object: Identifier[526,529] name="log"
              property: Identifier[530,534] name="push"
            arguments: MemberExpression[535,545]
              object: Identifier[535,540] name="error"
              property: Identifier[541,545] name="name"
  body[10]: ExpressionStatement[550,574]
    expression: CallExpression[550,573]
      callee: MemberExpression[550,561]
        object: Identifier[550,557] name="console"
        property: Identifier[558,561] name="log"
      arguments: CallExpression[562,572]
        callee: MemberExpression[562,570]
          object: Identifier[562,565] name="log"
          property: Identifier[566,570] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function tick() {
  log.push("tick");
  return 1;
}
function plain() {
  var value = tick(), unused = +1n;
  return value;
}
try {
  plain();
} catch (error) {
  log.push(error.name);
}
function nested() {
  var value = tick(), unused = [+1n];
  return value;
}
try {
  nested();
} catch (error) {
  log.push(error.name);
}
function negated() {
  var value = tick(), unused = -1n;
  return value;
}
log.push(negated());
function passed(argument) {
  tick();
  return argument;
}
try {
  passed([+1n]);
} catch (error) {
  log.push(error.name);
}
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function tick(){log.push("tick");return 1}function plain(){var value=tick(),unused=+1n;return value}try{plain()}catch(error){log.push(error.name)}function nested(){var value=tick(),unused=[+1n];return value}try{nested()}catch(error){log.push(error.name)}function negated(){var value=tick(),unused=-1n;return value}log.push(negated());function passed(argument){tick();return argument}try{passed([+1n])}catch(error){log.push(error.name)}console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function tick(){return log.push("tick"),1}try{var value=tick();+1n}catch(error){log.push(error.name)}try{!function(){var value=tick();+1n}()}catch(error){log.push(error.name)}log.push(tick());try{!function(argument){tick()}([+1n])}catch(error){log.push(error.name)}console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function tick(){return log.push("tick"),1}function plain(){var value=tick();+1n;return value}try{plain()}catch(error){log.push(error.name)}function nested(){var value=tick();+1n;return value}try{nested()}catch(error){log.push(error.name)}function negated(){return tick()}log.push(negated());function passed(argument){return tick(),argument}try{passed([+1n])}catch(error){log.push(error.name)}console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function tick() {
	log.push("tick");
	return 1;
}
function plain() {
	var value = tick(),
		unused = +1n;
	return value;
}
try {
	plain();
} catch (error) {
	log.push(error.name);
}
function nested() {
	var value = tick(),
		unused = [+1n];
	return value;
}
try {
	nested();
} catch (error) {
	log.push(error.name);
}
function negated() {
	var value = tick(),
		unused = -1n;
	return value;
}
log.push(negated());
function passed(argument) {
	tick();
	return argument;
}
try {
	passed([+1n]);
} catch (error) {
	log.push(error.name);
}
console.log(log.join());

```
