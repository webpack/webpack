## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,18] ,[18,19] name[20,21] )[21,22] {[23,24] if[26,28] ([29,30] !/~[30,31] name[31,32] )[32,33] {[34,35] var[38,41] name[42,43] =[44,45] name[46,47] .[47,48] name[48,49] ;[49,50] if[53,55] ([56,57] !/~[57,58] name[58,59] )[59,60] return[61,67] true[68,72] ;[72,73] if[76,78] ([79,80] name[80,81] .[81,82] name[82,83] )[83,84] return[85,91] true[92,96] ;[96,97] return[100,106] name[107,108] .[108,109] name[109,110] ;[110,111] }[113,114] return[116,122] num[123,124] ;[124,125] }[126,127] function[129,137] name[138,144] ([144,145] name[145,146] ,[146,147] name[148,149] )[149,150] {[151,152] if[154,156] ([157,158] !/~[158,159] name[159,160] )[160,161] {[162,163] var[166,169] name[170,171] =[172,173] name[174,175] .[175,176] name[176,177] ;[177,178] if[181,183] ([184,185] !/~[185,186] name[186,187] )[187,188] throw[189,194] num[195,196] ;[196,197] if[200,202] ([203,204] name[204,205] .[205,206] name[206,207] )[207,208] throw[209,214] num[215,216] ;[216,217] throw[220,225] name[226,227] .[227,228] name[228,229] ;[229,230] }[232,233] return[235,241] num[242,243] ;[243,244] }[245,246] function[248,256] name[257,267] ([267,268] name[268,269] ,[269,270] name[271,272] )[272,273] {[274,275] if[277,279] ([280,281] !/~[281,282] name[282,283] )[283,284] {[285,286] var[289,292] name[293,294] =[295,296] name[297,298] .[298,299] name[299,300] ;[300,301] if[304,306] ([307,308] !/~[308,309] name[309,310] )[310,311] return[312,318] num[319,320] ;[320,321] if[324,326] ([327,328] name[328,329] .[329,330] name[330,331] )[331,332] return[333,339] num[340,341] ;[341,342] if[345,347] ([348,349] name[349,350] .[350,351] name[351,352] )[352,353] return[354,360] num[361,362] ;[362,363] return[366,372] name[373,374] .[374,375] name[375,376] ;[376,377] }[379,380] return[382,388] num[389,390] ;[390,391] }[392,393] name[395,405] .[405,406] name[406,413] =[414,415] name[416,423] ;[423,424] name[425,435] .[435,436] name[436,442] =[443,444] name[445,451] ;[451,452] name[453,463] .[463,464] name[464,474] =[475,476] name[477,487] ;[487,488] name[490,497] .[497,498] name[498,501] ([501,502] name[504,514] .[514,515] name[515,522] ([522,523] {[523,524] }[524,525] ,[525,526] {[527,528] name[529,530] :[530,531] null[532,536] }[537,538] )[538,539] ,[539,540] name[542,552] .[552,553] name[553,560] ([560,561] num[561,562] ,[562,563] {[564,565] name[566,567] :[567,568] {[569,570] name[571,572] :[572,573] num[574,575] }[576,577] }[578,579] )[579,580] ,[580,581] name[583,593] .[593,594] name[594,600] ([600,601] {[601,602] }[602,603] ,[603,604] {[605,606] name[607,608] :[608,609] null[610,614] }[615,616] )[616,617] ,[617,618] name[620,630] .[630,631] name[631,641] ([641,642] {[642,643] }[643,644] ,[644,645] {[646,647] name[648,649] :[649,650] null[651,655] }[656,657] )[657,658] ,[658,659] name[661,671] .[671,672] name[672,682] ([682,683] num[683,684] ,[684,685] {[686,687] name[688,689] :[689,690] {[691,692] name[693,694] :[694,695] num[696,697] }[698,699] }[700,701] )[701,702] )[703,704] ;[704,705] end=706
```

## parses: tree

```
Program[0,706] sourceType="module"
  body[0]: FunctionDeclaration[0,127]
    id: Identifier[9,16] name="returns"
    params[0]: Identifier[17,18] name="a"
    params[1]: Identifier[20,21] name="b"
    body: BlockStatement[23,127]
      body[0]: IfStatement[26,114]
        test: UnaryExpression[30,32] prefix operator="!"
          argument: Identifier[31,32] name="a"
        consequent: BlockStatement[34,114]
          body[0]: VariableDeclaration[38,50] kind="var"
            declarations: VariableDeclarator[42,49]
              id: Identifier[42,43] name="n"
              init: MemberExpression[46,49]
                object: Identifier[46,47] name="b"
                property: Identifier[48,49] name="p"
          body[1]: IfStatement[53,73]
            test: UnaryExpression[57,59] prefix operator="!"
              argument: Identifier[58,59] name="n"
            consequent: ReturnStatement[61,73]
              argument: Literal[68,72] value=true raw="true"
          body[2]: IfStatement[76,97]
            test: MemberExpression[80,83]
              object: Identifier[80,81] name="n"
              property: Identifier[82,83] name="x"
            consequent: ReturnStatement[85,97]
              argument: Literal[92,96] value=true raw="true"
          body[3]: ReturnStatement[100,111]
            argument: MemberExpression[107,110]
              object: Identifier[107,108] name="n"
              property: Identifier[109,110] name="y"
      body[1]: ReturnStatement[116,125]
        argument: Literal[123,124] value=7 raw="7"
  body[1]: FunctionDeclaration[129,246]
    id: Identifier[138,144] name="throws"
    params[0]: Identifier[145,146] name="a"
    params[1]: Identifier[148,149] name="b"
    body: BlockStatement[151,246]
      body[0]: IfStatement[154,233]
        test: UnaryExpression[158,160] prefix operator="!"
          argument: Identifier[159,160] name="a"
        consequent: BlockStatement[162,233]
          body[0]: VariableDeclaration[166,178] kind="var"
            declarations: VariableDeclarator[170,177]
              id: Identifier[170,171] name="n"
              init: MemberExpression[174,177]
                object: Identifier[174,175] name="b"
                property: Identifier[176,177] name="p"
          body[1]: IfStatement[181,197]
            test: UnaryExpression[185,187] prefix operator="!"
              argument: Identifier[186,187] name="n"
            consequent: ThrowStatement[189,197]
              argument: Literal[195,196] value=1 raw="1"
          body[2]: IfStatement[200,217]
            test: MemberExpression[204,207]
              object: Identifier[204,205] name="n"
              property: Identifier[206,207] name="x"
            consequent: ThrowStatement[209,217]
              argument: Literal[215,216] value=1 raw="1"
          body[3]: ThrowStatement[220,230]
            argument: MemberExpression[226,229]
              object: Identifier[226,227] name="n"
              property: Identifier[228,229] name="y"
      body[1]: ReturnStatement[235,244]
        argument: Literal[242,243] value=7 raw="7"
  body[2]: FunctionDeclaration[248,393]
    id: Identifier[257,267] name="threeExits"
    params[0]: Identifier[268,269] name="a"
    params[1]: Identifier[271,272] name="b"
    body: BlockStatement[274,393]
      body[0]: IfStatement[277,380]
        test: UnaryExpression[281,283] prefix operator="!"
          argument: Identifier[282,283] name="a"
        consequent: BlockStatement[285,380]
          body[0]: VariableDeclaration[289,301] kind="var"
            declarations: VariableDeclarator[293,300]
              id: Identifier[293,294] name="n"
              init: MemberExpression[297,300]
                object: Identifier[297,298] name="b"
                property: Identifier[299,300] name="p"
          body[1]: IfStatement[304,321]
            test: UnaryExpression[308,310] prefix operator="!"
              argument: Identifier[309,310] name="n"
            consequent: ReturnStatement[312,321]
              argument: Literal[319,320] value=1 raw="1"
          body[2]: IfStatement[324,342]
            test: MemberExpression[328,331]
              object: Identifier[328,329] name="n"
              property: Identifier[330,331] name="x"
            consequent: ReturnStatement[333,342]
              argument: Literal[340,341] value=1 raw="1"
          body[3]: IfStatement[345,363]
            test: MemberExpression[349,352]
              object: Identifier[349,350] name="n"
              property: Identifier[351,352] name="z"
            consequent: ReturnStatement[354,363]
              argument: Literal[361,362] value=1 raw="1"
          body[4]: ReturnStatement[366,377]
            argument: MemberExpression[373,376]
              object: Identifier[373,374] name="n"
              property: Identifier[375,376] name="y"
      body[1]: ReturnStatement[382,391]
        argument: Literal[389,390] value=7 raw="7"
  body[3]: ExpressionStatement[395,424]
    expression: AssignmentExpression[395,423] operator="="
      left: MemberExpression[395,413]
        object: Identifier[395,405] name="globalThis"
        property: Identifier[406,413] name="returns"
      right: Identifier[416,423] name="returns"
  body[4]: ExpressionStatement[425,452]
    expression: AssignmentExpression[425,451] operator="="
      left: MemberExpression[425,442]
        object: Identifier[425,435] name="globalThis"
        property: Identifier[436,442] name="throws"
      right: Identifier[445,451] name="throws"
  body[5]: ExpressionStatement[453,488]
    expression: AssignmentExpression[453,487] operator="="
      left: MemberExpression[453,474]
        object: Identifier[453,463] name="globalThis"
        property: Identifier[464,474] name="threeExits"
      right: Identifier[477,487] name="threeExits"
  body[6]: ExpressionStatement[490,705]
    expression: CallExpression[490,704]
      callee: MemberExpression[490,501]
        object: Identifier[490,497] name="console"
        property: Identifier[498,501] name="log"
      arguments[0]: CallExpression[504,539]
        callee: MemberExpression[504,522]
          object: Identifier[504,514] name="globalThis"
          property: Identifier[515,522] name="returns"
        arguments[0]: ObjectExpression[523,525]
        arguments[1]: ObjectExpression[527,538]
          properties: Property[529,536] kind="init"
            key: Identifier[529,530] name="p"
            value: Literal[532,536] raw="null"
      arguments[1]: CallExpression[542,580]
        callee: MemberExpression[542,560]
          object: Identifier[542,552] name="globalThis"
          property: Identifier[553,560] name="returns"
        arguments[0]: Literal[561,562] value=0 raw="0"
        arguments[1]: ObjectExpression[564,579]
          properties: Property[566,577] kind="init"
            key: Identifier[566,567] name="p"
            value: ObjectExpression[569,577]
              properties: Property[571,575] kind="init"
                key: Identifier[571,572] name="y"
                value: Literal[574,575] value=3 raw="3"
      arguments[2]: CallExpression[583,617]
        callee: MemberExpression[583,600]
          object: Identifier[583,593] name="globalThis"
          property: Identifier[594,600] name="throws"
        arguments[0]: ObjectExpression[601,603]
        arguments[1]: ObjectExpression[605,616]
          properties: Property[607,614] kind="init"
            key: Identifier[607,608] name="p"
            value: Literal[610,614] raw="null"
      arguments[3]: CallExpression[620,658]
        callee: MemberExpression[620,641]
          object: Identifier[620,630] name="globalThis"
          property: Identifier[631,641] name="threeExits"
        arguments[0]: ObjectExpression[642,644]
        arguments[1]: ObjectExpression[646,657]
          properties: Property[648,655] kind="init"
            key: Identifier[648,649] name="p"
            value: Literal[651,655] raw="null"
      arguments[4]: CallExpression[661,702]
        callee: MemberExpression[661,682]
          object: Identifier[661,671] name="globalThis"
          property: Identifier[672,682] name="threeExits"
        arguments[0]: Literal[683,684] value=0 raw="0"
        arguments[1]: ObjectExpression[686,701]
          properties: Property[688,699] kind="init"
            key: Identifier[688,689] name="p"
            value: ObjectExpression[691,699]
              properties: Property[693,697] kind="init"
                key: Identifier[693,694] name="y"
                value: Literal[696,697] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function returns(a, b) {
  if (!a) {
    var n = b.p;
    if (!n) return true;
    if (n.x) return true;
    return n.y;
  }
  return 7;
}

