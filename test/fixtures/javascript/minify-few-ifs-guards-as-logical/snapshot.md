## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,31] )[31,32] {[33,34] name[36,39] .[39,40] name[40,44] ([44,45] name[45,49] )[49,50] ;[50,51] }[52,53] function[54,62] name[63,68] ([68,69] name[69,70] )[70,71] {[72,73] if[75,77] ([78,79] name[79,80] )[80,81] return[82,88] ;[88,89] name[91,94] ([94,95] string[95,102|96,101]="plain" )[102,103] ;[103,104] }[105,106] function[107,115] name[116,123] ([123,124] name[124,125] )[125,126] {[127,128] if[130,132] ([133,134] !/~[134,135] name[135,136] )[136,137] return[138,144] ;[144,145] name[147,150] ([150,151] string[151,160|152,159]="negated" )[160,161] ;[161,162] }[163,164] function[165,173] name[174,178] ([178,179] name[179,180] ,[180,181] name[182,183] ,[183,184] name[185,186] ,[186,187] name[188,189] )[189,190] {[191,192] if[194,196] ([197,198] !/~[198,199] ([199,200] name[200,201] ==/!=/===/!==[202,205] name[206,207] &&[208,210] name[211,212] ==/!=/===/!==[213,216] name[217,218] )[218,219] )[219,220] return[221,227] ;[227,228] name[230,233] ([233,234] string[234,240|235,239]="both" )[240,241] ;[241,242] }[243,244] function[245,253] name[254,260] ([260,261] name[261,266] )[266,267] {[268,269] for[271,274] ([275,276] var[276,279] name[280,281] =[282,283] num[284,285] ;[285,286] name[287,288] </>/<=/>=[289,290] name[291,296] ;[296,297] name[298,299] ++/--[299,301] )[301,302] {[303,304] if[307,309] ([310,311] name[311,312] ==/!=/===/!==[313,316] num[317,318] )[318,319] continue[320,328] ;[328,329] name[332,335] ([335,336] string[336,342|337,341]="loop" +/-[343,344] name[345,346] )[346,347] ;[347,348] }[350,351] }[352,353] name[354,359] ([359,360] num[360,361] )[361,362] ;[362,363] name[364,369] ([369,370] num[370,371] )[371,372] ;[372,373] name[374,381] ([381,382] num[382,383] )[383,384] ;[384,385] name[386,393] ([393,394] num[394,395] )[395,396] ;[396,397] name[398,402] ([402,403] num[403,404] ,[404,405] num[406,407] ,[407,408] num[409,410] ,[410,411] num[412,413] )[413,414] ;[414,415] name[416,420] ([420,421] num[421,422] ,[422,423] num[424,425] ,[425,426] num[427,428] ,[428,429] num[430,431] )[431,432] ;[432,433] name[434,440] ([440,441] num[441,442] )[442,443] ;[443,444] name[445,452] .[452,453] name[453,456] ([456,457] name[457,460] .[460,461] name[461,465] ([465,466] )[466,467] )[467,468] ;[468,469] end=470
```

## parses: tree

```
Program[0,470] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,53]
    id: Identifier[23,26] name="use"
    params: Identifier[27,31] name="name"
    body: BlockStatement[33,53]
      body: ExpressionStatement[36,51]
        expression: CallExpression[36,50]
          callee: MemberExpression[36,44]
            object: Identifier[36,39] name="log"
            property: Identifier[40,44] name="push"
          arguments: Identifier[45,49] name="name"
  body[2]: FunctionDeclaration[54,106]
    id: Identifier[63,68] name="plain"
    params: Identifier[69,70] name="x"
    body: BlockStatement[72,106]
      body[0]: IfStatement[75,89]
        test: Identifier[79,80] name="x"
        consequent: ReturnStatement[82,89]
      body[1]: ExpressionStatement[91,104]
        expression: CallExpression[91,103]
          callee: Identifier[91,94] name="use"
          arguments: Literal[95,102] value="plain" raw="\"plain\""
  body[3]: FunctionDeclaration[107,164]
    id: Identifier[116,123] name="negated"
    params: Identifier[124,125] name="x"
    body: BlockStatement[127,164]
      body[0]: IfStatement[130,145]
        test: UnaryExpression[134,136] prefix operator="!"
          argument: Identifier[135,136] name="x"
        consequent: ReturnStatement[138,145]
      body[1]: ExpressionStatement[147,162]
        expression: CallExpression[147,161]
          callee: Identifier[147,150] name="use"
          arguments: Literal[151,160] value="negated" raw="\"negated\""
  body[4]: FunctionDeclaration[165,244]
    id: Identifier[174,178] name="both"
    params[0]: Identifier[179,180] name="a"
    params[1]: Identifier[182,183] name="b"
    params[2]: Identifier[185,186] name="c"
    params[3]: Identifier[188,189] name="d"
    body: BlockStatement[191,244]
      body[0]: IfStatement[194,228]
        test: UnaryExpression[198,219] prefix operator="!"
          argument: LogicalExpression[200,218] operator="&&"
            left: BinaryExpression[200,207] operator="==="
              left: Identifier[200,201] name="a"
              right: Identifier[206,207] name="b"
            right: BinaryExpression[211,218] operator="==="
              left: Identifier[211,212] name="c"
              right: Identifier[217,218] name="d"
        consequent: ReturnStatement[221,228]
      body[1]: ExpressionStatement[230,242]
        expression: CallExpression[230,241]
          callee: Identifier[230,233] name="use"
          arguments: Literal[234,240] value="both" raw="\"both\""
  body[5]: FunctionDeclaration[245,353]
    id: Identifier[254,260] name="looped"
    params: Identifier[261,266] name="limit"
    body: BlockStatement[268,353]
      body: ForStatement[271,351]
        init: VariableDeclaration[276,285] kind="var"
          declarations: VariableDeclarator[280,285]
            id: Identifier[280,281] name="i"
            init: Literal[284,285] value=0 raw="0"
        test: BinaryExpression[287,296] operator="<"
          left: Identifier[287,288] name="i"
          right: Identifier[291,296] name="limit"
        update: UpdateExpression[298,301] operator="++"
          argument: Identifier[298,299] name="i"
        body: BlockStatement[303,351]
          body[0]: IfStatement[307,329]
            test: BinaryExpression[311,318] operator="==="
              left: Identifier[311,312] name="i"
              right: Literal[317,318] value=1 raw="1"
            consequent: ContinueStatement[320,329]
          body[1]: ExpressionStatement[332,348]
            expression: CallExpression[332,347]
              callee: Identifier[332,335] name="use"
              arguments: BinaryExpression[336,346] operator="+"
                left: Literal[336,342] value="loop" raw="\"loop\""
                right: Identifier[345,346] name="i"
  body[6]: ExpressionStatement[354,363]
    expression: CallExpression[354,362]
      callee: Identifier[354,359] name="plain"
      arguments: Literal[360,361] value=0 raw="0"
  body[7]: ExpressionStatement[364,373]
    expression: CallExpression[364,372]
      callee: Identifier[364,369] name="plain"
      arguments: Literal[370,371] value=1 raw="1"
  body[8]: ExpressionStatement[374,385]
    expression: CallExpression[374,384]
      callee: Identifier[374,381] name="negated"
      arguments: Literal[382,383] value=0 raw="0"
  body[9]: ExpressionStatement[386,397]
    expression: CallExpression[386,396]
      callee: Identifier[386,393] name="negated"
      arguments: Literal[394,395] value=1 raw="1"
  body[10]: ExpressionStatement[398,415]
    expression: CallExpression[398,414]
      callee: Identifier[398,402] name="both"
      arguments[0]: Literal[403,404] value=1 raw="1"
      arguments[1]: Literal[406,407] value=1 raw="1"
      arguments[2]: Literal[409,410] value=2 raw="2"
      arguments[3]: Literal[412,413] value=2 raw="2"
  body[11]: ExpressionStatement[416,433]
    expression: CallExpression[416,432]
      callee: Identifier[416,420] name="both"
      arguments[0]: Literal[421,422] value=1 raw="1"
      arguments[1]: Literal[424,425] value=2 raw="2"
      arguments[2]: Literal[427,428] value=3 raw="3"
      arguments[3]: Literal[430,431] value=3 raw="3"
  body[12]: ExpressionStatement[434,444]
    expression: CallExpression[434,443]
      callee: Identifier[434,440] name="looped"
      arguments: Literal[441,442] value=3 raw="3"
  body[13]: ExpressionStatement[445,469]
    expression: CallExpression[445,468]
      callee: MemberExpression[445,456]
        object: Identifier[445,452] name="console"
        property: Identifier[453,456] name="log"
      arguments: CallExpression[457,467]
        callee: MemberExpression[457,465]
          object: Identifier[457,460] name="log"
          property: Identifier[461,465] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function use(name) {
  log.push(name);
}
function plain(x) {
  if (x) return;
  use("plain");
}
function negated(x) {
  if (!x) return;
  use("negated");
}
function both(a, b, c, d) {
  if (!(a === b && c === d)) return;
  use("both");
}
function looped(limit) {
  for (var i = 0; i < limit; i++) {
    if (i === 1) continue;
    use("loop" + i);
  }
}
plain(0);
plain(1);
negated(0);
negated(1);
both(1, 1, 2, 2);
both(1, 2, 3, 3);
looped(3);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function use(name){log.push(name)}function plain(x){if(x)return;use("plain")}function negated(x){if(!x)return;use("negated")}function both(a,b,c,d){if(!(a===b&&c===d))return;use("both")}function looped(limit){for(var i=0;i<limit;i++){if(i===1)continue;use("loop"+i)}}plain(0);plain(1);negated(0);negated(1);both(1,1,2,2);both(1,2,3,3);looped(3);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function use(name){log.push(name)}function plain(x){x||use("plain")}function negated(x){x&&use("negated")}function both(a,b,c,d){a===b&&c===d&&use("both")}function looped(limit){for(var i=0;i<limit;i++)i===1||use("loop"+i)}plain(0),plain(1),negated(0),negated(1),both(1,1,2,2),both(1,2,3,3),looped(3),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function use(name){log.push(name)}function plain(x){x||use(`plain`)}function negated(x){x&&use(`negated`)}function both(a,b,c,d){a===b&&c===d&&use(`both`)}function looped(limit){for(var i=0;i<limit;i++)i===1||use(`loop`+i)}plain(0),plain(1),negated(0),negated(1),both(1,1,2,2),both(1,2,3,3),looped(3),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function use(name) {
	log.push(name);
}
function plain(x) {
	if (x) return;
	use("plain");
}
function negated(x) {
	if (!x) return;
	use("negated");
}
function both(a, b, c, d) {
	if (!(a === b && c === d)) return;
	use("both");
}
function looped(limit) {
	for (var i = 0; i < limit; i++) {
		if (i === 1) continue;
		use("loop" + i);
	}
}
plain(0);
plain(1);
negated(0);
negated(1);
both(1, 1, 2, 2);
both(1, 2, 3, 3);
looped(3);
console.log(log.join());

```
