## tokenizes: tokens

```
comment[0,67|2,67|0,2]// function[68,76] name[77,81] ([81,82] name[82,86] ,[86,87] name[88,93] )[93,94] {[95,96] return[98,104] [[105,106] +/-[109,110] [[110,111] name[111,115] ==/!=/===/!==[116,119] num[120,121] ,[121,122] name[123,128] ==/!=/===/!==[129,132] num[133,134] ][134,135] ,[135,136] +/-[139,140] [[140,141] num[141,142] ,[142,143] ...[144,147] [[147,148] name[148,152] ?[153,154] string[155,161|156,160]="flag" :[162,163] string[164,166|165,165]="" ][166,167] ,[167,168] num[169,170] ][170,171] ,[171,172] +/-[175,176] [[176,177] typeof[177,183] name[184,188] ,[188,189] null[190,194] ,[194,195] name[196,205] ][205,206] ][208,209] ;[209,210] }[211,212] comment[213,278|215,278|213,215]// function[279,287] name[288,292] ([292,293] name[293,297] ,[297,298] name[299,304] )[304,305] {[306,307] return[309,315] [[316,317] +/-[317,318] [[318,319] name[319,323] ?[324,325] {[326,327] }[327,328] :[329,330] num[331,332] ,[332,333] num[334,335] ][335,336] ,[336,337] +/-[338,339] [[339,340] num[340,341] ,[341,342] ,[343,344] num[345,346] ][346,347] ,[347,348] +/-[349,350] [[350,351] name[351,356] ==/!=/===/!==[357,360] num[361,362] ][362,363] ,[363,364] +/-[365,366] [[366,367] name[367,371] ,[371,372] name[373,378] ][378,379] ][379,380] ;[380,381] }[382,383] name[384,391] .[391,392] name[392,395] ([395,396] name[396,400] ([400,401] num[401,402] ,[402,403] num[404,405] )[405,406] ,[406,407] name[408,412] ([412,413] num[413,414] ,[414,415] num[416,417] )[417,418] ,[418,419] name[420,424] ([424,425] num[425,426] ,[426,427] {[428,429] name[430,438] :[438,439] ([440,441] )[441,442] =>[443,445] string[446,449|447,448]="4" }[450,451] )[451,452] )[452,453] ;[453,454] end=455
```

## parses: tree