function throws(a, b) {
  if (!a) {
    var n = b.p;
    if (!n) throw 1;
    if (n.x) throw 1;
    throw n.y;
  }
  return 7;
}

function threeExits(a, b) {
  if (!a) {
    var n = b.p;
    if (!n) return 1;
    if (n.x) return 1;
    if (n.z) return 1;
    return n.y;
  }
  return 7;
}

globalThis.returns = returns;
globalThis.throws = throws;
globalThis.threeExits = threeExits;

console.log(
  globalThis.returns({}, { p: null }),
  globalThis.returns(0, { p: { y: 3 } }),
  globalThis.throws({}, { p: null }),
  globalThis.threeExits({}, { p: null }),
  globalThis.threeExits(0, { p: { y: 3 } })
);
```

## prints {"mode":"minify"}: code

```
function returns(a,b){if(!a){var n=b.p;if(!n)return true;if(n.x)return true;return n.y}return 7}function throws(a,b){if(!a){var n=b.p;if(!n)throw 1;if(n.x)throw 1;throw n.y}return 7}function threeExits(a,b){if(!a){var n=b.p;if(!n)return 1;if(n.x)return 1;if(n.z)return 1;return n.y}return 7}globalThis.returns=returns;globalThis.throws=throws;globalThis.threeExits=threeExits;console.log(globalThis.returns({},{p:null}),globalThis.returns(0,{p:{y:3}}),globalThis.throws({},{p:null}),globalThis.threeExits({},{p:null}),globalThis.threeExits(0,{p:{y:3}}));
```

## prints {"mode":"minify","compress":{},"mangle":false,"sourceType":"module"}: code

```
globalThis.returns=function(a,b){if(!a){var n=b.p;return!n||n.x?!0:n.y}return 7},globalThis.throws=function(a,b){if(!a){var n=b.p;throw!n?1:n.x?1:n.y}return 7},globalThis.threeExits=function(a,b){if(!a){var n=b.p;return!n||n.x||n.z?1:n.y}return 7},console.log(globalThis.returns({},{p:null}),globalThis.returns(0,{p:{y:3}}),globalThis.throws({},{p:null}),globalThis.threeExits({},{p:null}),globalThis.threeExits(0,{p:{y:3}}));
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"module"}: code

