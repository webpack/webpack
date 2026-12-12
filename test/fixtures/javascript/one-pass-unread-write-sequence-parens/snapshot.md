## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,23] .[23,24] name[24,27] ([27,28] string[28,31|29,30]="f" )[31,32] ;[32,33] return[35,41] num[42,43] ;[43,44] }[45,46] function[47,55] name[56,57] ([57,58] )[58,59] {[60,61] name[63,70] .[70,71] name[71,74] ([74,75] string[75,78|76,77]="g" )[78,79] ;[79,80] return[82,88] num[89,90] ;[90,91] }[92,93] var[94,97] name[98,99] =[100,101] {[102,103] name[105,106] :[106,107] function[108,116] ([117,118] )[118,119] {[120,121] return[124,130] this[131,135] ==/!=/===/!==[136,139] name[140,141] ;[141,142] }[144,145] }[146,147] ;[147,148] function[149,157] name[158,162] ([162,163] name[163,164] )[164,165] {[166,167] return[169,175] ([176,177] name[177,178] =[179,180] ([181,182] name[182,183] ([183,184] )[184,185] ,[185,186] name[187,188] ([188,189] )[189,190] )[190,191] )[191,192] ;[192,193] }[194,195] function[196,204] name[205,211] ([211,212] name[212,213] ,[213,214] name[215,216] )[216,217] {[218,219] if[221,223] ([224,225] name[225,226] )[226,227] throw[228,233] ([234,235] name[235,236] =[237,238] ([239,240] name[240,241] ([241,242] )[242,243] ,[243,244] name[245,246] ([246,247] )[247,248] )[248,249] )[249,250] ;[250,251] return[253,259] num[260,261] ;[261,262] }[263,264] function[265,273] name[274,280] ([280,281] name[281,282] ,[282,283] name[284,285] )[285,286] {[287,288] if[290,292] ([293,294] name[294,295] )[295,296] return[297,303] ([304,305] name[305,306] =[307,308] ([309,310] name[310,311] ([311,312] )[312,313] ,[313,314] name[315,316] ([316,317] )[317,318] )[318,319] )[319,320] ;[320,321] return[323,329] num[330,331] ;[331,332] }[333,334] function[335,343] name[344,349] ([349,350] name[350,351] )[351,352] {[353,354] return[356,362] num[363,364] +/-[365,366] ([367,368] name[368,369] =[370,371] ([372,373] name[373,374] ([374,375] )[375,376] ,[376,377] name[378,379] ([379,380] )[380,381] )[381,382] )[382,383] ;[383,384] }[385,386] function[387,395] name[396,402] ([402,403] name[403,404] )[404,405] {[406,407] return[409,415] ([416,417] name[417,418] =[419,420] ([421,422] name[422,423] ([423,424] )[424,425] ,[425,426] name[427,428] .[428,429] name[429,430] )[430,431] )[431,432] ([432,433] )[433,434] ;[434,435] }[436,437] function[438,446] name[447,453] ([453,454] name[454,455] )[455,456] {[457,458] name[460,461] =[462,463] ([464,465] name[465,466] ([466,467] )[467,468] ,[468,469] name[470,471] ([471,472] )[472,473] )[473,474] ;[474,475] for[477,480] ([481,482] name[482,483] =[484,485] ([486,487] name[487,488] ([488,489] )[489,490] ,[490,491] name[492,493] ([493,494] )[494,495] )[495,496] ;[496,497] num[498,499] ;[499,500] )[501,502] ;[502,503] }[504,505] name[506,513] .[513,514] name[514,517] ([517,518] name[518,522] ([522,523] )[523,524] ,[524,525] name[526,530] ([530,531] )[531,532] ,[532,533] name[534,540] ([540,541] num[541,542] ,[542,543] num[544,545] )[545,546] ,[546,547] name[548,554] ([554,555] num[555,556] ,[556,557] num[558,559] )[559,560] ,[560,561] name[562,567] ([567,568] )[568,569] ,[569,570] name[571,577] ([577,578] )[578,579] )[579,580] ;[580,581] name[582,588] ([588,589] )[589,590] ;[590,591] try[592,595] {[596,597] name[599,605] ([605,606] num[606,607] ,[607,608] num[609,610] )[610,611] ;[611,612] }[613,614] catch[615,620] ([621,622] name[622,623] )[623,624] {[625,626] name[628,635] .[635,636] name[636,639] ([639,640] string[640,648|641,647]="caught" ,[648,649] name[650,651] )[651,652] ;[652,653] }[654,655] name[656,663] .[663,664] name[664,667] ([667,668] name[668,674] ([674,675] num[675,676] ,[676,677] num[678,679] )[679,680] )[680,681] ;[681,682] end=683
```

## parses: tree

```
Program[0,683] sourceType="module"
  body[0]: FunctionDeclaration[0,46]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,46]
      body[0]: ExpressionStatement[16,33]
        expression: CallExpression[16,32]
          callee: MemberExpression[16,27]
            object: Identifier[16,23] name="console"
            property: Identifier[24,27] name="log"
          arguments: Literal[28,31] value="f" raw="\"f\""
      body[1]: ReturnStatement[35,44]
        argument: Literal[42,43] value=1 raw="1"
  body[1]: FunctionDeclaration[47,93]
    id: Identifier[56,57] name="g"
    body: BlockStatement[60,93]
      body[0]: ExpressionStatement[63,80]
        expression: CallExpression[63,79]
          callee: MemberExpression[63,74]
            object: Identifier[63,70] name="console"
            property: Identifier[71,74] name="log"
          arguments: Literal[75,78] value="g" raw="\"g\""
      body[1]: ReturnStatement[82,91]
        argument: Literal[89,90] value=2 raw="2"
  body[2]: VariableDeclaration[94,148] kind="var"
    declarations: VariableDeclarator[98,147]
      id: Identifier[98,99] name="o"
      init: ObjectExpression[102,147]
        properties: Property[105,145] kind="init"
          key: Identifier[105,106] name="m"
          value: FunctionExpression[108,145]
            body: BlockStatement[120,145]
              body: ReturnStatement[124,142]
                argument: BinaryExpression[131,141] operator="==="
                  left: ThisExpression[131,135]
                  right: Identifier[140,141] name="o"
  body[3]: FunctionDeclaration[149,195]
    id: Identifier[158,162] name="back"
    params: Identifier[163,164] name="n"
    body: BlockStatement[166,195]
      body: ReturnStatement[169,193]
        argument: AssignmentExpression[177,191] operator="="
          left: Identifier[177,178] name="n"
          right: SequenceExpression[182,190]
            expressions[0]: CallExpression[182,185]
              callee: Identifier[182,183] name="f"
            expressions[1]: CallExpression[187,190]
              callee: Identifier[187,188] name="g"
  body[4]: FunctionDeclaration[196,264]
    id: Identifier[205,211] name="thrown"
    params[0]: Identifier[212,213] name="n"
    params[1]: Identifier[215,216] name="c"
    body: BlockStatement[218,264]
      body[0]: IfStatement[221,251]
        test: Identifier[225,226] name="c"
        consequent: ThrowStatement[228,251]
          argument: AssignmentExpression[235,249] operator="="
            left: Identifier[235,236] name="n"
            right: SequenceExpression[240,248]
              expressions[0]: CallExpression[240,243]
                callee: Identifier[240,241] name="f"
              expressions[1]: CallExpression[245,248]
                callee: Identifier[245,246] name="g"
      body[1]: ReturnStatement[253,262]
        argument: Literal[260,261] value=3 raw="3"
  body[5]: FunctionDeclaration[265,334]
    id: Identifier[274,280] name="picked"
    params[0]: Identifier[281,282] name="n"
    params[1]: Identifier[284,285] name="c"
    body: BlockStatement[287,334]
      body[0]: IfStatement[290,321]
        test: Identifier[294,295] name="c"
        consequent: ReturnStatement[297,321]
          argument: AssignmentExpression[305,319] operator="="
            left: Identifier[305,306] name="n"
            right: SequenceExpression[310,318]
              expressions[0]: CallExpression[310,313]
                callee: Identifier[310,311] name="f"
              expressions[1]: CallExpression[315,318]
                callee: Identifier[315,316] name="g"
      body[1]: ReturnStatement[323,332]
        argument: Literal[330,331] value=0 raw="0"
  body[6]: FunctionDeclaration[335,386]
    id: Identifier[344,349] name="added"
    params: Identifier[350,351] name="n"
    body: BlockStatement[353,386]
      body: ReturnStatement[356,384]
        argument: BinaryExpression[363,383] operator="+"
          left: Literal[363,364] value=5 raw="5"
          right: AssignmentExpression[368,382] operator="="
            left: Identifier[368,369] name="n"
            right: SequenceExpression[373,381]
              expressions[0]: CallExpression[373,376]
                callee: Identifier[373,374] name="f"
              expressions[1]: CallExpression[378,381]
                callee: Identifier[378,379] name="g"
  body[7]: FunctionDeclaration[387,437]
    id: Identifier[396,402] name="called"
    params: Identifier[403,404] name="n"
    body: BlockStatement[406,437]
      body: ReturnStatement[409,435]
        argument: CallExpression[416,434]
          callee: AssignmentExpression[417,431] operator="="
            left: Identifier[417,418] name="n"
            right: SequenceExpression[422,430]
              expressions[0]: CallExpression[422,425]
                callee: Identifier[422,423] name="f"
              expressions[1]: MemberExpression[427,430]
                object: Identifier[427,428] name="o"
                property: Identifier[429,430] name="m"
  body[8]: FunctionDeclaration[438,505]
    id: Identifier[447,453] name="stated"
    params: Identifier[454,455] name="n"
    body: BlockStatement[457,505]
      body[0]: ExpressionStatement[460,475]
        expression: AssignmentExpression[460,474] operator="="
          left: Identifier[460,461] name="n"
          right: SequenceExpression[465,473]
            expressions[0]: CallExpression[465,468]
              callee: Identifier[465,466] name="f"
            expressions[1]: CallExpression[470,473]
              callee: Identifier[470,471] name="g"
      body[1]: ForStatement[477,503]
        init: AssignmentExpression[482,496] operator="="
          left: Identifier[482,483] name="n"
          right: SequenceExpression[487,495]
            expressions[0]: CallExpression[487,490]
              callee: Identifier[487,488] name="g"
            expressions[1]: CallExpression[492,495]
              callee: Identifier[492,493] name="f"
        test: Literal[498,499] value=0 raw="0"
        body: EmptyStatement[502,503]
  body[9]: ExpressionStatement[506,581]
    expression: CallExpression[506,580]
      callee: MemberExpression[506,517]
        object: Identifier[506,513] name="console"
        property: Identifier[514,517] name="log"
      arguments[0]: CallExpression[518,524]
        callee: Identifier[518,522] name="back"
      arguments[1]: CallExpression[526,532]
        callee: Identifier[526,530] name="back"
      arguments[2]: CallExpression[534,546]
        callee: Identifier[534,540] name="picked"
        arguments[0]: Literal[541,542] value=0 raw="0"
        arguments[1]: Literal[544,545] value=1 raw="1"
      arguments[3]: CallExpression[548,560]
        callee: Identifier[548,554] name="picked"
        arguments[0]: Literal[555,556] value=0 raw="0"
        arguments[1]: Literal[558,559] value=0 raw="0"
      arguments[4]: CallExpression[562,569]
        callee: Identifier[562,567] name="added"
      arguments[5]: CallExpression[571,579]
        callee: Identifier[571,577] name="called"
  body[10]: ExpressionStatement[582,591]
    expression: CallExpression[582,590]
      callee: Identifier[582,588] name="stated"
  body[11]: TryStatement[592,655]
    block: BlockStatement[596,614]
      body: ExpressionStatement[599,612]
        expression: CallExpression[599,611]
          callee: Identifier[599,605] name="thrown"
          arguments[0]: Literal[606,607] value=0 raw="0"
          arguments[1]: Literal[609,610] value=1 raw="1"
    handler: CatchClause[615,655]
      param: Identifier[622,623] name="e"
      body: BlockStatement[625,655]
        body: ExpressionStatement[628,653]
          expression: CallExpression[628,652]
            callee: MemberExpression[628,639]
              object: Identifier[628,635] name="console"
              property: Identifier[636,639] name="log"
            arguments[0]: Literal[640,648] value="caught" raw="\"caught\""
            arguments[1]: Identifier[650,651] name="e"
  body[12]: ExpressionStatement[656,682]
    expression: CallExpression[656,681]
      callee: MemberExpression[656,667]
        object: Identifier[656,663] name="console"
        property: Identifier[664,667] name="log"
      arguments: CallExpression[668,680]
        callee: Identifier[668,674] name="thrown"
        arguments[0]: Literal[675,676] value=0 raw="0"
        arguments[1]: Literal[678,679] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function f() {
  console.log("f");
  return 1;
}
function g() {
  console.log("g");
  return 2;
}
var o =
  {
    m: function() {
      return this === o;
    }
  };
