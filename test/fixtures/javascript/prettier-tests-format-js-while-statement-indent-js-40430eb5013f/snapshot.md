## tokenizes: tokens

```
if[0,2] ([3,4] name[4,23] &&[24,26] name[27,46] &&[47,49] name[50,69] &&[70,72] name[73,92] )[92,93] {[94,95] }[95,96] while[97,102] ([103,104] name[104,123] &&[124,126] name[127,146] &&[147,149] name[150,169] &&[170,172] name[173,192] )[192,193] {[194,195] }[195,196] do[197,199] {[200,201] }[201,202] while[203,208] ([209,210] name[210,229] &&[230,232] name[233,252] &&[253,255] name[256,275] &&[276,278] name[279,298] )[298,299] ;[299,300] if[302,304] ([305,306] name[306,322] ([322,323] name[323,339] ,[339,340] name[341,357] ,[357,358] name[359,375] ,[375,376] name[377,393] )[393,394] )[394,395] {[396,397] }[397,398] while[399,404] ([405,406] name[406,422] ([422,423] name[423,439] ,[439,440] name[441,457] ,[457,458] name[459,475] ,[475,476] name[477,493] )[493,494] )[494,495] {[496,497] }[497,498] do[499,501] {[502,503] }[503,504] while[505,510] ([511,512] name[512,528] ([528,529] name[529,545] ,[545,546] name[547,563] ,[563,564] name[565,581] ,[581,582] name[583,599] )[599,600] )[600,601] ;[601,602] while[604,609] ([610,611] num[611,612] )[612,613] num[614,615] ;[615,616] do[618,620] num[621,622] ;[622,623] while[624,629] ([630,631] num[631,632] )[632,633] ;[633,634] end=635
```

## parses: tree

