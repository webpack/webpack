## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] [[8,9] num[9,10] ,[10,11] +/-[12,13] num[13,14] ,[14,15] num[16,17] ,[17,18] +/-[19,20] num[20,21] ,[21,22] name[23,26] ,[26,27] name[28,36] ,[36,37] null[38,42] ,[42,43] name[44,53] ,[53,54] true[55,59] ,[59,60] string[61,63|62,62]="" ,[63,64] string[65,70|66,69]="foo" ,[70,71] regexp[72,77|73,76]=/foo/ ][77,78] ;[78,79] name[80,81] .[81,82] name[82,89] ([89,90] function[90,98] ([99,100] name[100,101] )[101,102] {[103,104] name[106,107] .[107,108] name[108,115] ([115,116] function[116,124] ([125,126] name[126,127] )[127,128] {[129,130] name[133,140] .[140,141] name[141,144] ([144,145] +/-[145,146] ([146,147] name[147,148] *[149,150] name[151,152] )[152,153] ,[153,154] +/-[155,156] ([156,157] name[157,158] /[159,160] name[161,162] )[162,163] ,[163,164] +/-[165,166] ([166,167] name[167,168] %[169,170] name[171,172] )[172,173] ,[173,174] +/-[175,176] ([176,177] name[177,178] *[179,180] name[181,182] )[182,183] ,[183,184] +/-[185,186] ([186,187] name[187,188] /[189,190] name[191,192] )[192,193] ,[193,194] +/-[195,196] ([196,197] name[197,198] %[199,200] name[201,202] )[202,203] )[203,204] ;[204,205] }[207,208] )[208,209] ;[209,210] }[211,212] )[212,213] ;[213,214] function[215,223] name[224,231] ([231,232] name[232,233] ,[233,234] name[235,236] )[236,237] {[238,239] var[241,244] name[245,248] =[249,250] function[251,259] ([260,261] )[261,262] {[263,264] name[267,268] =[269,270] num[271,272] ;[272,273] }[275,276] ;[276,277] name[279,280] .[280,281] name[281,284] =[285,286] name[287,290] ;[290,291] name[293,300] .[300,301] name[301,304] ([304,305] +/-[305,306] ([306,307] name[307,308] *[309,310] name[311,312] )[312,313] ,[313,314] +/-[315,316] ([316,317] name[317,318] %[319,320] name[321,322] )[322,323] )[323,324] ;[324,325] }[326,327] name[328,335] ([335,336] {[336,337] name[338,345] ([345,346] )[346,347] {[348,349] this[350,354] .[354,355] name[355,358] ([358,359] )[359,360] ;[360,361] return[362,368] num[369,370] ;[370,371] }[372,373] }[374,375] ,[375,376] num[377,378] )[378,379] ;[379,380] function[381,389] name[390,396] ([396,397] name[397,398] ,[398,399] name[400,401] )[401,402] {[403,404] name[406,413] .[413,414] name[414,417] ([417,418] +/-[418,419] ([419,420] name[420,421] *[422,423] name[424,425] )[425,426] ,[426,427] name[428,437] .[437,438] name[438,444] )[444,445] ;[445,446] }[447,448] name[449,455] ([455,456] num[456,457] ,[457,458] num[459,460] )[460,461] ;[461,462] function[463,471] name[472,476] ([476,477] name[477,478] ,[478,479] name[480,481] =[482,483] +/-[484,485] ([485,486] name[486,487] *[488,489] name[490,491] )[491,492] ,[492,493] name[494,495] )[495,496] {[497,498] return[500,506] name[507,508] ;[508,509] }[510,511] try[512,515] {[516,517] name[519,523] ([523,524] {[524,525] name[526,533] ([533,534] )[534,535] {[536,537] name[538,545] .[545,546] name[546,549] ([549,550] string[550,559|551,558]="valueOf" )[559,560] ;[560,561] return[562,568] num[569,570] ;[570,571] }[572,573] }[574,575] )[575,576] ;[576,577] }[578,579] catch[580,585] ([586,587] name[587,588] )[588,589] {[590,591] name[593,600] .[600,601] name[601,604] ([604,605] name[605,606] .[606,607] name[607,611] )[611,612] ;[612,613] }[614,615] var[616,619] name[620,625] =[626,627] num[628,629] ;[629,630] name[631,638] .[638,639] name[639,642] ([642,643] ([645,646] function[646,654] ([655,656] name[656,657] ,[657,658] name[659,660] )[660,661] {[662,663] return[666,672] [[673,674] +/-[674,675] ([675,676] name[676,677] *[678,679] name[680,681] )[681,682] ][682,683] ;[683,684] }[686,687] )[687,688] ([688,689] {[689,690] name[691,698] ([698,699] )[699,700] {[701,702] name[703,708] =[709,710] num[711,712] ;[712,713] return[714,720] num[721,722] ;[722,723] }[724,725] }[726,727] ,[727,728] name[729,734] )[734,735] )[736,737] ;[737,738] comment[739,816|741,816|739,741]// function[817,825] name[826,829] ([829,830] name[830,831] ,[831,832] name[833,834] )[834,835] {[836,837] try[839,842] {[843,844] name[847,854] .[854,855] name[855,858] ([858,859] +/-[859,860] ([860,861] name[861,862] *[863,864] name[865,866] )[866,867] )[867,868] ;[868,869] }[871,872] catch[873,878] ([879,880] name[880,881] )[881,882] {[883,884] name[887,894] .[894,895] name[895,898] ([898,899] name[899,900] .[900,901] name[901,905] )[905,906] ;[906,907] }[909,910] }[911,912] name[913,916] ([916,917] name[917,923] ([923,924] num[924,925] )[925,926] ,[926,927] name[928,934] ([934,935] num[935,936] )[936,937] )[937,938] ;[938,939] name[940,943] ([943,944] name[944,950] ([950,951] num[951,952] )[952,953] ,[953,954] num[955,956] )[956,957] ;[957,958] end=959
```

## parses: tree

```
Program[0,959] sourceType="module"
  body[0]: VariableDeclaration[0,79] kind="var"
    declarations: VariableDeclarator[4,78]
      id: Identifier[4,5] name="v"
      init: ArrayExpression[8,78]
        elements[0]: Literal[9,10] value=0 raw="0"
        elements[1]: UnaryExpression[12,14] prefix operator="-"
          argument: Literal[13,14] value=0 raw="0"
        elements[2]: Literal[16,17] value=1 raw="1"
        elements[3]: UnaryExpression[19,21] prefix operator="-"
          argument: Literal[20,21] value=7 raw="7"
        elements[4]: Identifier[23,26] name="NaN"
        elements[5]: Identifier[28,36] name="Infinity"
        elements[6]: Literal[38,42] raw="null"
        elements[7]: Identifier[44,53] name="undefined"
        elements[8]: Literal[55,59] value=true raw="true"
        elements[9]: Literal[61,63] raw="\"\""
        elements[10]: Literal[65,70] value="foo" raw="\"foo\""
        elements[11]: Literal[72,77] raw="/foo/"
  body[1]: ExpressionStatement[80,214]
    expression: CallExpression[80,213]
      callee: MemberExpression[80,89]
        object: Identifier[80,81] name="v"
        property: Identifier[82,89] name="forEach"
      arguments: FunctionExpression[90,212]
        params: Identifier[100,101] name="x"
        body: BlockStatement[103,212]
          body: ExpressionStatement[106,210]
            expression: CallExpression[106,209]
              callee: MemberExpression[106,115]
                object: Identifier[106,107] name="v"
                property: Identifier[108,115] name="forEach"
              arguments: FunctionExpression[116,208]
                params: Identifier[126,127] name="y"
                body: BlockStatement[129,208]
                  body: ExpressionStatement[133,205]
                    expression: CallExpression[133,204]
                      callee: MemberExpression[133,144]
                        object: Identifier[133,140] name="console"
                        property: Identifier[141,144] name="log"
                      arguments[0]: UnaryExpression[145,153] prefix operator="+"
                        argument: BinaryExpression[147,152] operator="*"
                          left: Identifier[147,148] name="x"
                          right: Identifier[151,152] name="y"
                      arguments[1]: UnaryExpression[155,163] prefix operator="+"
                        argument: BinaryExpression[157,162] operator="/"
                          left: Identifier[157,158] name="x"
                          right: Identifier[161,162] name="y"
                      arguments[2]: UnaryExpression[165,173] prefix operator="+"
                        argument: BinaryExpression[167,172] operator="%"
                          left: Identifier[167,168] name="x"
                          right: Identifier[171,172] name="y"
                      arguments[3]: UnaryExpression[175,183] prefix operator="-"
                        argument: BinaryExpression[177,182] operator="*"
                          left: Identifier[177,178] name="x"
                          right: Identifier[181,182] name="y"
                      arguments[4]: UnaryExpression[185,193] prefix operator="-"
                        argument: BinaryExpression[187,192] operator="/"
                          left: Identifier[187,188] name="x"
                          right: Identifier[191,192] name="y"
                      arguments[5]: UnaryExpression[195,203] prefix operator="-"
                        argument: BinaryExpression[197,202] operator="%"
                          left: Identifier[197,198] name="x"
                          right: Identifier[201,202] name="y"
  body[2]: FunctionDeclaration[215,327]
    id: Identifier[224,231] name="written"
    params[0]: Identifier[232,233] name="x"
    params[1]: Identifier[235,236] name="y"
    body: BlockStatement[238,327]
      body[0]: VariableDeclaration[241,277] kind="var"
        declarations: VariableDeclarator[245,276]
          id: Identifier[245,248] name="set"
          init: FunctionExpression[251,276]
            body: BlockStatement[263,276]
              body: ExpressionStatement[267,273]
                expression: AssignmentExpression[267,272] operator="="
                  left: Identifier[267,268] name="y"
                  right: Literal[271,272] value=5 raw="5"
      body[1]: ExpressionStatement[279,291]
        expression: AssignmentExpression[279,290] operator="="
          left: MemberExpression[279,284]
            object: Identifier[279,280] name="x"
            property: Identifier[281,284] name="set"
          right: Identifier[287,290] name="set"
      body[2]: ExpressionStatement[293,325]
        expression: CallExpression[293,324]
          callee: MemberExpression[293,304]
            object: Identifier[293,300] name="console"
            property: Identifier[301,304] name="log"
          arguments[0]: UnaryExpression[305,313] prefix operator="-"
            argument: BinaryExpression[307,312] operator="*"
              left: Identifier[307,308] name="x"
              right: Identifier[311,312] name="y"
          arguments[1]: UnaryExpression[315,323] prefix operator="-"
            argument: BinaryExpression[317,322] operator="%"
              left: Identifier[317,318] name="x"
              right: Identifier[321,322] name="y"
  body[3]: ExpressionStatement[328,380]
    expression: CallExpression[328,379]
      callee: Identifier[328,335] name="written"
      arguments[0]: ObjectExpression[336,375]
        properties: Property[338,373] method kind="init"
          key: Identifier[338,345] name="valueOf"
          value: FunctionExpression[345,373]
            body: BlockStatement[348,373]
              body[0]: ExpressionStatement[350,361]
                expression: CallExpression[350,360]
                  callee: MemberExpression[350,358]
                    object: ThisExpression[350,354]
                    property: Identifier[355,358] name="set"
              body[1]: ReturnStatement[362,371]
                argument: Literal[369,370] value=3 raw="3"
      arguments[1]: Literal[377,378] value=2 raw="2"
  body[4]: FunctionDeclaration[381,448]
    id: Identifier[390,396] name="mapped"
    params[0]: Identifier[397,398] name="x"
    params[1]: Identifier[400,401] name="y"
    body: BlockStatement[403,448]
      body: ExpressionStatement[406,446]
        expression: CallExpression[406,445]
          callee: MemberExpression[406,417]
            object: Identifier[406,413] name="console"
            property: Identifier[414,417] name="log"
          arguments[0]: UnaryExpression[418,426] prefix operator="-"
            argument: BinaryExpression[420,425] operator="*"
              left: Identifier[420,421] name="x"
              right: Identifier[424,425] name="y"
          arguments[1]: MemberExpression[428,444]
            object: Identifier[428,437] name="arguments"
            property: Identifier[438,444] name="length"
  body[5]: ExpressionStatement[449,462]
    expression: CallExpression[449,461]
      callee: Identifier[449,455] name="mapped"
      arguments[0]: Literal[456,457] value=2 raw="2"
      arguments[1]: Literal[459,460] value=3 raw="3"
  body[6]: FunctionDeclaration[463,511]
    id: Identifier[472,476] name="dead"
    params[0]: Identifier[477,478] name="x"
    params[1]: AssignmentPattern[480,492]
      left: Identifier[480,481] name="a"
      right: UnaryExpression[484,492] prefix operator="-"
        argument: BinaryExpression[486,491] operator="*"
          left: Identifier[486,487] name="x"
          right: Identifier[490,491] name="y"
    params[2]: Identifier[494,495] name="y"
    body: BlockStatement[497,511]
      body: ReturnStatement[500,509]
        argument: Identifier[507,508] name="a"
  body[7]: TryStatement[512,615]
    block: BlockStatement[516,579]
      body: ExpressionStatement[519,577]
        expression: CallExpression[519,576]
          callee: Identifier[519,523] name="dead"
          arguments: ObjectExpression[524,575]
            properties: Property[526,573] method kind="init"
              key: Identifier[526,533] name="valueOf"
              value: FunctionExpression[533,573]
                body: BlockStatement[536,573]
                  body[0]: ExpressionStatement[538,561]
                    expression: CallExpression[538,560]
                      callee: MemberExpression[538,549]
                        object: Identifier[538,545] name="console"
                        property: Identifier[546,549] name="log"
                      arguments: Literal[550,559] value="valueOf" raw="\"valueOf\""
                  body[1]: ReturnStatement[562,571]
                    argument: Literal[569,570] value=1 raw="1"
    handler: CatchClause[580,615]
      param: Identifier[587,588] name="e"
      body: BlockStatement[590,615]
        body: ExpressionStatement[593,613]
          expression: CallExpression[593,612]
            callee: MemberExpression[593,604]
              object: Identifier[593,600] name="console"
              property: Identifier[601,604] name="log"
            arguments: MemberExpression[605,611]
              object: Identifier[605,606] name="e"
              property: Identifier[607,611] name="name"
  body[8]: VariableDeclaration[616,630] kind="var"
    declarations: VariableDeclarator[620,629]
      id: Identifier[620,625] name="outer"
      init: Literal[628,629] value=3 raw="3"
  body[9]: ExpressionStatement[631,738]
    expression: CallExpression[631,737]
      callee: MemberExpression[631,642]
        object: Identifier[631,638] name="console"
        property: Identifier[639,642] name="log"
      arguments: CallExpression[645,735]
        callee: FunctionExpression[646,687]
          params[0]: Identifier[656,657] name="x"
          params[1]: Identifier[659,660] name="y"
          body: BlockStatement[662,687]
            body: ReturnStatement[666,684]
              argument: ArrayExpression[673,683]
                elements: UnaryExpression[674,682] prefix operator="-"
                  argument: BinaryExpression[676,681] operator="*"
                    left: Identifier[676,677] name="x"
                    right: Identifier[680,681] name="y"
        arguments[0]: ObjectExpression[689,727]
          properties: Property[691,725] method kind="init"
            key: Identifier[691,698] name="valueOf"
            value: FunctionExpression[698,725]
              body: BlockStatement[701,725]
                body[0]: ExpressionStatement[703,713]
                  expression: AssignmentExpression[703,712] operator="="
                    left: Identifier[703,708] name="outer"
                    right: Literal[711,712] value=7 raw="7"
                body[1]: ReturnStatement[714,723]
                  argument: Literal[721,722] value=1 raw="1"
        arguments[1]: Identifier[729,734] name="outer"
  body[10]: FunctionDeclaration[817,912]
    id: Identifier[826,829] name="big"
    params[0]: Identifier[830,831] name="x"
    params[1]: Identifier[833,834] name="y"
    body: BlockStatement[836,912]
      body: TryStatement[839,910]
        block: BlockStatement[843,872]
          body: ExpressionStatement[847,869]
            expression: CallExpression[847,868]
              callee: MemberExpression[847,858]
                object: Identifier[847,854] name="console"
                property: Identifier[855,858] name="log"
              arguments: UnaryExpression[859,867] prefix operator="-"
                argument: BinaryExpression[861,866] operator="*"
                  left: Identifier[861,862] name="x"
                  right: Identifier[865,866] name="y"
        handler: CatchClause[873,910]
          param: Identifier[880,881] name="e"
          body: BlockStatement[883,910]
            body: ExpressionStatement[887,907]
              expression: CallExpression[887,906]
                callee: MemberExpression[887,898]
                  object: Identifier[887,894] name="console"
                  property: Identifier[895,898] name="log"
                arguments: MemberExpression[899,905]
                  object: Identifier[899,900] name="e"
                  property: Identifier[901,905] name="name"
  body[11]: ExpressionStatement[913,939]
    expression: CallExpression[913,938]
      callee: Identifier[913,916] name="big"
      arguments[0]: CallExpression[917,926]
        callee: Identifier[917,923] name="BigInt"
        arguments: Literal[924,925] value=2 raw="2"
      arguments[1]: CallExpression[928,937]
        callee: Identifier[928,934] name="BigInt"
        arguments: Literal[935,936] value=3 raw="3"
  body[12]: ExpressionStatement[940,958]
    expression: CallExpression[940,957]
      callee: Identifier[940,943] name="big"
      arguments[0]: CallExpression[944,953]
        callee: Identifier[944,950] name="BigInt"
        arguments: Literal[951,952] value=2 raw="2"
      arguments[1]: Literal[955,956] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
