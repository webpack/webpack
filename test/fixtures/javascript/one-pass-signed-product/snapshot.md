## tokenizes: tokens

```
comment[0,75|2,75|0,2]// var[76,79] name[80,86] =[87,88] [[89,90] num[90,91] ,[91,92] num[93,94] ,[94,95] +/-[96,97] num[97,98] ,[98,99] name[100,103] ,[103,104] name[105,113] ,[113,114] null[115,119] ,[119,120] name[121,130] ,[130,131] true[132,136] ,[136,137] string[138,140|139,139]="" ,[140,141] string[142,145|143,144]="3" ,[145,146] string[147,152|148,151]="foo" ,[152,153] [[154,155] num[155,156] ][156,157] ][157,158] ;[158,159] name[160,166] .[166,167] name[167,174] ([174,175] function[175,183] ([184,185] name[185,186] )[186,187] {[188,189] name[191,197] .[197,198] name[198,205] ([205,206] function[206,214] ([215,216] name[216,217] )[217,218] {[219,220] name[223,230] .[230,231] name[231,234] ([234,235] +/-[235,236] ([236,237] name[237,238] *[239,240] name[241,242] )[242,243] ,[243,244] +/-[245,246] ([246,247] name[247,248] /[249,250] name[251,252] )[252,253] ,[253,254] +/-[255,256] ([256,257] name[257,258] %[259,260] name[261,262] )[262,263] ,[263,264] +/-[265,266] ([266,267] name[267,268] *[269,270] name[271,272] )[272,273] ,[273,274] +/-[275,276] ([276,277] name[277,278] /[279,280] name[281,282] )[282,283] ,[283,284] +/-[285,286] ([286,287] name[287,288] %[289,290] name[291,292] )[292,293] )[293,294] ;[294,295] name[298,305] .[305,306] name[306,309] ([309,310] num[310,311] +/-[312,313] +/-[314,315] ([315,316] name[316,317] *[318,319] name[320,321] )[321,322] ,[322,323] string[324,327|325,326]="s" +/-[328,329] +/-[330,331] ([331,332] name[332,333] /[334,335] name[336,337] )[337,338] ,[338,339] +/-[340,341] ([341,342] name[342,343] %[344,345] name[346,347] )[347,348] </>/<=/>=[349,350] num[351,352] )[352,353] ;[353,354] }[356,357] )[357,358] ;[358,359] }[360,361] )[361,362] ;[362,363] var[364,367] name[368,371] =[372,373] [[374,375] ][375,376] ;[376,377] var[378,381] name[382,389] =[390,391] {[392,393] name[395,402] :[402,403] function[404,412] ([413,414] )[414,415] {[416,417] name[420,423] .[423,424] name[424,428] ([428,429] string[429,435|430,434]="left" )[435,436] ;[436,437] return[440,446] num[447,448] ;[448,449] }[451,452] }[453,454] ;[454,455] function[456,464] name[465,469] ([469,470] )[470,471] {[472,473] name[475,478] .[478,479] name[479,483] ([483,484] string[484,491|485,490]="right" )[491,492] ;[492,493] return[495,501] num[502,503] ;[503,504] }[505,506] comment[507,574|509,574|507,509]// name[575,582] .[582,583] name[583,586] ([586,587] +/-[587,588] ([588,589] name[589,596] *[597,598] name[599,603] ([603,604] )[604,605] )[605,606] ,[606,607] name[608,611] .[611,612] name[612,616] ([616,617] )[617,618] )[618,619] ;[619,620] name[621,624] =[625,626] [[627,628] ][628,629] ;[629,630] name[631,638] .[638,639] name[639,642] ([642,643] +/-[643,644] ([644,645] num[645,646] *[647,648] name[649,653] ([653,654] )[654,655] )[655,656] ,[656,657] name[658,661] .[661,662] name[662,666] ([666,667] )[667,668] )[668,669] ;[669,670] function[671,679] name[680,684] ([684,685] name[685,686] ,[686,687] name[688,689] )[689,690] {[691,692] var[694,697] name[698,699] =[700,701] num[702,703] ;[703,704] comment[706,763|708,763|706,708]// name[765,772] .[772,773] name[773,776] ([776,777] +/-[777,778] ([778,779] +/-[779,780] name[780,781] *[782,783] name[784,785] )[785,786] ,[786,787] +/-[788,789] ([789,790] +/-[790,791] name[791,792] *[793,794] name[795,796] )[796,797] ,[797,798] +/-[799,800] ([800,801] name[801,802] **[803,805] num[806,807] *[808,809] name[810,811] )[811,812] ,[812,813] name[814,815] **[816,818] +/-[819,820] ([820,821] name[821,822] *[823,824] name[825,826] )[826,827] )[827,828] ;[828,829] name[831,838] .[838,839] name[839,842] ([842,843] !/~[843,844] +/-[844,845] ([845,846] name[846,847] *[848,849] name[850,851] )[851,852] ,[852,853] name[854,855] *[856,857] +/-[858,859] ([859,860] name[860,861] *[862,863] name[864,865] )[865,866] ,[866,867] +/-[868,869] ([869,870] name[870,871] *[872,873] name[874,875] )[875,876] *[877,878] name[879,880] ,[880,881] typeof[882,888] +/-[889,890] ([890,891] name[891,892] *[893,894] name[895,896] )[896,897] )[897,898] ;[898,899] return[901,907] +/-[908,909] ([909,910] name[910,911] *[912,913] name[914,915] )[915,916] ;[916,917] }[918,919] name[920,927] .[927,928] name[928,931] ([931,932] name[932,936] ([936,937] num[937,938] ,[938,939] num[940,941] )[941,942] ,[942,943] name[944,948] ([948,949] string[949,952|950,951]="4" ,[952,953] string[954,957|955,956]="5" )[957,958] )[958,959] ;[959,960] end=961
```

