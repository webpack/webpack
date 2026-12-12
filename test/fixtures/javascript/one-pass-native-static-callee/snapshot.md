## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,17] )[17,18] {[19,20] var[22,25] name[26,27] =[28,29] name[30,34] .[34,35] name[35,38] ([38,39] name[39,40] )[40,41] ;[41,42] return[44,50] name[51,55] .[55,56] name[56,59] ([59,60] name[60,61] ,[61,62] num[63,64] )[64,65] ;[65,66] }[67,68] function[69,77] name[78,84] ([84,85] name[85,86] ,[86,87] name[88,89] )[89,90] {[91,92] var[94,97] name[98,99] =[100,101] name[102,103] ([103,104] name[104,105] )[105,106] ;[106,107] return[109,115] name[116,120] .[120,121] name[121,124] ([124,125] name[125,126] ,[126,127] num[128,129] )[129,130] ;[130,131] }[132,133] function[134,142] name[143,147] ([147,148] name[148,149] ,[149,150] name[151,152] )[152,153] {[154,155] var[157,160] name[161,162] =[163,164] name[165,166] ([166,167] name[167,168] )[168,169] ;[169,170] return[172,178] name[179,185] .[185,186] name[186,198] ([198,199] name[199,200] )[200,201] ;[201,202] }[203,204] function[205,213] name[214,222] ([222,223] name[223,224] ,[224,225] name[226,227] )[227,228] {[229,230] var[232,235] name[236,240] =[241,242] {[243,244] name[247,250] :[250,251] function[252,260] ([261,262] )[262,263] {[264,265] return[269,275] string[276,283|277,282]="local" ;[283,284] }[287,288] }[290,291] ;[291,292] var[294,297] name[298,299] =[300,301] name[302,303] ([303,304] name[304,305] )[305,306] ;[306,307] return[309,315] name[316,320] .[320,321] name[321,324] ([324,325] name[325,326] ,[326,327] num[328,329] )[329,330] ;[330,331] }[332,333] function[334,342] name[343,350] ([350,351] name[351,352] ,[352,353] name[354,355] )[355,356] {[357,358] var[360,363] name[364,365] =[366,367] name[368,369] ([369,370] name[370,371] )[371,372] ;[372,373] return[375,381] name[382,386] .[386,387] name[387,394] ?[395,396] name[397,401] .[401,402] name[402,409] ([409,410] name[410,411] )[411,412] :[413,414] name[415,416] ;[416,417] }[418,419] function[420,428] name[429,437] ([437,438] name[438,439] )[439,440] {[441,442] var[444,447] name[448,449] =[450,451] name[452,456] .[456,457] name[457,460] ([460,461] name[461,462] )[462,463] ;[463,464] return[466,472] name[473,477] .[477,478] name[478,483] ([483,484] name[484,485] )[485,486] ;[486,487] }[488,489] var[490,493] name[494,499] =[500,501] function[502,510] ([511,512] name[512,513] )[513,514] {[515,516] return[518,524] name[525,526] *[527,528] num[529,530] ;[530,531] }[532,533] ;[533,534] name[535,542] .[542,543] name[543,546] ([546,547] name[547,553] ([553,554] +/-[554,555] num[555,556] )[556,557] ,[557,558] name[559,565] ([565,566] num[566,567] ,[567,568] name[569,574] )[574,575] ,[575,576] name[577,581] ([581,582] num[582,584] ,[584,585] name[586,591] )[591,592] ,[592,593] name[594,602] ([602,603] num[603,604] ,[604,605] name[606,611] )[611,612] )[612,613] ;[613,614] name[615,622] .[622,623] name[623,626] ([626,627] name[627,634] ([634,635] num[635,636] ,[636,637] name[638,643] )[643,644] )[644,645] ;[645,646] name[647,654] .[654,655] name[655,658] ([658,659] name[661,669] ([669,670] {[670,671] name[674,681] :[681,682] function[683,691] ([692,693] )[693,694] {[695,696] name[700,704] .[704,705] name[705,710] =[711,712] function[713,721] ([722,723] )[723,724] {[725,726] return[731,737] string[738,748|739,747]="replaced" ;[748,749] }[753,754] ;[754,755] return[759,765] num[766,767] ;[767,768] }[771,772] }[774,775] )[775,776] )[777,778] ;[778,779] end=780
```

## parses: tree

```
Program[0,780] sourceType="module"
  body[0]: FunctionDeclaration[0,68]
    id: Identifier[9,15] name="square"
    params: Identifier[16,17] name="a"
    body: BlockStatement[19,68]
      body[0]: VariableDeclaration[22,42] kind="var"
        declarations: VariableDeclarator[26,41]
          id: Identifier[26,27] name="b"
          init: CallExpression[30,41]
            callee: MemberExpression[30,38]
              object: Identifier[30,34] name="Math"
              property: Identifier[35,38] name="abs"
            arguments: Identifier[39,40] name="a"
      body[1]: ReturnStatement[44,66]
        argument: CallExpression[51,65]
          callee: MemberExpression[51,59]
            object: Identifier[51,55] name="Math"
            property: Identifier[56,59] name="pow"
          arguments[0]: Identifier[60,61] name="b"
          arguments[1]: Literal[63,64] value=2 raw="2"
  body[1]: FunctionDeclaration[69,133]
    id: Identifier[78,84] name="larger"
    params[0]: Identifier[85,86] name="a"
    params[1]: Identifier[88,89] name="g"
    body: BlockStatement[91,133]
      body[0]: VariableDeclaration[94,107] kind="var"
        declarations: VariableDeclarator[98,106]
          id: Identifier[98,99] name="b"
          init: CallExpression[102,106]
            callee: Identifier[102,103] name="g"
            arguments: Identifier[104,105] name="a"
      body[1]: ReturnStatement[109,131]
        argument: CallExpression[116,130]
          callee: MemberExpression[116,124]
            object: Identifier[116,120] name="Math"
            property: Identifier[121,124] name="max"
          arguments[0]: Identifier[125,126] name="b"
          arguments[1]: Literal[128,129] value=2 raw="2"
  body[2]: FunctionDeclaration[134,204]
    id: Identifier[143,147] name="code"
    params[0]: Identifier[148,149] name="a"
    params[1]: Identifier[151,152] name="g"
    body: BlockStatement[154,204]
      body[0]: VariableDeclaration[157,170] kind="var"
        declarations: VariableDeclarator[161,169]
          id: Identifier[161,162] name="b"
          init: CallExpression[165,169]
            callee: Identifier[165,166] name="g"
            arguments: Identifier[167,168] name="a"
      body[1]: ReturnStatement[172,202]
        argument: CallExpression[179,201]
          callee: MemberExpression[179,198]
            object: Identifier[179,185] name="String"
            property: Identifier[186,198] name="fromCharCode"
          arguments: Identifier[199,200] name="b"
  body[3]: FunctionDeclaration[205,333]
    id: Identifier[214,222] name="shadowed"
    params[0]: Identifier[223,224] name="a"
    params[1]: Identifier[226,227] name="g"
    body: BlockStatement[229,333]
      body[0]: VariableDeclaration[232,292] kind="var"
        declarations: VariableDeclarator[236,291]
          id: Identifier[236,240] name="Math"
          init: ObjectExpression[243,291]
            properties: Property[247,288] kind="init"
              key: Identifier[247,250] name="max"
              value: FunctionExpression[252,288]
                body: BlockStatement[264,288]
                  body: ReturnStatement[269,284]
                    argument: Literal[276,283] value="local" raw="\"local\""
      body[1]: VariableDeclaration[294,307] kind="var"
        declarations: VariableDeclarator[298,306]
          id: Identifier[298,299] name="b"
          init: CallExpression[302,306]
            callee: Identifier[302,303] name="g"
            arguments: Identifier[304,305] name="a"
      body[2]: ReturnStatement[309,331]
        argument: CallExpression[316,330]
          callee: MemberExpression[316,324]
            object: Identifier[316,320] name="Math"
            property: Identifier[321,324] name="max"
          arguments[0]: Identifier[325,326] name="b"
          arguments[1]: Literal[328,329] value=2 raw="2"
  body[4]: FunctionDeclaration[334,419]
    id: Identifier[343,350] name="unknown"
    params[0]: Identifier[351,352] name="a"
    params[1]: Identifier[354,355] name="g"
    body: BlockStatement[357,419]
      body[0]: VariableDeclaration[360,373] kind="var"
        declarations: VariableDeclarator[364,372]
          id: Identifier[364,365] name="b"
          init: CallExpression[368,372]
            callee: Identifier[368,369] name="g"
            arguments: Identifier[370,371] name="a"
      body[1]: ReturnStatement[375,417]
        argument: ConditionalExpression[382,416]
          test: MemberExpression[382,394]
            object: Identifier[382,386] name="Math"
            property: Identifier[387,394] name="unknown"
          consequent: CallExpression[397,412]
            callee: MemberExpression[397,409]
              object: Identifier[397,401] name="Math"
              property: Identifier[402,409] name="unknown"
            arguments: Identifier[410,411] name="b"
          alternate: Identifier[415,416] name="b"
  body[5]: FunctionDeclaration[420,489]
    id: Identifier[429,437] name="replaced"
    params: Identifier[438,439] name="a"
    body: BlockStatement[441,489]
      body[0]: VariableDeclaration[444,464] kind="var"
        declarations: VariableDeclarator[448,463]
          id: Identifier[448,449] name="b"
          init: CallExpression[452,463]
            callee: MemberExpression[452,460]
              object: Identifier[452,456] name="Math"
              property: Identifier[457,460] name="abs"
            arguments: Identifier[461,462] name="a"
      body[1]: ReturnStatement[466,487]
        argument: CallExpression[473,486]
          callee: MemberExpression[473,483]
            object: Identifier[473,477] name="Math"
            property: Identifier[478,483] name="round"
          arguments: Identifier[484,485] name="b"
  body[6]: VariableDeclaration[490,534] kind="var"
    declarations: VariableDeclarator[494,533]
      id: Identifier[494,499] name="twice"
      init: FunctionExpression[502,533]
        params: Identifier[512,513] name="v"
        body: BlockStatement[515,533]
          body: ReturnStatement[518,531]
            argument: BinaryExpression[525,530] operator="*"
              left: Identifier[525,526] name="v"
              right: Literal[529,530] value=2 raw="2"
  body[7]: ExpressionStatement[535,614]
    expression: CallExpression[535,613]
      callee: MemberExpression[535,546]
        object: Identifier[535,542] name="console"
        property: Identifier[543,546] name="log"
      arguments[0]: CallExpression[547,557]
        callee: Identifier[547,553] name="square"
        arguments: UnaryExpression[554,556] prefix operator="-"
          argument: Literal[555,556] value=3 raw="3"
      arguments[1]: CallExpression[559,575]
        callee: Identifier[559,565] name="larger"
        arguments[0]: Literal[566,567] value=5 raw="5"
        arguments[1]: Identifier[569,574] name="twice"
      arguments[2]: CallExpression[577,592]
        callee: Identifier[577,581] name="code"
        arguments[0]: Literal[582,584] value=33 raw="33"
        arguments[1]: Identifier[586,591] name="twice"
      arguments[3]: CallExpression[594,612]
        callee: Identifier[594,602] name="shadowed"
        arguments[0]: Literal[603,604] value=1 raw="1"
        arguments[1]: Identifier[606,611] name="twice"
  body[8]: ExpressionStatement[615,646]
    expression: CallExpression[615,645]
      callee: MemberExpression[615,626]
        object: Identifier[615,622] name="console"
        property: Identifier[623,626] name="log"
      arguments: CallExpression[627,644]
        callee: Identifier[627,634] name="unknown"
        arguments[0]: Literal[635,636] value=4 raw="4"
        arguments[1]: Identifier[638,643] name="twice"
  body[9]: ExpressionStatement[647,779]
    expression: CallExpression[647,778]
      callee: MemberExpression[647,658]
        object: Identifier[647,654] name="console"
        property: Identifier[655,658] name="log"
      arguments: CallExpression[661,776]
        callee: Identifier[661,669] name="replaced"
        arguments: ObjectExpression[670,775]
          properties: Property[674,772] kind="init"
            key: Identifier[674,681] name="valueOf"
            value: FunctionExpression[683,772]
              body: BlockStatement[695,772]
                body[0]: ExpressionStatement[700,755]
                  expression: AssignmentExpression[700,754] operator="="
                    left: MemberExpression[700,710]
                      object: Identifier[700,704] name="Math"
                      property: Identifier[705,710] name="round"
                    right: FunctionExpression[713,754]
                      body: BlockStatement[725,754]
                        body: ReturnStatement[731,749]
                          argument: Literal[738,748] value="replaced" raw="\"replaced\""
                body[1]: ReturnStatement[759,768]
                  argument: Literal[766,767] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function square(a) {
  var b = Math.abs(a);
  return Math.pow(b, 2);
}
function larger(a, g) {
  var b = g(a);
  return Math.max(b, 2);
}
function code(a, g) {
  var b = g(a);
  return String.fromCharCode(b);
}
function shadowed(a, g) {
  var Math =
    {
      max: function() {
        return "local";
      }
    };
  var b = g(a);
  return Math.max(b, 2);
}
function unknown(a, g) {
  var b = g(a);
  return Math.unknown ? Math.unknown(b) : b;
}
function replaced(a) {
  var b = Math.abs(a);
  return Math.round(b);
}
var twice =
  function(v) {
    return v * 2;
  };
