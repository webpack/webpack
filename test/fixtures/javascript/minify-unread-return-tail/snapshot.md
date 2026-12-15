## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ,[9,10] name[11,12] =[13,14] num[15,16] ;[16,17] ([18,19] function[19,27] ([28,29] )[29,30] {[31,32] name[34,35] =[36,37] name[38,39] ;[39,40] if[42,44] ([45,46] name[46,47] ++/--[47,49] +/-[50,51] name[52,53] ++/--[53,55] )[55,56] return[57,63] num[64,65] ;[65,66] return[68,74] ;[74,75] var[77,80] name[81,82] =[83,84] {[85,86] }[86,87] ;[87,88] }[89,90] )[90,91] ([91,92] )[92,93] ;[93,94] name[95,102] .[102,103] name[103,106] ([106,107] name[107,108] ,[108,109] name[110,111] )[111,112] ;[112,113] var[115,118] name[119,123] ;[123,124] ([125,126] function[126,134] ([135,136] )[136,137] {[138,139] name[141,145] =[146,147] function[148,156] ([157,158] )[158,159] {[160,161] return[162,168] name[169,173] ;[173,174] }[175,176] ;[176,177] if[179,181] ([182,183] name[183,190] .[190,191] name[191,195] )[195,196] return[197,203] num[204,205] ;[205,206] return[208,214] ;[214,215] name[217,220] name[221,225] ;[225,226] }[227,228] )[228,229] ([229,230] )[230,231] ;[231,232] try[233,236] {[237,238] name[240,247] .[247,248] name[248,251] ([251,252] name[252,256] ([256,257] )[257,258] )[258,259] ;[259,260] }[261,262] catch[263,268] ([269,270] name[270,275] )[275,276] {[277,278] name[280,287] .[287,288] name[288,291] ([291,292] name[292,297] .[297,298] name[298,302] )[302,303] ;[303,304] }[305,306] ([308,309] function[309,317] name[318,322] ([322,323] name[323,324] )[324,325] {[326,327] if[329,331] ([332,333] name[333,334] )[334,335] name[336,343] .[343,344] name[344,347] ([347,348] string[348,355|349,354]="named" ,[355,356] name[357,361] ([361,362] num[362,363] )[363,364] )[364,365] ;[365,366] return[368,374] num[375,376] ;[376,377] }[378,379] )[379,380] ([380,381] num[381,382] )[382,383] ;[383,384] ([385,386] function[386,394] ([395,396] name[396,397] )[397,398] {[399,400] if[402,404] ([405,406] name[406,407] )[407,408] name[409,416] .[416,417] name[417,420] ([420,421] string[421,432|422,431]="arguments" ,[432,433] name[434,443] .[443,444] name[444,450] ([450,451] num[451,452] )[452,453] )[453,454] ;[454,455] return[457,463] num[464,465] ;[465,466] }[467,468] )[468,469] ([469,470] num[470,471] )[471,472] ;[472,473] var[475,478] name[479,484] ;[484,485] ([486,487] function[487,495] ([496,497] )[497,498] {[499,500] name[502,506] ([506,507] string[507,533|508,532]="saved = arguments.callee" )[533,534] ;[534,535] return[537,543] num[544,545] ;[545,546] }[547,548] )[548,549] ([549,550] )[550,551] ;[551,552] name[553,560] .[560,561] name[561,564] ([564,565] string[565,571|566,570]="eval" ,[571,572] name[573,578] ([578,579] )[579,580] )[580,581] ;[581,582] var[584,587] name[588,596] =[597,598] {[599,600] name[602,605] name[606,610] ([610,611] )[611,612] {[613,614] name[617,624] .[624,625] name[625,628] ([628,629] string[629,635|630,634]="then" )[635,636] ;[636,637] return[640,646] function[647,655] ([656,657] name[657,664] )[664,665] {[666,667] name[668,675] ([675,676] num[676,677] )[677,678] ;[678,679] }[680,681] ;[681,682] }[684,685] }[686,687] ;[687,688] ([689,690] name[690,695] function[696,704] ([705,706] )[706,707] {[708,709] return[711,717] name[718,726] ;[726,727] }[728,729] )[729,730] ([730,731] )[731,732] ;[732,733] try[735,738] {[739,740] ([742,743] function[743,751] ([752,753] )[753,754] {[755,756] return[759,765] class[766,771] extends[772,779] [[780,781] void[781,785] num[786,787] ][787,788] [[788,789] num[789,790] ][790,791] {[792,793] }[793,794] ;[794,795] }[797,798] )[798,799] ([799,800] )[800,801] ;[801,802] }[803,804] catch[805,810] ([811,812] name[812,817] )[817,818] {[819,820] name[822,829] .[829,830] name[830,833] ([833,834] name[834,839] .[839,840] name[840,844] )[844,845] ;[845,846] }[847,848] ([849,850] function[850,858] ([859,860] )[860,861] {[862,863] return[865,871] name[872,879] .[879,880] name[880,883] ([883,884] string[884,892|885,891]="effect" )[892,893] ;[893,894] }[895,896] )[896,897] ([897,898] )[898,899] ;[899,900] end=901
```

## parses: tree

```
Program[0,901] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations[0]: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
    declarations[1]: VariableDeclarator[11,16]
      id: Identifier[11,12] name="b"
      init: Literal[15,16] value=2 raw="2"
  body[1]: ExpressionStatement[18,94]
    expression: CallExpression[18,93]
      callee: FunctionExpression[19,90]
        body: BlockStatement[31,90]
          body[0]: ExpressionStatement[34,40]
            expression: AssignmentExpression[34,39] operator="="
              left: Identifier[34,35] name="b"
              right: Identifier[38,39] name="a"
          body[1]: IfStatement[42,66]
            test: BinaryExpression[46,55] operator="+"
              left: UpdateExpression[46,49] operator="++"
                argument: Identifier[46,47] name="a"
              right: UpdateExpression[52,55] operator="--"
                argument: Identifier[52,53] name="b"
            consequent: ReturnStatement[57,66]
              argument: Literal[64,65] value=1 raw="1"
          body[2]: ReturnStatement[68,75]
          body[3]: VariableDeclaration[77,88] kind="var"
            declarations: VariableDeclarator[81,87]
              id: Identifier[81,82] name="b"
              init: ObjectExpression[85,87]
  body[2]: ExpressionStatement[95,113]
    expression: CallExpression[95,112]
      callee: MemberExpression[95,106]
        object: Identifier[95,102] name="console"
        property: Identifier[103,106] name="log"
      arguments[0]: Identifier[107,108] name="a"
      arguments[1]: Identifier[110,111] name="b"
  body[3]: VariableDeclaration[115,124] kind="var"
    declarations: VariableDeclarator[119,123]
      id: Identifier[119,123] name="read"
  body[4]: ExpressionStatement[125,232]
    expression: CallExpression[125,231]
      callee: FunctionExpression[126,228]
        body: BlockStatement[138,228]
          body[0]: ExpressionStatement[141,177]
            expression: AssignmentExpression[141,176] operator="="
              left: Identifier[141,145] name="read"
              right: FunctionExpression[148,176]
                body: BlockStatement[160,176]
                  body: ReturnStatement[162,174]
                    argument: Identifier[169,173] name="last"
          body[1]: IfStatement[179,206]
            test: MemberExpression[183,195]
              object: Identifier[183,190] name="console"
              property: Identifier[191,195] name="flag"
            consequent: ReturnStatement[197,206]
              argument: Literal[204,205] value=1 raw="1"
          body[2]: ReturnStatement[208,215]
          body[3]: VariableDeclaration[217,226] kind="let"
            declarations: VariableDeclarator[221,225]
              id: Identifier[221,225] name="last"
  body[5]: TryStatement[233,306]
    block: BlockStatement[237,262]
      body: ExpressionStatement[240,260]
        expression: CallExpression[240,259]
          callee: MemberExpression[240,251]
            object: Identifier[240,247] name="console"
            property: Identifier[248,251] name="log"
          arguments: CallExpression[252,258]
            callee: Identifier[252,256] name="read"
    handler: CatchClause[263,306]
      param: Identifier[270,275] name="error"
      body: BlockStatement[277,306]
        body: ExpressionStatement[280,304]
          expression: CallExpression[280,303]
            callee: MemberExpression[280,291]
              object: Identifier[280,287] name="console"
              property: Identifier[288,291] name="log"
            arguments: MemberExpression[292,302]
              object: Identifier[292,297] name="error"
              property: Identifier[298,302] name="name"
  body[6]: ExpressionStatement[308,384]
    expression: CallExpression[308,383]
      callee: FunctionExpression[309,379]
        id: Identifier[318,322] name="self"
        params: Identifier[323,324] name="n"
        body: BlockStatement[326,379]
          body[0]: IfStatement[329,366]
            test: Identifier[333,334] name="n"
            consequent: ExpressionStatement[336,366]
              expression: CallExpression[336,365]
                callee: MemberExpression[336,347]
                  object: Identifier[336,343] name="console"
                  property: Identifier[344,347] name="log"
                arguments[0]: Literal[348,355] value="named" raw="\"named\""
                arguments[1]: CallExpression[357,364]
                  callee: Identifier[357,361] name="self"
                  arguments: Literal[362,363] value=0 raw="0"
          body[1]: ReturnStatement[368,377]
            argument: Literal[375,376] value=7 raw="7"
      arguments: Literal[381,382] value=1 raw="1"
  body[7]: ExpressionStatement[385,473]
    expression: CallExpression[385,472]
      callee: FunctionExpression[386,468]
        params: Identifier[396,397] name="n"
        body: BlockStatement[399,468]
          body[0]: IfStatement[402,455]
            test: Identifier[406,407] name="n"
            consequent: ExpressionStatement[409,455]
              expression: CallExpression[409,454]
                callee: MemberExpression[409,420]
                  object: Identifier[409,416] name="console"
                  property: Identifier[417,420] name="log"
                arguments[0]: Literal[421,432] value="arguments" raw="\"arguments\""
                arguments[1]: CallExpression[434,453]
                  callee: MemberExpression[434,450]
                    object: Identifier[434,443] name="arguments"
                    property: Identifier[444,450] name="callee"
                  arguments: Literal[451,452] value=0 raw="0"
          body[1]: ReturnStatement[457,466]
            argument: Literal[464,465] value=8 raw="8"
      arguments: Literal[470,471] value=1 raw="1"
  body[8]: VariableDeclaration[475,485] kind="var"
    declarations: VariableDeclarator[479,484]
      id: Identifier[479,484] name="saved"
  body[9]: ExpressionStatement[486,552]
    expression: CallExpression[486,551]
      callee: FunctionExpression[487,548]
        body: BlockStatement[499,548]
          body[0]: ExpressionStatement[502,535]
            expression: CallExpression[502,534]
              callee: Identifier[502,506] name="eval"
              arguments: Literal[507,533] value="saved = arguments.callee" raw="\"saved = arguments.callee\""
          body[1]: ReturnStatement[537,546]
            argument: Literal[544,545] value=9 raw="9"
  body[10]: ExpressionStatement[553,582]
    expression: CallExpression[553,581]
      callee: MemberExpression[553,564]
        object: Identifier[553,560] name="console"
        property: Identifier[561,564] name="log"
      arguments[0]: Literal[565,571] value="eval" raw="\"eval\""
      arguments[1]: CallExpression[573,580]
        callee: Identifier[573,578] name="saved"
  body[11]: VariableDeclaration[584,688] kind="var"
    declarations: VariableDeclarator[588,687]
      id: Identifier[588,596] name="thenable"
      init: ObjectExpression[599,687]
        properties: Property[602,685] kind="get"
          key: Identifier[606,610] name="then"
          value: FunctionExpression[610,685]
            body: BlockStatement[613,685]
              body[0]: ExpressionStatement[617,637]
                expression: CallExpression[617,636]
                  callee: MemberExpression[617,628]
                    object: Identifier[617,624] name="console"
                    property: Identifier[625,628] name="log"
                  arguments: Literal[629,635] value="then" raw="\"then\""
              body[1]: ReturnStatement[640,682]
                argument: FunctionExpression[647,681]
                  params: Identifier[657,664] name="resolve"
                  body: BlockStatement[666,681]
                    body: ExpressionStatement[668,679]
                      expression: CallExpression[668,678]
                        callee: Identifier[668,675] name="resolve"
                        arguments: Literal[676,677] value=1 raw="1"
  body[12]: ExpressionStatement[689,733]
    expression: CallExpression[689,732]
      callee: FunctionExpression[690,729] async
        body: BlockStatement[708,729]
          body: ReturnStatement[711,727]
            argument: Identifier[718,726] name="thenable"
  body[13]: TryStatement[735,848]
    block: BlockStatement[739,804]
      body: ExpressionStatement[742,802]
        expression: CallExpression[742,801]
          callee: FunctionExpression[743,798]
            body: BlockStatement[755,798]
              body: ReturnStatement[759,795]
                argument: ClassExpression[766,794]
                  superClass: MemberExpression[780,791] computed
                    object: ArrayExpression[780,788]
                      elements: UnaryExpression[781,787] prefix operator="void"
                        argument: Literal[786,787] value=0 raw="0"
                    property: Literal[789,790] value=0 raw="0"
                  body: ClassBody[792,794]
    handler: CatchClause[805,848]
      param: Identifier[812,817] name="error"
      body: BlockStatement[819,848]
        body: ExpressionStatement[822,846]
          expression: CallExpression[822,845]
            callee: MemberExpression[822,833]
              object: Identifier[822,829] name="console"
              property: Identifier[830,833] name="log"
            arguments: MemberExpression[834,844]
              object: Identifier[834,839] name="error"
              property: Identifier[840,844] name="name"
  body[14]: ExpressionStatement[849,900]
    expression: CallExpression[849,899]
      callee: FunctionExpression[850,896]
        body: BlockStatement[862,896]
          body: ReturnStatement[865,894]
            argument: CallExpression[872,893]
              callee: MemberExpression[872,883]
                object: Identifier[872,879] name="console"
                property: Identifier[880,883] name="log"
              arguments: Literal[884,892] value="effect" raw="\"effect\""