## parses: tree

```
Program[0,961] sourceType="module"
  body[0]: VariableDeclaration[76,159] kind="var"
    declarations: VariableDeclarator[80,158]
      id: Identifier[80,86] name="values"
      init: ArrayExpression[89,158]
        elements[0]: Literal[90,91] value=0 raw="0"
        elements[1]: Literal[93,94] value=1 raw="1"
        elements[2]: UnaryExpression[96,98] prefix operator="-"
          argument: Literal[97,98] value=0 raw="0"
        elements[3]: Identifier[100,103] name="NaN"
        elements[4]: Identifier[105,113] name="Infinity"
        elements[5]: Literal[115,119] raw="null"
        elements[6]: Identifier[121,130] name="undefined"
        elements[7]: Literal[132,136] value=true raw="true"
        elements[8]: Literal[138,140] raw="\"\""
        elements[9]: Literal[142,145] value="3" raw="\"3\""
        elements[10]: Literal[147,152] value="foo" raw="\"foo\""
        elements[11]: ArrayExpression[154,157]
          elements: Literal[155,156] value=2 raw="2"
  body[1]: ExpressionStatement[160,363]
    expression: CallExpression[160,362]
      callee: MemberExpression[160,174]
        object: Identifier[160,166] name="values"
        property: Identifier[167,174] name="forEach"
      arguments: FunctionExpression[175,361]
        params: Identifier[185,186] name="a"
        body: BlockStatement[188,361]
          body: ExpressionStatement[191,359]
            expression: CallExpression[191,358]
              callee: MemberExpression[191,205]
                object: Identifier[191,197] name="values"
                property: Identifier[198,205] name="forEach"
              arguments: FunctionExpression[206,357]
                params: Identifier[216,217] name="b"
                body: BlockStatement[219,357]
                  body[0]: ExpressionStatement[223,295]
                    expression: CallExpression[223,294]
                      callee: MemberExpression[223,234]
                        object: Identifier[223,230] name="console"
                        property: Identifier[231,234] name="log"
                      arguments[0]: UnaryExpression[235,243] prefix operator="+"
                        argument: BinaryExpression[237,242] operator="*"
                          left: Identifier[237,238] name="a"
                          right: Identifier[241,242] name="b"
                      arguments[1]: UnaryExpression[245,253] prefix operator="+"
                        argument: BinaryExpression[247,252] operator="/"
                          left: Identifier[247,248] name="a"
                          right: Identifier[251,252] name="b"
                      arguments[2]: UnaryExpression[255,263] prefix operator="+"
                        argument: BinaryExpression[257,262] operator="%"
                          left: Identifier[257,258] name="a"
                          right: Identifier[261,262] name="b"
                      arguments[3]: UnaryExpression[265,273] prefix operator="-"
                        argument: BinaryExpression[267,272] operator="*"
                          left: Identifier[267,268] name="a"
                          right: Identifier[271,272] name="b"
                      arguments[4]: UnaryExpression[275,283] prefix operator="-"
                        argument: BinaryExpression[277,282] operator="/"
                          left: Identifier[277,278] name="a"
                          right: Identifier[281,282] name="b"
                      arguments[5]: UnaryExpression[285,293] prefix operator="-"
                        argument: BinaryExpression[287,292] operator="%"
                          left: Identifier[287,288] name="a"
                          right: Identifier[291,292] name="b"
                  body[1]: ExpressionStatement[298,354]
                    expression: CallExpression[298,353]
                      callee: MemberExpression[298,309]
                        object: Identifier[298,305] name="console"
                        property: Identifier[306,309] name="log"
                      arguments[0]: BinaryExpression[310,322] operator="+"
                        left: Literal[310,311] value=1 raw="1"
                        right: UnaryExpression[314,322] prefix operator="-"
                          argument: BinaryExpression[316,321] operator="*"
                            left: Identifier[316,317] name="a"
                            right: Identifier[320,321] name="b"
                      arguments[1]: BinaryExpression[324,338] operator="+"
                        left: Literal[324,327] value="s" raw="\"s\""
                        right: UnaryExpression[330,338] prefix operator="-"
                          argument: BinaryExpression[332,337] operator="/"
                            left: Identifier[332,333] name="a"
                            right: Identifier[336,337] name="b"
                      arguments[2]: BinaryExpression[340,352] operator="<"
                        left: UnaryExpression[340,348] prefix operator="-"
                          argument: BinaryExpression[342,347] operator="%"
                            left: Identifier[342,343] name="a"
                            right: Identifier[346,347] name="b"
                        right: Literal[351,352] value=1 raw="1"
  body[2]: VariableDeclaration[364,377] kind="var"
    declarations: VariableDeclarator[368,376]
      id: Identifier[368,371] name="log"
      init: ArrayExpression[374,376]
  body[3]: VariableDeclaration[378,455] kind="var"
    declarations: VariableDeclarator[382,454]
      id: Identifier[382,389] name="counted"
      init: ObjectExpression[392,454]
        properties: Property[395,452] kind="init"
          key: Identifier[395,402] name="valueOf"
          value: FunctionExpression[404,452]
            body: BlockStatement[416,452]
              body[0]: ExpressionStatement[420,437]
                expression: CallExpression[420,436]
                  callee: MemberExpression[420,428]
                    object: Identifier[420,423] name="log"
                    property: Identifier[424,428] name="push"
                  arguments: Literal[429,435] value="left" raw="\"left\""
              body[1]: ReturnStatement[440,449]
                argument: Literal[447,448] value=3 raw="3"
  body[4]: FunctionDeclaration[456,506]
    id: Identifier[465,469] name="read"
    body: BlockStatement[472,506]
      body[0]: ExpressionStatement[475,493]
        expression: CallExpression[475,492]
          callee: MemberExpression[475,483]
            object: Identifier[475,478] name="log"
            property: Identifier[479,483] name="push"
          arguments: Literal[484,491] value="right" raw="\"right\""
      body[1]: ReturnStatement[495,504]
        argument: Literal[502,503] value=2 raw="2"
  body[5]: ExpressionStatement[575,620]
    expression: CallExpression[575,619]
      callee: MemberExpression[575,586]
        object: Identifier[575,582] name="console"
        property: Identifier[583,586] name="log"
      arguments[0]: UnaryExpression[587,606] prefix operator="-"
        argument: BinaryExpression[589,605] operator="*"
          left: Identifier[589,596] name="counted"
          right: CallExpression[599,605]
            callee: Identifier[599,603] name="read"
      arguments[1]: CallExpression[608,618]
        callee: MemberExpression[608,616]
          object: Identifier[608,611] name="log"
          property: Identifier[612,616] name="join"
  body[6]: ExpressionStatement[621,630]
    expression: AssignmentExpression[621,629] operator="="
      left: Identifier[621,624] name="log"
      right: ArrayExpression[627,629]
  body[7]: ExpressionStatement[631,670]
    expression: CallExpression[631,669]
      callee: MemberExpression[631,642]
        object: Identifier[631,638] name="console"
        property: Identifier[639,642] name="log"
      arguments[0]: UnaryExpression[643,656] prefix operator="-"
        argument: BinaryExpression[645,655] operator="*"
          left: Literal[645,646] value=2 raw="2"
          right: CallExpression[649,655]
            callee: Identifier[649,653] name="read"
      arguments[1]: CallExpression[658,668]
        callee: MemberExpression[658,666]
          object: Identifier[658,661] name="log"
          property: Identifier[662,666] name="join"
  body[8]: FunctionDeclaration[671,919]
    id: Identifier[680,684] name="kept"
    params[0]: Identifier[685,686] name="a"
    params[1]: Identifier[688,689] name="b"
    body: BlockStatement[691,919]
      body[0]: VariableDeclaration[694,704] kind="var"
        declarations: VariableDeclarator[698,703]
          id: Identifier[698,699] name="c"
          init: Literal[702,703] value=3 raw="3"
      body[1]: ExpressionStatement[765,829]
        expression: CallExpression[765,828]
          callee: MemberExpression[765,776]
            object: Identifier[765,772] name="console"
            property: Identifier[773,776] name="log"
          arguments[0]: UnaryExpression[777,786] prefix operator="-"
            argument: BinaryExpression[779,785] operator="*"
              left: UnaryExpression[779,781] prefix operator="-"
                argument: Identifier[780,781] name="a"
              right: Identifier[784,785] name="b"
          arguments[1]: UnaryExpression[788,797] prefix operator="+"
            argument: BinaryExpression[790,796] operator="*"
              left: UnaryExpression[790,792] prefix operator="+"
                argument: Identifier[791,792] name="a"
              right: Identifier[795,796] name="b"
          arguments[2]: UnaryExpression[799,812] prefix operator="-"
            argument: BinaryExpression[801,811] operator="*"
              left: BinaryExpression[801,807] operator="**"
                left: Identifier[801,802] name="a"
                right: Literal[806,807] value=2 raw="2"
              right: Identifier[810,811] name="b"
          arguments[3]: BinaryExpression[814,827] operator="**"
            left: Identifier[814,815] name="c"
            right: UnaryExpression[819,827] prefix operator="-"
              argument: BinaryExpression[821,826] operator="*"
                left: Identifier[821,822] name="a"
                right: Identifier[825,826] name="b"
      body[2]: ExpressionStatement[831,899]
        expression: CallExpression[831,898]
          callee: MemberExpression[831,842]
            object: Identifier[831,838] name="console"
            property: Identifier[839,842] name="log"
          arguments[0]: UnaryExpression[843,852] prefix operator="!"
            argument: UnaryExpression[844,852] prefix operator="-"
              argument: BinaryExpression[846,851] operator="*"
                left: Identifier[846,847] name="a"
                right: Identifier[850,851] name="b"
          arguments[1]: BinaryExpression[854,866] operator="*"
            left: Identifier[854,855] name="c"
            right: UnaryExpression[858,866] prefix operator="-"
              argument: BinaryExpression[860,865] operator="*"
                left: Identifier[860,861] name="a"
                right: Identifier[864,865] name="b"
          arguments[2]: BinaryExpression[868,880] operator="*"
            left: UnaryExpression[868,876] prefix operator="-"
              argument: BinaryExpression[870,875] operator="*"
                left: Identifier[870,871] name="a"
                right: Identifier[874,875] name="b"
            right: Identifier[879,880] name="b"
          arguments[3]: UnaryExpression[882,897] prefix operator="typeof"
            argument: UnaryExpression[889,897] prefix operator="-"
              argument: BinaryExpression[891,896] operator="*"
                left: Identifier[891,892] name="a"
                right: Identifier[895,896] name="b"
      body[3]: ReturnStatement[901,917]
        argument: UnaryExpression[908,916] prefix operator="-"
          argument: BinaryExpression[910,915] operator="*"
            left: Identifier[910,911] name="a"
            right: Identifier[914,915] name="b"
  body[9]: ExpressionStatement[920,960]
    expression: CallExpression[920,959]
      callee: MemberExpression[920,931]
        object: Identifier[920,927] name="console"
        property: Identifier[928,931] name="log"
      arguments[0]: CallExpression[932,942]
        callee: Identifier[932,936] name="kept"
        arguments[0]: Literal[937,938] value=2 raw="2"
        arguments[1]: Literal[940,941] value=3 raw="3"
      arguments[1]: CallExpression[944,958]
        callee: Identifier[944,948] name="kept"
        arguments[0]: Literal[949,952] value="4" raw="\"4\""
        arguments[1]: Literal[954,957] value="5" raw="\"5\""
```

