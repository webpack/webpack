## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] return[25,31] [[32,33] ([33,34] name[34,39] ^[40,41] +/-[42,43] num[43,44] )[44,45] |[46,47] num[48,49] ,[49,50] ([51,52] +/-[52,53] num[53,54] ^[55,56] name[57,62] )[62,63] |[64,65] num[66,67] ][67,68] ;[68,69] }[70,71] function[72,80] name[81,89] ([89,90] name[90,95] )[95,96] {[97,98] return[99,105] ([106,107] name[107,112] <</>>/>>>[113,116] num[117,118] )[118,119] |[120,121] num[122,123] ;[123,124] }[125,126] function[127,135] name[136,139] ([139,140] name[140,145] )[145,146] {[147,148] return[149,155] ([156,157] name[157,162] ^[163,164] num[165,167]=1n )[167,168] |[169,170] num[171,172] ;[172,173] }[174,175] name[176,183] .[183,184] name[184,187] ([187,188] name[188,194] ([194,195] num[195,196] )[196,197] ,[197,198] name[199,205] ([205,206] num[206,207] **[208,210] num[211,213] )[213,214] ,[214,215] name[216,224] ([224,225] num[225,235] )[235,236] )[236,237] ;[237,238] name[239,246] .[246,247] name[247,250] ([250,251] name[251,257] ([257,258] {[258,259] name[260,267] :[267,268] function[269,277] ([278,279] )[279,280] {[281,282] name[283,290] .[290,291] name[291,294] ([294,295] string[295,304|296,303]="convert" )[304,305] ;[305,306] return[307,313] num[314,315] ;[315,316] }[317,318] }[319,320] )[320,321] )[321,322] ;[322,323] try[324,327] {[328,329] name[330,337] .[337,338] name[338,341] ([341,342] name[342,348] ([348,349] num[349,351]=1n )[351,352] )[352,353] ;[353,354] }[355,356] catch[357,362] ([363,364] name[364,369] )[369,370] {[371,372] name[373,380] .[380,381] name[381,384] ([384,385] name[385,390] .[390,391] name[391,395] )[395,396] ;[396,397] }[398,399] try[400,403] {[404,405] name[406,413] .[413,414] name[414,417] ([417,418] name[418,424] ([424,425] name[425,431] ([431,432] )[432,433] )[433,434] )[434,435] ;[435,436] }[437,438] catch[439,444] ([445,446] name[446,451] )[451,452] {[453,454] name[455,462] .[462,463] name[463,466] ([466,467] name[467,472] .[472,473] name[473,477] )[477,478] ;[478,479] }[480,481] try[482,485] {[486,487] name[488,495] .[495,496] name[496,499] ([499,500] name[500,503] ([503,504] num[504,506]=2n )[506,507] )[507,508] ;[508,509] }[510,511] catch[512,517] ([518,519] name[519,524] )[524,525] {[526,527] name[528,535] .[535,536] name[536,539] ([539,540] name[540,545] .[545,546] name[546,550] )[550,551] ;[551,552] }[553,554] try[555,558] {[559,560] name[561,568] .[568,569] name[569,572] ([572,573] name[573,576] ([576,577] num[577,578] )[578,579] )[579,580] ;[580,581] }[582,583] catch[584,589] ([590,591] name[591,596] )[596,597] {[598,599] name[600,607] .[607,608] name[608,611] ([611,612] name[612,617] .[617,618] name[618,622] )[622,623] ;[623,624] }[625,626] end=627
```

## parses: tree

```
Program[0,627] sourceType="module"
  body[0]: FunctionDeclaration[0,71]
    id: Identifier[9,15] name="signed"
    params: Identifier[16,21] name="value"
    body: BlockStatement[23,71]
      body: ReturnStatement[25,69]
        argument: ArrayExpression[32,68]
          elements[0]: BinaryExpression[33,49] operator="|"
            left: BinaryExpression[34,44] operator="^"
              left: Identifier[34,39] name="value"
              right: UnaryExpression[42,44] prefix operator="-"
                argument: Literal[43,44] value=1 raw="1"
            right: Literal[48,49] value=0 raw="0"
          elements[1]: BinaryExpression[51,67] operator="|"
            left: BinaryExpression[52,62] operator="^"
              left: UnaryExpression[52,54] prefix operator="-"
                argument: Literal[53,54] value=1 raw="1"
              right: Identifier[57,62] name="value"
            right: Literal[66,67] value=0 raw="0"
  body[1]: FunctionDeclaration[72,126]
    id: Identifier[81,89] name="unsigned"
    params: Identifier[90,95] name="value"
    body: BlockStatement[97,126]
      body: ReturnStatement[99,124]
        argument: BinaryExpression[106,123] operator="|"
          left: BinaryExpression[107,118] operator=">>>"
            left: Identifier[107,112] name="value"
            right: Literal[117,118] value=0 raw="0"
          right: Literal[122,123] value=0 raw="0"
  body[2]: FunctionDeclaration[127,175]
    id: Identifier[136,139] name="big"
    params: Identifier[140,145] name="value"
    body: BlockStatement[147,175]
      body: ReturnStatement[149,173]
        argument: BinaryExpression[156,172] operator="|"
          left: BinaryExpression[157,167] operator="^"
            left: Identifier[157,162] name="value"
            right: Literal[165,167] value=1n raw="1n"
          right: Literal[171,172] value=0 raw="0"
  body[3]: ExpressionStatement[176,238]
    expression: CallExpression[176,237]
      callee: MemberExpression[176,187]
        object: Identifier[176,183] name="console"
        property: Identifier[184,187] name="log"
      arguments[0]: CallExpression[188,197]
        callee: Identifier[188,194] name="signed"
        arguments: Literal[195,196] value=0 raw="0"
      arguments[1]: CallExpression[199,214]
        callee: Identifier[199,205] name="signed"
        arguments: BinaryExpression[206,213] operator="**"
          left: Literal[206,207] value=2 raw="2"
          right: Literal[211,213] value=31 raw="31"
      arguments[2]: CallExpression[216,236]
        callee: Identifier[216,224] name="unsigned"
        arguments: Literal[225,235] value=4294967295 raw="4294967295"
  body[4]: ExpressionStatement[239,323]
    expression: CallExpression[239,322]
      callee: MemberExpression[239,250]
        object: Identifier[239,246] name="console"
        property: Identifier[247,250] name="log"
      arguments: CallExpression[251,321]
        callee: Identifier[251,257] name="signed"
        arguments: ObjectExpression[258,320]
          properties: Property[260,318] kind="init"
            key: Identifier[260,267] name="valueOf"
            value: FunctionExpression[269,318]
              body: BlockStatement[281,318]
                body[0]: ExpressionStatement[283,306]
                  expression: CallExpression[283,305]
                    callee: MemberExpression[283,294]
                      object: Identifier[283,290] name="console"
                      property: Identifier[291,294] name="log"
                    arguments: Literal[295,304] value="convert" raw="\"convert\""
                body[1]: ReturnStatement[307,316]
                  argument: Literal[314,315] value=7 raw="7"
  body[5]: TryStatement[324,399]
    block: BlockStatement[328,356]
      body: ExpressionStatement[330,354]
        expression: CallExpression[330,353]
          callee: MemberExpression[330,341]
            object: Identifier[330,337] name="console"
            property: Identifier[338,341] name="log"
          arguments: CallExpression[342,352]
            callee: Identifier[342,348] name="signed"
            arguments: Literal[349,351] value=1n raw="1n"
    handler: CatchClause[357,399]
      param: Identifier[364,369] name="error"
      body: BlockStatement[371,399]
        body: ExpressionStatement[373,397]
          expression: CallExpression[373,396]
            callee: MemberExpression[373,384]
              object: Identifier[373,380] name="console"
              property: Identifier[381,384] name="log"
            arguments: MemberExpression[385,395]
              object: Identifier[385,390] name="error"
              property: Identifier[391,395] name="name"
  body[6]: TryStatement[400,481]
    block: BlockStatement[404,438]
      body: ExpressionStatement[406,436]
        expression: CallExpression[406,435]
          callee: MemberExpression[406,417]
            object: Identifier[406,413] name="console"
            property: Identifier[414,417] name="log"
          arguments: CallExpression[418,434]
            callee: Identifier[418,424] name="signed"
            arguments: CallExpression[425,433]
              callee: Identifier[425,431] name="Symbol"
    handler: CatchClause[439,481]
      param: Identifier[446,451] name="error"
      body: BlockStatement[453,481]
        body: ExpressionStatement[455,479]
          expression: CallExpression[455,478]
            callee: MemberExpression[455,466]
              object: Identifier[455,462] name="console"
              property: Identifier[463,466] name="log"
            arguments: MemberExpression[467,477]
              object: Identifier[467,472] name="error"
              property: Identifier[473,477] name="name"
  body[7]: TryStatement[482,554]
    block: BlockStatement[486,511]
      body: ExpressionStatement[488,509]
        expression: CallExpression[488,508]
          callee: MemberExpression[488,499]
            object: Identifier[488,495] name="console"
            property: Identifier[496,499] name="log"
          arguments: CallExpression[500,507]
            callee: Identifier[500,503] name="big"
            arguments: Literal[504,506] value=2n raw="2n"
    handler: CatchClause[512,554]
      param: Identifier[519,524] name="error"
      body: BlockStatement[526,554]
        body: ExpressionStatement[528,552]
          expression: CallExpression[528,551]
            callee: MemberExpression[528,539]
              object: Identifier[528,535] name="console"
              property: Identifier[536,539] name="log"
            arguments: MemberExpression[540,550]
              object: Identifier[540,545] name="error"
              property: Identifier[546,550] name="name"
  body[8]: TryStatement[555,626]
    block: BlockStatement[559,583]
      body: ExpressionStatement[561,581]
        expression: CallExpression[561,580]
          callee: MemberExpression[561,572]
            object: Identifier[561,568] name="console"
            property: Identifier[569,572] name="log"
          arguments: CallExpression[573,579]
            callee: Identifier[573,576] name="big"
            arguments: Literal[577,578] value=2 raw="2"
    handler: CatchClause[584,626]
      param: Identifier[591,596] name="error"
      body: BlockStatement[598,626]
        body: ExpressionStatement[600,624]
          expression: CallExpression[600,623]
            callee: MemberExpression[600,611]
              object: Identifier[600,607] name="console"
              property: Identifier[608,611] name="log"
            arguments: MemberExpression[612,622]
              object: Identifier[612,617] name="error"
              property: Identifier[618,622] name="name"
