## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] }[9,10] ;[10,11] function[12,20] name[21,24] ([24,25] name[25,29] )[29,30] {[31,32] try[34,37] {[38,39] name[42,49] .[49,50] name[50,53] ([53,54] name[54,58] ([58,59] )[59,60] )[60,61] ;[61,62] }[64,65] catch[66,71] ([72,73] name[73,78] )[78,79] {[80,81] name[84,91] .[91,92] name[92,95] ([95,96] name[96,101] .[101,102] name[102,106] )[106,107] ;[107,108] }[110,111] }[112,113] name[114,115] .[115,116] name[116,125] =[126,127] function[128,136] ([137,138] )[138,139] {[140,141] return[143,149] ([150,151] function[151,159] ([160,161] )[161,162] {[163,164] var[167,170] name[171,172] =[173,174] {[175,176] name[177,178] }[179,180] .[180,181] name[181,182] ;[182,183] return[186,192] num[193,194] ;[194,195] }[197,198] )[198,199] ([199,200] )[200,201] ;[201,202] }[203,204] ;[204,205] name[206,207] .[207,208] name[208,213] =[214,215] function[216,224] ([225,226] )[226,227] {[228,229] return[231,237] ([238,239] function[239,247] ([248,249] )[249,250] {[251,252] var[255,258] name[259,260] =[261,262] {[263,264] name[265,266] :[266,267] name[268,269] }[270,271] .[271,272] name[272,273] ;[273,274] return[277,283] num[284,285] ;[285,286] }[288,289] )[289,290] ([290,291] )[291,292] ;[292,293] }[294,295] ;[295,296] name[297,298] .[298,299] name[299,304] =[305,306] function[307,315] ([316,317] )[317,318] {[319,320] return[322,328] ([329,330] ([330,331] )[331,332] =>[333,335] {[336,337] var[340,343] name[344,345] =[346,347] {[348,349] name[350,351] }[352,353] .[353,354] name[354,355] ;[355,356] return[359,365] num[366,367] ;[367,368] }[370,371] )[371,372] ([372,373] )[373,374] ;[374,375] }[376,377] ;[377,378] function[379,387] name[388,396] ([396,397] )[397,398] {[399,400] return[402,408] ([409,410] function[410,418] ([419,420] )[420,421] {[422,423] var[426,429] name[430,431] =[432,433] {[434,435] name[436,437] }[438,439] .[439,440] name[440,441] ;[441,442] return[445,451] num[452,453] ;[453,454] }[456,457] )[457,458] ([458,459] )[459,460] ;[460,461] }[462,463] function[464,472] name[473,479] ([479,480] name[480,486] )[486,487] {[488,489] function[491,499] name[500,503] ([503,504] )[504,505] {[506,507] }[507,508] function[510,518] name[519,523] ([523,524] )[524,525] {[526,527] var[530,533] name[534,540] =[541,542] name[543,546] ([546,547] name[547,553] .[553,554] name[554,558] )[558,559] ;[559,560] return[563,569] num[570,571] ;[571,572] }[574,575] return[577,583] name[584,588] ([588,589] )[589,590] ;[590,591] }[592,593] function[594,602] name[603,610] ([610,611] name[611,617] )[617,618] {[619,620] return[622,628] ([629,630] function[630,638] ([639,640] )[640,641] {[642,643] var[646,649] name[650,656] =[657,658] ([659,660] function[660,668] ([669,670] )[670,671] {[672,673] }[673,674] )[674,675] ([675,676] name[676,682] .[682,683] name[683,687] )[687,688] ;[688,689] return[692,698] num[699,700] ;[700,701] }[703,704] )[704,705] ([705,706] )[706,707] ;[707,708] }[709,710] name[711,714] ([714,715] name[715,716] .[716,717] name[717,726] )[726,727] ;[727,728] name[729,732] ([732,733] name[733,734] .[734,735] name[735,740] )[740,741] ;[741,742] name[743,746] ([746,747] name[747,748] .[748,749] name[749,754] )[754,755] ;[755,756] name[757,760] ([760,761] name[761,769] )[769,770] ;[770,771] var[772,775] name[776,783] =[784,785] {[786,787] name[789,792] name[793,797] ([797,798] )[798,799] {[800,801] name[804,811] .[811,812] name[812,815] ([815,816] string[816,822|817,821]="read" )[822,823] ;[823,824] return[827,833] num[834,835] ;[835,836] }[838,839] }[840,841] ;[841,842] name[843,850] .[850,851] name[851,854] ([854,855] name[855,861] ([861,862] name[862,869] )[869,870] ,[870,871] name[872,879] ([879,880] name[880,887] )[887,888] )[888,889] ;[889,890] end=891
```

## parses: tree

```
Program[0,891] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="a"
      init: ObjectExpression[8,10]
  body[1]: FunctionDeclaration[12,113]
    id: Identifier[21,24] name="run"
    params: Identifier[25,29] name="read"
    body: BlockStatement[31,113]
      body: TryStatement[34,111]
        block: BlockStatement[38,65]
          body: ExpressionStatement[42,62]
            expression: CallExpression[42,61]
              callee: MemberExpression[42,53]
                object: Identifier[42,49] name="console"
                property: Identifier[50,53] name="log"
              arguments: CallExpression[54,60]
                callee: Identifier[54,58] name="read"
        handler: CatchClause[66,111]
          param: Identifier[73,78] name="error"
          body: BlockStatement[80,111]
            body: ExpressionStatement[84,108]
              expression: CallExpression[84,107]
                callee: MemberExpression[84,95]
                  object: Identifier[84,91] name="console"
                  property: Identifier[92,95] name="log"
                arguments: MemberExpression[96,106]
                  object: Identifier[96,101] name="error"
                  property: Identifier[102,106] name="name"
  body[2]: ExpressionStatement[114,205]
    expression: AssignmentExpression[114,204] operator="="
      left: MemberExpression[114,125]
        object: Identifier[114,115] name="a"
        property: Identifier[116,125] name="shorthand"
      right: FunctionExpression[128,204]
        body: BlockStatement[140,204]
          body: ReturnStatement[143,202]
            argument: CallExpression[150,201]
              callee: FunctionExpression[151,198]
                body: BlockStatement[163,198]
                  body[0]: VariableDeclaration[167,183] kind="var"
                    declarations: VariableDeclarator[171,182]
                      id: Identifier[171,172] name="z"
                      init: MemberExpression[175,182]
                        object: ObjectExpression[175,180]
                          properties: Property[177,178] shorthand kind="init"
                            key: Identifier[177,178] name="q"
                            value: Identifier[177,178] name="q"
                        property: Identifier[181,182] name="q"
                  body[1]: ReturnStatement[186,195]
                    argument: Literal[193,194] value=0 raw="0"
  body[3]: ExpressionStatement[206,296]
    expression: AssignmentExpression[206,295] operator="="
      left: MemberExpression[206,213]
        object: Identifier[206,207] name="a"
        property: Identifier[208,213] name="keyed"
      right: FunctionExpression[216,295]
        body: BlockStatement[228,295]
          body: ReturnStatement[231,293]
            argument: CallExpression[238,292]
              callee: FunctionExpression[239,289]
                body: BlockStatement[251,289]
                  body[0]: VariableDeclaration[255,274] kind="var"
                    declarations: VariableDeclarator[259,273]
                      id: Identifier[259,260] name="z"
                      init: MemberExpression[263,273]
                        object: ObjectExpression[263,271]
                          properties: Property[265,269] kind="init"
                            key: Identifier[265,266] name="p"
                            value: Identifier[268,269] name="q"
                        property: Identifier[272,273] name="p"
                  body[1]: ReturnStatement[277,286]
                    argument: Literal[284,285] value=1 raw="1"
  body[4]: ExpressionStatement[297,378]
    expression: AssignmentExpression[297,377] operator="="
      left: MemberExpression[297,304]
        object: Identifier[297,298] name="a"
        property: Identifier[299,304] name="arrow"
      right: FunctionExpression[307,377]
        body: BlockStatement[319,377]
          body: ReturnStatement[322,375]
            argument: CallExpression[329,374]
              callee: ArrowFunctionExpression[330,371]
                body: BlockStatement[336,371]
                  body[0]: VariableDeclaration[340,356] kind="var"
                    declarations: VariableDeclarator[344,355]
                      id: Identifier[344,345] name="z"
                      init: MemberExpression[348,355]
                        object: ObjectExpression[348,353]
                          properties: Property[350,351] shorthand kind="init"
                            key: Identifier[350,351] name="q"
                            value: Identifier[350,351] name="q"
                        property: Identifier[354,355] name="q"
                  body[1]: ReturnStatement[359,368]
                    argument: Literal[366,367] value=2 raw="2"
  body[5]: FunctionDeclaration[379,463]
    id: Identifier[388,396] name="declared"
    body: BlockStatement[399,463]
      body: ReturnStatement[402,461]
        argument: CallExpression[409,460]
          callee: FunctionExpression[410,457]
            body: BlockStatement[422,457]
              body[0]: VariableDeclaration[426,442] kind="var"
                declarations: VariableDeclarator[430,441]
                  id: Identifier[430,431] name="z"
                  init: MemberExpression[434,441]
                    object: ObjectExpression[434,439]
                      properties: Property[436,437] shorthand kind="init"
                        key: Identifier[436,437] name="q"
                        value: Identifier[436,437] name="q"
                    property: Identifier[440,441] name="q"
              body[1]: ReturnStatement[445,454]
                argument: Literal[452,453] value=3 raw="3"
  body[6]: FunctionDeclaration[464,593]
    id: Identifier[473,479] name="logged"
    params: Identifier[480,486] name="object"
    body: BlockStatement[488,593]
      body[0]: FunctionDeclaration[491,508]
        id: Identifier[500,503] name="log"
        body: BlockStatement[506,508]
      body[1]: FunctionDeclaration[510,575]
        id: Identifier[519,523] name="read"
        body: BlockStatement[526,575]
          body[0]: VariableDeclaration[530,560] kind="var"
            declarations: VariableDeclarator[534,559]
              id: Identifier[534,540] name="unused"
              init: CallExpression[543,559]
                callee: Identifier[543,546] name="log"
                arguments: MemberExpression[547,558]
                  object: Identifier[547,553] name="object"
                  property: Identifier[554,558] name="read"
          body[1]: ReturnStatement[563,572]
            argument: Literal[570,571] value=4 raw="4"
      body[2]: ReturnStatement[577,591]
        argument: CallExpression[584,590]
          callee: Identifier[584,588] name="read"
  body[7]: FunctionDeclaration[594,710]
    id: Identifier[603,610] name="emptied"
    params: Identifier[611,617] name="object"
    body: BlockStatement[619,710]
      body: ReturnStatement[622,708]
        argument: CallExpression[629,707]
          callee: FunctionExpression[630,704]
            body: BlockStatement[642,704]
              body[0]: VariableDeclaration[646,689] kind="var"
                declarations: VariableDeclarator[650,688]
                  id: Identifier[650,656] name="unused"
                  init: CallExpression[659,688]
                    callee: FunctionExpression[660,674]
                      body: BlockStatement[672,674]
                    arguments: MemberExpression[676,687]
                      object: Identifier[676,682] name="object"
                      property: Identifier[683,687] name="read"
              body[1]: ReturnStatement[692,701]
                argument: Literal[699,700] value=5 raw="5"
  body[8]: ExpressionStatement[711,728]
    expression: CallExpression[711,727]
      callee: Identifier[711,714] name="run"
      arguments: MemberExpression[715,726]
        object: Identifier[715,716] name="a"
        property: Identifier[717,726] name="shorthand"
  body[9]: ExpressionStatement[729,742]
    expression: CallExpression[729,741]
      callee: Identifier[729,732] name="run"
      arguments: MemberExpression[733,740]
        object: Identifier[733,734] name="a"
        property: Identifier[735,740] name="keyed"
  body[10]: ExpressionStatement[743,756]
    expression: CallExpression[743,755]
      callee: Identifier[743,746] name="run"
      arguments: MemberExpression[747,754]
        object: Identifier[747,748] name="a"
        property: Identifier[749,754] name="arrow"
  body[11]: ExpressionStatement[757,771]
    expression: CallExpression[757,770]
      callee: Identifier[757,760] name="run"
      arguments: Identifier[761,769] name="declared"
  body[12]: VariableDeclaration[772,842] kind="var"
    declarations: VariableDeclarator[776,841]
      id: Identifier[776,783] name="counted"
      init: ObjectExpression[786,841]
        properties: Property[789,839] kind="get"
          key: Identifier[793,797] name="read"
          value: FunctionExpression[797,839]
            body: BlockStatement[800,839]
              body[0]: ExpressionStatement[804,824]
                expression: CallExpression[804,823]
                  callee: MemberExpression[804,815]
                    object: Identifier[804,811] name="console"
                    property: Identifier[812,815] name="log"
                  arguments: Literal[816,822] value="read" raw="\"read\""
              body[1]: ReturnStatement[827,836]
                argument: Literal[834,835] value=1 raw="1"
  body[13]: ExpressionStatement[843,890]
    expression: CallExpression[843,889]
      callee: MemberExpression[843,854]
        object: Identifier[843,850] name="console"
        property: Identifier[851,854] name="log"
      arguments[0]: CallExpression[855,870]
        callee: Identifier[855,861] name="logged"
        arguments: Identifier[862,869] name="counted"
      arguments[1]: CallExpression[872,888]
        callee: Identifier[872,879] name="emptied"
        arguments: Identifier[880,887] name="counted"
