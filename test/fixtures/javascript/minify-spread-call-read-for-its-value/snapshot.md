## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] }[18,19] function[20,28] name[29,33] ([33,34] name[34,39] )[39,40] {[41,42] name[44,51] .[51,52] name[52,55] ([55,56] name[56,60] .[60,61] name[61,70] ([70,71] name[71,76] )[76,77] )[77,78] ;[78,79] return[81,87] name[88,93] ;[93,94] }[95,96] function[97,105] name[106,112] ([112,113] name[113,119] )[119,120] {[121,122] name[124,128] ([128,129] name[129,134] ([134,135] ...[135,138] name[138,144] )[144,145] ||[146,148] num[149,150] )[150,151] ;[151,152] }[153,154] name[155,161] ([161,162] [[162,163] num[163,164] ,[164,165] num[166,167] ][167,168] )[168,169] ;[169,170] name[171,177] ([177,178] [[178,179] ][179,180] )[180,181] ;[181,182] function[183,191] name[192,200] ([200,201] name[201,207] )[207,208] {[209,210] return[212,218] name[219,224] ([224,225] ...[225,228] name[228,234] ,[234,235] ...[236,239] name[239,245] )[245,246] ||[247,249] name[250,256] ;[256,257] }[258,259] name[260,264] ([264,265] name[265,273] ([273,274] [[274,275] num[275,276] ][276,277] )[277,278] )[278,279] ;[279,280] name[281,285] ([285,286] name[286,294] ([294,295] [[295,296] string[296,299|297,298]="a" ][299,300] )[300,301] )[301,302] ;[302,303] function[304,312] name[313,318] ([318,319] name[319,325] )[325,326] {[327,328] var[330,333] name[334,339] =[340,341] ([342,343] function[343,351] ([352,353] )[353,354] {[355,356] }[356,357] )[357,358] ([358,359] ...[359,362] name[362,368] )[368,369] ||[370,372] num[373,374] ;[374,375] return[377,383] [[384,385] name[385,390] ,[390,391] name[392,397] ][397,398] ;[398,399] }[400,401] name[402,406] ([406,407] name[407,412] ([412,413] [[413,414] num[414,415] ][415,416] )[416,417] )[417,418] ;[418,419] name[420,424] ([424,425] name[425,430] ([430,431] [[431,432] num[432,433] ,[433,434] num[435,436] ][436,437] )[437,438] )[438,439] ;[439,440] function[441,449] name[450,456] ([456,457] name[457,463] )[463,464] {[465,466] name[468,472] ([472,473] ([473,474] name[474,478] ([478,479] string[479,485|480,484]="read" )[485,486] ,[486,487] name[488,493] ([493,494] name[494,498] ([498,499] string[499,509|500,508]="argument" )[509,510] ,[510,511] ...[512,515] name[515,521] )[521,522] )[522,523] ||[524,526] name[527,531] ([531,532] string[532,539|533,538]="right" )[539,540] )[540,541] ;[541,542] }[543,544] name[545,551] ([551,552] [[552,553] num[553,554] ][554,555] )[555,556] ;[556,557] name[558,564] ([564,565] [[565,566] ][566,567] )[567,568] ;[568,569] function[570,578] name[579,586] ([586,587] name[587,593] )[593,594] {[595,596] name[598,602] ([602,603] !/~[603,604] ([604,605] name[605,610] ([610,611] ...[611,614] name[614,620] )[620,621] ||[622,624] num[625,626] )[626,627] )[627,628] ;[628,629] }[630,631] name[632,639] ([639,640] [[640,641] num[641,642] ][642,643] )[643,644] ;[644,645] name[646,653] ([653,654] [[654,655] ][655,656] )[656,657] ;[657,658] end=659
```

## parses: tree

```
Program[0,659] sourceType="module"
  body[0]: FunctionDeclaration[0,19]
    id: Identifier[9,14] name="empty"
    body: BlockStatement[17,19]
  body[1]: FunctionDeclaration[20,96]
    id: Identifier[29,33] name="show"
    params: Identifier[34,39] name="value"
    body: BlockStatement[41,96]
      body[0]: ExpressionStatement[44,79]
        expression: CallExpression[44,78]
          callee: MemberExpression[44,55]
            object: Identifier[44,51] name="console"
            property: Identifier[52,55] name="log"
          arguments: CallExpression[56,77]
            callee: MemberExpression[56,70]
              object: Identifier[56,60] name="JSON"
              property: Identifier[61,70] name="stringify"
            arguments: Identifier[71,76] name="value"
      body[1]: ReturnStatement[81,94]
        argument: Identifier[88,93] name="value"
  body[2]: FunctionDeclaration[97,154]
    id: Identifier[106,112] name="either"
    params: Identifier[113,119] name="values"
    body: BlockStatement[121,154]
      body: ExpressionStatement[124,152]
        expression: CallExpression[124,151]
          callee: Identifier[124,128] name="show"
          arguments: LogicalExpression[129,150] operator="||"
            left: CallExpression[129,145]
              callee: Identifier[129,134] name="empty"
              arguments: SpreadElement[135,144]
                argument: Identifier[138,144] name="values"
            right: Literal[149,150] value=0 raw="0"
  body[3]: ExpressionStatement[155,170]
    expression: CallExpression[155,169]
      callee: Identifier[155,161] name="either"
      arguments: ArrayExpression[162,168]
        elements[0]: Literal[163,164] value=1 raw="1"
        elements[1]: Literal[166,167] value=2 raw="2"
  body[4]: ExpressionStatement[171,182]
    expression: CallExpression[171,181]
      callee: Identifier[171,177] name="either"
      arguments: ArrayExpression[178,180]
  body[5]: FunctionDeclaration[183,259]
    id: Identifier[192,200] name="returned"
    params: Identifier[201,207] name="values"
    body: BlockStatement[209,259]
      body: ReturnStatement[212,257]
        argument: LogicalExpression[219,256] operator="||"
          left: CallExpression[219,246]
            callee: Identifier[219,224] name="empty"
            arguments[0]: SpreadElement[225,234]
              argument: Identifier[228,234] name="values"
            arguments[1]: SpreadElement[236,245]
              argument: Identifier[239,245] name="values"
          right: Identifier[250,256] name="values"
  body[6]: ExpressionStatement[260,280]
    expression: CallExpression[260,279]
      callee: Identifier[260,264] name="show"
      arguments: CallExpression[265,278]
        callee: Identifier[265,273] name="returned"
        arguments: ArrayExpression[274,277]
          elements: Literal[275,276] value=3 raw="3"
  body[7]: ExpressionStatement[281,303]
    expression: CallExpression[281,302]
      callee: Identifier[281,285] name="show"
      arguments: CallExpression[286,301]
        callee: Identifier[286,294] name="returned"
        arguments: ArrayExpression[295,300]
          elements: Literal[296,299] value="a" raw="\"a\""
  body[8]: FunctionDeclaration[304,401]
    id: Identifier[313,318] name="twice"
    params: Identifier[319,325] name="values"
    body: BlockStatement[327,401]
      body[0]: VariableDeclaration[330,375] kind="var"
        declarations: VariableDeclarator[334,374]
          id: Identifier[334,339] name="value"
          init: LogicalExpression[342,374] operator="||"
            left: CallExpression[342,369]
              callee: FunctionExpression[343,357]
                body: BlockStatement[355,357]
              arguments: SpreadElement[359,368]
                argument: Identifier[362,368] name="values"
            right: Literal[373,374] value=2 raw="2"
      body[1]: ReturnStatement[377,399]
        argument: ArrayExpression[384,398]
          elements[0]: Identifier[385,390] name="value"
          elements[1]: Identifier[392,397] name="value"
  body[9]: ExpressionStatement[402,419]
    expression: CallExpression[402,418]
      callee: Identifier[402,406] name="show"
      arguments: CallExpression[407,417]
        callee: Identifier[407,412] name="twice"
        arguments: ArrayExpression[413,416]
          elements: Literal[414,415] value=4 raw="4"
  body[10]: ExpressionStatement[420,440]
    expression: CallExpression[420,439]
      callee: Identifier[420,424] name="show"
      arguments: CallExpression[425,438]
        callee: Identifier[425,430] name="twice"
        arguments: ArrayExpression[431,437]
          elements[0]: Literal[432,433] value=5 raw="5"
          elements[1]: Literal[435,436] value=6 raw="6"
  body[11]: FunctionDeclaration[441,544]
    id: Identifier[450,456] name="called"
    params: Identifier[457,463] name="values"
    body: BlockStatement[465,544]
      body: ExpressionStatement[468,542]
        expression: CallExpression[468,541]
          callee: Identifier[468,472] name="show"
          arguments: LogicalExpression[473,540] operator="||"
            left: SequenceExpression[474,522]
              expressions[0]: CallExpression[474,486]
                callee: Identifier[474,478] name="show"
                arguments: Literal[479,485] value="read" raw="\"read\""
              expressions[1]: CallExpression[488,522]
                callee: Identifier[488,493] name="empty"
                arguments[0]: CallExpression[494,510]
                  callee: Identifier[494,498] name="show"
                  arguments: Literal[499,509] value="argument" raw="\"argument\""
                arguments[1]: SpreadElement[512,521]
                  argument: Identifier[515,521] name="values"
            right: CallExpression[527,540]
              callee: Identifier[527,531] name="show"
              arguments: Literal[532,539] value="right" raw="\"right\""
  body[12]: ExpressionStatement[545,557]
    expression: CallExpression[545,556]
      callee: Identifier[545,551] name="called"
      arguments: ArrayExpression[552,555]
        elements: Literal[553,554] value=7 raw="7"
  body[13]: ExpressionStatement[558,569]
    expression: CallExpression[558,568]
      callee: Identifier[558,564] name="called"
      arguments: ArrayExpression[565,567]
  body[14]: FunctionDeclaration[570,631]
    id: Identifier[579,586] name="negated"
    params: Identifier[587,593] name="values"
    body: BlockStatement[595,631]
      body: ExpressionStatement[598,629]
        expression: CallExpression[598,628]
          callee: Identifier[598,602] name="show"
          arguments: UnaryExpression[603,627] prefix operator="!"
            argument: LogicalExpression[605,626] operator="||"
              left: CallExpression[605,621]
                callee: Identifier[605,610] name="empty"
                arguments: SpreadElement[611,620]
                  argument: Identifier[614,620] name="values"
              right: Literal[625,626] value=0 raw="0"
  body[15]: ExpressionStatement[632,645]
    expression: CallExpression[632,644]
      callee: Identifier[632,639] name="negated"
      arguments: ArrayExpression[640,643]
        elements: Literal[641,642] value=8 raw="8"
  body[16]: ExpressionStatement[646,658]
    expression: CallExpression[646,657]
      callee: Identifier[646,653] name="negated"
      arguments: ArrayExpression[654,656]