function back(n) {
  return n = (f(), g());
}
function thrown(n, c) {
  if (c) throw n = (f(), g());
  return 3;
}
function picked(n, c) {
  if (c) return n = (f(), g());
  return 0;
}
function added(n) {
  return 5 + (n = (f(), g()));
}
function called(n) {
  return (n = (f(), o.m))();
}
function stated(n) {
  n = (f(), g());
  for (n = (g(), f()); 0;) ;
}
console.log(back(), back(), picked(0, 1), picked(0, 0), added(), called());
stated();
try {
  thrown(0, 1);
} catch (e) {
  console.log("caught", e);
}
console.log(thrown(0, 0));
```

## prints {"mode":"minify"}: code

```
function f(){console.log("f");return 1}function g(){console.log("g");return 2}var o={m:function(){return this===o}};function back(n){return n=(f(),g())}function thrown(n,c){if(c)throw n=(f(),g());return 3}function picked(n,c){if(c)return n=(f(),g());return 0}function added(n){return 5+(n=(f(),g()))}function called(n){return(n=(f(),o.m))()}function stated(n){n=(f(),g());for(n=(g(),f());0;);}console.log(back(),back(),picked(0,1),picked(0,0),added(),called());stated();try{thrown(0,1)}catch(e){console.log("caught",e)}console.log(thrown(0,0));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function f(){return console.log("f"),1}function g(){return console.log("g"),2}var o={m:function(){return this===o}};function back(n){return f(),g()}function thrown(n,c){if(c)throw f(),g();return 3}function picked(n,c){return c?(f(),g()):0}console.log(back(),back(),picked(0,1),picked(0,0),5+(f(),g()),(f(),o.m)()),f(),g(),g(),f();try{thrown(0,1)}catch(e){console.log("caught",e)}console.log(thrown(0,0));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){return console.log("f"),1}function g(){return console.log("g"),2}var o={m:function(){return this===o}};function back(n){return f(),g()}function thrown(n,c){if(c)throw f(),g();return 3}function picked(n,c){return c?(f(),g()):0}function added(n){return 5+(f(),g())}function called(n){return(f(),o.m)()}function stated(n){f(),g(),g(),f()}console.log(back(),back(),picked(0,1),picked(0,0),added(),called()),stated();try{thrown(0,1)}catch(e){console.log("caught",e)}console.log(thrown(0,0));
```

## prints {"mode":"copy"}: code

```
function f() {
	console.log("f");
	return 1;
}
function g() {
	console.log("g");
	return 2;
}
var o = {
	m: function () {
		return this === o;
	}
};
function back(n) {
	return (n = (f(), g()));
}
function thrown(n, c) {
	if (c) throw (n = (f(), g()));
	return 3;
}
function picked(n, c) {
	if (c) return (n = (f(), g()));
	return 0;
}
function added(n) {
	return 5 + (n = (f(), g()));
}
function called(n) {
	return (n = (f(), o.m))();
}
function stated(n) {
	n = (f(), g());
	for (n = (g(), f()); 0; );
}
console.log(back(), back(), picked(0, 1), picked(0, 0), added(), called());
stated();
try {
	thrown(0, 1);
} catch (e) {
	console.log("caught", e);
}
console.log(thrown(0, 0));

```
