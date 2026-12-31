## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,17] )[17,18] {[19,20] name[22,29] .[29,30] name[30,33] ([33,34] name[34,38] )[38,39] ;[39,40] }[41,42] function[43,51] name[52,57] ([57,58] )[58,59] {[60,61] switch[63,69] ([70,71] num[71,72] )[72,73] {[74,75] case[78,82] ([83,84] name[84,87] ([87,88] string[88,91|89,90]="a" )[91,92] ,[92,93] num[94,95] )[95,96] :[96,97] name[101,104] ([104,105] string[105,110|106,109]="one" )[110,111] ;[111,112] break[116,121] ;[121,122] case[125,129] num[130,131] :[131,132] name[136,139] ([139,140] string[140,145|141,144]="two" )[145,146] ;[146,147] break[151,156] ;[156,157] }[159,160] }[161,162] function[163,171] name[172,180] ([180,181] )[181,182] {[183,184] switch[186,192] ([193,194] num[194,195] )[195,196] {[197,198] default[201,208] :[208,209] name[213,216] ([216,217] string[217,226|218,225]="default" )[226,227] ;[227,228] case[231,235] ([236,237] name[237,240] ([240,241] string[241,244|242,243]="b" )[244,245] ,[245,246] num[247,248] )[248,249] :[249,250] name[254,257] ([257,258] string[258,265|259,264]="after" )[265,266] ;[266,267] }[269,270] }[271,272] function[273,281] name[282,286] ([286,287] )[287,288] {[289,290] switch[292,298] ([299,300] num[300,301] )[301,302] {[303,304] case[307,311] ([312,313] name[313,316] ([316,317] string[317,320|318,319]="c" )[320,321] ,[321,322] num[323,324] )[324,325] :[325,326] name[330,333] ([333,334] string[334,337|335,336]="x" )[337,338] ;[338,339] break[343,348] ;[348,349] case[352,356] ([357,358] name[358,361] ([361,362] string[362,365|363,364]="d" )[365,366] ,[366,367] num[368,369] )[369,370] :[370,371] name[375,378] ([378,379] string[379,382|380,381]="y" )[382,383] ;[383,384] break[388,393] ;[393,394] }[396,397] }[398,399] name[400,405] ([405,406] )[406,407] ;[407,408] name[409,417] ([417,418] )[418,419] ;[419,420] name[421,425] ([425,426] )[426,427] ;[427,428] end=429
```

## parses: tree

```
Program[0,429] sourceType="module"
  body[0]: FunctionDeclaration[0,42]
    id: Identifier[9,12] name="log"
    params: Identifier[13,17] name="name"
    body: BlockStatement[19,42]
      body: ExpressionStatement[22,40]
        expression: CallExpression[22,39]
          callee: MemberExpression[22,33]
            object: Identifier[22,29] name="console"
            property: Identifier[30,33] name="log"
          arguments: Identifier[34,38] name="name"
  body[1]: FunctionDeclaration[43,162]
    id: Identifier[52,57] name="first"
    body: BlockStatement[60,162]
      body: SwitchStatement[63,160]
        discriminant: Literal[71,72] value=2 raw="2"
        cases[0]: SwitchCase[78,122]
          test: SequenceExpression[84,95]
            expressions[0]: CallExpression[84,92]
              callee: Identifier[84,87] name="log"
              arguments: Literal[88,91] value="a" raw="\"a\""
            expressions[1]: Literal[94,95] value=1 raw="1"
          consequent[0]: ExpressionStatement[101,112]
            expression: CallExpression[101,111]
              callee: Identifier[101,104] name="log"
              arguments: Literal[105,110] value="one" raw="\"one\""
          consequent[1]: BreakStatement[116,122]
        cases[1]: SwitchCase[125,157]
          test: Literal[130,131] value=2 raw="2"
          consequent[0]: ExpressionStatement[136,147]
            expression: CallExpression[136,146]
              callee: Identifier[136,139] name="log"
              arguments: Literal[140,145] value="two" raw="\"two\""
          consequent[1]: BreakStatement[151,157]
  body[2]: FunctionDeclaration[163,272]
    id: Identifier[172,180] name="fallback"
    body: BlockStatement[183,272]
      body: SwitchStatement[186,270]
        discriminant: Literal[194,195] value=3 raw="3"
        cases[0]: SwitchCase[201,228]
          consequent: ExpressionStatement[213,228]
            expression: CallExpression[213,227]
              callee: Identifier[213,216] name="log"
              arguments: Literal[217,226] value="default" raw="\"default\""
        cases[1]: SwitchCase[231,267]
          test: SequenceExpression[237,248]
            expressions[0]: CallExpression[237,245]
              callee: Identifier[237,240] name="log"
              arguments: Literal[241,244] value="b" raw="\"b\""
            expressions[1]: Literal[247,248] value=1 raw="1"
          consequent: ExpressionStatement[254,267]
            expression: CallExpression[254,266]
              callee: Identifier[254,257] name="log"
              arguments: Literal[258,265] value="after" raw="\"after\""
  body[3]: FunctionDeclaration[273,399]
    id: Identifier[282,286] name="none"
    body: BlockStatement[289,399]
      body: SwitchStatement[292,397]
        discriminant: Literal[300,301] value=4 raw="4"
        cases[0]: SwitchCase[307,349]
          test: SequenceExpression[313,324]
            expressions[0]: CallExpression[313,321]
              callee: Identifier[313,316] name="log"
              arguments: Literal[317,320] value="c" raw="\"c\""
            expressions[1]: Literal[323,324] value=1 raw="1"
          consequent[0]: ExpressionStatement[330,339]
            expression: CallExpression[330,338]
              callee: Identifier[330,333] name="log"
              arguments: Literal[334,337] value="x" raw="\"x\""
          consequent[1]: BreakStatement[343,349]
        cases[1]: SwitchCase[352,394]
          test: SequenceExpression[358,369]
            expressions[0]: CallExpression[358,366]
              callee: Identifier[358,361] name="log"
              arguments: Literal[362,365] value="d" raw="\"d\""
            expressions[1]: Literal[368,369] value=2 raw="2"
          consequent[0]: ExpressionStatement[375,384]
            expression: CallExpression[375,383]
              callee: Identifier[375,378] name="log"
              arguments: Literal[379,382] value="y" raw="\"y\""
          consequent[1]: BreakStatement[388,394]
  body[4]: ExpressionStatement[400,408]
    expression: CallExpression[400,407]
      callee: Identifier[400,405] name="first"
  body[5]: ExpressionStatement[409,420]
    expression: CallExpression[409,419]
      callee: Identifier[409,417] name="fallback"
  body[6]: ExpressionStatement[421,428]
    expression: CallExpression[421,427]
      callee: Identifier[421,425] name="none"
