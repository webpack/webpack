## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] {[13,14] }[14,15] ;[15,16] function[17,25] name[26,32] ([32,33] name[33,38] )[38,39] {[40,41] if[43,45] ([46,47] typeof[47,53] name[54,60] ==/!=/===/!==[61,64] string[65,75|66,74]="function" &&[76,78] typeof[79,85] name[86,92] .[92,93] name[93,101] ==/!=/===/!==[102,105] string[106,114|107,113]="symbol" )[114,115] {[116,117] name[120,126] .[126,127] name[127,133] =[134,135] name[136,142] =[143,144] function[145,153] ([154,155] name[155,160] )[160,161] {[162,163] return[167,173] typeof[174,180] name[181,186] ;[186,187] }[190,191] ;[191,192] name[195,201] .[201,202] name[202,208] .[208,209] default[209,216] =[217,218] name[219,225] .[225,226] name[226,232] ;[232,233] name[236,242] .[242,243] name[243,249] .[249,250] name[250,260] =[261,262] true[263,267] ;[267,268] }[270,271] else[272,276] {[277,278] name[281,287] .[287,288] name[288,294] =[295,296] name[297,303] =[304,305] function[306,314] ([315,316] name[316,321] )[321,322] {[323,324] return[328,334] name[335,340] ==/!=/===/!==[341,344] null[345,349] ?[350,351] string[352,358|353,357]="null" :[359,360] typeof[361,367] name[368,373] ;[373,374] }[377,378] ;[378,379] name[382,388] .[388,389] name[389,395] .[395,396] default[396,403] =[404,405] name[406,412] .[412,413] name[413,419] ;[419,420] name[423,429] .[429,430] name[430,436] .[436,437] name[437,447] =[448,449] true[450,454] ;[454,455] }[457,458] return[460,466] name[467,473] ([473,474] name[474,479] )[479,480] ;[480,481] }[482,483] function[484,492] name[493,497] ([497,498] name[498,502] ,[502,503] name[504,507] )[507,508] {[509,510] if[512,514] ([515,516] name[516,520] )[520,521] {[522,523] name[526,529] .[529,530] name[530,534] ([534,535] string[535,538|536,537]="a" )[538,539] ;[539,540] return[543,549] name[550,553] .[553,554] name[554,560] ;[560,561] }[563,564] else[565,569] {[570,571] name[574,577] .[577,578] name[578,582] ([582,583] string[583,586|584,585]="b" )[586,587] ;[587,588] return[591,597] name[598,601] .[601,602] name[602,608] ;[608,609] }[611,612] }[613,614] function[615,623] name[624,632] ([632,633] name[633,637] )[637,638] {[639,640] if[642,644] ([645,646] name[646,650] )[650,651] {[652,653] var[656,659] name[660,665] =[666,667] name[668,672] +/-[673,674] num[675,676] ;[676,677] return[680,686] name[687,692] ;[692,693] }[695,696] else[697,701] {[702,703] var[706,709] name[710,715] =[716,717] num[718,719] ;[719,720] return[723,729] name[730,735] ;[735,736] }[738,739] }[740,741] function[742,750] name[751,757] ([757,758] name[758,762] ,[762,763] name[764,767] )[767,768] {[769,770] if[772,774] ([775,776] name[776,780] )[780,781] {[782,783] name[786,789] name[790,794] =[795,796] string[797,800|798,799]="x" ;[800,801] name[804,807] .[807,808] name[808,812] ([812,813] name[813,817] )[817,818] ;[818,819] }[821,822] else[823,827] {[828,829] name[832,835] name[836,840] =[841,842] string[843,846|844,845]="y" ;[846,847] name[850,853] .[853,854] name[854,858] ([858,859] name[859,863] )[863,864] ;[864,865] }[867,868] }[869,870] var[871,874] name[875,878] =[879,880] [[881,882] ][882,883] ;[883,884] name[885,891] ([891,892] true[892,896] ,[896,897] name[898,901] )[901,902] ;[902,903] name[904,910] ([910,911] false[911,916] ,[916,917] name[918,921] )[921,922] ;[922,923] name[924,931] .[931,932] name[932,935] ([935,936] name[936,944] ([944,945] num[945,946] )[946,947] ,[947,948] name[949,957] ([957,958] num[958,959] )[959,960] )[960,961] ;[961,962] name[963,970] .[970,971] name[971,974] ([974,975] name[975,981] ([981,982] num[982,983] )[983,984] ,[984,985] name[986,992] .[992,993] name[993,999] .[999,1000] name[1000,1010] ,[1010,1011] name[1012,1016] ([1016,1017] num[1017,1018] ,[1018,1019] name[1020,1023] )[1023,1024] ,[1024,1025] name[1026,1030] ([1030,1031] num[1031,1032] ,[1032,1033] name[1034,1037] )[1037,1038] ,[1038,1039] name[1040,1043] )[1043,1044] ;[1044,1045] end=1046
```

## parses: tree

```
Program[0,1046] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="target"
      init: ObjectExpression[13,15]
  body[1]: FunctionDeclaration[17,483]
    id: Identifier[26,32] name="typeOf"
    params: Identifier[33,38] name="value"
    body: BlockStatement[40,483]
      body[0]: IfStatement[43,458]
        test: LogicalExpression[47,114] operator="&&"
          left: BinaryExpression[47,75] operator="==="
            left: UnaryExpression[47,60] prefix operator="typeof"
              argument: Identifier[54,60] name="Symbol"
            right: Literal[65,75] value="function" raw="\"function\""
          right: BinaryExpression[79,114] operator="==="
            left: UnaryExpression[79,101] prefix operator="typeof"
              argument: MemberExpression[86,101]
                object: Identifier[86,92] name="Symbol"
                property: Identifier[93,101] name="iterator"
            right: Literal[106,114] value="symbol" raw="\"symbol\""
        consequent: BlockStatement[116,271]
          body[0]: ExpressionStatement[120,192]
            expression: AssignmentExpression[120,191] operator="="
              left: MemberExpression[120,133]
                object: Identifier[120,126] name="target"
                property: Identifier[127,133] name="helper"
              right: AssignmentExpression[136,191] operator="="
                left: Identifier[136,142] name="typeOf"
                right: FunctionExpression[145,191]
                  params: Identifier[155,160] name="value"
                  body: BlockStatement[162,191]
                    body: ReturnStatement[167,187]
                      argument: UnaryExpression[174,186] prefix operator="typeof"
                        argument: Identifier[181,186] name="value"
          body[1]: ExpressionStatement[195,233]
            expression: AssignmentExpression[195,232] operator="="
              left: MemberExpression[195,216]
                object: MemberExpression[195,208]
                  object: Identifier[195,201] name="target"
                  property: Identifier[202,208] name="helper"
                property: Identifier[209,216] name="default"
              right: MemberExpression[219,232]
                object: Identifier[219,225] name="target"
                property: Identifier[226,232] name="helper"
          body[2]: ExpressionStatement[236,268]
            expression: AssignmentExpression[236,267] operator="="
              left: MemberExpression[236,260]
                object: MemberExpression[236,249]
                  object: Identifier[236,242] name="target"
                  property: Identifier[243,249] name="helper"
                property: Identifier[250,260] name="__esModule"
              right: Literal[263,267] value=true raw="true"
        alternate: BlockStatement[277,458]
          body[0]: ExpressionStatement[281,379]
            expression: AssignmentExpression[281,378] operator="="
              left: MemberExpression[281,294]
                object: Identifier[281,287] name="target"
                property: Identifier[288,294] name="helper"
              right: AssignmentExpression[297,378] operator="="
                left: Identifier[297,303] name="typeOf"
                right: FunctionExpression[306,378]
                  params: Identifier[316,321] name="value"
                  body: BlockStatement[323,378]
                    body: ReturnStatement[328,374]
                      argument: ConditionalExpression[335,373]
                        test: BinaryExpression[335,349] operator="==="
                          left: Identifier[335,340] name="value"
                          right: Literal[345,349] raw="null"
                        consequent: Literal[352,358] value="null" raw="\"null\""
                        alternate: UnaryExpression[361,373] prefix operator="typeof"
                          argument: Identifier[368,373] name="value"
          body[1]: ExpressionStatement[382,420]
            expression: AssignmentExpression[382,419] operator="="
              left: MemberExpression[382,403]
                object: MemberExpression[382,395]
                  object: Identifier[382,388] name="target"
                  property: Identifier[389,395] name="helper"
                property: Identifier[396,403] name="default"
              right: MemberExpression[406,419]
                object: Identifier[406,412] name="target"
                property: Identifier[413,419] name="helper"
          body[2]: ExpressionStatement[423,455]
            expression: AssignmentExpression[423,454] operator="="
              left: MemberExpression[423,447]
                object: MemberExpression[423,436]
                  object: Identifier[423,429] name="target"
                  property: Identifier[430,436] name="helper"
                property: Identifier[437,447] name="__esModule"
              right: Literal[450,454] value=true raw="true"
      body[1]: ReturnStatement[460,481]
        argument: CallExpression[467,480]
          callee: Identifier[467,473] name="typeOf"
          arguments: Identifier[474,479] name="value"
  body[2]: FunctionDeclaration[484,614]
    id: Identifier[493,497] name="pick"
    params[0]: Identifier[498,502] name="flag"
    params[1]: Identifier[504,507] name="log"
    body: BlockStatement[509,614]
      body: IfStatement[512,612]
        test: Identifier[516,520] name="flag"
        consequent: BlockStatement[522,564]
          body[0]: ExpressionStatement[526,540]
            expression: CallExpression[526,539]
              callee: MemberExpression[526,534]
                object: Identifier[526,529] name="log"
                property: Identifier[530,534] name="push"
              arguments: Literal[535,538] value="a" raw="\"a\""
          body[1]: ReturnStatement[543,561]
            argument: MemberExpression[550,560]
              object: Identifier[550,553] name="log"
              property: Identifier[554,560] name="length"
        alternate: BlockStatement[570,612]
          body[0]: ExpressionStatement[574,588]
            expression: CallExpression[574,587]
              callee: MemberExpression[574,582]
                object: Identifier[574,577] name="log"
                property: Identifier[578,582] name="push"
              arguments: Literal[583,586] value="b" raw="\"b\""
          body[1]: ReturnStatement[591,609]
            argument: MemberExpression[598,608]
              object: Identifier[598,601] name="log"
              property: Identifier[602,608] name="length"
  body[3]: FunctionDeclaration[615,741]
    id: Identifier[624,632] name="declared"
    params: Identifier[633,637] name="flag"
    body: BlockStatement[639,741]
      body: IfStatement[642,739]
        test: Identifier[646,650] name="flag"
        consequent: BlockStatement[652,696]
          body[0]: VariableDeclaration[656,677] kind="var"
            declarations: VariableDeclarator[660,676]
              id: Identifier[660,665] name="value"
              init: BinaryExpression[668,676] operator="+"
                left: Identifier[668,672] name="flag"
                right: Literal[675,676] value=1 raw="1"
          body[1]: ReturnStatement[680,693]
            argument: Identifier[687,692] name="value"
        alternate: BlockStatement[702,739]
          body[0]: VariableDeclaration[706,720] kind="var"
            declarations: VariableDeclarator[710,719]
              id: Identifier[710,715] name="value"
              init: Literal[718,719] value=0 raw="0"
          body[1]: ReturnStatement[723,736]
            argument: Identifier[730,735] name="value"
  body[4]: FunctionDeclaration[742,870]
    id: Identifier[751,757] name="scoped"
    params[0]: Identifier[758,762] name="flag"
    params[1]: Identifier[764,767] name="log"
    body: BlockStatement[769,870]
      body: IfStatement[772,868]
        test: Identifier[776,780] name="flag"
        consequent: BlockStatement[782,822]
          body[0]: VariableDeclaration[786,801] kind="let"
            declarations: VariableDeclarator[790,800]
              id: Identifier[790,794] name="item"
              init: Literal[797,800] value="x" raw="\"x\""
          body[1]: ExpressionStatement[804,819]
            expression: CallExpression[804,818]
              callee: MemberExpression[804,812]
                object: Identifier[804,807] name="log"
                property: Identifier[808,812] name="push"
              arguments: Identifier[813,817] name="item"
        alternate: BlockStatement[828,868]
          body[0]: VariableDeclaration[832,847] kind="let"
            declarations: VariableDeclarator[836,846]
              id: Identifier[836,840] name="item"
              init: Literal[843,846] value="y" raw="\"y\""
          body[1]: ExpressionStatement[850,865]
            expression: CallExpression[850,864]
              callee: MemberExpression[850,858]
                object: Identifier[850,853] name="log"
                property: Identifier[854,858] name="push"
              arguments: Identifier[859,863] name="item"
  body[5]: VariableDeclaration[871,884] kind="var"
    declarations: VariableDeclarator[875,883]
      id: Identifier[875,878] name="log"
      init: ArrayExpression[881,883]
  body[6]: ExpressionStatement[885,903]
    expression: CallExpression[885,902]
      callee: Identifier[885,891] name="scoped"
      arguments[0]: Literal[892,896] value=true raw="true"
      arguments[1]: Identifier[898,901] name="log"
  body[7]: ExpressionStatement[904,923]
    expression: CallExpression[904,922]
      callee: Identifier[904,910] name="scoped"
      arguments[0]: Literal[911,916] value=false raw="false"
      arguments[1]: Identifier[918,921] name="log"
  body[8]: ExpressionStatement[924,962]
    expression: CallExpression[924,961]
      callee: MemberExpression[924,935]
        object: Identifier[924,931] name="console"
        property: Identifier[932,935] name="log"
      arguments[0]: CallExpression[936,947]
        callee: Identifier[936,944] name="declared"
        arguments: Literal[945,946] value=1 raw="1"
      arguments[1]: CallExpression[949,960]
        callee: Identifier[949,957] name="declared"
        arguments: Literal[958,959] value=0 raw="0"
  body[9]: ExpressionStatement[963,1045]
    expression: CallExpression[963,1044]
      callee: MemberExpression[963,974]
        object: Identifier[963,970] name="console"
        property: Identifier[971,974] name="log"
      arguments[0]: CallExpression[975,984]
        callee: Identifier[975,981] name="typeOf"
        arguments: Literal[982,983] value=1 raw="1"
      arguments[1]: MemberExpression[986,1010]
        object: MemberExpression[986,999]
          object: Identifier[986,992] name="target"
          property: Identifier[993,999] name="helper"
        property: Identifier[1000,1010] name="__esModule"
      arguments[2]: CallExpression[1012,1024]
        callee: Identifier[1012,1016] name="pick"
        arguments[0]: Literal[1017,1018] value=1 raw="1"
        arguments[1]: Identifier[1020,1023] name="log"
      arguments[3]: CallExpression[1026,1038]
        callee: Identifier[1026,1030] name="pick"
        arguments[0]: Literal[1031,1032] value=0 raw="0"
        arguments[1]: Identifier[1034,1037] name="log"
      arguments[4]: Identifier[1040,1043] name="log"
