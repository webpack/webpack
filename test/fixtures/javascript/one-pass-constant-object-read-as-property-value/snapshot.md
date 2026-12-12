## tokenizes: tokens

```
comment[0,74|2,74|0,2]// comment[75,114|77,114|75,77]// function[115,123] name[124,128] ([128,129] )[129,130] {[131,132] var[134,137] name[138,139] =[140,141] {[142,143] name[144,145] :[145,146] num[147,148] ,[148,149] name[150,151] :[151,152] num[153,154] }[155,156] ;[156,157] return[159,165] {[166,167] name[168,169] :[169,170] name[171,172] .[172,173] name[173,174] ,[174,175] name[176,177] :[177,178] name[179,180] .[180,181] name[181,182] }[183,184] ;[184,185] }[186,187] name[188,195] .[195,196] name[196,199] ([199,200] name[200,204] .[204,205] name[205,214] ([214,215] name[215,219] ([219,220] )[220,221] )[221,222] )[222,223] ;[223,224] function[225,233] name[234,242] ([242,243] )[243,244] {[245,246] var[248,251] name[252,253] =[254,255] {[256,257] name[258,259] :[259,260] num[261,262] ,[262,263] name[264,265] :[265,266] string[267,270|268,269]="k" }[271,272] ;[272,273] var[275,278] name[279,280] =[281,282] {[283,284] [[285,286] name[286,287] .[287,288] name[288,289] ][289,290] :[290,291] name[292,293] .[293,294] name[294,295] }[296,297] ;[297,298] return[300,306] name[307,311] .[311,312] name[312,321] ([321,322] name[322,323] )[323,324] ;[324,325] }[326,327] name[328,335] .[335,336] name[336,339] ([339,340] name[340,348] ([348,349] )[349,350] )[350,351] ;[351,352] function[353,361] name[362,365] ([365,366] name[366,367] )[367,368] {[369,370] var[372,375] name[376,377] =[378,379] {[380,381] name[382,383] :[383,384] num[385,386] ,[386,387] name[388,389] :[389,390] num[391,392] }[393,394] ;[394,395] var[397,400] name[401,402] =[403,404] {[405,406] name[407,408] :[408,409] name[410,411] .[411,412] name[412,413] }[414,415] ;[415,416] ([418,419] {[419,420] name[421,422] :[422,423] name[424,425] .[425,426] name[426,427] }[428,429] =[430,431] name[432,433] )[433,434] ;[434,435] return[437,443] name[444,445] .[445,446] name[446,447] +/-[448,449] name[450,451] .[451,452] name[452,453] ;[453,454] }[455,456] name[457,464] .[464,465] name[465,468] ([468,469] name[469,472] ([472,473] {[473,474] name[475,476] :[476,477] num[478,479] }[480,481] )[481,482] )[482,483] ;[483,484] function[485,493] name[494,500] ([500,501] name[501,502] )[502,503] {[504,505] var[507,510] name[511,512] =[513,514] {[515,516] name[517,518] :[518,519] num[520,521] }[522,523] ;[523,524] ([526,527] {[527,528] name[529,530] :[530,531] {[532,533] name[534,535] :[535,536] name[537,538] .[538,539] name[539,540] }[541,542] }[543,544] =[545,546] name[547,548] )[548,549] ;[549,550] return[552,558] name[559,560] .[560,561] name[561,562] ;[562,563] }[564,565] name[566,573] .[573,574] name[574,577] ([577,578] name[578,584] ([584,585] {[585,586] name[587,588] :[588,589] {[590,591] name[592,593] :[593,594] num[595,596] }[597,598] }[599,600] )[600,601] )[601,602] ;[602,603] function[604,612] name[613,619] ([619,620] name[620,624] )[624,625] {[626,627] var[629,632] name[633,634] =[635,636] {[637,638] name[639,640] :[640,641] num[642,643] }[644,645] ;[645,646] for[648,651] ([652,653] {[653,654] name[655,656] :[656,657] name[658,659] .[659,660] name[660,661] }[662,663] name[664,666] name[667,671] )[671,672] ;[672,673] return[675,681] name[682,683] .[683,684] name[684,685] ;[685,686] }[687,688] name[689,696] .[696,697] name[697,700] ([700,701] name[701,707] ([707,708] [[708,709] {[709,710] name[711,712] :[712,713] num[714,715] }[716,717] ,[717,718] {[719,720] name[721,722] :[722,723] num[724,725] }[726,727] ][727,728] )[728,729] )[729,730] ;[730,731] end=732
```

