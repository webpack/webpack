## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] {[10,11] }[11,12] ;[12,13] var[14,17] name[18,21] =[22,23] [[24,25] ][25,26] ;[26,27] function[28,36] name[37,42] ([42,43] name[43,48] )[48,49] {[50,51] name[53,56] .[56,57] name[57,61] ([61,62] string[62,69|63,68]="start" ,[69,70] name[71,76] .[76,77] name[77,81] )[81,82] ;[82,83] }[84,85] function[86,94] name[95,99] ([99,100] name[100,105] )[105,106] {[107,108] name[110,113] .[113,114] name[114,118] ([118,119] string[119,125|120,124]="stop" ,[125,126] name[127,132] .[132,133] name[133,137] )[137,138] ;[138,139] }[140,141] ([142,143] function[143,151] ([152,153] )[153,154] {[155,156] var[158,161] name[162,168] =[169,170] num[171,172] ;[172,173] var[175,178] name[179,190] =[191,192] num[193,194] ;[194,195] var[197,200] name[201,208] =[209,210] num[211,213]=0n ;[213,214] var[216,219] name[220,227] =[228,229] num[230,232]=8n ;[232,233] function[235,243] name[244,252] ([252,253] name[253,258] )[258,259] {[260,261] if[264,266] ([267,268] ([268,269] name[269,274] .[274,275] name[275,279] &[280,281] name[282,293] )[293,294] ==/!=/===/!==[295,298] name[299,305] )[305,306] {[307,308] name[312,317] ([317,318] name[318,323] )[323,324] ;[324,325] }[328,329] else[330,334] {[335,336] name[340,344] ([344,345] name[345,350] )[350,351] ;[351,352] }[355,356] return[359,365] ([366,367] name[367,372] .[372,373] name[373,378] &[379,380] name[381,392] )[392,393] ==/!=/===/!==[394,397] name[398,404] ;[404,405] }[407,408] function[410,418] name[419,430] ([430,431] name[431,436] )[436,437] {[438,439] return[442,448] ([449,450] name[450,455] .[455,456] name[456,461] &[462,463] name[464,471] )[471,472] ==/!=/===/!==[473,476] name[477,484] ;[484,485] }[487,488] name[490,493] .[493,494] name[494,501] =[502,503] {[504,505] name[506,514] :[514,515] name[516,524] ,[524,525] name[526,537] :[537,538] name[539,550] }[551,552] ;[552,553] }[554,555] )[555,556] ([556,557] )[557,558] ;[558,559] name[560,563] .[563,564] name[564,568] ([568,569] name[571,574] .[574,575] name[575,582] .[582,583] name[583,591] ([591,592] {[592,593] name[594,598] :[598,599] num[600,601] ,[601,602] name[603,608] :[608,609] num[610,611] }[612,613] )[613,614] ,[614,615] name[617,620] .[620,621] name[621,628] .[628,629] name[629,637] ([637,638] {[638,639] name[640,644] :[644,645] num[646,647] ,[647,648] name[649,654] :[654,655] num[656,658] }[659,660] )[660,661] ,[661,662] name[664,667] .[667,668] name[668,675] .[675,676] name[676,687] ([687,688] {[688,689] name[690,695] :[695,696] num[697,699]=0n }[700,701] )[701,702] ,[702,703] name[705,708] .[708,709] name[709,716] .[716,717] name[717,728] ([728,729] {[729,730] name[731,736] :[736,737] num[738,740]=9n }[741,742] )[742,743] )[744,745] ;[745,746] name[747,754] .[754,755] name[755,758] ([758,759] name[759,762] .[762,763] name[763,767] ([767,768] )[768,769] )[769,770] ;[770,771] end=772
```

## parses: tree

```
Program[0,772] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="out"
      init: ObjectExpression[10,12]
  body[1]: VariableDeclaration[14,27] kind="var"
    declarations: VariableDeclarator[18,26]
      id: Identifier[18,21] name="log"
      init: ArrayExpression[24,26]
  body[2]: FunctionDeclaration[28,85]
    id: Identifier[37,42] name="start"
    params: Identifier[43,48] name="fiber"
    body: BlockStatement[50,85]
      body: ExpressionStatement[53,83]
        expression: CallExpression[53,82]
          callee: MemberExpression[53,61]
            object: Identifier[53,56] name="log"
            property: Identifier[57,61] name="push"
          arguments[0]: Literal[62,69] value="start" raw="\"start\""
          arguments[1]: MemberExpression[71,81]
            object: Identifier[71,76] name="fiber"
            property: Identifier[77,81] name="mode"
  body[3]: FunctionDeclaration[86,141]
    id: Identifier[95,99] name="stop"
    params: Identifier[100,105] name="fiber"
    body: BlockStatement[107,141]
      body: ExpressionStatement[110,139]
        expression: CallExpression[110,138]
          callee: MemberExpression[110,118]
            object: Identifier[110,113] name="log"
            property: Identifier[114,118] name="push"
          arguments[0]: Literal[119,125] value="stop" raw="\"stop\""
          arguments[1]: MemberExpression[127,137]
            object: Identifier[127,132] name="fiber"
            property: Identifier[133,137] name="mode"
  body[4]: ExpressionStatement[142,559]
    expression: CallExpression[142,558]
      callee: FunctionExpression[143,555]
        body: BlockStatement[155,555]
          body[0]: VariableDeclaration[158,173] kind="var"
            declarations: VariableDeclarator[162,172]
              id: Identifier[162,168] name="NoMode"
              init: Literal[171,172] value=0 raw="0"
          body[1]: VariableDeclaration[175,195] kind="var"
            declarations: VariableDeclarator[179,194]
              id: Identifier[179,190] name="ProfileMode"
              init: Literal[193,194] value=8 raw="8"
          body[2]: VariableDeclaration[197,214] kind="var"
            declarations: VariableDeclarator[201,213]
              id: Identifier[201,208] name="BigZero"
              init: Literal[211,213] value=0n raw="0n"
          body[3]: VariableDeclaration[216,233] kind="var"
            declarations: VariableDeclarator[220,232]
              id: Identifier[220,227] name="BigMode"
              init: Literal[230,232] value=8n raw="8n"
          body[4]: FunctionDeclaration[235,408]
            id: Identifier[244,252] name="profiles"
            params: Identifier[253,258] name="fiber"
            body: BlockStatement[260,408]
              body[0]: IfStatement[264,356]
                test: BinaryExpression[268,305] operator="!=="
                  left: BinaryExpression[269,293] operator="&"
                    left: MemberExpression[269,279]
                      object: Identifier[269,274] name="fiber"
                      property: Identifier[275,279] name="mode"
                    right: Identifier[282,293] name="ProfileMode"
                  right: Identifier[299,305] name="NoMode"
                consequent: BlockStatement[307,329]
                  body: ExpressionStatement[312,325]
                    expression: CallExpression[312,324]
                      callee: Identifier[312,317] name="start"
                      arguments: Identifier[318,323] name="fiber"
                alternate: BlockStatement[335,356]
                  body: ExpressionStatement[340,352]
                    expression: CallExpression[340,351]
                      callee: Identifier[340,344] name="stop"
                      arguments: Identifier[345,350] name="fiber"
              body[1]: ReturnStatement[359,405]
                argument: BinaryExpression[366,404] operator="==="
                  left: BinaryExpression[367,392] operator="&"
                    left: MemberExpression[367,378]
                      object: Identifier[367,372] name="fiber"
                      property: Identifier[373,378] name="lanes"
                    right: Identifier[381,392] name="ProfileMode"
                  right: Identifier[398,404] name="NoMode"
          body[5]: FunctionDeclaration[410,488]
            id: Identifier[419,430] name="bigProfiles"
            params: Identifier[431,436] name="fiber"
            body: BlockStatement[438,488]
              body: ReturnStatement[442,485]
                argument: BinaryExpression[449,484] operator="==="
                  left: BinaryExpression[450,471] operator="&"
                    left: MemberExpression[450,461]
                      object: Identifier[450,455] name="fiber"
                      property: Identifier[456,461] name="lanes"
                    right: Identifier[464,471] name="BigMode"
                  right: Identifier[477,484] name="BigZero"
          body[6]: ExpressionStatement[490,553]
            expression: AssignmentExpression[490,552] operator="="
              left: MemberExpression[490,501]
                object: Identifier[490,493] name="out"
                property: Identifier[494,501] name="exports"
              right: ObjectExpression[504,552]
                properties[0]: Property[506,524] kind="init"
                  key: Identifier[506,514] name="profiles"
                  value: Identifier[516,524] name="profiles"
                properties[1]: Property[526,550] kind="init"
                  key: Identifier[526,537] name="bigProfiles"
                  value: Identifier[539,550] name="bigProfiles"
  body[5]: ExpressionStatement[560,746]
    expression: CallExpression[560,745]
      callee: MemberExpression[560,568]
        object: Identifier[560,563] name="log"
        property: Identifier[564,568] name="push"
      arguments[0]: CallExpression[571,614]
        callee: MemberExpression[571,591]
          object: MemberExpression[571,582]
            object: Identifier[571,574] name="out"
            property: Identifier[575,582] name="exports"
          property: Identifier[583,591] name="profiles"
        arguments: ObjectExpression[592,613]
          properties[0]: Property[594,601] kind="init"
            key: Identifier[594,598] name="mode"
            value: Literal[600,601] value=8 raw="8"
          properties[1]: Property[603,611] kind="init"
            key: Identifier[603,608] name="lanes"
            value: Literal[610,611] value=0 raw="0"
      arguments[1]: CallExpression[617,661]
        callee: MemberExpression[617,637]
          object: MemberExpression[617,628]
            object: Identifier[617,620] name="out"
            property: Identifier[621,628] name="exports"
          property: Identifier[629,637] name="profiles"
        arguments: ObjectExpression[638,660]
          properties[0]: Property[640,647] kind="init"
            key: Identifier[640,644] name="mode"
            value: Literal[646,647] value=1 raw="1"
          properties[1]: Property[649,658] kind="init"
            key: Identifier[649,654] name="lanes"
            value: Literal[656,658] value=24 raw="24"
      arguments[2]: CallExpression[664,702]
        callee: MemberExpression[664,687]
          object: MemberExpression[664,675]
            object: Identifier[664,667] name="out"
            property: Identifier[668,675] name="exports"
          property: Identifier[676,687] name="bigProfiles"
        arguments: ObjectExpression[688,701]
          properties: Property[690,699] kind="init"
            key: Identifier[690,695] name="lanes"
            value: Literal[697,699] value=0n raw="0n"
      arguments[3]: CallExpression[705,743]
        callee: MemberExpression[705,728]
          object: MemberExpression[705,716]
            object: Identifier[705,708] name="out"
            property: Identifier[709,716] name="exports"
          property: Identifier[717,728] name="bigProfiles"
        arguments: ObjectExpression[729,742]
          properties: Property[731,740] kind="init"
            key: Identifier[731,736] name="lanes"
            value: Literal[738,740] value=9n raw="9n"
  body[6]: ExpressionStatement[747,771]
    expression: CallExpression[747,770]
      callee: MemberExpression[747,758]
        object: Identifier[747,754] name="console"
        property: Identifier[755,758] name="log"
      arguments: CallExpression[759,769]
        callee: MemberExpression[759,767]
          object: Identifier[759,762] name="log"
          property: Identifier[763,767] name="join"