```
Program[0,635] sourceType="module"
  body[0]: IfStatement[0,96]
    test: LogicalExpression[4,92] operator="&&"
      left: LogicalExpression[4,69] operator="&&"
        left: LogicalExpression[4,46] operator="&&"
          left: Identifier[4,23] name="someVeryLongStringA"
          right: Identifier[27,46] name="someVeryLongStringB"
        right: Identifier[50,69] name="someVeryLongStringC"
      right: Identifier[73,92] name="someVeryLongStringD"
    consequent: BlockStatement[94,96]
  body[1]: WhileStatement[97,196]
    test: LogicalExpression[104,192] operator="&&"
      left: LogicalExpression[104,169] operator="&&"
        left: LogicalExpression[104,146] operator="&&"
          left: Identifier[104,123] name="someVeryLongStringA"
          right: Identifier[127,146] name="someVeryLongStringB"
        right: Identifier[150,169] name="someVeryLongStringC"
      right: Identifier[173,192] name="someVeryLongStringD"
    body: BlockStatement[194,196]
  body[2]: DoWhileStatement[197,300]
    body: BlockStatement[200,202]
    test: LogicalExpression[210,298] operator="&&"
      left: LogicalExpression[210,275] operator="&&"
        left: LogicalExpression[210,252] operator="&&"
          left: Identifier[210,229] name="someVeryLongStringA"
          right: Identifier[233,252] name="someVeryLongStringB"
        right: Identifier[256,275] name="someVeryLongStringC"
      right: Identifier[279,298] name="someVeryLongStringD"
  body[3]: IfStatement[302,398]
    test: CallExpression[306,394]
      callee: Identifier[306,322] name="someVeryLongFunc"
      arguments[0]: Identifier[323,339] name="someVeryLongArgA"
      arguments[1]: Identifier[341,357] name="someVeryLongArgB"
      arguments[2]: Identifier[359,375] name="someVeryLongArgC"
      arguments[3]: Identifier[377,393] name="someVeryLongArgD"
    consequent: BlockStatement[396,398]
  body[4]: WhileStatement[399,498]
    test: CallExpression[406,494]
      callee: Identifier[406,422] name="someVeryLongFunc"
      arguments[0]: Identifier[423,439] name="someVeryLongArgA"
      arguments[1]: Identifier[441,457] name="someVeryLongArgB"
      arguments[2]: Identifier[459,475] name="someVeryLongArgC"
      arguments[3]: Identifier[477,493] name="someVeryLongArgD"
    body: BlockStatement[496,498]
  body[5]: DoWhileStatement[499,602]
    body: BlockStatement[502,504]
    test: CallExpression[512,600]
      callee: Identifier[512,528] name="someVeryLongFunc"
      arguments[0]: Identifier[529,545] name="someVeryLongArgA"
      arguments[1]: Identifier[547,563] name="someVeryLongArgB"
      arguments[2]: Identifier[565,581] name="someVeryLongArgC"
      arguments[3]: Identifier[583,599] name="someVeryLongArgD"
  body[6]: WhileStatement[604,616]
    test: Literal[611,612] value=0 raw="0"
    body: ExpressionStatement[614,616]
      expression: Literal[614,615] value=1 raw="1"
  body[7]: DoWhileStatement[618,634]
    body: ExpressionStatement[621,623]
      expression: Literal[621,622] value=1 raw="1"
    test: Literal[631,632] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
if (
  someVeryLongStringA && someVeryLongStringB && someVeryLongStringC &&
    someVeryLongStringD
) {}
while (
  someVeryLongStringA && someVeryLongStringB && someVeryLongStringC &&
    someVeryLongStringD
) {}
do {} while (
  someVeryLongStringA && someVeryLongStringB && someVeryLongStringC &&
    someVeryLongStringD
);

if (
  someVeryLongFunc(
    someVeryLongArgA,
    someVeryLongArgB,
    someVeryLongArgC,
    someVeryLongArgD
  )
) {}
while (
  someVeryLongFunc(
    someVeryLongArgA,
    someVeryLongArgB,
    someVeryLongArgC,
    someVeryLongArgD
  )
) {}
do {} while (
  someVeryLongFunc(
    someVeryLongArgA,
    someVeryLongArgB,
    someVeryLongArgC,
    someVeryLongArgD
  )
);

while (0) 1;

do {
  1;
} while (0);
```

## prints {"mode":"minify"}: code

```
if(someVeryLongStringA&&someVeryLongStringB&&someVeryLongStringC&&someVeryLongStringD){}while(someVeryLongStringA&&someVeryLongStringB&&someVeryLongStringC&&someVeryLongStringD){}do{}while(someVeryLongStringA&&someVeryLongStringB&&someVeryLongStringC&&someVeryLongStringD);if(someVeryLongFunc(someVeryLongArgA,someVeryLongArgB,someVeryLongArgC,someVeryLongArgD)){}while(someVeryLongFunc(someVeryLongArgA,someVeryLongArgB,someVeryLongArgC,someVeryLongArgD)){}do{}while(someVeryLongFunc(someVeryLongArgA,someVeryLongArgB,someVeryLongArgC,someVeryLongArgD));while(0)1;do{1}while(0);
```

## prints {"mode":"copy"}: code

```
if (someVeryLongStringA && someVeryLongStringB && someVeryLongStringC && someVeryLongStringD) {}
while (someVeryLongStringA && someVeryLongStringB && someVeryLongStringC && someVeryLongStringD) {}
do {}
while (someVeryLongStringA && someVeryLongStringB && someVeryLongStringC && someVeryLongStringD);

if (someVeryLongFunc(someVeryLongArgA, someVeryLongArgB, someVeryLongArgC, someVeryLongArgD)) {}
while (someVeryLongFunc(someVeryLongArgA, someVeryLongArgB, someVeryLongArgC, someVeryLongArgD)) {}
do {}
while (someVeryLongFunc(someVeryLongArgA, someVeryLongArgB, someVeryLongArgC, someVeryLongArgD));

while (0) 1;

do 1;
while (0);

```
