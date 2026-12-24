## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,28] ,[28,29] name[30,31] ,[31,32] name[33,34] )[34,35] {[36,37] ([39,40] function[40,48] ([49,50] )[50,51] {[52,53] if[56,58] ([59,60] !/~[60,61] name[61,62] )[62,63] return[64,70] ;[70,71] name[74,77] .[77,78] name[78,82] ([82,83] string[83,89|84,88]="call" )[89,90] ;[90,91] }[93,94] )[94,95] ([95,96] )[96,97] ;[97,98] ([100,101] function[101,109] ([110,111] )[111,112] {[113,114] if[117,119] ([120,121] !/~[121,122] name[122,123] .[123,124] name[124,125] )[125,126] return[127,133] ;[133,134] name[137,140] .[140,141] name[141,145] ([145,146] string[146,154|147,153]="member" )[154,155] ;[155,156] name[159,162] .[162,163] name[163,167] ([167,168] string[168,178|169,177]="sequence" )[178,179] ;[179,180] }[182,183] )[183,184] ([184,185] )[185,186] ;[186,187] ([189,190] function[190,198] ([199,200] )[200,201] {[202,203] if[206,208] ([209,210] !/~[210,211] ([211,212] name[212,213] +/-[214,215] name[216,217] )[217,218] )[218,219] return[220,226] ;[226,227] name[230,233] .[233,234] name[234,238] ([238,239] string[239,244|240,243]="sum" )[244,245] ;[245,246] }[248,249] )[249,250] ([250,251] )[251,252] ;[252,253] ([255,256] function[256,264] ([265,266] )[266,267] {[268,269] if[272,274] ([275,276] !/~[276,277] ([277,278] name[278,279] ||[280,282] name[283,284] )[284,285] )[285,286] return[287,293] ;[293,294] name[297,300] .[300,301] name[301,305] ([305,306] string[306,315|307,314]="grouped" )[315,316] ;[316,317] }[319,320] )[320,321] ([321,322] )[322,323] ;[323,324] ([326,327] function[327,335] ([336,337] )[337,338] {[339,340] if[343,345] ([346,347] !/~[347,348] name[348,349] )[349,350] return[351,357] ;[357,358] name[361,364] .[364,365] name[365,369] ([369,370] name[370,371] ?[372,373] string[374,377|375,376]="a" :[378,379] string[380,383|381,382]="b" )[383,384] ;[384,385] }[387,388] )[388,389] ([389,390] )[390,391] ;[391,392] ([394,395] function[395,403] ([404,405] )[405,406] {[407,408] if[411,413] ([414,415] !/~[415,416] name[416,417] )[417,418] return[419,425] ;[425,426] name[429,430] =[431,432] name[433,434] ||[435,437] name[438,439] ;[439,440] }[442,443] )[443,444] ([444,445] )[445,446] ;[446,447] return[449,455] name[456,457] ;[457,458] }[459,460] name[461,464] .[464,465] name[465,469] ([469,470] name[470,473] ([473,474] {[474,475] name[476,477] :[477,478] num[479,480] }[481,482] ,[482,483] num[484,485] ,[485,486] num[487,488] )[488,489] ,[489,490] name[491,494] ([494,495] num[495,496] ,[496,497] num[498,499] ,[499,500] num[501,502] )[502,503] ,[503,504] name[505,508] ([508,509] {[509,510] }[510,511] ,[511,512] num[513,514] ,[514,515] num[516,517] )[517,518] )[518,519] ;[519,520] name[521,528] .[528,529] name[529,532] ([532,533] name[533,536] .[536,537] name[537,541] ([541,542] )[542,543] )[543,544] ;[544,545] end=546
```

## parses: tree

```
Program[0,546] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,460]
    id: Identifier[23,26] name="run"
    params[0]: Identifier[27,28] name="w"
    params[1]: Identifier[30,31] name="a"
    params[2]: Identifier[33,34] name="b"
    body: BlockStatement[36,460]
      body[0]: ExpressionStatement[39,98]
        expression: CallExpression[39,97]
          callee: FunctionExpression[40,94]
            body: BlockStatement[52,94]
              body[0]: IfStatement[56,71]
                test: UnaryExpression[60,62] prefix operator="!"
                  argument: Identifier[61,62] name="w"
                consequent: ReturnStatement[64,71]
              body[1]: ExpressionStatement[74,91]
                expression: CallExpression[74,90]
                  callee: MemberExpression[74,82]
                    object: Identifier[74,77] name="log"
                    property: Identifier[78,82] name="push"
                  arguments: Literal[83,89] value="call" raw="\"call\""
      body[1]: ExpressionStatement[100,187]
        expression: CallExpression[100,186]
          callee: FunctionExpression[101,183]
            body: BlockStatement[113,183]
              body[0]: IfStatement[117,134]
                test: UnaryExpression[121,125] prefix operator="!"
                  argument: MemberExpression[122,125]
                    object: Identifier[122,123] name="w"
                    property: Identifier[124,125] name="x"
                consequent: ReturnStatement[127,134]
              body[1]: ExpressionStatement[137,156]
                expression: CallExpression[137,155]
                  callee: MemberExpression[137,145]
                    object: Identifier[137,140] name="log"
                    property: Identifier[141,145] name="push"
                  arguments: Literal[146,154] value="member" raw="\"member\""
              body[2]: ExpressionStatement[159,180]
                expression: CallExpression[159,179]
                  callee: MemberExpression[159,167]
                    object: Identifier[159,162] name="log"
                    property: Identifier[163,167] name="push"
                  arguments: Literal[168,178] value="sequence" raw="\"sequence\""
      body[2]: ExpressionStatement[189,253]
        expression: CallExpression[189,252]
          callee: FunctionExpression[190,249]
            body: BlockStatement[202,249]
              body[0]: IfStatement[206,227]
                test: UnaryExpression[210,218] prefix operator="!"
                  argument: BinaryExpression[212,217] operator="+"
                    left: Identifier[212,213] name="a"
                    right: Identifier[216,217] name="b"
                consequent: ReturnStatement[220,227]
              body[1]: ExpressionStatement[230,246]
                expression: CallExpression[230,245]
                  callee: MemberExpression[230,238]
                    object: Identifier[230,233] name="log"
                    property: Identifier[234,238] name="push"
                  arguments: Literal[239,244] value="sum" raw="\"sum\""
      body[3]: ExpressionStatement[255,324]
        expression: CallExpression[255,323]
          callee: FunctionExpression[256,320]
            body: BlockStatement[268,320]
              body[0]: IfStatement[272,294]
                test: UnaryExpression[276,285] prefix operator="!"
                  argument: LogicalExpression[278,284] operator="||"
                    left: Identifier[278,279] name="a"
                    right: Identifier[283,284] name="b"
                consequent: ReturnStatement[287,294]
              body[1]: ExpressionStatement[297,317]
                expression: CallExpression[297,316]
                  callee: MemberExpression[297,305]
                    object: Identifier[297,300] name="log"
                    property: Identifier[301,305] name="push"
                  arguments: Literal[306,315] value="grouped" raw="\"grouped\""
      body[4]: ExpressionStatement[326,392]
        expression: CallExpression[326,391]
          callee: FunctionExpression[327,388]
            body: BlockStatement[339,388]
              body[0]: IfStatement[343,358]
                test: UnaryExpression[347,349] prefix operator="!"
                  argument: Identifier[348,349] name="w"
                consequent: ReturnStatement[351,358]
              body[1]: ExpressionStatement[361,385]
                expression: CallExpression[361,384]
                  callee: MemberExpression[361,369]
                    object: Identifier[361,364] name="log"
                    property: Identifier[365,369] name="push"
                  arguments: ConditionalExpression[370,383]
                    test: Identifier[370,371] name="a"
                    consequent: Literal[374,377] value="a" raw="\"a\""
                    alternate: Literal[380,383] value="b" raw="\"b\""
      body[5]: ExpressionStatement[394,447]
        expression: CallExpression[394,446]
          callee: FunctionExpression[395,443]
            body: BlockStatement[407,443]
              body[0]: IfStatement[411,426]
                test: UnaryExpression[415,417] prefix operator="!"
                  argument: Identifier[416,417] name="w"
                consequent: ReturnStatement[419,426]
              body[1]: ExpressionStatement[429,440]
                expression: AssignmentExpression[429,439] operator="="
                  left: Identifier[429,430] name="a"
                  right: LogicalExpression[433,439] operator="||"
                    left: Identifier[433,434] name="a"
                    right: Identifier[438,439] name="b"
      body[6]: ReturnStatement[449,458]
        argument: Identifier[456,457] name="a"
  body[2]: ExpressionStatement[461,520]
    expression: CallExpression[461,519]
      callee: MemberExpression[461,469]
        object: Identifier[461,464] name="log"
        property: Identifier[465,469] name="push"
      arguments[0]: CallExpression[470,489]
        callee: Identifier[470,473] name="run"
        arguments[0]: ObjectExpression[474,482]
          properties: Property[476,480] kind="init"
            key: Identifier[476,477] name="x"
            value: Literal[479,480] value=1 raw="1"
        arguments[1]: Literal[484,485] value=0 raw="0"
        arguments[2]: Literal[487,488] value=1 raw="1"
      arguments[1]: CallExpression[491,503]
        callee: Identifier[491,494] name="run"
        arguments[0]: Literal[495,496] value=0 raw="0"
        arguments[1]: Literal[498,499] value=1 raw="1"
        arguments[2]: Literal[501,502] value=0 raw="0"
      arguments[2]: CallExpression[505,518]
        callee: Identifier[505,508] name="run"
        arguments[0]: ObjectExpression[509,511]
        arguments[1]: Literal[513,514] value=0 raw="0"
        arguments[2]: Literal[516,517] value=0 raw="0"
  body[3]: ExpressionStatement[521,545]
    expression: CallExpression[521,544]
      callee: MemberExpression[521,532]
        object: Identifier[521,528] name="console"
        property: Identifier[529,532] name="log"
      arguments: CallExpression[533,543]
        callee: MemberExpression[533,541]
          object: Identifier[533,536] name="log"
          property: Identifier[537,541] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function run(w, a, b) {
  (
    function () {
      if (!w) return;
      log.push("call");
    }
  )();
  (
    function () {
      if (!w.x) return;
      log.push("member");
      log.push("sequence");
    }
  )();
  (
    function () {
      if (!(a + b)) return;
      log.push("sum");
    }
  )();
  (
    function () {
      if (!(a || b)) return;
      log.push("grouped");
    }
  )();
  (
    function () {
      if (!w) return;
      log.push(a ? "a" : "b");
    }
  )();
  (
    function () {
      if (!w) return;
      a = a || b;
    }
  )();
  return a;
}
log.push(run({ x: 1 }, 0, 1), run(0, 1, 0), run({}, 0, 0));
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function run(w,a,b){(function(){if(!w)return;log.push("call")})();(function(){if(!w.x)return;log.push("member");log.push("sequence")})();(function(){if(!(a+b))return;log.push("sum")})();(function(){if(!(a||b))return;log.push("grouped")})();(function(){if(!w)return;log.push(a?"a":"b")})();(function(){if(!w)return;a=a||b})();return a}log.push(run({x:1},0,1),run(0,1,0),run({},0,0));console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function run(w,a,b){return w&&log.push("call"),w.x&&(log.push("member"),log.push("sequence")),a+b&&log.push("sum"),!(a||b)||log.push("grouped"),w&&log.push(a?"a":"b"),w&&(a=a||b),a}log.push(run({x:1},0,1),run(0,1,0),run({},0,0)),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function run(w, a, b) {
	(function () {
		if (!w) return;
		log.push("call");
	})();
	(function () {
		if (!w.x) return;
		log.push("member");
		log.push("sequence");
	})();
	(function () {
		if (!(a + b)) return;
		log.push("sum");
	})();
	(function () {
		if (!(a || b)) return;
		log.push("grouped");
	})();
	(function () {
		if (!w) return;
		log.push(a ? "a" : "b");
	})();
	(function () {
		if (!w) return;
		a = a || b;
	})();
	return a;
}
log.push(run({ x: 1 }, 0, 1), run(0, 1, 0), run({}, 0, 0));
console.log(log.join());

```