```

## prints {"mode":"beautify"}: code

```
var a = {};
function run(read) {
  try {
    console.log(read());
  } catch (error) {
    console.log(error.name);
  }
}
a.shorthand = function () {
  return function () {
    var z = { q: q }.q;
    return 0;
  }();
};
a.keyed = function () {
  return function () {
    var z = { p: q }.p;
    return 1;
  }();
};
a.arrow = function () {
  return (
    () => {
      var z = { q: q }.q;
      return 2;
    }
  )();
};
function declared() {
  return function () {
    var z = { q: q }.q;
    return 3;
  }();
}
function logged(object) {
  function log() {}
  function read() {
    var unused = log(object.read);
    return 4;
  }
  return read();
}
function emptied(object) {
  return function () {
    var unused = function () {}(object.read);
    return 5;
  }();
}
run(a.shorthand);
run(a.keyed);
run(a.arrow);
run(declared);
var counted = {
  get read() {
    console.log("read");
    return 1;
  },
};
console.log(logged(counted), emptied(counted));
```

## prints {"mode":"minify"}: code

```
var a={};function run(read){try{console.log(read())}catch(error){console.log(error.name)}}a.shorthand=function(){return function(){var z={q:q}.q;return 0}()};a.keyed=function(){return function(){var z={p:q}.p;return 1}()};a.arrow=function(){return(()=>{var z={q:q}.q;return 2})()};function declared(){return function(){var z={q:q}.q;return 3}()}function logged(object){function log(){}function read(){var unused=log(object.read);return 4}return read()}function emptied(object){return function(){var unused=function(){}(object.read);return 5}()}run(a.shorthand);run(a.keyed);run(a.arrow);run(declared);var counted={get read(){console.log("read");return 1}};console.log(logged(counted),emptied(counted));
```

## prints {"mode":"minify","sourceType":"script","ecma":5,"compress":{},"mangle":false}: code

```
var a={};function run(read){try{console.log(read())}catch(error){console.log(error.name)}}a.shorthand=function(){return q,0},a.keyed=function(){return q,1},a.arrow=function(){return q,2};function declared(){return q,3}function logged(object){return object.read,4}function emptied(object){return object.read,5}run(a.shorthand),run(a.keyed),run(a.arrow),run(declared);var counted={get read(){return console.log("read"),1}};console.log(logged(counted),emptied(counted));
```

## prints {"mode":"minify","sourceType":"script","ecma":2020,"compress":{},"mangle":false}: code

```
var a={};function run(read){try{console.log(read())}catch(error){console.log(error.name)}}a.shorthand=function(){return q,0},a.keyed=function(){return q,1},a.arrow=function(){return q,2};function declared(){return q,3}function logged(object){return object.read,4}function emptied(object){return object.read,5}run(a.shorthand),run(a.keyed),run(a.arrow),run(declared);var counted={get read(){return console.log(`read`),1}};console.log(logged(counted),emptied(counted));
```

## prints {"mode":"copy"}: code

```
var a = {};
function run(read) {
	try {
		console.log(read());
	} catch (error) {
		console.log(error.name);
	}
}
a.shorthand = function () {
	return (function () {
		var z = { q }.q;
		return 0;
	})();
};
a.keyed = function () {
	return (function () {
		var z = { p: q }.p;
		return 1;
	})();
};
a.arrow = function () {
	return (() => {
		var z = { q }.q;
		return 2;
	})();
};
function declared() {
	return (function () {
		var z = { q }.q;
		return 3;
	})();
}
function logged(object) {
	function log() {}
	function read() {
		var unused = log(object.read);
		return 4;
	}
	return read();
}
function emptied(object) {
	return (function () {
		var unused = (function () {})(object.read);
		return 5;
	})();
}
run(a.shorthand);
run(a.keyed);
run(a.arrow);
run(declared);
var counted = {
	get read() {
		console.log("read");
		return 1;
	}
};
console.log(logged(counted), emptied(counted));

```