## prints {"mode":"beautify"}: code

```
var values =
  [0, 1, -0, NaN, Infinity, null, undefined, true, "", "3", "foo", [2]];
values.forEach(
  function(a) {
    values.forEach(
      function(b) {
        console.log(+(a * b), +(a / b), +(a % b), -(a * b), -(a / b), -(a % b));
        console.log(1 + -(a * b), "s" + -(a / b), -(a % b) < 1);
      }
    );
  }
);
var log = [];
var counted =
  {
    valueOf: function() {
      log.push("left");
      return 3;
    }
  };
function read() {
  log.push("right");
  return 2;
}
console.log(-(counted * read()), log.join());
log = [];
console.log(-(2 * read()), log.join());
function kept(a, b) {
  var c = 3;
  console.log(-(-a * b), +(+a * b), -(a ** 2 * b), c ** -(a * b));
  console.log(!-(a * b), c * -(a * b), -(a * b) * b, typeof -(a * b));
  return -(a * b);
}
console.log(kept(2, 3), kept("4", "5"));
```

## prints {"mode":"minify"}: code

```
var values=[0,1,-0,NaN,Infinity,null,undefined,true,"","3","foo",[2]];values.forEach(function(a){values.forEach(function(b){console.log(+(a*b),+(a/b),+(a%b),-(a*b),-(a/b),-(a%b));console.log(1+-(a*b),"s"+-(a/b),-(a%b)<1)})});var log=[];var counted={valueOf:function(){log.push("left");return 3}};function read(){log.push("right");return 2}console.log(-(counted*read()),log.join());log=[];console.log(-(2*read()),log.join());function kept(a,b){var c=3;console.log(-(-a*b),+(+a*b),-(a**2*b),c**-(a*b));console.log(!-(a*b),c*-(a*b),-(a*b)*b,typeof-(a*b));return-(a*b)}console.log(kept(2,3),kept("4","5"));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var values=[0,1,-0,NaN,1/0,null,void 0,!0,"","3","foo",[2]];values.forEach(function(a){values.forEach(function(b){console.log(+(a*b),+(a/b),+(a%b),-a*b,-a/b,-a%b),console.log(1+-a*b,"s"+-a/b,-a%b<1)})});var log=[];function read(){return log.push("right"),2}console.log(-({valueOf:function(){return log.push("left"),3}}*read()),log.join()),log=[],console.log(-2*read(),log.join());function kept(a,b){console.log(-(-a*b),+(+a*b),-(a**2*b),3**-(a*b)),console.log(!-(a*b),3*-(a*b),-(a*b)*b,typeof-(a*b));return-(a*b)}console.log(kept(2,3),kept("4","5"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var values=[0,1,-0,NaN,1/0,null,void 0,!0,"","3","foo",[2]];values.forEach(function(a){values.forEach(function(b){console.log(+(a*b),+(a/b),+(a%b),-a*b,-a/b,-a%b),console.log(1+-a*b,"s"+-a/b,-a%b<1)})});var log=[],counted={valueOf:function(){return log.push("left"),3}};function read(){return log.push("right"),2}console.log(-(counted*read()),log.join()),log=[],console.log(-2*read(),log.join());function kept(a,b){console.log(-(-a*b),+(+a*b),-(a**2*b),3**-(a*b)),console.log(!-(a*b),3*-(a*b),-(a*b)*b,typeof-(a*b));return-(a*b)}console.log(kept(2,3),kept("4","5"));
```

## prints {"mode":"copy"}: code

```
// A sign before a product, quotient or remainder goes to its left operand.
var values = [0, 1, -0, NaN, Infinity, null, undefined, true, "", "3", "foo", [2]];
values.forEach(function (a) {
	values.forEach(function (b) {
		console.log(+(a * b), +(a / b), +(a % b), -(a * b), -(a / b), -(a % b));
		console.log(1 + -(a * b), "s" + -(a / b), -(a % b) < 1);
	});
});
var log = [];
var counted = {
	valueOf: function () {
		log.push("left");
		return 3;
	}
};
function read() {
	log.push("right");
	return 2;
}
// The right side runs code, so the left operand converts after it.
console.log(-(counted * read()), log.join());
log = [];
console.log(-(2 * read()), log.join());
function kept(a, b) {
	var c = 3;
	// Each of these binds otherwise without the parentheses.
	console.log(-(-a * b), +(+a * b), -(a ** 2 * b), c ** -(a * b));
	console.log(!-(a * b), c * -(a * b), -(a * b) * b, typeof -(a * b));
	return -(a * b);
}
console.log(kept(2, 3), kept("4", "5"));

```
