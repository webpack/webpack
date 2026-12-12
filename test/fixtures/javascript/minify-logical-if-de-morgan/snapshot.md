## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,30] )[30,31] {[32,33] name[35,38] .[38,39] name[39,43] ([43,44] name[44,47] )[47,48] ;[48,49] }[50,51] function[52,60] name[61,65] ([65,66] name[66,67] ,[67,68] name[69,70] ,[70,71] name[72,73] )[73,74] {[75,76] if[78,80] ([81,82] ([82,83] !/~[83,84] name[84,85] ||[86,88] !/~[89,90] name[90,91] )[91,92] &&[93,95] name[96,97] )[97,98] name[99,102] ([102,103] string[103,109|104,108]="both" )[109,110] ;[110,111] }[112,113] function[114,122] name[123,128] ([128,129] name[129,130] ,[130,131] name[132,133] ,[133,134] name[135,136] ,[136,137] name[138,139] )[139,140] {[141,142] if[144,146] ([147,148] ([148,149] !/~[149,150] name[150,151] ||[152,154] !/~[155,156] name[156,157] )[157,158] &&[159,161] ([162,163] name[163,164] ||[165,167] name[168,169] )[169,170] )[170,171] name[172,175] ([175,176] string[176,183|177,182]="pairs" )[183,184] ;[184,185] }[186,187] function[188,196] name[197,202] ([202,203] name[203,204] ,[204,205] name[206,207] ,[207,208] name[209,210] )[210,211] {[212,213] if[215,217] ([218,219] !/~[219,220] name[220,221] ||[222,224] name[225,226] ==/!=/===/!==[227,230] name[231,232] )[232,233] name[234,237] ([237,238] string[238,245|239,244]="equal" )[245,246] ;[246,247] }[248,249] function[250,258] name[259,266] ([266,267] name[267,268] ,[268,269] name[270,271] ,[271,272] name[273,274] ,[274,275] name[276,277] )[277,278] {[279,280] if[282,284] ([285,286] name[286,287] &&[288,290] ([291,292] name[292,293] ==/!=/===/!==[294,297] num[298,299] ||[300,302] !/~[303,304] name[304,305] ([305,306] )[306,307] )[307,308] &&[309,311] ([312,313] name[313,314] ==/!=/===/!==[315,318] num[319,320] ||[321,323] !/~[324,325] name[325,326] ([326,327] )[327,328] )[328,329] )[329,330] name[331,334] ([334,335] string[335,344|336,343]="chained" )[344,345] ;[345,346] }[347,348] var[349,352] name[353,359] =[360,361] [[362,363] num[363,364] ,[364,365] num[366,367] ,[367,368] null[369,373] ,[373,374] string[375,377|376,376]="" ,[377,378] num[379,380] ][380,381] ;[381,382] name[383,389] .[389,390] name[390,397] ([397,398] function[398,406] ([407,408] name[408,409] )[409,410] {[411,412] name[414,420] .[420,421] name[421,428] ([428,429] function[429,437] ([438,439] name[439,440] )[440,441] {[442,443] name[446,450] ([450,451] name[451,452] ,[452,453] name[454,455] ,[455,456] name[457,458] )[458,459] ;[459,460] name[463,468] ([468,469] name[469,470] ,[470,471] name[472,473] ,[473,474] name[475,476] ,[476,477] name[478,479] )[479,480] ;[480,481] name[484,489] ([489,490] name[490,491] ,[491,492] name[493,494] ,[494,495] name[496,497] )[497,498] ;[498,499] name[502,509] ([509,510] name[510,511] ,[511,512] name[513,514] ,[514,515] function[516,524] ([525,526] )[526,527] {[528,529] return[533,539] name[540,541] ;[541,542] }[545,546] ,[546,547] function[548,556] ([557,558] )[558,559] {[560,561] return[565,571] name[572,573] ;[573,574] }[577,578] )[578,579] ;[579,580] }[582,583] )[583,584] ;[584,585] }[586,587] )[587,588] ;[588,589] name[590,597] .[597,598] name[598,601] ([601,602] name[602,605] .[605,606] name[606,610] ([610,611] )[611,612] )[612,613] ;[613,614] end=615
```

## parses: tree

```
Program[0,615] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,51]
    id: Identifier[23,26] name="foo"
    params: Identifier[27,30] name="tag"
    body: BlockStatement[32,51]
      body: ExpressionStatement[35,49]
        expression: CallExpression[35,48]
          callee: MemberExpression[35,43]
            object: Identifier[35,38] name="log"
            property: Identifier[39,43] name="push"
          arguments: Identifier[44,47] name="tag"
  body[2]: FunctionDeclaration[52,113]
    id: Identifier[61,65] name="both"
    params[0]: Identifier[66,67] name="a"
    params[1]: Identifier[69,70] name="b"
    params[2]: Identifier[72,73] name="c"
    body: BlockStatement[75,113]
      body: IfStatement[78,111]
        test: LogicalExpression[82,97] operator="&&"
          left: LogicalExpression[83,91] operator="||"
            left: UnaryExpression[83,85] prefix operator="!"
              argument: Identifier[84,85] name="a"
            right: UnaryExpression[89,91] prefix operator="!"
              argument: Identifier[90,91] name="b"
          right: Identifier[96,97] name="c"
        consequent: ExpressionStatement[99,111]
          expression: CallExpression[99,110]
            callee: Identifier[99,102] name="foo"
            arguments: Literal[103,109] value="both" raw="\"both\""
  body[3]: FunctionDeclaration[114,187]
    id: Identifier[123,128] name="pairs"
    params[0]: Identifier[129,130] name="a"
    params[1]: Identifier[132,133] name="b"
    params[2]: Identifier[135,136] name="c"
    params[3]: Identifier[138,139] name="d"
    body: BlockStatement[141,187]
      body: IfStatement[144,185]
        test: LogicalExpression[148,170] operator="&&"
          left: LogicalExpression[149,157] operator="||"
            left: UnaryExpression[149,151] prefix operator="!"
              argument: Identifier[150,151] name="a"
            right: UnaryExpression[155,157] prefix operator="!"
              argument: Identifier[156,157] name="b"
          right: LogicalExpression[163,169] operator="||"
            left: Identifier[163,164] name="c"
            right: Identifier[168,169] name="d"
        consequent: ExpressionStatement[172,185]
          expression: CallExpression[172,184]
            callee: Identifier[172,175] name="foo"
            arguments: Literal[176,183] value="pairs" raw="\"pairs\""
  body[4]: FunctionDeclaration[188,249]
    id: Identifier[197,202] name="equal"
    params[0]: Identifier[203,204] name="a"
    params[1]: Identifier[206,207] name="b"
    params[2]: Identifier[209,210] name="c"
    body: BlockStatement[212,249]
      body: IfStatement[215,247]
        test: LogicalExpression[219,232] operator="||"
          left: UnaryExpression[219,221] prefix operator="!"
            argument: Identifier[220,221] name="a"
          right: BinaryExpression[225,232] operator="==="
            left: Identifier[225,226] name="b"
            right: Identifier[231,232] name="c"
        consequent: ExpressionStatement[234,247]
          expression: CallExpression[234,246]
            callee: Identifier[234,237] name="foo"
            arguments: Literal[238,245] value="equal" raw="\"equal\""
  body[5]: FunctionDeclaration[250,348]
    id: Identifier[259,266] name="chained"
    params[0]: Identifier[267,268] name="x"
    params[1]: Identifier[270,271] name="y"
    params[2]: Identifier[273,274] name="f"
    params[3]: Identifier[276,277] name="h"
    body: BlockStatement[279,348]
      body: IfStatement[282,346]
        test: LogicalExpression[286,329] operator="&&"
          left: LogicalExpression[286,308] operator="&&"
            left: Identifier[286,287] name="x"
            right: LogicalExpression[292,307] operator="||"
              left: BinaryExpression[292,299] operator="==="
                left: Identifier[292,293] name="y"
                right: Literal[298,299] value=2 raw="2"
              right: UnaryExpression[303,307] prefix operator="!"
                argument: CallExpression[304,307]
                  callee: Identifier[304,305] name="f"
          right: LogicalExpression[313,328] operator="||"
            left: BinaryExpression[313,320] operator="==="
              left: Identifier[313,314] name="y"
              right: Literal[319,320] value=3 raw="3"
            right: UnaryExpression[324,328] prefix operator="!"
              argument: CallExpression[325,328]
                callee: Identifier[325,326] name="h"
        consequent: ExpressionStatement[331,346]
          expression: CallExpression[331,345]
            callee: Identifier[331,334] name="foo"
            arguments: Literal[335,344] value="chained" raw="\"chained\""
  body[6]: VariableDeclaration[349,382] kind="var"
    declarations: VariableDeclarator[353,381]
      id: Identifier[353,359] name="values"
      init: ArrayExpression[362,381]
        elements[0]: Literal[363,364] value=0 raw="0"
        elements[1]: Literal[366,367] value=1 raw="1"
        elements[2]: Literal[369,373] raw="null"
        elements[3]: Literal[375,377] raw="\"\""
        elements[4]: Literal[379,380] value=2 raw="2"
  body[7]: ExpressionStatement[383,589]
    expression: CallExpression[383,588]
      callee: MemberExpression[383,397]
        object: Identifier[383,389] name="values"
        property: Identifier[390,397] name="forEach"
      arguments: FunctionExpression[398,587]
        params: Identifier[408,409] name="a"
        body: BlockStatement[411,587]
          body: ExpressionStatement[414,585]
            expression: CallExpression[414,584]
              callee: MemberExpression[414,428]
                object: Identifier[414,420] name="values"
                property: Identifier[421,428] name="forEach"
              arguments: FunctionExpression[429,583]
                params: Identifier[439,440] name="b"
                body: BlockStatement[442,583]
                  body[0]: ExpressionStatement[446,460]
                    expression: CallExpression[446,459]
                      callee: Identifier[446,450] name="both"
                      arguments[0]: Identifier[451,452] name="a"
                      arguments[1]: Identifier[454,455] name="b"
                      arguments[2]: Identifier[457,458] name="b"
                  body[1]: ExpressionStatement[463,481]
                    expression: CallExpression[463,480]
                      callee: Identifier[463,468] name="pairs"
                      arguments[0]: Identifier[469,470] name="a"
                      arguments[1]: Identifier[472,473] name="b"
                      arguments[2]: Identifier[475,476] name="a"
                      arguments[3]: Identifier[478,479] name="b"
                  body[2]: ExpressionStatement[484,499]
                    expression: CallExpression[484,498]
                      callee: Identifier[484,489] name="equal"
                      arguments[0]: Identifier[490,491] name="a"
                      arguments[1]: Identifier[493,494] name="b"
                      arguments[2]: Identifier[496,497] name="a"
                  body[3]: ExpressionStatement[502,580]
                    expression: CallExpression[502,579]
                      callee: Identifier[502,509] name="chained"
                      arguments[0]: Identifier[510,511] name="a"
                      arguments[1]: Identifier[513,514] name="b"
                      arguments[2]: FunctionExpression[516,546]
                        body: BlockStatement[528,546]
                          body: ReturnStatement[533,542]
                            argument: Identifier[540,541] name="a"
                      arguments[3]: FunctionExpression[548,578]
                        body: BlockStatement[560,578]
                          body: ReturnStatement[565,574]
                            argument: Identifier[572,573] name="b"
  body[8]: ExpressionStatement[590,614]
    expression: CallExpression[590,613]
      callee: MemberExpression[590,601]
        object: Identifier[590,597] name="console"
        property: Identifier[598,601] name="log"
      arguments: CallExpression[602,612]
        callee: MemberExpression[602,610]
          object: Identifier[602,605] name="log"
          property: Identifier[606,610] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function foo(tag) {
  log.push(tag);
}
function both(a, b, c) {
  if ((!a || !b) && c) foo("both");
}
function pairs(a, b, c, d) {
  if ((!a || !b) && (c || d)) foo("pairs");
}
function equal(a, b, c) {
  if (!a || b === c) foo("equal");
}
function chained(x, y, f, h) {
  if (x && (y === 2 || !f()) && (y === 3 || !h())) foo("chained");
}
var values = [0, 1, null, "", 2];
values.forEach(
  function(a) {
    values.forEach(
      function(b) {
        both(a, b, b);
        pairs(a, b, a, b);
        equal(a, b, a);
        chained(
          a,
          b,
          function() {
            return a;
          },
          function() {
            return b;
          }
        );
      }
    );
  }
);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function foo(tag){log.push(tag)}function both(a,b,c){if((!a||!b)&&c)foo("both")}function pairs(a,b,c,d){if((!a||!b)&&(c||d))foo("pairs")}function equal(a,b,c){if(!a||b===c)foo("equal")}function chained(x,y,f,h){if(x&&(y===2||!f())&&(y===3||!h()))foo("chained")}var values=[0,1,null,"",2];values.forEach(function(a){values.forEach(function(b){both(a,b,b);pairs(a,b,a,b);equal(a,b,a);chained(a,b,function(){return a},function(){return b})})});console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function foo(tag){log.push(tag)}function both(a,b,c){a&&b||!c||foo("both")}function pairs(a,b,c,d){a&&b||!c&&!d||foo("pairs")}function equal(a,b,c){a&&b!==c||foo("equal")}function chained(x,y,f,h){!x||y!==2&&f()||y!==3&&h()||foo("chained")}var values=[0,1,null,"",2];values.forEach(function(a){values.forEach(function(b){both(a,b,b),pairs(a,b,a,b),equal(a,b,a),chained(a,b,function(){return a},function(){return b})})}),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function foo(tag){log.push(tag)}function both(a,b,c){a&&b||!c||foo(`both`)}function pairs(a,b,c,d){a&&b||!c&&!d||foo(`pairs`)}function equal(a,b,c){a&&b!==c||foo(`equal`)}function chained(x,y,f,h){!x||y!==2&&f()||y!==3&&h()||foo(`chained`)}var values=[0,1,null,``,2];values.forEach(function(a){values.forEach(function(b){both(a,b,b),pairs(a,b,a,b),equal(a,b,a),chained(a,b,function(){return a},function(){return b})})}),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function foo(tag) {
	log.push(tag);
}
function both(a, b, c) {
	if ((!a || !b) && c) foo("both");
}
function pairs(a, b, c, d) {
	if ((!a || !b) && (c || d)) foo("pairs");
}
function equal(a, b, c) {
	if (!a || b === c) foo("equal");
}
function chained(x, y, f, h) {
	if (x && (y === 2 || !f()) && (y === 3 || !h())) foo("chained");
}
var values = [0, 1, null, "", 2];
values.forEach(function (a) {
	values.forEach(function (b) {
		both(a, b, b);
		pairs(a, b, a, b);
		equal(a, b, a);
		chained(a, b, function () {
			return a;
		}, function () {
			return b;
		});
	});
});
console.log(log.join());

```
