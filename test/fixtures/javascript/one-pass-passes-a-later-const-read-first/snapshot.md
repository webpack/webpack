## tokenizes: tokens

```
comment[0,72|2,72|0,2]// function[73,81] name[82,88] ([88,89] name[89,90] )[90,91] {[92,93] return[95,101] [[102,103] name[103,104] ,[104,105] num[106,107] *[108,109] name[110,111] ,[111,112] num[113,114] *[115,116] name[117,118] ][118,119] ;[119,120] }[121,122] function[123,131] name[132,139] ([139,140] )[140,141] {[142,143] for[145,148] ([149,150] const[150,155] name[156,160] name[161,163] name[164,168] ([168,169] name[169,174] )[174,175] )[175,176] name[177,184] .[184,185] name[185,188] ([188,189] name[189,193] )[193,194] ;[194,195] function[197,205] name[206,210] ([210,211] name[211,212] )[212,213] {[214,215] return[218,224] name[225,231] ([231,232] name[232,233] )[233,234] ;[234,235] }[237,238] }[239,240] try[241,244] {[245,246] name[248,255] ([255,256] )[256,257] ;[257,258] }[259,260] catch[261,266] ([267,268] name[268,273] )[273,274] {[275,276] name[278,285] .[285,286] name[286,289] ([289,290] name[290,295] .[295,296] name[296,300] )[300,301] ;[301,302] }[303,304] const[305,310] name[311,316] =[317,318] num[319,321] ;[321,322] name[323,330] ([330,331] )[331,332] ;[332,333] comment[334,387|336,387|334,336]// function[388,396] name[397,403] ([403,404] )[404,405] {[406,407] return[409,415] ([416,417] function[417,425] ([426,427] name[427,428] )[428,429] {[430,431] name[434,441] .[441,442] name[442,445] ([445,446] string[446,453|447,452]="first" )[453,454] ;[454,455] return[458,464] name[465,471] ([471,472] name[472,473] )[473,474] ;[474,475] }[477,478] )[478,479] ([479,480] name[480,485] )[485,486] ;[486,487] }[488,489] try[490,493] {[494,495] name[497,503] ([503,504] )[504,505] ;[505,506] }[507,508] catch[509,514] ([515,516] name[516,521] )[521,522] {[523,524] name[526,533] .[533,534] name[534,537] ([537,538] name[538,543] .[543,544] name[544,548] )[548,549] ;[549,550] }[551,552] const[553,558] name[559,564] =[565,566] num[567,568] ;[568,569] name[570,577] .[577,578] name[578,581] ([581,582] name[582,588] ([588,589] )[589,590] .[590,591] name[591,595] ([595,596] )[596,597] )[597,598] ;[598,599] function[600,608] name[609,614] ([614,615] )[615,616] {[617,618] return[620,626] ([627,628] ([628,629] name[629,630] )[630,631] =>[632,634] name[635,641] ([641,642] name[642,643] )[643,644] )[644,645] ([645,646] name[646,650] )[650,651] ;[651,652] }[653,654] const[655,660] name[661,665] =[666,667] num[668,669] ;[669,670] name[671,678] .[678,679] name[679,682] ([682,683] name[683,688] ([688,689] )[689,690] .[690,691] name[691,695] ([695,696] )[696,697] )[697,698] ;[698,699] function[700,708] name[709,716] ([716,717] )[717,718] {[719,720] return[722,728] ([729,730] function[730,738] ([739,740] name[740,741] )[741,742] {[743,744] return[747,753] name[754,760] ([760,761] name[761,762] )[762,763] ;[763,764] }[766,767] )[767,768] ([768,769] name[769,774] )[774,775] ;[775,776] }[777,778] class[779,784] name[785,790] {[791,792] }[792,793] name[794,801] .[801,802] name[802,805] ([805,806] name[806,813] ([813,814] )[814,815] .[815,816] name[816,822] )[822,823] ;[823,824] end=825
```

## parses: tree