```

## prints {"mode":"beautify"}: code

```
function log(name) {
  console.log(name);
}
function first() {
  switch (2) {
    case log("a"), 1:
      log("one");
      break;
    case 2:
      log("two");
      break;
  }
}
function fallback() {
  switch (3) {
    default:
      log("default");
    case log("b"), 1:
      log("after");
  }
}
function none() {
  switch (4) {
    case log("c"), 1:
      log("x");
      break;
    case log("d"), 2:
      log("y");
      break;
  }
}
first();
fallback();
none();
```

## prints {"mode":"minify"}: code

```
function log(name){console.log(name)}function first(){switch(2){case log("a"),1:log("one");break;case 2:log("two");break}}function fallback(){switch(3){default:log("default");case log("b"),1:log("after")}}function none(){switch(4){case log("c"),1:log("x");break;case log("d"),2:log("y");break}}first();fallback();none();
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function log(name){console.log(name)}function first(){log(`a`),log(`two`)}function fallback(){log(`b`),log(`default`),log(`after`)}function none(){log(`c`),log(`d`)}first(),fallback(),none();
```

## prints {"mode":"copy"}: code

```
function log(name) {
	console.log(name);
}
function first() {
	switch (2) {
		case (log("a"), 1):
			log("one");
			break;
		case 2:
			log("two");
			break;
	}
}
function fallback() {
	switch (3) {
		default:
			log("default");
		case (log("b"), 1):
			log("after");
	}
}
function none() {
	switch (4) {
		case (log("c"), 1):
			log("x");
			break;
		case (log("d"), 2):
			log("y");
			break;
	}
}
first();
fallback();
none();

```