## parses: tree

```
Program[0,732] sourceType="module"
  body[0]: FunctionDeclaration[115,187]
    id: Identifier[124,128] name="read"
    body: BlockStatement[131,187]
      body[0]: VariableDeclaration[134,157] kind="var"
        declarations: VariableDeclarator[138,156]
          id: Identifier[138,139] name="o"
          init: ObjectExpression[142,156]
            properties[0]: Property[144,148] kind="init"
              key: Identifier[144,145] name="a"
              value: Literal[147,148] value=1 raw="1"
            properties[1]: Property[150,154] kind="init"
              key: Identifier[150,151] name="b"
              value: Literal[153,154] value=2 raw="2"
      body[1]: ReturnStatement[159,185]
        argument: ObjectExpression[166,184]
          properties[0]: Property[168,174] kind="init"
            key: Identifier[168,169] name="x"
            value: MemberExpression[171,174]
              object: Identifier[171,172] name="o"
              property: Identifier[173,174] name="a"
          properties[1]: Property[176,182] kind="init"
            key: Identifier[176,177] name="y"
            value: MemberExpression[179,182]
              object: Identifier[179,180] name="o"
              property: Identifier[181,182] name="b"
  body[1]: ExpressionStatement[188,224]
    expression: CallExpression[188,223]
      callee: MemberExpression[188,199]
        object: Identifier[188,195] name="console"
        property: Identifier[196,199] name="log"
      arguments: CallExpression[200,222]
        callee: MemberExpression[200,214]
          object: Identifier[200,204] name="JSON"
          property: Identifier[205,214] name="stringify"
        arguments: CallExpression[215,221]
          callee: Identifier[215,219] name="read"
  body[2]: FunctionDeclaration[225,327]
    id: Identifier[234,242] name="computed"
    body: BlockStatement[245,327]
      body[0]: VariableDeclaration[248,273] kind="var"
        declarations: VariableDeclarator[252,272]
          id: Identifier[252,253] name="o"
          init: ObjectExpression[256,272]
            properties[0]: Property[258,262] kind="init"
              key: Identifier[258,259] name="a"
              value: Literal[261,262] value=1 raw="1"
            properties[1]: Property[264,270] kind="init"
              key: Identifier[264,265] name="b"
              value: Literal[267,270] value="k" raw="\"k\""
      body[1]: VariableDeclaration[275,298] kind="var"
        declarations: VariableDeclarator[279,297]
          id: Identifier[279,280] name="r"
          init: ObjectExpression[283,297]
            properties: Property[285,295] computed kind="init"
              key: MemberExpression[286,289]
                object: Identifier[286,287] name="o"
                property: Identifier[288,289] name="b"
              value: MemberExpression[292,295]
                object: Identifier[292,293] name="o"
                property: Identifier[294,295] name="a"
      body[2]: ReturnStatement[300,325]
        argument: CallExpression[307,324]
          callee: MemberExpression[307,321]
            object: Identifier[307,311] name="JSON"
            property: Identifier[312,321] name="stringify"
          arguments: Identifier[322,323] name="r"
  body[3]: ExpressionStatement[328,352]
    expression: CallExpression[328,351]
      callee: MemberExpression[328,339]
        object: Identifier[328,335] name="console"
        property: Identifier[336,339] name="log"
      arguments: CallExpression[340,350]
        callee: Identifier[340,348] name="computed"
  body[4]: FunctionDeclaration[353,456]
    id: Identifier[362,365] name="set"
    params: Identifier[366,367] name="v"
    body: BlockStatement[369,456]
      body[0]: VariableDeclaration[372,395] kind="var"
        declarations: VariableDeclarator[376,394]
          id: Identifier[376,377] name="o"
          init: ObjectExpression[380,394]
            properties[0]: Property[382,386] kind="init"
              key: Identifier[382,383] name="a"
              value: Literal[385,386] value=1 raw="1"
            properties[1]: Property[388,392] kind="init"
              key: Identifier[388,389] name="b"
              value: Literal[391,392] value=2 raw="2"
      body[1]: VariableDeclaration[397,416] kind="var"
        declarations: VariableDeclarator[401,415]
          id: Identifier[401,402] name="r"
          init: ObjectExpression[405,415]
            properties: Property[407,413] kind="init"
              key: Identifier[407,408] name="x"
              value: MemberExpression[410,413]
                object: Identifier[410,411] name="o"
                property: Identifier[412,413] name="a"
      body[2]: ExpressionStatement[418,435]
        expression: AssignmentExpression[419,433] operator="="
          left: ObjectPattern[419,429]
            properties: Property[421,427] kind="init"
              key: Identifier[421,422] name="y"
              value: MemberExpression[424,427]
                object: Identifier[424,425] name="o"
                property: Identifier[426,427] name="a"
          right: Identifier[432,433] name="v"
      body[3]: ReturnStatement[437,454]
        argument: BinaryExpression[444,453] operator="+"
          left: MemberExpression[444,447]
            object: Identifier[444,445] name="r"
            property: Identifier[446,447] name="x"
          right: MemberExpression[450,453]
            object: Identifier[450,451] name="o"
            property: Identifier[452,453] name="a"
  body[5]: ExpressionStatement[457,484]
    expression: CallExpression[457,483]
      callee: MemberExpression[457,468]
        object: Identifier[457,464] name="console"
        property: Identifier[465,468] name="log"
      arguments: CallExpression[469,482]
        callee: Identifier[469,472] name="set"
        arguments: ObjectExpression[473,481]
          properties: Property[475,479] kind="init"
            key: Identifier[475,476] name="y"
            value: Literal[478,479] value=5 raw="5"
  body[6]: FunctionDeclaration[485,565]
    id: Identifier[494,500] name="nested"
    params: Identifier[501,502] name="v"
    body: BlockStatement[504,565]
      body[0]: VariableDeclaration[507,524] kind="var"
        declarations: VariableDeclarator[511,523]
          id: Identifier[511,512] name="o"
          init: ObjectExpression[515,523]
            properties: Property[517,521] kind="init"
              key: Identifier[517,518] name="a"
              value: Literal[520,521] value=1 raw="1"
      body[1]: ExpressionStatement[526,550]
        expression: AssignmentExpression[527,548] operator="="
          left: ObjectPattern[527,544]
            properties: Property[529,542] kind="init"
              key: Identifier[529,530] name="x"
              value: ObjectPattern[532,542]
                properties: Property[534,540] kind="init"
                  key: Identifier[534,535] name="y"
                  value: MemberExpression[537,540]
                    object: Identifier[537,538] name="o"
                    property: Identifier[539,540] name="a"
          right: Identifier[547,548] name="v"
      body[2]: ReturnStatement[552,563]
        argument: MemberExpression[559,562]
          object: Identifier[559,560] name="o"
          property: Identifier[561,562] name="a"
  body[7]: ExpressionStatement[566,603]
    expression: CallExpression[566,602]
      callee: MemberExpression[566,577]
        object: Identifier[566,573] name="console"
        property: Identifier[574,577] name="log"
      arguments: CallExpression[578,601]
        callee: Identifier[578,584] name="nested"
        arguments: ObjectExpression[585,600]
          properties: Property[587,598] kind="init"
            key: Identifier[587,588] name="x"
            value: ObjectExpression[590,598]
              properties: Property[592,596] kind="init"
                key: Identifier[592,593] name="y"
                value: Literal[595,596] value=7 raw="7"
  body[8]: FunctionDeclaration[604,688]
    id: Identifier[613,619] name="looped"
    params: Identifier[620,624] name="list"
    body: BlockStatement[626,688]
      body[0]: VariableDeclaration[629,646] kind="var"
        declarations: VariableDeclarator[633,645]
          id: Identifier[633,634] name="o"
          init: ObjectExpression[637,645]
            properties: Property[639,643] kind="init"
              key: Identifier[639,640] name="a"
              value: Literal[642,643] value=1 raw="1"
      body[1]: ForOfStatement[648,673]
        left: ObjectPattern[653,663]
          properties: Property[655,661] kind="init"
            key: Identifier[655,656] name="x"
            value: MemberExpression[658,661]
              object: Identifier[658,659] name="o"
              property: Identifier[660,661] name="a"
        right: Identifier[667,671] name="list"
        body: EmptyStatement[672,673]
      body[2]: ReturnStatement[675,686]
        argument: MemberExpression[682,685]
          object: Identifier[682,683] name="o"
          property: Identifier[684,685] name="a"
  body[9]: ExpressionStatement[689,731]
    expression: CallExpression[689,730]
      callee: MemberExpression[689,700]
        object: Identifier[689,696] name="console"
        property: Identifier[697,700] name="log"
      arguments: CallExpression[701,729]
        callee: Identifier[701,707] name="looped"
        arguments: ArrayExpression[708,728]
          elements[0]: ObjectExpression[709,717]
            properties: Property[711,715] kind="init"
              key: Identifier[711,712] name="x"
              value: Literal[714,715] value=3 raw="3"
          elements[1]: ObjectExpression[719,727]
            properties: Property[721,725] kind="init"
              key: Identifier[721,722] name="x"
              value: Literal[724,725] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function read() {
  var o = { a: 1, b: 2 };
  return { x: o.a, y: o.b };
}
console.log(JSON.stringify(read()));
function computed() {
  var o = { a: 1, b: "k" };
  var r = { [o.b]: o.a };
  return JSON.stringify(r);
}
console.log(computed());
function set(v) {
  var o = { a: 1, b: 2 };
  var r = { x: o.a };
  ({ y: o.a } = v);
  return r.x + o.a;
}
console.log(set({ y: 5 }));
function nested(v) {
  var o = { a: 1 };
  ({ x: { y: o.a } } = v);
  return o.a;
}
console.log(nested({ x: { y: 7 } }));
function looped(list) {
  var o = { a: 1 };
  for ({ x: o.a } of list) ;
  return o.a;
}
console.log(looped([{ x: 3 }, { x: 4 }]));
```