```

## prints {"mode":"beautify"}: code

```
function empty() {}
function show(value) {
  console.log(JSON.stringify(value));
  return value;
}
function either(values) {
  show(empty(...values) || 0);
}
either([1, 2]);
either([]);
function returned(values) {
  return empty(...values, ...values) || values;
}
show(returned([3]));
show(returned(["a"]));
function twice(values) {
  var value = function () {}(...values) || 2;
  return [value, value];
}
show(twice([4]));
show(twice([5, 6]));
function called(values) {
  show((show("read"), empty(show("argument"), ...values)) || show("right"));
}
called([7]);
called([]);
function negated(values) {
  show(!(empty(...values) || 0));
}
negated([8]);
negated([]);
```

## prints {"mode":"minify"}: code

```
function empty(){}function show(value){console.log(JSON.stringify(value));return value}function either(values){show(empty(...values)||0)}either([1,2]);either([]);function returned(values){return empty(...values,...values)||values}show(returned([3]));show(returned(["a"]));function twice(values){var value=function(){}(...values)||2;return[value,value]}show(twice([4]));show(twice([5,6]));function called(values){show((show("read"),empty(show("argument"),...values))||show("right"))}called([7]);called([]);function negated(values){show(!(empty(...values)||0))}negated([8]);negated([]);
```

## prints {"mode":"minify","sourceType":"script","ecma":2020,"compress":{"passes":2,"ecma":2020},"mangle":false}: code

```
function empty(){}function show(value){return console.log(JSON.stringify(value)),value}function either(values){show(empty(...values)||0)}either([1,2]),either([]);function returned(values){return empty(...values,...values)||values}show(returned([3])),show(returned([`a`]));function twice(values){var value=([...values],2);return[value,value]}show(twice([4])),show(twice([5,6]));function called(values){show((show(`read`),empty(show(`argument`),...values))||show(`right`))}called([7]),called([]);function negated(values){show(!empty(...values))}negated([8]),negated([]);
```

## prints {"mode":"minify","sourceType":"script","ecma":5,"compress":{"passes":2,"ecma":5,"arrows":false},"mangle":true}: code

```
function empty(){}function show(e){return console.log(JSON.stringify(e)),e}function either(e){show(empty(...e)||0)}either([1,2]),either([]);function returned(e){return empty(...e,...e)||e}show(returned([3])),show(returned(["a"]));function twice(e){var u=([...e],2);return[u,u]}show(twice([4])),show(twice([5,6]));function called(e){show((show("read"),empty(show("argument"),...e))||show("right"))}called([7]),called([]);function negated(e){show(!empty(...e))}negated([8]),negated([]);
```

## prints {"mode":"copy"}: code

```
function empty() {}
function show(value) {
	console.log(JSON.stringify(value));
	return value;
}
function either(values) {
	show(empty(...values) || 0);
}
either([1, 2]);
either([]);
function returned(values) {
	return empty(...values, ...values) || values;
}
show(returned([3]));
show(returned(["a"]));
function twice(values) {
	var value = (function () {})(...values) || 2;
	return [value, value];
}
show(twice([4]));
show(twice([5, 6]));
function called(values) {
	show((show("read"), empty(show("argument"), ...values)) || show("right"));
}
called([7]);
called([]);
function negated(values) {
	show(!(empty(...values) || 0));
}
negated([8]);
negated([]);

```
