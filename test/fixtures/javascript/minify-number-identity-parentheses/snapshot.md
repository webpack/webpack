## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,22] ,[22,23] name[24,29] )[29,30] {[31,32] return[34,40] [[41,42] ([42,43] name[43,48] |[49,50] num[51,52] )[52,53] *[54,55] num[56,57] ,[57,58] ([59,60] name[60,65] <</>>/>>>[66,69] num[70,71] )[71,72] /[73,74] num[75,76] ,[76,77] ([78,79] ([79,80] name[80,85] &[86,87] num[88,89] )[89,90] *[91,92] num[93,94] )[94,95] +/-[96,97] name[98,103] ,[103,104] num[107,108] *[109,110] ([111,112] ([112,113] name[113,118] |[119,120] num[121,122] )[122,123] *[124,125] num[126,127] )[127,128] ,[128,129] ([130,131] ([131,132] name[132,137] |[138,139] num[140,141] )[141,142] *[143,144] num[145,146] )[146,147] .[147,148] name[148,155] ([155,156] num[156,157] )[157,158] ,[158,159] ([160,161] +/-[161,162] name[162,167] *[168,169] num[170,171] )[171,172] **[173,175] num[176,177] ][177,178] ;[178,179] }[180,181] name[182,189] .[189,190] name[190,193] ([193,194] name[194,201] ([201,202] +/-[202,203] num[203,204] ,[204,205] num[206,207] )[207,208] )[208,209] ;[209,210] name[211,218] .[218,219] name[219,222] ([222,223] name[223,230] ([230,231] {[231,232] name[233,240] :[240,241] function[242,250] ([251,252] )[252,253] {[254,255] name[256,263] .[263,264] name[264,267] ([267,268] string[268,277|269,276]="convert" )[277,278] ;[278,279] return[280,286] num[287,288] ;[288,289] }[290,291] }[292,293] ,[293,294] num[295,296] )[296,297] )[297,298] ;[298,299] try[300,303] {[304,305] name[306,313] .[313,314] name[314,317] ([317,318] name[318,325] ([325,326] num[326,328]=1n ,[328,329] num[330,331] )[331,332] )[332,333] ;[333,334] }[335,336] catch[337,342] ([343,344] name[344,349] )[349,350] {[351,352] name[353,360] .[360,361] name[361,364] ([364,365] name[365,370] .[370,371] name[371,375] )[375,376] ;[376,377] }[378,379] function[380,388] name[389,398] ([398,399] name[399,404] )[404,405] {[406,407] return[408,414] +/-[415,416] name[416,421] *[422,423] num[424,425] ;[425,426] }[427,428] name[429,436] .[436,437] name[437,440] ([440,441] typeof[441,447] name[448,457] ([457,458] string[458,461|459,460]="3" )[461,462] ,[462,463] name[464,473] ([473,474] string[474,477|475,476]="3" )[477,478] )[478,479] ;[479,480] name[481,488] .[488,489] name[489,492] ([492,493] typeof[493,499] name[500,509] ([509,510] {[510,511] name[512,519] :[519,520] function[521,529] ([530,531] )[531,532] {[533,534] return[535,541] num[542,543] ;[543,544] }[545,546] }[547,548] )[548,549] )[549,550] ;[550,551] function[552,560] name[561,567] ([567,568] name[568,573] )[573,574] {[575,576] return[577,583] num[584,585] *[586,587] name[588,593] /[594,595] num[596,597] ;[597,598] }[599,600] name[601,608] .[608,609] name[609,612] ([612,613] typeof[613,619] name[620,626] ([626,627] string[627,630|628,629]="3" )[630,631] ,[631,632] name[633,639] ([639,640] string[640,643|641,642]="3" )[643,644] )[644,645] ;[645,646] name[647,654] .[654,655] name[655,658] ([658,659] typeof[659,665] name[666,672] ([672,673] {[673,674] name[675,682] :[682,683] function[684,692] ([693,694] )[694,695] {[696,697] return[698,704] num[705,706] ;[706,707] }[708,709] }[710,711] )[711,712] )[712,713] ;[713,714] end=715
```

## parses: tree

```
Program[0,715] sourceType="module"
  body[0]: FunctionDeclaration[0,181]
    id: Identifier[9,16] name="numbers"
    params[0]: Identifier[17,22] name="value"
    params[1]: Identifier[24,29] name="other"
    body: BlockStatement[31,181]
      body: ReturnStatement[34,179]
        argument: ArrayExpression[41,178]
          elements[0]: BinaryExpression[42,57] operator="*"
            left: BinaryExpression[43,52] operator="|"
              left: Identifier[43,48] name="value"
              right: Literal[51,52] value=0 raw="0"
            right: Literal[56,57] value=1 raw="1"
          elements[1]: BinaryExpression[59,76] operator="/"
            left: BinaryExpression[60,71] operator=">>>"
              left: Identifier[60,65] name="value"
              right: Literal[70,71] value=0 raw="0"
            right: Literal[75,76] value=1 raw="1"
          elements[2]: BinaryExpression[78,103] operator="+"
            left: BinaryExpression[79,94] operator="*"
              left: BinaryExpression[80,89] operator="&"
                left: Identifier[80,85] name="value"
                right: Literal[88,89] value=1 raw="1"
              right: Literal[93,94] value=1 raw="1"
            right: Identifier[98,103] name="other"
          elements[3]: BinaryExpression[107,128] operator="*"
            left: Literal[107,108] value=3 raw="3"
            right: BinaryExpression[112,127] operator="*"
              left: BinaryExpression[113,122] operator="|"
                left: Identifier[113,118] name="value"
                right: Literal[121,122] value=0 raw="0"
              right: Literal[126,127] value=1 raw="1"
          elements[4]: CallExpression[130,158]
            callee: MemberExpression[130,155]
              object: BinaryExpression[131,146] operator="*"
                left: BinaryExpression[132,141] operator="|"
                  left: Identifier[132,137] name="value"
                  right: Literal[140,141] value=0 raw="0"
                right: Literal[145,146] value=1 raw="1"
              property: Identifier[148,155] name="toFixed"
            arguments: Literal[156,157] value=1 raw="1"
          elements[5]: BinaryExpression[160,177] operator="**"
            left: BinaryExpression[161,171] operator="*"
              left: UnaryExpression[161,167] prefix operator="+"
                argument: Identifier[162,167] name="value"
              right: Literal[170,171] value=1 raw="1"
            right: Literal[176,177] value=2 raw="2"
  body[1]: ExpressionStatement[182,210]
    expression: CallExpression[182,209]
      callee: MemberExpression[182,193]
        object: Identifier[182,189] name="console"
        property: Identifier[190,193] name="log"
      arguments: CallExpression[194,208]
        callee: Identifier[194,201] name="numbers"
        arguments[0]: UnaryExpression[202,204] prefix operator="-"
          argument: Literal[203,204] value=3 raw="3"
        arguments[1]: Literal[206,207] value=7 raw="7"
  body[2]: ExpressionStatement[211,299]
    expression: CallExpression[211,298]
      callee: MemberExpression[211,222]
        object: Identifier[211,218] name="console"
        property: Identifier[219,222] name="log"
      arguments: CallExpression[223,297]
        callee: Identifier[223,230] name="numbers"
        arguments[0]: ObjectExpression[231,293]
          properties: Property[233,291] kind="init"
            key: Identifier[233,240] name="valueOf"
            value: FunctionExpression[242,291]
              body: BlockStatement[254,291]
                body[0]: ExpressionStatement[256,279]
                  expression: CallExpression[256,278]
                    callee: MemberExpression[256,267]
                      object: Identifier[256,263] name="console"
                      property: Identifier[264,267] name="log"
                    arguments: Literal[268,277] value="convert" raw="\"convert\""
                body[1]: ReturnStatement[280,289]
                  argument: Literal[287,288] value=4 raw="4"
        arguments[1]: Literal[295,296] value=2 raw="2"
  body[3]: TryStatement[300,379]
    block: BlockStatement[304,336]
      body: ExpressionStatement[306,334]
        expression: CallExpression[306,333]
          callee: MemberExpression[306,317]
            object: Identifier[306,313] name="console"
            property: Identifier[314,317] name="log"
          arguments: CallExpression[318,332]
            callee: Identifier[318,325] name="numbers"
            arguments[0]: Literal[326,328] value=1n raw="1n"
            arguments[1]: Literal[330,331] value=2 raw="2"
    handler: CatchClause[337,379]
      param: Identifier[344,349] name="error"
      body: BlockStatement[351,379]
        body: ExpressionStatement[353,377]
          expression: CallExpression[353,376]
            callee: MemberExpression[353,364]
              object: Identifier[353,360] name="console"
              property: Identifier[361,364] name="log"
            arguments: MemberExpression[365,375]
              object: Identifier[365,370] name="error"
              property: Identifier[371,375] name="name"
  body[4]: FunctionDeclaration[380,428]
    id: Identifier[389,398] name="converted"
    params: Identifier[399,404] name="value"
    body: BlockStatement[406,428]
      body: ReturnStatement[408,426]
        argument: BinaryExpression[415,425] operator="*"
          left: UnaryExpression[415,421] prefix operator="+"
            argument: Identifier[416,421] name="value"
          right: Literal[424,425] value=1 raw="1"
  body[5]: ExpressionStatement[429,480]
    expression: CallExpression[429,479]
      callee: MemberExpression[429,440]
        object: Identifier[429,436] name="console"
        property: Identifier[437,440] name="log"
      arguments[0]: UnaryExpression[441,462] prefix operator="typeof"
        argument: CallExpression[448,462]
          callee: Identifier[448,457] name="converted"
          arguments: Literal[458,461] value="3" raw="\"3\""
      arguments[1]: CallExpression[464,478]
        callee: Identifier[464,473] name="converted"
        arguments: Literal[474,477] value="3" raw="\"3\""
  body[6]: ExpressionStatement[481,551]
    expression: CallExpression[481,550]
      callee: MemberExpression[481,492]
        object: Identifier[481,488] name="console"
        property: Identifier[489,492] name="log"
      arguments: UnaryExpression[493,549] prefix operator="typeof"
        argument: CallExpression[500,549]
          callee: Identifier[500,509] name="converted"
          arguments: ObjectExpression[510,548]
            properties: Property[512,546] kind="init"
              key: Identifier[512,519] name="valueOf"
              value: FunctionExpression[521,546]
                body: BlockStatement[533,546]
                  body: ReturnStatement[535,544]
                    argument: Literal[542,543] value=4 raw="4"
  body[7]: FunctionDeclaration[552,600]
    id: Identifier[561,567] name="nested"
    params: Identifier[568,573] name="value"
    body: BlockStatement[575,600]
      body: ReturnStatement[577,598]
        argument: BinaryExpression[584,597] operator="/"
          left: BinaryExpression[584,593] operator="*"
            left: Literal[584,585] value=1 raw="1"
            right: Identifier[588,593] name="value"
          right: Literal[596,597] value=1 raw="1"
  body[8]: ExpressionStatement[601,646]
    expression: CallExpression[601,645]
      callee: MemberExpression[601,612]
        object: Identifier[601,608] name="console"
        property: Identifier[609,612] name="log"
      arguments[0]: UnaryExpression[613,631] prefix operator="typeof"
        argument: CallExpression[620,631]
          callee: Identifier[620,626] name="nested"
          arguments: Literal[627,630] value="3" raw="\"3\""
      arguments[1]: CallExpression[633,644]
        callee: Identifier[633,639] name="nested"
        arguments: Literal[640,643] value="3" raw="\"3\""
  body[9]: ExpressionStatement[647,714]
    expression: CallExpression[647,713]
      callee: MemberExpression[647,658]
        object: Identifier[647,654] name="console"
        property: Identifier[655,658] name="log"
      arguments: UnaryExpression[659,712] prefix operator="typeof"
        argument: CallExpression[666,712]
          callee: Identifier[666,672] name="nested"
          arguments: ObjectExpression[673,711]
            properties: Property[675,709] kind="init"
              key: Identifier[675,682] name="valueOf"
              value: FunctionExpression[684,709]
                body: BlockStatement[696,709]
                  body: ReturnStatement[698,707]
                    argument: Literal[705,706] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function numbers(value, other) {
  return [
    (value | 0) * 1,
    (value >>> 0) / 1,
    (value & 1) * 1 + other,
    3 * ((value | 0) * 1),
    ((value | 0) * 1).toFixed(1),
    (+value * 1) ** 2
  ];
}
console.log(numbers(-3, 7));
console.log(
  numbers(
    {
      valueOf: function() {
        console.log("convert");
        return 4;
      }
    },
    2
  )
);
try {
  console.log(numbers(1n, 2));
} catch (error) {
  console.log(error.name);
}
function converted(value) {
  return +value * 1;
}
console.log(typeof converted("3"), converted("3"));
console.log(
  typeof converted(
    {
      valueOf: function() {
        return 4;
      }
    }
  )
);
function nested(value) {
  return 1 * value / 1;
}
console.log(typeof nested("3"), nested("3"));
console.log(
  typeof nested(
    {
      valueOf: function() {
        return 4;
      }
    }
  )
);
```

## prints {"mode":"minify"}: code

```
function numbers(value,other){return[(value|0)*1,(value>>>0)/1,(value&1)*1+other,3*((value|0)*1),((value|0)*1).toFixed(1),(+value*1)**2]}console.log(numbers(-3,7));console.log(numbers({valueOf:function(){console.log("convert");return 4}},2));try{console.log(numbers(1n,2))}catch(error){console.log(error.name)}function converted(value){return+value*1}console.log(typeof converted("3"),converted("3"));console.log(typeof converted({valueOf:function(){return 4}}));function nested(value){return 1*value/1}console.log(typeof nested("3"),nested("3"));console.log(typeof nested({valueOf:function(){return 4}}));
```

## prints {"mode":"minify","compress":{"inline":false},"mangle":false}: code

```
function numbers(value,other){return[value|0,value>>>0,(value&1)+other,3*(value|0),(value|0).toFixed(1),(+value)**2]}console.log(numbers(-3,7)),console.log(numbers({valueOf:function(){return console.log("convert"),4}},2));try{console.log(numbers(1n,2))}catch(error){console.log(error.name)}function converted(value){return+value}console.log(typeof converted("3"),converted("3")),console.log(typeof converted({valueOf:function(){return 4}}));function nested(value){return+value}console.log(typeof nested("3"),nested("3")),console.log(typeof nested({valueOf:function(){return 4}}));
```

## prints {"mode":"minify","compress":{"inline":false},"mangle":true}: code

```
function numbers(e,o){return[e|0,e>>>0,(e&1)+o,3*(e|0),(e|0).toFixed(1),(+e)**2]}console.log(numbers(-3,7)),console.log(numbers({valueOf:function(){return console.log("convert"),4}},2));try{console.log(numbers(1n,2))}catch(e){console.log(e.name)}function converted(e){return+e}console.log(typeof converted("3"),converted("3")),console.log(typeof converted({valueOf:function(){return 4}}));function nested(e){return+e}console.log(typeof nested("3"),nested("3")),console.log(typeof nested({valueOf:function(){return 4}}));
```

## prints {"mode":"copy"}: code

```
function numbers(value, other) {
	return [(value | 0) * 1, (value >>> 0) / 1, ((value & 1) * 1) + other,
		3 * ((value | 0) * 1), ((value | 0) * 1).toFixed(1), (+value * 1) ** 2];
}
console.log(numbers(-3, 7));
console.log(numbers({ valueOf: function () { console.log("convert"); return 4; } }, 2));
try { console.log(numbers(1n, 2)); } catch (error) { console.log(error.name); }
function converted(value) { return +value * 1; }
console.log(typeof converted("3"), converted("3"));
console.log(typeof converted({ valueOf: function () { return 4; } }));
function nested(value) { return 1 * value / 1; }
console.log(typeof nested("3"), nested("3"));
console.log(typeof nested({ valueOf: function () { return 4; } }));

```
