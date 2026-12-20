## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,29] ([29,30] name[30,36] ,[36,37] name[38,43] )[43,44] {[45,46] var[48,51] name[52,53] ,[53,54] name[55,56] ,[56,57] name[58,63] ;[63,64] if[66,68] ([69,70] !/~[70,71] ([71,72] ([72,73] name[73,74] =[75,76] name[77,83] .[83,84] name[84,90] )[90,91] </>/<=/>=[92,93] num[94,95] )[95,96] ||[97,99] !/~[100,101] ([101,102] ([102,103] name[103,104] =[105,106] ([107,108] name[108,113] =[114,115] name[116,122] [[122,123] name[123,128] [[128,129] num[129,130] ][130,131] ][131,132] )[132,133] .[133,134] name[134,140] )[140,141] </>/<=/>=[142,143] num[144,145] )[145,146] )[146,147] return[150,156] ;[156,157] name[159,162] .[162,163] name[163,167] ([167,168] name[168,169] ,[169,170] name[171,172] )[172,173] ;[173,174] name[176,179] .[179,180] name[180,184] ([184,185] name[185,190] [[190,191] num[191,192] ][192,193] )[193,194] ;[194,195] }[196,197] function[198,206] name[207,214] ([214,215] name[215,216] ,[216,217] name[218,219] )[219,220] {[221,222] if[224,226] ([227,228] !/~[228,229] ([229,230] name[230,231] ,[231,232] name[233,234] </>/<=/>=[235,236] num[237,238] )[238,239] ||[240,242] !/~[243,244] ([244,245] name[245,246] .[246,247] name[247,248] ||[249,251] name[252,253] .[253,254] name[254,255] )[255,256] )[256,257] return[258,264] ;[264,265] name[267,270] .[270,271] name[271,275] ([275,276] string[276,285|277,284]="grouped" )[285,286] ;[286,287] name[289,292] .[292,293] name[293,297] ([297,298] name[298,299] )[299,300] ;[300,301] }[302,303] function[304,312] *[312,313] name[314,321] ([321,322] name[322,327] ,[327,328] name[329,330] )[330,331] {[332,333] if[335,337] ([338,339] !/~[339,340] ([340,341] name[341,346] name[347,352] )[352,353] ||[354,356] !/~[357,358] name[358,359] )[359,360] return[361,367] ;[367,368] name[370,373] .[373,374] name[374,378] ([378,379] string[379,388|380,387]="yielded" )[388,389] ;[389,390] name[392,395] .[395,396] name[396,400] ([400,401] name[401,402] )[402,403] ;[403,404] }[405,406] name[407,410] .[410,411] name[411,415] ([415,416] name[416,423] ([423,424] num[424,425] ,[425,426] false[427,432] )[432,433] .[433,434] name[434,438] ([438,439] )[439,440] .[440,441] name[441,446] )[446,447] ;[447,448] name[449,455] ([455,456] [[456,457] [[457,458] num[458,459] ,[459,460] num[461,462] ][462,463] ][463,464] ,[464,465] [[466,467] num[467,468] ][468,469] )[469,470] ;[470,471] name[472,478] ([478,479] [[479,480] ][480,481] ,[481,482] [[483,484] num[484,485] ][485,486] )[486,487] ;[487,488] name[489,496] ([496,497] {[497,498] name[499,500] :[500,501] num[502,503] }[504,505] ,[505,506] num[507,508] )[508,509] ;[509,510] name[511,518] ([518,519] {[519,520] }[520,521] ,[521,522] num[523,524] )[524,525] ;[525,526] name[527,534] .[534,535] name[535,538] ([538,539] name[539,542] .[542,543] name[543,547] ([547,548] )[548,549] )[549,550] ;[550,551] end=552
```

## parses: tree

```
Program[0,552] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,197]
    id: Identifier[23,29] name="wiggle"
    params[0]: Identifier[30,36] name="series"
    params[1]: Identifier[38,43] name="order"
    body: BlockStatement[45,197]
      body[0]: VariableDeclaration[48,64] kind="var"
        declarations[0]: VariableDeclarator[52,53]
          id: Identifier[52,53] name="n"
        declarations[1]: VariableDeclarator[55,56]
          id: Identifier[55,56] name="m"
        declarations[2]: VariableDeclarator[58,63]
          id: Identifier[58,63] name="first"
      body[1]: IfStatement[66,157]
        test: LogicalExpression[70,146] operator="||"
          left: UnaryExpression[70,96] prefix operator="!"
            argument: BinaryExpression[72,95] operator=">"
              left: AssignmentExpression[73,90] operator="="
                left: Identifier[73,74] name="n"
                right: MemberExpression[77,90]
                  object: Identifier[77,83] name="series"
                  property: Identifier[84,90] name="length"
              right: Literal[94,95] value=0 raw="0"
          right: UnaryExpression[100,146] prefix operator="!"
            argument: BinaryExpression[102,145] operator=">"
              left: AssignmentExpression[103,140] operator="="
                left: Identifier[103,104] name="m"
                right: MemberExpression[107,140]
                  object: AssignmentExpression[108,132] operator="="
                    left: Identifier[108,113] name="first"
                    right: MemberExpression[116,132] computed
                      object: Identifier[116,122] name="series"
                      property: MemberExpression[123,131] computed
                        object: Identifier[123,128] name="order"
                        property: Literal[129,130] value=0 raw="0"
                  property: Identifier[134,140] name="length"
              right: Literal[144,145] value=0 raw="0"
        consequent: ReturnStatement[150,157]
      body[2]: ExpressionStatement[159,174]
        expression: CallExpression[159,173]
          callee: MemberExpression[159,167]
            object: Identifier[159,162] name="log"
            property: Identifier[163,167] name="push"
          arguments[0]: Identifier[168,169] name="n"
          arguments[1]: Identifier[171,172] name="m"
      body[3]: ExpressionStatement[176,195]
        expression: CallExpression[176,194]
          callee: MemberExpression[176,184]
            object: Identifier[176,179] name="log"
            property: Identifier[180,184] name="push"
          arguments: MemberExpression[185,193] computed
            object: Identifier[185,190] name="first"
            property: Literal[191,192] value=0 raw="0"
  body[2]: FunctionDeclaration[198,303]
    id: Identifier[207,214] name="grouped"
    params[0]: Identifier[215,216] name="a"
    params[1]: Identifier[218,219] name="b"
    body: BlockStatement[221,303]
      body[0]: IfStatement[224,265]
        test: LogicalExpression[228,256] operator="||"
          left: UnaryExpression[228,239] prefix operator="!"
            argument: SequenceExpression[230,238]
              expressions[0]: Identifier[230,231] name="a"
              expressions[1]: BinaryExpression[233,238] operator=">"
                left: Identifier[233,234] name="b"
                right: Literal[237,238] value=0 raw="0"
          right: UnaryExpression[243,256] prefix operator="!"
            argument: LogicalExpression[245,255] operator="||"
              left: MemberExpression[245,248]
                object: Identifier[245,246] name="a"
                property: Identifier[247,248] name="c"
              right: MemberExpression[252,255]
                object: Identifier[252,253] name="a"
                property: Identifier[254,255] name="d"
        consequent: ReturnStatement[258,265]
      body[1]: ExpressionStatement[267,287]
        expression: CallExpression[267,286]
          callee: MemberExpression[267,275]
            object: Identifier[267,270] name="log"
            property: Identifier[271,275] name="push"
          arguments: Literal[276,285] value="grouped" raw="\"grouped\""
      body[2]: ExpressionStatement[289,301]
        expression: CallExpression[289,300]
          callee: MemberExpression[289,297]
            object: Identifier[289,292] name="log"
            property: Identifier[293,297] name="push"
          arguments: Identifier[298,299] name="b"
  body[3]: FunctionDeclaration[304,406] generator
    id: Identifier[314,321] name="yielded"
    params[0]: Identifier[322,327] name="value"
    params[1]: Identifier[329,330] name="b"
    body: BlockStatement[332,406]
      body[0]: IfStatement[335,368]
        test: LogicalExpression[339,359] operator="||"
          left: UnaryExpression[339,353] prefix operator="!"
            argument: YieldExpression[341,352]
              argument: Identifier[347,352] name="value"
          right: UnaryExpression[357,359] prefix operator="!"
            argument: Identifier[358,359] name="b"
        consequent: ReturnStatement[361,368]
      body[1]: ExpressionStatement[370,390]
        expression: CallExpression[370,389]
          callee: MemberExpression[370,378]
            object: Identifier[370,373] name="log"
            property: Identifier[374,378] name="push"
          arguments: Literal[379,388] value="yielded" raw="\"yielded\""
      body[2]: ExpressionStatement[392,404]
        expression: CallExpression[392,403]
          callee: MemberExpression[392,400]
            object: Identifier[392,395] name="log"
            property: Identifier[396,400] name="push"
          arguments: Identifier[401,402] name="b"
  body[4]: ExpressionStatement[407,448]
    expression: CallExpression[407,447]
      callee: MemberExpression[407,415]
        object: Identifier[407,410] name="log"
        property: Identifier[411,415] name="push"
      arguments: MemberExpression[416,446]
        object: CallExpression[416,440]
          callee: MemberExpression[416,438]
            object: CallExpression[416,433]
              callee: Identifier[416,423] name="yielded"
              arguments[0]: Literal[424,425] value=9 raw="9"
              arguments[1]: Literal[427,432] value=false raw="false"
            property: Identifier[434,438] name="next"
        property: Identifier[441,446] name="value"
  body[5]: ExpressionStatement[449,471]
    expression: CallExpression[449,470]
      callee: Identifier[449,455] name="wiggle"
      arguments[0]: ArrayExpression[456,464]
        elements: ArrayExpression[457,463]
          elements[0]: Literal[458,459] value=7 raw="7"
          elements[1]: Literal[461,462] value=8 raw="8"
      arguments[1]: ArrayExpression[466,469]
        elements: Literal[467,468] value=0 raw="0"
  body[6]: ExpressionStatement[472,488]
    expression: CallExpression[472,487]
      callee: Identifier[472,478] name="wiggle"
      arguments[0]: ArrayExpression[479,481]
      arguments[1]: ArrayExpression[483,486]
        elements: Literal[484,485] value=0 raw="0"
  body[7]: ExpressionStatement[489,510]
    expression: CallExpression[489,509]
      callee: Identifier[489,496] name="grouped"
      arguments[0]: ObjectExpression[497,505]
        properties: Property[499,503] kind="init"
          key: Identifier[499,500] name="c"
          value: Literal[502,503] value=1 raw="1"
      arguments[1]: Literal[507,508] value=2 raw="2"
  body[8]: ExpressionStatement[511,526]
    expression: CallExpression[511,525]
      callee: Identifier[511,518] name="grouped"
      arguments[0]: ObjectExpression[519,521]
      arguments[1]: Literal[523,524] value=2 raw="2"
  body[9]: ExpressionStatement[527,551]
    expression: CallExpression[527,550]
      callee: MemberExpression[527,538]
        object: Identifier[527,534] name="console"
        property: Identifier[535,538] name="log"
      arguments: CallExpression[539,549]
        callee: MemberExpression[539,547]
          object: Identifier[539,542] name="log"
          property: Identifier[543,547] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function wiggle(series, order) {
  var n, m, first;
  if (
    !((n = series.length) > 0) || !((m = (first = series[order[0]]).length) > 0)
  ) return;
  log.push(n, m);
  log.push(first[0]);
}
function grouped(a, b) {
  if (!(a, b > 0) || !(a.c || a.d)) return;
  log.push("grouped");
  log.push(b);
}
function* yielded(value, b) {
  if (!(yield value) || !b) return;
  log.push("yielded");
  log.push(b);
}
log.push(yielded(9, false).next().value);
wiggle([[7, 8]], [0]);
wiggle([], [0]);
grouped({ c: 1 }, 2);
grouped({}, 2);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function wiggle(series,order){var n,m,first;if(!((n=series.length)>0)||!((m=(first=series[order[0]]).length)>0))return;log.push(n,m);log.push(first[0])}function grouped(a,b){if(!(a,b>0)||!(a.c||a.d))return;log.push("grouped");log.push(b)}function*yielded(value,b){if(!(yield value)||!b)return;log.push("yielded");log.push(b)}log.push(yielded(9,false).next().value);wiggle([[7,8]],[0]);wiggle([],[0]);grouped({c:1},2);grouped({},2);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function wiggle(series,order){var n,m,first;if((n=series.length)>0&&(m=(first=series[order[0]]).length)>0)log.push(n,m),log.push(first[0])}function grouped(a,b){if(!(!(a,b>0)||!a.c&&!a.d))log.push("grouped"),log.push(b)}function*yielded(value,b){if((yield value)&&b)log.push("yielded"),log.push(b)}log.push(yielded(9,!1).next().value),wiggle([[7,8]],[0]),wiggle([],[0]),grouped({c:1},2),grouped({},2),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function wiggle(series,order){var n,m,first;if((n=series.length)>0&&(m=(first=series[order[0]]).length)>0)log.push(n,m),log.push(first[0])}function grouped(a,b){if(!(!(a,b>0)||!a.c&&!a.d))log.push(`grouped`),log.push(b)}function*yielded(value,b){if((yield value)&&b)log.push(`yielded`),log.push(b)}log.push(yielded(9,!1).next().value),wiggle([[7,8]],[0]),wiggle([],[0]),grouped({c:1},2),grouped({},2),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function wiggle(series, order) {
	var n, m, first;
	if (!((n = series.length) > 0) || !((m = (first = series[order[0]]).length) > 0))
		return;
	log.push(n, m);
	log.push(first[0]);
}
function grouped(a, b) {
	if (!(a, b > 0) || !(a.c || a.d)) return;
	log.push("grouped");
	log.push(b);
}
function* yielded(value, b) {
	if (!(yield value) || !b) return;
	log.push("yielded");
	log.push(b);
}
log.push(yielded(9, false).next().value);
wiggle([[7, 8]], [0]);
wiggle([], [0]);
grouped({ c: 1 }, 2);
grouped({}, 2);
console.log(log.join());

```