```

## prints {"mode":"beautify"}: code

```
function signed(value) {
  return [value ^ -1 | 0, -1 ^ value | 0];
}
function unsigned(value) {
  return value >>> 0 | 0;
}
function big(value) {
  return value ^ 1n | 0;
}
console.log(signed(0), signed(2 ** 31), unsigned(4294967295));
console.log(
  signed(
    {
      valueOf: function() {
        console.log("convert");
        return 7;
      }
    }
  )
);
try {
  console.log(signed(1n));
} catch (error) {
  console.log(error.name);
}
try {
  console.log(signed(Symbol()));
} catch (error) {
  console.log(error.name);
}
try {
  console.log(big(2n));
} catch (error) {
  console.log(error.name);
}
try {
  console.log(big(2));
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
function signed(value){return[value^-1|0,-1^value|0]}function unsigned(value){return value>>>0|0}function big(value){return value^1n|0}console.log(signed(0),signed(2**31),unsigned(0xffffffff));console.log(signed({valueOf:function(){console.log("convert");return 7}}));try{console.log(signed(1n))}catch(error){console.log(error.name)}try{console.log(signed(Symbol()))}catch(error){console.log(error.name)}try{console.log(big(2n))}catch(error){console.log(error.name)}try{console.log(big(2))}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{"inline":false},"mangle":false}: code