## prints {"mode":"minify"}: code

```
function read(){var o={a:1,b:2};return{x:o.a,y:o.b}}console.log(JSON.stringify(read()));function computed(){var o={a:1,b:"k"};var r={[o.b]:o.a};return JSON.stringify(r)}console.log(computed());function set(v){var o={a:1,b:2};var r={x:o.a};({y:o.a}=v);return r.x+o.a}console.log(set({y:5}));function nested(v){var o={a:1};({x:{y:o.a}}=v);return o.a}console.log(nested({x:{y:7}}));function looped(list){var o={a:1};for({x:o.a}of list);return o.a}console.log(looped([{x:3},{x:4}]));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(JSON.stringify(function(){return{x:1,y:2}}())),console.log(function(){return JSON.stringify({k:1})}()),console.log(function(){var o={a:1,b:2},r={x:o.a};return({y:o.a}={y:5}),r.x+o.a}()),console.log(function(){var o={a:1};return({x:{y:o.a}}={x:{y:7}}),o.a}()),console.log(function(list){var o={a:1};for({x:o.a}of list);return o.a}([{x:3},{x:4}]));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function read(){return{x:1,y:2}}console.log(JSON.stringify(read()));function computed(){return JSON.stringify({k:1})}console.log(computed());function set(v){var o={a:1,b:2},r={x:o.a};return({y:o.a}=v),r.x+o.a}console.log(set({y:5}));function nested(v){var o={a:1};return({x:{y:o.a}}=v),o.a}console.log(nested({x:{y:7}}));function looped(list){var o={a:1};for({x:o.a}of list);return o.a}console.log(looped([{x:3},{x:4}]));
```

## prints {"mode":"copy"}: code

```
// A constant object's member read as a property's value prints its value;
// one a pattern sets keeps the object.
function read() {
	var o = { a: 1, b: 2 };
	return { x: o.a, y: o.b };
}
console.log(JSON.stringify(read()));
function computed() {
	var o = { a: 1, b: "k" };
	var r = { [o.b]: o.a };
	return JSON.stringify(r);
}
console.log(computed());
function set(v) {
	var o = { a: 1, b: 2 };
	var r = { x: o.a };
	({ y: o.a } = v);
	return r.x + o.a;
}
console.log(set({ y: 5 }));
function nested(v) {
	var o = { a: 1 };
	({ x: { y: o.a } } = v);
	return o.a;
}
console.log(nested({ x: { y: 7 } }));
function looped(list) {
	var o = { a: 1 };
	for ({ x: o.a } of list);
	return o.a;
}
console.log(looped([{ x: 3 }, { x: 4 }]));

```
