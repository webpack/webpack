## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,29] )[29,30] {[31,32] name[34,37] .[37,38] name[38,42] ([42,43] name[43,44] )[44,45] ;[45,46] }[47,48] ([49,50] function[50,58] ([59,60] name[60,61] ,[61,62] ...[63,66] name[66,67] )[67,68] {[69,70] name[72,76] ([76,77] name[77,78] [[78,79] num[79,80] ][80,81] )[81,82] ;[82,83] name[85,89] ([89,90] name[90,91] [[91,92] num[92,93] ][93,94] +/-[95,96] num[97,98] )[98,99] ;[99,100] }[101,102] )[102,103] ([103,104] num[104,105] ,[105,106] num[107,108] ,[108,109] string[110,113|111,112]="x" )[113,114] ;[114,115] name[116,123] .[123,124] name[124,127] ([127,128] ([130,131] function[131,139] ([140,141] ...[141,144] name[144,145] )[145,146] {[147,148] return[151,157] name[158,159] [[159,160] num[160,161] ][161,162] ;[162,163] }[165,166] )[166,167] ([167,168] num[168,169] ,[169,170] num[171,172] )[172,173] ,[173,174] ([176,177] function[177,185] ([186,187] name[187,188] ,[188,189] ...[190,193] name[193,194] )[194,195] {[196,197] return[200,206] function[207,215] ([216,217] )[217,218] {[219,220] return[224,230] name[231,232] +/-[233,234] name[235,236] [[236,237] num[237,238] ][238,239] ;[239,240] }[243,244] ;[244,245] }[247,248] )[248,249] ([249,250] num[250,251] ,[251,252] num[253,254] )[254,255] ([255,256] )[256,257] )[258,259] ;[259,260] ([261,262] function[262,270] ([271,272] name[272,273] ,[273,274] ...[275,278] name[278,279] )[279,280] {[281,282] name[284,288] ([288,289] name[289,290] [[290,291] num[291,292] ][292,293] )[293,294] ;[294,295] name[297,298] [[298,299] num[299,300] ][300,301] =[302,303] num[304,305] ;[305,306] name[308,312] ([312,313] name[313,314] [[314,315] num[315,316] ][316,317] )[317,318] ;[318,319] }[320,321] )[321,322] ([322,323] num[323,324] ,[324,325] num[326,327] )[327,328] ;[328,329] ([330,331] function[331,339] ([340,341] name[341,342] ,[342,343] ...[344,347] name[347,348] )[348,349] {[350,351] name[353,357] ([357,358] name[358,359] .[359,360] name[360,366] )[366,367] ;[367,368] name[370,374] ([374,375] name[375,376] [[376,377] num[377,378] ][378,379] )[379,380] ;[380,381] }[382,383] )[383,384] ([384,385] num[385,386] ,[386,387] num[388,389] ,[389,390] num[391,392] )[392,393] ;[393,394] ([395,396] function[396,404] ([405,406] ...[406,409] name[409,410] )[410,411] {[412,413] name[415,419] ([419,420] name[420,421] [[421,422] num[422,423] ][423,424] )[424,425] ;[425,426] }[427,428] )[428,429] ([429,430] num[430,431] )[431,432] ;[432,433] ([434,435] function[435,443] ([444,445] name[445,446] ,[446,447] ...[448,451] name[451,452] )[452,453] {[454,455] name[457,461] ([461,462] name[462,463] [[463,464] num[464,465] ][465,466] )[466,467] ;[467,468] }[469,470] )[470,471] ([471,472] num[472,473] ,[473,474] num[475,476] ,[476,477] name[478,482] ([482,483] num[483,484] )[484,485] )[485,486] ;[486,487] function[488,496] name[497,502] ([502,503] name[503,504] )[504,505] {[506,507] return[509,515] ([516,517] function[517,525] ([526,527] ...[527,530] name[530,531] )[531,532] {[533,534] return[537,543] name[544,545] [[545,546] num[546,547] ][547,548] **[549,551] name[552,553] ;[553,554] }[556,557] )[557,558] ([558,559] +/-[559,560] num[560,561] )[561,562] ;[562,563] }[564,565] name[566,570] ([570,571] name[571,576] ([576,577] num[577,578] )[578,579] )[579,580] ;[580,581] name[582,589] .[589,590] name[590,593] ([593,594] name[594,597] .[597,598] name[598,602] ([602,603] )[603,604] )[604,605] ;[605,606] end=607
```

## parses: tree

```
Program[0,607] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,48]
    id: Identifier[23,27] name="show"
    params: Identifier[28,29] name="x"
    body: BlockStatement[31,48]
      body: ExpressionStatement[34,46]
        expression: CallExpression[34,45]
          callee: MemberExpression[34,42]
            object: Identifier[34,37] name="log"
            property: Identifier[38,42] name="push"
          arguments: Identifier[43,44] name="x"
  body[2]: ExpressionStatement[49,115]
    expression: CallExpression[49,114]
      callee: FunctionExpression[50,102]
        params[0]: Identifier[60,61] name="a"
        params[1]: RestElement[63,67]
          argument: Identifier[66,67] name="b"
        body: BlockStatement[69,102]
          body[0]: ExpressionStatement[72,83]
            expression: CallExpression[72,82]
              callee: Identifier[72,76] name="show"
              arguments: MemberExpression[77,81] computed
                object: Identifier[77,78] name="b"
                property: Literal[79,80] value=0 raw="0"
          body[1]: ExpressionStatement[85,100]
            expression: CallExpression[85,99]
              callee: Identifier[85,89] name="show"
              arguments: BinaryExpression[90,98] operator="+"
                left: MemberExpression[90,94] computed
                  object: Identifier[90,91] name="b"
                  property: Literal[92,93] value=1 raw="1"
                right: Literal[97,98] value=1 raw="1"
      arguments[0]: Literal[104,105] value=1 raw="1"
      arguments[1]: Literal[107,108] value=2 raw="2"
      arguments[2]: Literal[110,113] value="x" raw="\"x\""
  body[3]: ExpressionStatement[116,260]
    expression: CallExpression[116,259]
      callee: MemberExpression[116,127]
        object: Identifier[116,123] name="console"
        property: Identifier[124,127] name="log"
      arguments[0]: CallExpression[130,173]
        callee: FunctionExpression[131,166]
          params: RestElement[141,145]
            argument: Identifier[144,145] name="b"
          body: BlockStatement[147,166]
            body: ReturnStatement[151,163]
              argument: MemberExpression[158,162] computed
                object: Identifier[158,159] name="b"
                property: Literal[160,161] value=1 raw="1"
        arguments[0]: Literal[168,169] value=3 raw="3"
        arguments[1]: Literal[171,172] value=4 raw="4"
      arguments[1]: CallExpression[176,257]
        callee: CallExpression[176,255]
          callee: FunctionExpression[177,248]
            params[0]: Identifier[187,188] name="a"
            params[1]: RestElement[190,194]
              argument: Identifier[193,194] name="b"
            body: BlockStatement[196,248]
              body: ReturnStatement[200,245]
                argument: FunctionExpression[207,244]
                  body: BlockStatement[219,244]
                    body: ReturnStatement[224,240]
                      argument: BinaryExpression[231,239] operator="+"
                        left: Identifier[231,232] name="a"
                        right: MemberExpression[235,239] computed
                          object: Identifier[235,236] name="b"
                          property: Literal[237,238] value=0 raw="0"
          arguments[0]: Literal[250,251] value=5 raw="5"
          arguments[1]: Literal[253,254] value=6 raw="6"
  body[4]: ExpressionStatement[261,329]
    expression: CallExpression[261,328]
      callee: FunctionExpression[262,321]
        params[0]: Identifier[272,273] name="a"
        params[1]: RestElement[275,279]
          argument: Identifier[278,279] name="b"
        body: BlockStatement[281,321]
          body[0]: ExpressionStatement[284,295]
            expression: CallExpression[284,294]
              callee: Identifier[284,288] name="show"
              arguments: MemberExpression[289,293] computed
                object: Identifier[289,290] name="b"
                property: Literal[291,292] value=0 raw="0"
          body[1]: ExpressionStatement[297,306]
            expression: AssignmentExpression[297,305] operator="="
              left: MemberExpression[297,301] computed
                object: Identifier[297,298] name="b"
                property: Literal[299,300] value=0 raw="0"
              right: Literal[304,305] value=7 raw="7"
          body[2]: ExpressionStatement[308,319]
            expression: CallExpression[308,318]
              callee: Identifier[308,312] name="show"
              arguments: MemberExpression[313,317] computed
                object: Identifier[313,314] name="b"
                property: Literal[315,316] value=0 raw="0"
      arguments[0]: Literal[323,324] value=1 raw="1"
      arguments[1]: Literal[326,327] value=2 raw="2"
  body[5]: ExpressionStatement[330,394]
    expression: CallExpression[330,393]
      callee: FunctionExpression[331,383]
        params[0]: Identifier[341,342] name="a"
        params[1]: RestElement[344,348]
          argument: Identifier[347,348] name="b"
        body: BlockStatement[350,383]
          body[0]: ExpressionStatement[353,368]
            expression: CallExpression[353,367]
              callee: Identifier[353,357] name="show"
              arguments: MemberExpression[358,366]
                object: Identifier[358,359] name="b"
                property: Identifier[360,366] name="length"
          body[1]: ExpressionStatement[370,381]
            expression: CallExpression[370,380]
              callee: Identifier[370,374] name="show"
              arguments: MemberExpression[375,379] computed
                object: Identifier[375,376] name="b"
                property: Literal[377,378] value=0 raw="0"
      arguments[0]: Literal[385,386] value=1 raw="1"
      arguments[1]: Literal[388,389] value=2 raw="2"
      arguments[2]: Literal[391,392] value=3 raw="3"
  body[6]: ExpressionStatement[395,433]
    expression: CallExpression[395,432]
      callee: FunctionExpression[396,428]
        params: RestElement[406,410]
          argument: Identifier[409,410] name="b"
        body: BlockStatement[412,428]
          body: ExpressionStatement[415,426]
            expression: CallExpression[415,425]
              callee: Identifier[415,419] name="show"
              arguments: MemberExpression[420,424] computed
                object: Identifier[420,421] name="b"
                property: Literal[422,423] value=3 raw="3"
      arguments: Literal[430,431] value=1 raw="1"
  body[7]: ExpressionStatement[434,487]
    expression: CallExpression[434,486]
      callee: FunctionExpression[435,470]
        params[0]: Identifier[445,446] name="a"
        params[1]: RestElement[448,452]
          argument: Identifier[451,452] name="b"
        body: BlockStatement[454,470]
          body: ExpressionStatement[457,468]
            expression: CallExpression[457,467]
              callee: Identifier[457,461] name="show"
              arguments: MemberExpression[462,466] computed
                object: Identifier[462,463] name="b"
                property: Literal[464,465] value=0 raw="0"
      arguments[0]: Literal[472,473] value=1 raw="1"
      arguments[1]: Literal[475,476] value=8 raw="8"
      arguments[2]: CallExpression[478,485]
        callee: Identifier[478,482] name="show"
        arguments: Literal[483,484] value=9 raw="9"
  body[8]: FunctionDeclaration[488,565]
    id: Identifier[497,502] name="power"
    params: Identifier[503,504] name="n"
    body: BlockStatement[506,565]
      body: ReturnStatement[509,563]
        argument: CallExpression[516,562]
          callee: FunctionExpression[517,557]
            params: RestElement[527,531]
              argument: Identifier[530,531] name="r"
            body: BlockStatement[533,557]
              body: ReturnStatement[537,554]
                argument: BinaryExpression[544,553] operator="**"
                  left: MemberExpression[544,548] computed
                    object: Identifier[544,545] name="r"
                    property: Literal[546,547] value=0 raw="0"
                  right: Identifier[552,553] name="n"
          arguments: UnaryExpression[559,561] prefix operator="-"
            argument: Literal[560,561] value=2 raw="2"
  body[9]: ExpressionStatement[566,581]
    expression: CallExpression[566,580]
      callee: Identifier[566,570] name="show"
      arguments: CallExpression[571,579]
        callee: Identifier[571,576] name="power"
        arguments: Literal[577,578] value=3 raw="3"
  body[10]: ExpressionStatement[582,606]
    expression: CallExpression[582,605]
      callee: MemberExpression[582,593]
        object: Identifier[582,589] name="console"
        property: Identifier[590,593] name="log"
      arguments: CallExpression[594,604]
        callee: MemberExpression[594,602]
          object: Identifier[594,597] name="log"
          property: Identifier[598,602] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function show(x) {
  log.push(x);
}
(
  function (a, ...b) {
    show(b[0]);
    show(b[1] + 1);
  }
)(1, 2, "x");
console.log(
  function (...b) {
    return b[1];
  }(3, 4),
  function (a, ...b) {
    return function () {
      return a + b[0];
    };
  }(5, 6)()
);
(
  function (a, ...b) {
    show(b[0]);
    b[0] = 7;
    show(b[0]);
  }
)(1, 2);
(
  function (a, ...b) {
    show(b.length);
    show(b[0]);
  }
)(1, 2, 3);
(
  function (...b) {
    show(b[3]);
  }
)(1);
(
  function (a, ...b) {
    show(b[0]);
  }
)(1, 8, show(9));
function power(n) {
  return function (...r) {
    return r[0] ** n;
  }(-2);
}
show(power(3));
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function show(x){log.push(x)}(function(a,...b){show(b[0]);show(b[1]+1)})(1,2,"x");console.log(function(...b){return b[1]}(3,4),function(a,...b){return function(){return a+b[0]}}(5,6)());(function(a,...b){show(b[0]);b[0]=7;show(b[0])})(1,2);(function(a,...b){show(b.length);show(b[0])})(1,2,3);(function(...b){show(b[3])})(1);(function(a,...b){show(b[0])})(1,8,show(9));function power(n){return function(...r){return r[0]**n}(-2)}show(power(3));console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function show(x){log.push(x)}show(2),show("x1"),console.log(4,11),function(a,...b){show(b[0]),b[0]=7,show(b[0])}(1,2),show(2),show(2),function(...b){show(b[3])}(1),function(){show(8)}(show(9)),show(function(){return-8}()),console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function show(x){log.push(x)}show(2),show("x1"),console.log(4,11),function(a,...b){show(b[0]),b[0]=7,show(b[0])}(1,2),show(2),show(2),function(...b){show(b[3])}(1),function(){show(8)}(show(9));function power(n){return function(){return(-2)**n}()}show(power(3)),console.log(log.join());
```

## prints {"mode":"minify","compress":{"keep_fnames":true},"mangle":{"keep_fnames":true}}: code

```
var log=[];function show(o){log.push(o)}show(2),show("x1"),console.log(4,11),function(o,...n){show(n[0]),n[0]=7,show(n[0])}(1,2),show(2),show(2),function(...o){show(o[3])}(1),function(){show(8)}(show(9));function power(o){return function(){return(-2)**o}()}show(power(3)),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function show(x) {
	log.push(x);
}
(function (a, ...b) {
	show(b[0]);
	show(b[1] + 1);
})(1, 2, "x");
console.log(
	(function (...b) {
		return b[1];
	})(3, 4),
	(function (a, ...b) {
		return function () {
			return a + b[0];
		};
	})(5, 6)()
);
(function (a, ...b) {
	show(b[0]);
	b[0] = 7;
	show(b[0]);
})(1, 2);
(function (a, ...b) {
	show(b.length);
	show(b[0]);
})(1, 2, 3);
(function (...b) {
	show(b[3]);
})(1);
(function (a, ...b) {
	show(b[0]);
})(1, 8, show(9));
function power(n) {
	return (function (...r) {
		return r[0] ** n;
	})(-2);
}
show(power(3));
console.log(log.join());

```
