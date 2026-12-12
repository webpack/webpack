## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,16] )[16,17] {[18,19] var[21,24] name[25,26] =[27,28] num[29,31] ;[31,32] return[34,40] typeof[41,47] name[48,49] ;[49,50] }[51,52] function[53,61] name[62,68] ([68,69] name[69,70] ,[70,71] name[72,73] )[73,74] {[75,76] var[78,81] name[82,83] =[84,85] name[86,87] ;[87,88] return[90,96] typeof[97,103] name[104,105] ;[105,106] }[107,108] function[109,117] name[118,121] ([121,122] name[122,123] ,[123,124] name[125,126] )[126,127] {[128,129] name[131,132] =[133,134] name[135,141] ([141,142] name[142,143] )[143,144] ;[144,145] return[147,153] name[154,155] ;[155,156] var[158,161] name[162,163] ;[163,164] }[165,166] function[167,175] name[176,182] ([182,183] name[183,184] )[184,185] {[186,187] var[189,192] name[193,194] =[195,196] num[197,198] ;[198,199] return[201,207] name[208,209] +/-[210,211] name[212,221] [[221,222] num[222,223] ][223,224] ;[224,225] }[226,227] function[228,236] name[237,246] ([246,247] name[247,248] =[249,250] num[251,252] ,[252,253] name[254,255] =[256,257] function[258,266] ([267,268] )[268,269] {[270,271] return[273,279] name[280,281] ;[281,282] }[283,284] )[284,285] {[286,287] var[289,292] name[293,294] =[295,296] num[297,298] ;[298,299] return[301,307] [[308,309] name[309,310] ,[310,311] name[312,313] ([313,314] )[314,315] ][315,316] ;[316,317] }[318,319] function[320,328] name[329,335] ([335,336] name[336,337] ,[337,338] name[339,340] )[340,341] {[342,343] var[345,348] name[349,350] =[351,352] name[353,360] .[360,361] name[361,364] ([364,365] string[365,373|366,372]="effect" )[373,374] ;[374,375] return[377,383] name[384,385] ;[385,386] }[387,388] name[389,396] .[396,397] name[397,400] ([400,401] name[401,406] ([406,407] [[407,408] ][408,409] )[409,410] ,[410,411] name[412,417] ([417,418] )[418,419] ,[419,420] name[421,427] ([427,428] [[428,429] ][429,430] )[430,431] ,[431,432] name[433,439] ([439,440] num[440,441] ,[441,442] string[443,446|444,445]="x" )[446,447] ,[447,448] name[449,452] ([452,453] num[453,454] ,[454,455] num[456,457] )[457,458] ,[458,459] name[460,463] ([463,464] )[464,465] )[465,466] ;[466,467] name[468,475] .[475,476] name[476,479] ([479,480] name[480,486] ([486,487] num[487,488] )[488,489] ,[489,490] name[491,497] ([497,498] )[498,499] ,[499,500] name[501,510] ([510,511] )[511,512] ,[512,513] name[514,523] ([523,524] num[524,525] )[525,526] ,[526,527] name[528,534] ([534,535] num[535,536] ,[536,537] num[538,539] )[539,540] ,[540,541] name[542,548] ([548,549] )[549,550] )[550,551] ;[551,552] name[553,560] .[560,561] name[561,564] ([564,565] ([567,568] function[568,576] ([577,578] name[578,579] )[579,580] {[581,582] name[585,586] =[587,588] num[589,590] ;[590,591] return[594,600] name[601,602] ;[602,603] var[606,609] name[610,611] ;[611,612] }[614,615] )[615,616] ([616,617] )[617,618] ,[618,619] ([621,622] function[622,630] ([631,632] name[632,633] )[633,634] {[635,636] var[639,642] name[643,644] ;[644,645] return[648,654] name[655,659] .[659,660] name[660,669] ([669,670] name[670,671] )[671,672] ;[672,673] }[675,676] )[676,677] ([677,678] [[678,679] num[679,680] ][680,681] )[681,682] )[683,684] ;[684,685] end=686
```

## parses: tree

```
Program[0,686] sourceType="module"
  body[0]: FunctionDeclaration[0,52]
    id: Identifier[9,14] name="typed"
    params: Identifier[15,16] name="a"
    body: BlockStatement[18,52]
      body[0]: VariableDeclaration[21,32] kind="var"
        declarations: VariableDeclarator[25,31]
          id: Identifier[25,26] name="a"
          init: Literal[29,31] value=42 raw="42"
      body[1]: ReturnStatement[34,50]
        argument: UnaryExpression[41,49] prefix operator="typeof"
          argument: Identifier[48,49] name="a"
  body[1]: FunctionDeclaration[53,108]
    id: Identifier[62,68] name="copied"
    params[0]: Identifier[69,70] name="a"
    params[1]: Identifier[72,73] name="b"
    body: BlockStatement[75,108]
      body[0]: VariableDeclaration[78,88] kind="var"
        declarations: VariableDeclarator[82,87]
          id: Identifier[82,83] name="a"
          init: Identifier[86,87] name="b"
      body[1]: ReturnStatement[90,106]
        argument: UnaryExpression[97,105] prefix operator="typeof"
          argument: Identifier[104,105] name="a"
  body[2]: FunctionDeclaration[109,166]
    id: Identifier[118,121] name="set"
    params[0]: Identifier[122,123] name="a"
    params[1]: Identifier[125,126] name="b"
    body: BlockStatement[128,166]
      body[0]: ExpressionStatement[131,145]
        expression: AssignmentExpression[131,144] operator="="
          left: Identifier[131,132] name="a"
          right: CallExpression[135,144]
            callee: Identifier[135,141] name="String"
            arguments: Identifier[142,143] name="b"
      body[1]: ReturnStatement[147,156]
        argument: Identifier[154,155] name="a"
      body[2]: VariableDeclaration[158,164] kind="var"
        declarations: VariableDeclarator[162,163]
          id: Identifier[162,163] name="a"
  body[3]: FunctionDeclaration[167,227]
    id: Identifier[176,182] name="mapped"
    params: Identifier[183,184] name="a"
    body: BlockStatement[186,227]
      body[0]: VariableDeclaration[189,199] kind="var"
        declarations: VariableDeclarator[193,198]
          id: Identifier[193,194] name="a"
          init: Literal[197,198] value=1 raw="1"
      body[1]: ReturnStatement[201,225]
        argument: BinaryExpression[208,224] operator="+"
          left: Identifier[208,209] name="a"
          right: MemberExpression[212,224] computed
            object: Identifier[212,221] name="arguments"
            property: Literal[222,223] value=0 raw="0"
  body[4]: FunctionDeclaration[228,319]
    id: Identifier[237,246] name="defaulted"
    params[0]: AssignmentPattern[247,252]
      left: Identifier[247,248] name="a"
      right: Literal[251,252] value=2 raw="2"
    params[1]: AssignmentPattern[254,284]
      left: Identifier[254,255] name="f"
      right: FunctionExpression[258,284]
        body: BlockStatement[270,284]
          body: ReturnStatement[273,282]
            argument: Identifier[280,281] name="a"
    body: BlockStatement[286,319]
      body[0]: VariableDeclaration[289,299] kind="var"
        declarations: VariableDeclarator[293,298]
          id: Identifier[293,294] name="a"
          init: Literal[297,298] value=1 raw="1"
      body[1]: ReturnStatement[301,317]
        argument: ArrayExpression[308,316]
          elements[0]: Identifier[309,310] name="a"
          elements[1]: CallExpression[312,315]
            callee: Identifier[312,313] name="f"
  body[5]: FunctionDeclaration[320,388]
    id: Identifier[329,335] name="effect"
    params[0]: Identifier[336,337] name="a"
    params[1]: Identifier[339,340] name="b"
    body: BlockStatement[342,388]
      body[0]: VariableDeclaration[345,375] kind="var"
        declarations: VariableDeclarator[349,374]
          id: Identifier[349,350] name="a"
          init: CallExpression[353,374]
            callee: MemberExpression[353,364]
              object: Identifier[353,360] name="console"
              property: Identifier[361,364] name="log"
            arguments: Literal[365,373] value="effect" raw="\"effect\""
      body[1]: ReturnStatement[377,386]
        argument: Identifier[384,385] name="b"
  body[6]: ExpressionStatement[389,467]
    expression: CallExpression[389,466]
      callee: MemberExpression[389,400]
        object: Identifier[389,396] name="console"
        property: Identifier[397,400] name="log"
      arguments[0]: CallExpression[401,410]
        callee: Identifier[401,406] name="typed"
        arguments: ArrayExpression[407,409]
      arguments[1]: CallExpression[412,419]
        callee: Identifier[412,417] name="typed"
      arguments[2]: CallExpression[421,431]
        callee: Identifier[421,427] name="copied"
        arguments: ArrayExpression[428,430]
      arguments[3]: CallExpression[433,447]
        callee: Identifier[433,439] name="copied"
        arguments[0]: Literal[440,441] value=1 raw="1"
        arguments[1]: Literal[443,446] value="x" raw="\"x\""
      arguments[4]: CallExpression[449,458]
        callee: Identifier[449,452] name="set"
        arguments[0]: Literal[453,454] value=3 raw="3"
        arguments[1]: Literal[456,457] value=4 raw="4"
      arguments[5]: CallExpression[460,465]
        callee: Identifier[460,463] name="set"
  body[7]: ExpressionStatement[468,552]
    expression: CallExpression[468,551]
      callee: MemberExpression[468,479]
        object: Identifier[468,475] name="console"
        property: Identifier[476,479] name="log"
      arguments[0]: CallExpression[480,489]
        callee: Identifier[480,486] name="mapped"
        arguments: Literal[487,488] value=5 raw="5"
      arguments[1]: CallExpression[491,499]
        callee: Identifier[491,497] name="mapped"
      arguments[2]: CallExpression[501,512]
        callee: Identifier[501,510] name="defaulted"
      arguments[3]: CallExpression[514,526]
        callee: Identifier[514,523] name="defaulted"
        arguments: Literal[524,525] value=3 raw="3"
      arguments[4]: CallExpression[528,540]
        callee: Identifier[528,534] name="effect"
        arguments[0]: Literal[535,536] value=1 raw="1"
        arguments[1]: Literal[538,539] value=2 raw="2"
      arguments[5]: CallExpression[542,550]
        callee: Identifier[542,548] name="effect"
  body[8]: ExpressionStatement[553,685]
    expression: CallExpression[553,684]
      callee: MemberExpression[553,564]
        object: Identifier[553,560] name="console"
        property: Identifier[561,564] name="log"
      arguments[0]: CallExpression[567,618]
        callee: FunctionExpression[568,615]
          params: Identifier[578,579] name="c"
          body: BlockStatement[581,615]
            body[0]: ExpressionStatement[585,591]
              expression: AssignmentExpression[585,590] operator="="
                left: Identifier[585,586] name="c"
                right: Literal[589,590] value=5 raw="5"
            body[1]: ReturnStatement[594,603]
              argument: Identifier[601,602] name="c"
            body[2]: VariableDeclaration[606,612] kind="var"
              declarations: VariableDeclarator[610,611]
                id: Identifier[610,611] name="c"
      arguments[1]: CallExpression[621,682]
        callee: FunctionExpression[622,676]
          params: Identifier[632,633] name="a"
          body: BlockStatement[635,676]
            body[0]: VariableDeclaration[639,645] kind="var"
              declarations: VariableDeclarator[643,644]
                id: Identifier[643,644] name="a"
            body[1]: ReturnStatement[648,673]
              argument: CallExpression[655,672]
                callee: MemberExpression[655,669]
                  object: Identifier[655,659] name="JSON"
                  property: Identifier[660,669] name="stringify"
                arguments: Identifier[670,671] name="a"
        arguments: ArrayExpression[678,681]
          elements: Literal[679,680] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function typed(a) {
  var a = 42;
  return typeof a;
}
function copied(a, b) {
  var a = b;
  return typeof a;
}
function set(a, b) {
  a = String(b);
  return a;
  var a;
}
function mapped(a) {
  var a = 1;
  return a + arguments[0];
}
function defaulted(
  a = 2,
  f =
    function() {
      return a;
    }
) {
  var a = 1;
  return [a, f()];
}
function effect(a, b) {
  var a = console.log("effect");
  return b;
}
console.log(typed([]), typed(), copied([]), copied(1, "x"), set(3, 4), set());
console.log(
  mapped(5),
  mapped(),
  defaulted(),
  defaulted(3),
  effect(1, 2),
  effect()
);
console.log(
  function(c) {
    c = 5;
    return c;
    var c;
  }(),
  function(a) {
    var a;
    return JSON.stringify(a);
  }([1])
);
```

## prints {"mode":"minify"}: code

```
function typed(a){var a=42;return typeof a}function copied(a,b){var a=b;return typeof a}function set(a,b){a=String(b);return a;var a}function mapped(a){var a=1;return a+arguments[0]}function defaulted(a=2,f=function(){return a}){var a=1;return[a,f()]}function effect(a,b){var a=console.log("effect");return b}console.log(typed([]),typed(),copied([]),copied(1,"x"),set(3,4),set());console.log(mapped(5),mapped(),defaulted(),defaulted(3),effect(1,2),effect());console.log(function(c){c=5;return c;var c}(),function(a){var a;return JSON.stringify(a)}([1]));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function typed(a){return"number"}function copied(a,b){return typeof b}function set(a,b){return String(b)}function mapped(a){a=1;return a+arguments[0]}function defaulted(a=2,f=function(){return a}){var a=1;return[a,f()]}function effect(a,b){return console.log("effect"),b}console.log(typed(),typed(),copied(),copied(1,"x"),set(3,4),set()),console.log(mapped(5),mapped(),defaulted(),defaulted(3),effect(1,2),effect()),console.log(5,JSON.stringify([1]));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function typed(a){return"number"}function copied(a,b){return typeof b}function set(a,b){return String(b)}function mapped(a){a=1;return a+arguments[0]}function defaulted(a=2,f=function(){return a}){var a=1;return[a,f()]}function effect(a,b){return console.log("effect"),b}console.log(typed(),typed(),copied(),copied(1,"x"),set(3,4),set()),console.log(mapped(5),mapped(),defaulted(),defaulted(3),effect(1,2),effect()),console.log(5,JSON.stringify([1]));
```

## prints {"mode":"copy"}: code

```
function typed(a) {
	var a = 42;
	return typeof a;
}
function copied(a, b) {
	var a = b;
	return typeof a;
}
function set(a, b) {
	a = String(b);
	return a;
	var a;
}
function mapped(a) {
	var a = 1;
	return a + arguments[0];
}
function defaulted(a = 2, f = function () {
	return a;
}) {
	var a = 1;
	return [a, f()];
}
function effect(a, b) {
	var a = console.log("effect");
	return b;
}
console.log(typed([]), typed(), copied([]), copied(1, "x"), set(3, 4), set());
console.log(mapped(5), mapped(), defaulted(), defaulted(3), effect(1, 2), effect());
console.log(
	(function (c) {
		c = 5;
		return c;
		var c;
	})(),
	(function (a) {
		var a;
		return JSON.stringify(a);
	})([1])
);

```