```
globalThis.returns=function(r,n){if(!r){var t=n.p;return!t||t.x?!0:t.y}return 7},globalThis.throws=function(r,n){if(!r){var t=n.p;throw!t?1:t.x?1:t.y}return 7},globalThis.threeExits=function(r,n){if(!r){var t=n.p;return!t||t.x||t.z?1:t.y}return 7},console.log(globalThis.returns({},{p:null}),globalThis.returns(0,{p:{y:3}}),globalThis.throws({},{p:null}),globalThis.threeExits({},{p:null}),globalThis.threeExits(0,{p:{y:3}}));
```

## prints {"mode":"copy"}: code

```
function returns(a, b) {
	if (!a) {
		var n = b.p;
		if (!n) return true;
		if (n.x) return true;
		return n.y;
	}
	return 7;
}

function throws(a, b) {
	if (!a) {
		var n = b.p;
		if (!n) throw 1;
		if (n.x) throw 1;
		throw n.y;
	}
	return 7;
}

function threeExits(a, b) {
	if (!a) {
		var n = b.p;
		if (!n) return 1;
		if (n.x) return 1;
		if (n.z) return 1;
		return n.y;
	}
	return 7;
}

globalThis.returns = returns;
globalThis.throws = throws;
globalThis.threeExits = threeExits;

console.log(
	globalThis.returns({}, { p: null }),
	globalThis.returns(0, { p: { y: 3 } }),
	globalThis.throws({}, { p: null }),
	globalThis.threeExits({}, { p: null }),
	globalThis.threeExits(0, { p: { y: 3 } })
);

```