```
function signed(value){return[value^-1,-1^value]}function unsigned(value){return value>>>0|0}function big(value){return value^1n|0}console.log(signed(0),signed(2**31),unsigned(0xffffffff)),console.log(signed({valueOf:function(){return console.log("convert"),7}}));try{console.log(signed(1n))}catch(error){console.log(error.name)}try{console.log(signed(Symbol()))}catch(error){console.log(error.name)}try{console.log(big(2n))}catch(error){console.log(error.name)}try{console.log(big(2))}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{"inline":false},"mangle":true}: code

```
function signed(o){return[o^-1,-1^o]}function unsigned(o){return o>>>0|0}function big(o){return o^1n|0}console.log(signed(0),signed(2**31),unsigned(0xffffffff)),console.log(signed({valueOf:function(){return console.log("convert"),7}}));try{console.log(signed(1n))}catch(o){console.log(o.name)}try{console.log(signed(Symbol()))}catch(o){console.log(o.name)}try{console.log(big(2n))}catch(o){console.log(o.name)}try{console.log(big(2))}catch(o){console.log(o.name)}
```

## prints {"mode":"copy"}: code

```
function signed(value) { return [(value ^ -1) | 0, (-1 ^ value) | 0]; }
function unsigned(value) { return (value >>> 0) | 0; }
function big(value) { return (value ^ 1n) | 0; }
console.log(signed(0), signed(2 ** 31), unsigned(4294967295));
console.log(signed({ valueOf: function () { console.log("convert"); return 7; } }));
try { console.log(signed(1n)); } catch (error) { console.log(error.name); }
try { console.log(signed(Symbol())); } catch (error) { console.log(error.name); }
try { console.log(big(2n)); } catch (error) { console.log(error.name); }
try { console.log(big(2)); } catch (error) { console.log(error.name); }

```