```

## prints {"mode":"beautify"}: code

```
var a = 1, b = 2;
(
  function() {
    b = a;
    if (a++ + b--) return 1;
    return;
    var b = {};
  }
)();
console.log(a, b);
var read;
(
  function() {
    read =
      function() {
        return last;
      };
    if (console.flag) return 1;
    return;
    let last;
  }
)();
try {
  console.log(read());
} catch (error) {
  console.log(error.name);
}
(
  function self(n) {
    if (n) console.log("named", self(0));
    return 7;
  }
)(1);
(
  function(n) {
    if (n) console.log("arguments", arguments.callee(0));
    return 8;
  }
)(1);
var saved;
(
  function() {
    eval("saved = arguments.callee");
    return 9;
  }
)();
console.log("eval", saved());
var thenable =
  {
    get then() {
      console.log("then");
      return function(resolve) {
        resolve(1);
      };
    }
  };
(
  async function() {
    return thenable;
  }
)();
try {
  (
    function() {
      return class extends [void 0][0] {};
    }
  )();
} catch (error) {
  console.log(error.name);
}
(
  function() {
    return console.log("effect");
  }
)();
```

## prints {"mode":"minify"}: code

```
var a=1,b=2;(function(){b=a;if(a+++b--)return 1;return;var b={}})();console.log(a,b);var read;(function(){read=function(){return last};if(console.flag)return 1;return;let last})();try{console.log(read())}catch(error){console.log(error.name)}(function self(n){if(n)console.log("named",self(0));return 7})(1);(function(n){if(n)console.log("arguments",arguments.callee(0));return 8})(1);var saved;(function(){eval("saved = arguments.callee");return 9})();console.log("eval",saved());var thenable={get then(){console.log("then");return function(resolve){resolve(1)}}};(async function(){return thenable})();try{(function(){return class extends[void 0][0]{}})()}catch(error){console.log(error.name)}(function(){return console.log("effect")})();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var a=1,b=2,read,saved;(function(){b=a,a+++b--;var b})();console.log(a,b),function(){return read=function(){return last},console.flag?1:void 0;let last}();try{console.log(read())}catch(error){console.log(error.name)}(function self(n){return n&&console.log("named",self(0)),7})(1);(function(n){return n&&console.log("arguments",arguments.callee(0)),8})(1);(function(){return eval("saved = arguments.callee"),9})();console.log("eval",saved());var thenable={get then(){return console.log("then"),function(resolve){resolve(1)}}};(async function(){return thenable})();try{(class extends(void 0){})}catch(error){console.log(error.name)}console.log("effect");
```

## prints {"mode":"copy"}: code

```
var a = 1, b = 2;
(function () {
	b = a;
	if (a++ + b--) return 1;
	return;
	var b = {};
})();
console.log(a, b);

var read;
(function () {
	read = function () { return last; };
	if (console.flag) return 1;
	return;
	let last;
})();
try {
	console.log(read());
} catch (error) {
	console.log(error.name);
}

(function self(n) {
	if (n) console.log("named", self(0));
	return 7;
})(1);
(function (n) {
	if (n) console.log("arguments", arguments.callee(0));
	return 8;
})(1);

var saved;
(function () {
	eval("saved = arguments.callee");
	return 9;
})();
console.log("eval", saved());

var thenable = {
	get then() {
		console.log("then");
		return function (resolve) { resolve(1); };
	}
};
(async function () {
	return thenable;
})();

try {
	(function () {
		return class extends [void 0][0] {};
	})();
} catch (error) {
	console.log(error.name);
}
(function () {
	return console.log("effect");
})();

```