console.log(square(-3), larger(5, twice), code(33, twice), shadowed(1, twice));
console.log(unknown(4, twice));
console.log(
  replaced(
    {
      valueOf: function() {
        Math.round =
          function() {
            return "replaced";
          };
        return 2;
      }
    }
  )
);
```

## prints {"mode":"minify"}: code

```
function square(a){var b=Math.abs(a);return Math.pow(b,2)}function larger(a,g){var b=g(a);return Math.max(b,2)}function code(a,g){var b=g(a);return String.fromCharCode(b)}function shadowed(a,g){var Math={max:function(){return"local"}};var b=g(a);return Math.max(b,2)}function unknown(a,g){var b=g(a);return Math.unknown?Math.unknown(b):b}function replaced(a){var b=Math.abs(a);return Math.round(b)}var twice=function(v){return v*2};console.log(square(-3),larger(5,twice),code(33,twice),shadowed(1,twice));console.log(unknown(4,twice));console.log(replaced({valueOf:function(){Math.round=function(){return"replaced"};return 2}}));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var twice=function(v){return v*2};console.log(function(a){return Math.pow(Math.abs(a),2)}(-3),Math.max(twice(5),2),String.fromCharCode(twice(33)),function(g){var b=g(1);return"local"}(twice)),console.log(function(g){var b=g(4);return Math.unknown?Math.unknown(b):b}(twice)),console.log(function(){var b=Math.abs({valueOf:function(){return Math.round=function(){return"replaced"},2}});return Math.round(b)}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function square(a){return Math.pow(Math.abs(a),2)}function larger(a,g){return Math.max(g(a),2)}function code(a,g){return String.fromCharCode(g(a))}function shadowed(a,g){var b=g(a);return"local"}function unknown(a,g){var b=g(a);return Math.unknown?Math.unknown(b):b}function replaced(a){var b=Math.abs(a);return Math.round(b)}var twice=function(v){return v*2};console.log(square(-3),larger(5,twice),code(33,twice),shadowed(1,twice)),console.log(unknown(4,twice)),console.log(replaced({valueOf:function(){return Math.round=function(){return"replaced"},2}}));
```

## prints {"mode":"minify","compress":{"pristineGlobals":false},"mangle":false}: code

```
function square(a){var b=Math.abs(a);return Math.pow(b,2)}function larger(a,g){var b=g(a);return Math.max(b,2)}function code(a,g){var b=g(a);return String.fromCharCode(b)}function shadowed(a,g){var b=g(a);return"local"}function unknown(a,g){var b=g(a);return Math.unknown?Math.unknown(b):b}function replaced(a){var b=Math.abs(a);return Math.round(b)}var twice=function(v){return v*2};console.log(square(-3),larger(5,twice),code(33,twice),shadowed(1,twice)),console.log(unknown(4,twice)),console.log(replaced({valueOf:function(){return Math.round=function(){return"replaced"},2}}));
```

## prints {"mode":"copy"}: code

```
function square(a) {
	var b = Math.abs(a);
	return Math.pow(b, 2);
}
function larger(a, g) {
	var b = g(a);
	return Math.max(b, 2);
}
function code(a, g) {
	var b = g(a);
	return String.fromCharCode(b);
}
function shadowed(a, g) {
	var Math = {
		max: function () {
			return "local";
		}
	};
	var b = g(a);
	return Math.max(b, 2);
}
function unknown(a, g) {
	var b = g(a);
	return Math.unknown ? Math.unknown(b) : b;
}
function replaced(a) {
	var b = Math.abs(a);
	return Math.round(b);
}
var twice = function (v) {
	return v * 2;
};
console.log(square(-3), larger(5, twice), code(33, twice), shadowed(1, twice));
console.log(unknown(4, twice));
console.log(
	replaced({
		valueOf: function () {
			Math.round = function () {
				return "replaced";
			};
			return 2;
		}
	})
);

```