```
Program[0,455] sourceType="module"
  body[0]: FunctionDeclaration[68,212]
    id: Identifier[77,81] name="plus"
    params[0]: Identifier[82,86] name="flag"
    params[1]: Identifier[88,93] name="other"
    body: BlockStatement[95,212]
      body: ReturnStatement[98,210]
        argument: ArrayExpression[105,209]
          elements[0]: UnaryExpression[109,135] prefix operator="+"
            argument: ArrayExpression[110,135]
              elements[0]: BinaryExpression[111,121] operator="==="
                left: Identifier[111,115] name="flag"
                right: Literal[120,121] value=1 raw="1"
              elements[1]: BinaryExpression[123,134] operator="==="
                left: Identifier[123,128] name="other"
                right: Literal[133,134] value=2 raw="2"
          elements[1]: UnaryExpression[139,171] prefix operator="+"
            argument: ArrayExpression[140,171]
              elements[0]: Literal[141,142] value=0 raw="0"
              elements[1]: SpreadElement[144,167]
                argument: ArrayExpression[147,167]
                  elements: ConditionalExpression[148,166]
                    test: Identifier[148,152] name="flag"
                    consequent: Literal[155,161] value="flag" raw="\"flag\""
                    alternate: Literal[164,166] raw="\"\""
              elements[2]: Literal[169,170] value=1 raw="1"
          elements[2]: UnaryExpression[175,206] prefix operator="-"
            argument: ArrayExpression[176,206]
              elements[0]: UnaryExpression[177,188] prefix operator="typeof"
                argument: Identifier[184,188] name="flag"
              elements[1]: Literal[190,194] raw="null"
              elements[2]: Identifier[196,205] name="undefined"
  body[1]: FunctionDeclaration[279,383]
    id: Identifier[288,292] name="kept"
    params[0]: Identifier[293,297] name="flag"
    params[1]: Identifier[299,304] name="other"
    body: BlockStatement[306,383]
      body: ReturnStatement[309,381]
        argument: ArrayExpression[316,380]
          elements[0]: UnaryExpression[317,336] prefix operator="+"
            argument: ArrayExpression[318,336]
              elements[0]: ConditionalExpression[319,332]
                test: Identifier[319,323] name="flag"
                consequent: ObjectExpression[326,328]
                alternate: Literal[331,332] value=1 raw="1"
              elements[1]: Literal[334,335] value=2 raw="2"
          elements[1]: UnaryExpression[338,347] prefix operator="+"
            argument: ArrayExpression[339,347]
              elements[0]: Literal[340,341] value=1 raw="1"
              elements[1]: null
              elements[2]: Literal[345,346] value=2 raw="2"
          elements[2]: UnaryExpression[349,363] prefix operator="+"
            argument: ArrayExpression[350,363]
              elements: BinaryExpression[351,362] operator="==="
                left: Identifier[351,356] name="other"
                right: Literal[361,362] value=3 raw="3"
          elements[3]: UnaryExpression[365,379] prefix operator="+"
            argument: ArrayExpression[366,379]
              elements[0]: Identifier[367,371] name="flag"
              elements[1]: Identifier[373,378] name="other"
  body[2]: ExpressionStatement[384,454]
    expression: CallExpression[384,453]
      callee: MemberExpression[384,395]
        object: Identifier[384,391] name="console"
        property: Identifier[392,395] name="log"
      arguments[0]: CallExpression[396,406]
        callee: Identifier[396,400] name="plus"
        arguments[0]: Literal[401,402] value=1 raw="1"
        arguments[1]: Literal[404,405] value=2 raw="2"
      arguments[1]: CallExpression[408,418]
        callee: Identifier[408,412] name="kept"
        arguments[0]: Literal[413,414] value=1 raw="1"
        arguments[1]: Literal[416,417] value=3 raw="3"
      arguments[2]: CallExpression[420,452]
        callee: Identifier[420,424] name="kept"
        arguments[0]: Literal[425,426] value=0 raw="0"
        arguments[1]: ObjectExpression[428,451]
          properties: Property[430,449] kind="init"
            key: Identifier[430,438] name="toString"
            value: ArrowFunctionExpression[440,449] expression
              body: Literal[446,449] value="4" raw="\"4\""
```

## prints {"mode":"beautify"}: code

```
function plus(flag, other) {
  return [
    +[flag === 1, other === 2],
    +[0, ...[flag ? "flag" : ""], 1],
    -[typeof flag, null, undefined]
  ];
}
function kept(flag, other) {
  return [+[flag ? {} : 1, 2], +[1, , 2], +[other === 3], +[flag, other]];
}
console.log(plus(1, 2), kept(1, 3), kept(0, { toString: () => "4" }));
```

## prints {"mode":"minify"}: code

```
function plus(flag,other){return[+[flag===1,other===2],+[0,...[flag?"flag":""],1],-[typeof flag,null,undefined]]}function kept(flag,other){return[+[flag?{}:1,2],+[1,,2],+[other===3],+[flag,other]]}console.log(plus(1,2),kept(1,3),kept(0,{toString:()=>"4"}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function plus(flag,other){return[NaN,NaN,NaN]}function kept(flag,other){return[+[flag?{}:1,2],+[1,,2],+[other===3],+[flag,other]]}console.log(plus(1,2),kept(1,3),kept(0,{toString:()=>"4"}));
```

## prints {"mode":"minify","compress":{}}: code

```
function plus(t,e){return[NaN,NaN,NaN]}function kept(t,e){return[+[t?{}:1,2],+[1,,2],+[e===3],+[t,e]]}console.log(plus(1,2),kept(1,3),kept(0,{toString:()=>"4"}));
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
function plus(flag,other){return[NaN,NaN,NaN]}function kept(flag,other){return[+[flag?{}:1,2],+[1,,2],+[other===3],+[flag,other]]}console.log(plus(1,2),kept(1,3),kept(0,{toString:()=>"4"}));
```

## prints {"mode":"copy"}: code

```
// Two primitives or more join with a `,`, which converts to `NaN`.
function plus(flag, other) {
	return [
		+[flag === 1, other === 2],
		+[0, ...[flag ? "flag" : ""], 1],
		-[typeof flag, null, undefined]
	];
}
// An element that may be an object, a hole or one element stays.
function kept(flag, other) {
	return [+[flag ? {} : 1, 2], +[1, , 2], +[other === 3], +[flag, other]];
}
console.log(plus(1, 2), kept(1, 3), kept(0, { toString: () => "4" }));

```