```

## prints {"mode":"beautify"}: code

```
var target = {};
function typeOf(value) {
  if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
    target.helper =
      typeOf =
        function(value) {
          return typeof value;
        };
    target.helper.default = target.helper;
    target.helper.__esModule = true;
  } else {
    target.helper =
      typeOf =
        function(value) {
          return value === null ? "null" : typeof value;
        };
    target.helper.default = target.helper;
    target.helper.__esModule = true;
  }
  return typeOf(value);
}
function pick(flag, log) {
  if (flag) {
    log.push("a");
    return log.length;
  } else {
    log.push("b");
    return log.length;
  }
}
function declared(flag) {
  if (flag) {
    var value = flag + 1;
    return value;
  } else {
    var value = 0;
    return value;
  }
}
function scoped(flag, log) {
  if (flag) {
    let item = "x";
    log.push(item);
  } else {
    let item = "y";
    log.push(item);
  }
}
var log = [];
scoped(true, log);
scoped(false, log);
console.log(declared(1), declared(0));
console.log(
  typeOf(1),
  target.helper.__esModule,
  pick(1, log),
  pick(0, log),
  log
);
```

## prints {"mode":"minify"}: code

```
var target={};function typeOf(value){if(typeof Symbol==="function"&&typeof Symbol.iterator==="symbol"){target.helper=typeOf=function(value){return typeof value};target.helper.default=target.helper;target.helper.__esModule=true}else{target.helper=typeOf=function(value){return value===null?"null":typeof value};target.helper.default=target.helper;target.helper.__esModule=true}return typeOf(value)}function pick(flag,log){if(flag){log.push("a");return log.length}else{log.push("b");return log.length}}function declared(flag){if(flag){var value=flag+1;return value}else{var value=0;return value}}function scoped(flag,log){if(flag){let item="x";log.push(item)}else{let item="y";log.push(item)}}var log=[];scoped(true,log);scoped(false,log);console.log(declared(1),declared(0));console.log(typeOf(1),target.helper.__esModule,pick(1,log),pick(0,log),log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var target={};function typeOf(value){return target.helper="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?typeOf=function(value){return typeof value}:typeOf=function(value){return value===null?"null":typeof value},target.helper.default=target.helper,target.helper.__esModule=!0,typeOf(value)}function pick(flag,log){return flag?log.push("a"):log.push("b"),log.length}function declared(flag){if(flag)return value=flag+1,value;var value=0;return value}function scoped(flag,log){flag?log.push("x"):log.push("y")}var log=[];scoped(!0,log),scoped(!1,log),console.log(declared(1),declared(0)),console.log(typeOf(1),target.helper.__esModule,pick(1,log),pick(0,log),log);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var target={};function typeOf(e){return target.helper="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?typeOf=function(e){return typeof e}:typeOf=function(e){return e===null?"null":typeof e},target.helper.default=target.helper,target.helper.__esModule=!0,typeOf(e)}function pick(e,l){return e?l.push("a"):l.push("b"),l.length}function declared(e){if(e)return l=e+1,l;var l=0;return l}function scoped(e,l){e?l.push("x"):l.push("y")}var log=[];scoped(!0,log),scoped(!1,log),console.log(declared(1),declared(0)),console.log(typeOf(1),target.helper.__esModule,pick(1,log),pick(0,log),log);
```

## prints {"mode":"copy"}: code

```
var target = {};
function typeOf(value) {
	if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
		target.helper = typeOf = function (value) {
			return typeof value;
		};
		target.helper.default = target.helper;
		target.helper.__esModule = true;
	} else {
		target.helper = typeOf = function (value) {
			return value === null ? "null" : typeof value;
		};
		target.helper.default = target.helper;
		target.helper.__esModule = true;
	}
	return typeOf(value);
}
function pick(flag, log) {
	if (flag) {
		log.push("a");
		return log.length;
	} else {
		log.push("b");
		return log.length;
	}
}
function declared(flag) {
	if (flag) {
		var value = flag + 1;
		return value;
	} else {
		var value = 0;
		return value;
	}
}
function scoped(flag, log) {
	if (flag) {
		let item = "x";
		log.push(item);
	} else {
		let item = "y";
		log.push(item);
	}
}
var log = [];
scoped(true, log);
scoped(false, log);
console.log(declared(1), declared(0));
console.log(typeOf(1), target.helper.__esModule, pick(1, log), pick(0, log), log);

```