```
Program[0,825] sourceType="module"
  body[0]: FunctionDeclaration[73,122]
    id: Identifier[82,88] name="triple"
    params: Identifier[89,90] name="x"
    body: BlockStatement[92,122]
      body: ReturnStatement[95,120]
        argument: ArrayExpression[102,119]
          elements[0]: Identifier[103,104] name="x"
          elements[1]: BinaryExpression[106,111] operator="*"
            left: Literal[106,107] value=2 raw="2"
            right: Identifier[110,111] name="x"
          elements[2]: BinaryExpression[113,118] operator="*"
            left: Literal[113,114] value=3 raw="3"
            right: Identifier[117,118] name="x"
  body[1]: FunctionDeclaration[123,240]
    id: Identifier[132,139] name="wrapped"
    body: BlockStatement[142,240]
      body[0]: ForOfStatement[145,195]
        left: VariableDeclaration[150,160] kind="const"
          declarations: VariableDeclarator[156,160]
            id: Identifier[156,160] name="item"
        right: CallExpression[164,175]
          callee: Identifier[164,168] name="pass"
          arguments: Identifier[169,174] name="value"
        body: ExpressionStatement[177,195]
          expression: CallExpression[177,194]
            callee: MemberExpression[177,188]
              object: Identifier[177,184] name="console"
              property: Identifier[185,188] name="log"
            arguments: Identifier[189,193] name="item"
      body[1]: FunctionDeclaration[197,238]
        id: Identifier[206,210] name="pass"
        params: Identifier[211,212] name="v"
        body: BlockStatement[214,238]
          body: ReturnStatement[218,235]
            argument: CallExpression[225,234]
              callee: Identifier[225,231] name="triple"
              arguments: Identifier[232,233] name="v"
  body[2]: TryStatement[241,304]
    block: BlockStatement[245,260]
      body: ExpressionStatement[248,258]
        expression: CallExpression[248,257]
          callee: Identifier[248,255] name="wrapped"
    handler: CatchClause[261,304]
      param: Identifier[268,273] name="error"
      body: BlockStatement[275,304]
        body: ExpressionStatement[278,302]
          expression: CallExpression[278,301]
            callee: MemberExpression[278,289]
              object: Identifier[278,285] name="console"
              property: Identifier[286,289] name="log"
            arguments: MemberExpression[290,300]
              object: Identifier[290,295] name="error"
              property: Identifier[296,300] name="name"
  body[3]: VariableDeclaration[305,322] kind="const"
    declarations: VariableDeclarator[311,321]
      id: Identifier[311,316] name="value"
      init: Literal[319,321] value=10 raw="10"
  body[4]: ExpressionStatement[323,333]
    expression: CallExpression[323,332]
      callee: Identifier[323,330] name="wrapped"
  body[5]: FunctionDeclaration[388,489]
    id: Identifier[397,403] name="logged"
    body: BlockStatement[406,489]
      body: ReturnStatement[409,487]
        argument: CallExpression[416,486]
          callee: FunctionExpression[417,478]
            params: Identifier[427,428] name="v"
            body: BlockStatement[430,478]
              body[0]: ExpressionStatement[434,455]
                expression: CallExpression[434,454]
                  callee: MemberExpression[434,445]
                    object: Identifier[434,441] name="console"
                    property: Identifier[442,445] name="log"
                  arguments: Literal[446,453] value="first" raw="\"first\""
              body[1]: ReturnStatement[458,475]
                argument: CallExpression[465,474]
                  callee: Identifier[465,471] name="triple"
                  arguments: Identifier[472,473] name="v"
          arguments: Identifier[480,485] name="later"
  body[6]: TryStatement[490,552]
    block: BlockStatement[494,508]
      body: ExpressionStatement[497,506]
        expression: CallExpression[497,505]
          callee: Identifier[497,503] name="logged"
    handler: CatchClause[509,552]
      param: Identifier[516,521] name="error"
      body: BlockStatement[523,552]
        body: ExpressionStatement[526,550]
          expression: CallExpression[526,549]
            callee: MemberExpression[526,537]
              object: Identifier[526,533] name="console"
              property: Identifier[534,537] name="log"
            arguments: MemberExpression[538,548]
              object: Identifier[538,543] name="error"
              property: Identifier[544,548] name="name"
  body[7]: VariableDeclaration[553,569] kind="const"
    declarations: VariableDeclarator[559,568]
      id: Identifier[559,564] name="later"
      init: Literal[567,568] value=2 raw="2"
  body[8]: ExpressionStatement[570,599]
    expression: CallExpression[570,598]
      callee: MemberExpression[570,581]
        object: Identifier[570,577] name="console"
        property: Identifier[578,581] name="log"
      arguments: CallExpression[582,597]
        callee: MemberExpression[582,595]
          object: CallExpression[582,590]
            callee: Identifier[582,588] name="logged"
          property: Identifier[591,595] name="join"
  body[9]: FunctionDeclaration[600,654]
    id: Identifier[609,614] name="arrow"
    body: BlockStatement[617,654]
      body: ReturnStatement[620,652]
        argument: CallExpression[627,651]
          callee: ArrowFunctionExpression[628,644] expression
            params: Identifier[629,630] name="v"
            body: CallExpression[635,644]
              callee: Identifier[635,641] name="triple"
              arguments: Identifier[642,643] name="v"
          arguments: Identifier[646,650] name="last"
  body[10]: VariableDeclaration[655,670] kind="const"
    declarations: VariableDeclarator[661,669]
      id: Identifier[661,665] name="last"
      init: Literal[668,669] value=3 raw="3"
  body[11]: ExpressionStatement[671,699]
    expression: CallExpression[671,698]
      callee: MemberExpression[671,682]
        object: Identifier[671,678] name="console"
        property: Identifier[679,682] name="log"
      arguments: CallExpression[683,697]
        callee: MemberExpression[683,695]
          object: CallExpression[683,690]
            callee: Identifier[683,688] name="arrow"
          property: Identifier[691,695] name="join"
  body[12]: FunctionDeclaration[700,778]
    id: Identifier[709,716] name="classes"
    body: BlockStatement[719,778]
      body: ReturnStatement[722,776]
        argument: CallExpression[729,775]
          callee: FunctionExpression[730,767]
            params: Identifier[740,741] name="v"
            body: BlockStatement[743,767]
              body: ReturnStatement[747,764]
                argument: CallExpression[754,763]
                  callee: Identifier[754,760] name="triple"
                  arguments: Identifier[761,762] name="v"
          arguments: Identifier[769,774] name="Later"
  body[13]: ClassDeclaration[779,793]
    id: Identifier[785,790] name="Later"
    body: ClassBody[791,793]
  body[14]: ExpressionStatement[794,824]
    expression: CallExpression[794,823]
      callee: MemberExpression[794,805]
        object: Identifier[794,801] name="console"
        property: Identifier[802,805] name="log"
      arguments: MemberExpression[806,822]
        object: CallExpression[806,815]
          callee: Identifier[806,813] name="classes"
        property: Identifier[816,822] name="length"
```