```

## prints {"mode":"beautify"}: code

```
var out = {};
var log = [];
function start(fiber) {
  log.push("start", fiber.mode);
}
function stop(fiber) {
  log.push("stop", fiber.mode);
}
(
  function () {
    var NoMode = 0;
    var ProfileMode = 8;
    var BigZero = 0n;
    var BigMode = 8n;
    function profiles(fiber) {
      if ((fiber.mode & ProfileMode) !== NoMode) {
        start(fiber);
      } else {
        stop(fiber);
      }
      return (fiber.lanes & ProfileMode) === NoMode;
    }
    function bigProfiles(fiber) {
      return (fiber.lanes & BigMode) === BigZero;
    }
    out.exports = { profiles: profiles, bigProfiles: bigProfiles };
  }
)();
log.push(
  out.exports.profiles({ mode: 8, lanes: 0 }),
  out.exports.profiles({ mode: 1, lanes: 24 }),
  out.exports.bigProfiles({ lanes: 0n }),
  out.exports.bigProfiles({ lanes: 9n })
);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var out={};var log=[];function start(fiber){log.push("start",fiber.mode)}function stop(fiber){log.push("stop",fiber.mode)}(function(){var NoMode=0;var ProfileMode=8;var BigZero=0n;var BigMode=8n;function profiles(fiber){if((fiber.mode&ProfileMode)!==NoMode){start(fiber)}else{stop(fiber)}return(fiber.lanes&ProfileMode)===NoMode}function bigProfiles(fiber){return(fiber.lanes&BigMode)===BigZero}out.exports={profiles:profiles,bigProfiles:bigProfiles}})();log.push(out.exports.profiles({mode:8,lanes:0}),out.exports.profiles({mode:1,lanes:24}),out.exports.bigProfiles({lanes:0n}),out.exports.bigProfiles({lanes:9n}));console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var out={},log=[];function start(fiber){log.push("start",fiber.mode)}function stop(fiber){log.push("stop",fiber.mode)}!function(){var BigZero=0n,BigMode=8n;out.exports={profiles:function(fiber){return fiber.mode&8?start(fiber):stop(fiber),!(fiber.lanes&8)},bigProfiles:function(fiber){return(fiber.lanes&BigMode)===BigZero}}}(),log.push(out.exports.profiles({mode:8,lanes:0}),out.exports.profiles({mode:1,lanes:24}),out.exports.bigProfiles({lanes:0n}),out.exports.bigProfiles({lanes:9n})),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var out={},log=[];function start(fiber){log.push(`start`,fiber.mode)}function stop(fiber){log.push(`stop`,fiber.mode)}!function(){var BigZero=0n,BigMode=8n;out.exports={profiles:function(fiber){return fiber.mode&8?start(fiber):stop(fiber),!(fiber.lanes&8)},bigProfiles:function(fiber){return(fiber.lanes&BigMode)===BigZero}}}(),log.push(out.exports.profiles({mode:8,lanes:0}),out.exports.profiles({mode:1,lanes:24}),out.exports.bigProfiles({lanes:0n}),out.exports.bigProfiles({lanes:9n})),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var out = {};
var log = [];
function start(fiber) {
	log.push("start", fiber.mode);
}
function stop(fiber) {
	log.push("stop", fiber.mode);
}
(function () {
	var NoMode = 0;
	var ProfileMode = 8;
	var BigZero = 0n;
	var BigMode = 8n;
	function profiles(fiber) {
		if ((fiber.mode & ProfileMode) !== NoMode) {
			start(fiber);
		} else {
			stop(fiber);
		}
		return (fiber.lanes & ProfileMode) === NoMode;
	}
	function bigProfiles(fiber) {
		return (fiber.lanes & BigMode) === BigZero;
	}
	out.exports = { profiles: profiles, bigProfiles: bigProfiles };
})();
log.push(
	out.exports.profiles({ mode: 8, lanes: 0 }),
	out.exports.profiles({ mode: 1, lanes: 24 }),
	out.exports.bigProfiles({ lanes: 0n }),
	out.exports.bigProfiles({ lanes: 9n })
);
console.log(log.join());

```