var v = [0, -0, 1, -7, NaN, Infinity, null, undefined, true, "", "foo", /foo/];
v.forEach(
  function(x) {
    v.forEach(
      function(y) {
        console.log(+(x * y), +(x / y), +(x % y), -(x * y), -(x / y), -(x % y));
      }
    );
  }
);
function written(x, y) {
  var set =
    function() {
      y = 5;
    };
  x.set = set;
  console.log(-(x * y), -(x % y));
}
written(
  {
    valueOf() {
      this.set();
      return 3;
    }
  },
  2
);
function mapped(x, y) {
  console.log(-(x * y), arguments.length);
}
mapped(2, 3);
function dead(x, a = -(x * y), y) {
  return a;
}
try {
  dead(
    {
      valueOf() {
        console.log("valueOf");
        return 1;
      }
    }
  );
} catch (e) {
  console.log(e.name);
}
var outer = 3;
console.log(
  function(x, y) {
    return [-(x * y)];
  }(
    {
      valueOf() {
        outer = 7;
        return 1;
      }
    },
    outer
  )
);
function big(x, y) {
  try {
    console.log(-(x * y));
  } catch (e) {
    console.log(e.name);
  }
}
big(BigInt(2), BigInt(3));
big(BigInt(2), 3);
```

## prints {"mode":"minify"}: code

```
var v=[0,-0,1,-7,NaN,Infinity,null,undefined,true,"","foo",/foo/];v.forEach(function(x){v.forEach(function(y){console.log(+(x*y),+(x/y),+(x%y),-(x*y),-(x/y),-(x%y))})});function written(x,y){var set=function(){y=5};x.set=set;console.log(-(x*y),-(x%y))}written({valueOf(){this.set();return 3}},2);function mapped(x,y){console.log(-(x*y),arguments.length)}mapped(2,3);function dead(x,a=-(x*y),y){return a}try{dead({valueOf(){console.log("valueOf");return 1}})}catch(e){console.log(e.name)}var outer=3;console.log(function(x,y){return[-(x*y)]}({valueOf(){outer=7;return 1}},outer));function big(x,y){try{console.log(-(x*y))}catch(e){console.log(e.name)}}big(BigInt(2),BigInt(3));big(BigInt(2),3);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var v=[0,-0,1,-7,NaN,1/0,null,void 0,!0,"","foo",/foo/];v.forEach(function(x){v.forEach(function(y){console.log(+(x*y),+(x/y),+(x%y),-x*y,-x/y,-x%y)})}),function(x,y){x.set=function(){y=5},console.log(-(x*y),-(x%y))}({valueOf(){return this.set(),3}},2),function(x,y){console.log(-(x*y),arguments.length)}(2,3);try{(function(x,a=-(x*y),y){})({valueOf:()=>(console.log("valueOf"),1)})}catch(e){console.log(e.name)}console.log([-({valueOf:()=>1}*3)]);function big(x,y){try{console.log(-x*y)}catch(e){console.log(e.name)}}big(BigInt(2),BigInt(3)),big(BigInt(2),3);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var v=[0,-0,1,-7,NaN,1/0,null,void 0,!0,"","foo",/foo/];v.forEach(function(x){v.forEach(function(y){console.log(+(x*y),+(x/y),+(x%y),-x*y,-x/y,-x%y)})});function written(x,y){x.set=function(){y=5},console.log(-(x*y),-(x%y))}written({valueOf(){return this.set(),3}},2);function mapped(x,y){console.log(-(x*y),arguments.length)}mapped(2,3);function dead(x,a=-(x*y),y){return a}try{dead({valueOf:()=>(console.log("valueOf"),1)})}catch(e){console.log(e.name)}var outer=3;console.log([-({valueOf:()=>(outer=7,1)}*outer)]);function big(x,y){try{console.log(-x*y)}catch(e){console.log(e.name)}}big(BigInt(2),BigInt(3)),big(BigInt(2),3);
```

## prints {"mode":"copy"}: code

```
var v = [0, -0, 1, -7, NaN, Infinity, null, undefined, true, "", "foo", /foo/];
v.forEach(function (x) {
	v.forEach(function (y) {
		console.log(+(x * y), +(x / y), +(x % y), -(x * y), -(x / y), -(x % y));
	});
});
function written(x, y) {
	var set = function () {
		y = 5;
	};
	x.set = set;
	console.log(-(x * y), -(x % y));
}
written({ valueOf() { this.set(); return 3; } }, 2);
function mapped(x, y) {
	console.log(-(x * y), arguments.length);
}
mapped(2, 3);
function dead(x, a = -(x * y), y) {
	return a;
}
try {
	dead({ valueOf() { console.log("valueOf"); return 1; } });
} catch (e) {
	console.log(e.name);
}
var outer = 3;
console.log(
	(function (x, y) {
		return [-(x * y)];
	})({ valueOf() { outer = 7; return 1; } }, outer)
);
// JavaScriptCore drops the `+` of `+x*y`, so a BigInt `x` throws in V8 only.
function big(x, y) {
	try {
		console.log(-(x * y));
	} catch (e) {
		console.log(e.name);
	}
}
big(BigInt(2), BigInt(3));
big(BigInt(2), 3);

```