## prints {"mode":"beautify"}: code

```
function triple(x) {
  return [x, 2 * x, 3 * x];
}
function wrapped() {
  for (const item of pass(value)) console.log(item);
  function pass(v) {
    return triple(v);
  }
}
try {
  wrapped();
} catch (error) {
  console.log(error.name);
}
const value = 10;
wrapped();
function logged() {
  return function (v) {
    console.log("first");
    return triple(v);
  }(later);
}
try {
  logged();
} catch (error) {
  console.log(error.name);
}
const later = 2;
console.log(logged().join());
function arrow() {
  return ((v) => triple(v))(last);
}
const last = 3;
console.log(arrow().join());
function classes() {
  return function (v) {
    return triple(v);
  }(Later);
}
class Later {}
console.log(classes().length);
```

## prints {"mode":"minify"}: code

```
function triple(x){return[x,2*x,3*x]}function wrapped(){for(const item of pass(value))console.log(item);function pass(v){return triple(v)}}try{wrapped()}catch(error){console.log(error.name)}const value=10;wrapped();function logged(){return function(v){console.log("first");return triple(v)}(later)}try{logged()}catch(error){console.log(error.name)}const later=2;console.log(logged().join());function arrow(){return(v=>triple(v))(last)}const last=3;console.log(arrow().join());function classes(){return function(v){return triple(v)}(Later)}class Later{}console.log(classes().length);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function triple(x){return[x,2*x,3*x]}function wrapped(){for(let item of triple(value))console.log(item)}try{wrapped()}catch(error){console.log(error.name)}let value=10;wrapped();function logged(){return function(v){return console.log("first"),triple(v)}(later)}try{logged()}catch(error){console.log(error.name)}let later=2;console.log(logged().join());let last=3;console.log(triple(last).join());class Later{}console.log(function(v){return triple(v)}(Later).length);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function triple(x){return[x,2*x,3*x]}function wrapped(){for(let item of triple(value))console.log(item)}try{wrapped()}catch(error){console.log(error.name)}const value=10;wrapped();function logged(){return function(v){return console.log("first"),triple(v)}(later)}try{logged()}catch(error){console.log(error.name)}const later=2;console.log(logged().join());function arrow(){return triple(last)}const last=3;console.log(arrow().join());function classes(){return function(v){return triple(v)}(Later)}class Later{}console.log(classes().length);
```

## prints {"mode":"copy"}: code

```
// A `const` declared later passes into a body that first calls with it.
function triple(x) {
	return [x, 2 * x, 3 * x];
}
function wrapped() {
	for (const item of pass(value)) console.log(item);
	function pass(v) {
		return triple(v);
	}
}
try {
	wrapped();
} catch (error) {
	console.log(error.name);
}
const value = 10;
wrapped();
// Kept: something runs before the parameter is read.
function logged() {
	return (function (v) {
		console.log("first");
		return triple(v);
	})(later);
}
try {
	logged();
} catch (error) {
	console.log(error.name);
}
const later = 2;
console.log(logged().join());
function arrow() {
	return ((v) => triple(v))(last);
}
const last = 3;
console.log(arrow().join());
function classes() {
	return (function (v) {
		return triple(v);
	})(Later);
}
class Later {}
console.log(classes().length);

```
