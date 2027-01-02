## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] string[14,25|15,24]="separator" ,[25,26] string[28,33|29,32]="a_b" .[36,37] name[37,42] ([42,43] {[43,44] name[48,56] ([56,57] )[57,58] {[59,60] name[65,72] .[72,73] name[73,76] ([76,77] string[77,96|78,95]="convert separator" )[96,97] ;[97,98] return[103,109] string[110,113|111,112]="_" ;[113,114] }[118,119] }[122,123] )[123,124] .[127,128] name[128,132] ([132,133] string[133,136|134,135]="-" )[136,137] )[138,139] ;[139,140] name[141,148] .[148,149] name[149,152] ([152,153] string[155,162|156,161]="limit" ,[162,163] string[165,170|166,169]="a_b" .[173,174] name[174,179] ([179,180] string[180,183|181,182]="_" ,[183,184] {[185,186] name[190,197] ([197,198] )[198,199] {[200,201] name[206,213] .[213,214] name[214,217] ([217,218] string[218,233|219,232]="convert limit" )[233,234] ;[234,235] return[240,246] num[247,248] ;[248,249] }[253,254] }[257,258] )[258,259] .[262,263] name[263,267] ([267,268] string[268,271|269,270]="-" )[271,272] )[273,274] ;[274,275] name[276,283] .[283,284] name[284,287] ([287,288] string[290,298|291,297]="getter" ,[298,299] {[301,302] name[305,308] name[309,313] ([313,314] )[314,315] {[316,317] name[321,328] .[328,329] name[329,332] ([332,333] string[333,338|334,337]="get" )[338,339] ;[339,340] return[344,350] string[351,356|352,355]="a_b" ;[356,357] }[360,361] }[363,364] .[364,365] name[365,369] .[372,373] name[373,378] ([378,379] string[379,382|380,381]="_" )[382,383] .[386,387] name[387,391] ([391,392] string[392,395|393,394]="-" )[395,396] )[397,398] ;[398,399] name[400,410] .[410,411] name[411,428] =[429,430] ([431,432] name[432,437] )[437,438] =>[439,441] name[442,447] ?.[447,449] name[449,454] ([454,455] string[455,458|456,457]="_" )[458,459] ?.[459,461] name[461,465] ([465,466] string[466,469|467,468]="-" )[469,470] ;[470,471] name[472,479] .[479,480] name[480,483] ([483,484] string[486,496|487,495]="optional" ,[496,497] name[499,509] .[509,510] name[510,527] ([527,528] null[528,532] )[532,533] ,[533,534] name[536,546] .[546,547] name[547,564] ([564,565] string[565,570|566,569]="a_b" )[570,571] )[572,573] ;[573,574] name[575,582] .[582,583] name[583,586] ([586,587] string[589,599|590,598]="computed" ,[599,600] string[602,607|603,606]="a_b" [[610,611] ([611,612] name[612,619] .[619,620] name[620,623] ([623,624] string[624,635|625,634]="split key" )[635,636] ,[636,637] string[638,645|639,644]="split" )[645,646] ][646,647] ([647,648] string[648,651|649,650]="_" )[651,652] [[655,656] ([656,657] name[657,664] .[664,665] name[665,668] ([668,669] string[669,679|670,678]="join key" )[679,680] ,[680,681] string[682,688|683,687]="join" )[688,689] ][689,690] ([690,691] string[691,694|692,693]="-" )[694,695] )[696,697] ;[697,698] name[699,706] .[706,707] name[707,710] ([710,711] string[713,721|714,720]="spread" ,[721,722] string[724,729|725,728]="a_b" .[732,733] name[733,738] ([738,739] ...[743,746] ([746,747] function[747,755] *[755,756] ([757,758] )[758,759] {[760,761] name[766,773] .[773,774] name[774,777] ([777,778] string[778,791|779,790]="spread args" )[791,792] ;[792,793] name[798,803] string[804,807|805,806]="_" ;[807,808] }[812,813] )[813,814] ([814,815] )[815,816] )[819,820] .[823,824] name[824,828] ([828,829] string[829,832|830,831]="-" )[832,833] )[834,835] ;[835,836] try[837,840] {[841,842] name[844,851] .[851,852] name[852,855] ([855,856] string[859,864|860,863]="a_b" .[868,869] name[869,874] ([874,875] string[875,878|876,877]="_" ,[878,879] {[880,881] name[886,893] ([893,894] )[894,895] {[896,897] throw[903,908] num[909,911] ;[911,912] }[917,918] }[922,923] )[923,924] .[928,929] name[929,933] ([933,934] string[934,937|935,936]="-" )[937,938] )[940,941] ;[941,942] }[943,944] catch[945,950] ([951,952] name[952,957] )[957,958] {[959,960] name[962,969] .[969,970] name[970,973] ([973,974] string[974,981|975,980]="throw" ,[981,982] name[983,988] )[988,989] ;[989,990] }[991,992] end=993
```

## parses: tree

```
Program[0,993] sourceType="module"
  body[0]: ExpressionStatement[0,140]
    expression: CallExpression[0,139]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: Literal[14,25] value="separator" raw="\"separator\""
      arguments[1]: CallExpression[28,137]
        callee: MemberExpression[28,132]
          object: CallExpression[28,124]
            callee: MemberExpression[28,42]
              object: Literal[28,33] value="a_b" raw="\"a_b\""
              property: Identifier[37,42] name="split"
            arguments: ObjectExpression[43,123]
              properties: Property[48,119] method kind="init"
                key: Identifier[48,56] name="toString"
                value: FunctionExpression[56,119]
                  body: BlockStatement[59,119]
                    body[0]: ExpressionStatement[65,98]
                      expression: CallExpression[65,97]
                        callee: MemberExpression[65,76]
                          object: Identifier[65,72] name="console"
                          property: Identifier[73,76] name="log"
                        arguments: Literal[77,96] value="convert separator" raw="\"convert separator\""
                    body[1]: ReturnStatement[103,114]
                      argument: Literal[110,113] value="_" raw="\"_\""
          property: Identifier[128,132] name="join"
        arguments: Literal[133,136] value="-" raw="\"-\""
  body[1]: ExpressionStatement[141,275]
    expression: CallExpression[141,274]
      callee: MemberExpression[141,152]
        object: Identifier[141,148] name="console"
        property: Identifier[149,152] name="log"
      arguments[0]: Literal[155,162] value="limit" raw="\"limit\""
      arguments[1]: CallExpression[165,272]
        callee: MemberExpression[165,267]
          object: CallExpression[165,259]
            callee: MemberExpression[165,179]
              object: Literal[165,170] value="a_b" raw="\"a_b\""
              property: Identifier[174,179] name="split"
            arguments[0]: Literal[180,183] value="_" raw="\"_\""
            arguments[1]: ObjectExpression[185,258]
              properties: Property[190,254] method kind="init"
                key: Identifier[190,197] name="valueOf"
                value: FunctionExpression[197,254]
                  body: BlockStatement[200,254]
                    body[0]: ExpressionStatement[206,235]
                      expression: CallExpression[206,234]
                        callee: MemberExpression[206,217]
                          object: Identifier[206,213] name="console"
                          property: Identifier[214,217] name="log"
                        arguments: Literal[218,233] value="convert limit" raw="\"convert limit\""
                    body[1]: ReturnStatement[240,249]
                      argument: Literal[247,248] value=1 raw="1"
          property: Identifier[263,267] name="join"
        arguments: Literal[268,271] value="-" raw="\"-\""
  body[2]: ExpressionStatement[276,399]
    expression: CallExpression[276,398]
      callee: MemberExpression[276,287]
        object: Identifier[276,283] name="console"
        property: Identifier[284,287] name="log"
      arguments[0]: Literal[290,298] value="getter" raw="\"getter\""
      arguments[1]: CallExpression[301,396]
        callee: MemberExpression[301,391]
          object: CallExpression[301,383]
            callee: MemberExpression[301,378]
              object: MemberExpression[301,369]
                object: ObjectExpression[301,364]
                  properties: Property[305,361] kind="get"
                    key: Identifier[309,313] name="text"
                    value: FunctionExpression[313,361]
                      body: BlockStatement[316,361]
                        body[0]: ExpressionStatement[321,340]
                          expression: CallExpression[321,339]
                            callee: MemberExpression[321,332]
                              object: Identifier[321,328] name="console"
                              property: Identifier[329,332] name="log"
                            arguments: Literal[333,338] value="get" raw="\"get\""
                        body[1]: ReturnStatement[344,357]
                          argument: Literal[351,356] value="a_b" raw="\"a_b\""
                property: Identifier[365,369] name="text"
              property: Identifier[373,378] name="split"
            arguments: Literal[379,382] value="_" raw="\"_\""
          property: Identifier[387,391] name="join"
        arguments: Literal[392,395] value="-" raw="\"-\""
  body[3]: ExpressionStatement[400,471]
    expression: AssignmentExpression[400,470] operator="="
      left: MemberExpression[400,428]
        object: Identifier[400,410] name="globalThis"
        property: Identifier[411,428] name="optionalSplitJoin"
      right: ArrowFunctionExpression[431,470] expression
        params: Identifier[432,437] name="value"
        body: ChainExpression[442,470]
          expression: CallExpression[442,470]
            callee: MemberExpression[442,465] optional
              object: CallExpression[442,459]
                callee: MemberExpression[442,454] optional
                  object: Identifier[442,447] name="value"
                  property: Identifier[449,454] name="split"
                arguments: Literal[455,458] value="_" raw="\"_\""
              property: Identifier[461,465] name="join"
            arguments: Literal[466,469] value="-" raw="\"-\""
  body[4]: ExpressionStatement[472,574]
    expression: CallExpression[472,573]
      callee: MemberExpression[472,483]
        object: Identifier[472,479] name="console"
        property: Identifier[480,483] name="log"
      arguments[0]: Literal[486,496] value="optional" raw="\"optional\""
      arguments[1]: CallExpression[499,533]
        callee: MemberExpression[499,527]
          object: Identifier[499,509] name="globalThis"
          property: Identifier[510,527] name="optionalSplitJoin"
        arguments: Literal[528,532] raw="null"
      arguments[2]: CallExpression[536,571]
        callee: MemberExpression[536,564]
          object: Identifier[536,546] name="globalThis"
          property: Identifier[547,564] name="optionalSplitJoin"
        arguments: Literal[565,570] value="a_b" raw="\"a_b\""
  body[5]: ExpressionStatement[575,698]
    expression: CallExpression[575,697]
      callee: MemberExpression[575,586]
        object: Identifier[575,582] name="console"
        property: Identifier[583,586] name="log"
      arguments[0]: Literal[589,599] value="computed" raw="\"computed\""
      arguments[1]: CallExpression[602,695]
        callee: MemberExpression[602,690] computed
          object: CallExpression[602,652]
            callee: MemberExpression[602,647] computed
              object: Literal[602,607] value="a_b" raw="\"a_b\""
              property: SequenceExpression[612,645]
                expressions[0]: CallExpression[612,636]
                  callee: MemberExpression[612,623]
                    object: Identifier[612,619] name="console"
                    property: Identifier[620,623] name="log"
                  arguments: Literal[624,635] value="split key" raw="\"split key\""
                expressions[1]: Literal[638,645] value="split" raw="\"split\""
            arguments: Literal[648,651] value="_" raw="\"_\""
          property: SequenceExpression[657,688]
            expressions[0]: CallExpression[657,680]
              callee: MemberExpression[657,668]
                object: Identifier[657,664] name="console"
                property: Identifier[665,668] name="log"
              arguments: Literal[669,679] value="join key" raw="\"join key\""
            expressions[1]: Literal[682,688] value="join" raw="\"join\""
        arguments: Literal[691,694] value="-" raw="\"-\""
  body[6]: ExpressionStatement[699,836]
    expression: CallExpression[699,835]
      callee: MemberExpression[699,710]
        object: Identifier[699,706] name="console"
        property: Identifier[707,710] name="log"
      arguments[0]: Literal[713,721] value="spread" raw="\"spread\""
      arguments[1]: CallExpression[724,833]
        callee: MemberExpression[724,828]
          object: CallExpression[724,820]
            callee: MemberExpression[724,738]
              object: Literal[724,729] value="a_b" raw="\"a_b\""
              property: Identifier[733,738] name="split"
            arguments: SpreadElement[743,816]
              argument: CallExpression[746,816]
                callee: FunctionExpression[747,813] generator
                  body: BlockStatement[760,813]
                    body[0]: ExpressionStatement[766,793]
                      expression: CallExpression[766,792]
                        callee: MemberExpression[766,777]
                          object: Identifier[766,773] name="console"
                          property: Identifier[774,777] name="log"
                        arguments: Literal[778,791] value="spread args" raw="\"spread args\""
                    body[1]: ExpressionStatement[798,808]
                      expression: YieldExpression[798,807]
                        argument: Literal[804,807] value="_" raw="\"_\""
          property: Identifier[824,828] name="join"
        arguments: Literal[829,832] value="-" raw="\"-\""
  body[7]: TryStatement[837,992]
    block: BlockStatement[841,944]
      body: ExpressionStatement[844,942]
        expression: CallExpression[844,941]
          callee: MemberExpression[844,855]
            object: Identifier[844,851] name="console"
            property: Identifier[852,855] name="log"
          arguments: CallExpression[859,938]
            callee: MemberExpression[859,933]
              object: CallExpression[859,924]
                callee: MemberExpression[859,874]
                  object: Literal[859,864] value="a_b" raw="\"a_b\""
                  property: Identifier[869,874] name="split"
                arguments[0]: Literal[875,878] value="_" raw="\"_\""
                arguments[1]: ObjectExpression[880,923]
                  properties: Property[886,918] method kind="init"
                    key: Identifier[886,893] name="valueOf"
                    value: FunctionExpression[893,918]
                      body: BlockStatement[896,918]
                        body: ThrowStatement[903,912]
                          argument: Literal[909,911] value=23 raw="23"
              property: Identifier[929,933] name="join"
            arguments: Literal[934,937] value="-" raw="\"-\""
    handler: CatchClause[945,992]
      param: Identifier[952,957] name="error"
      body: BlockStatement[959,992]
        body: ExpressionStatement[962,990]
          expression: CallExpression[962,989]
            callee: MemberExpression[962,973]
              object: Identifier[962,969] name="console"
              property: Identifier[970,973] name="log"
            arguments[0]: Literal[974,981] value="throw" raw="\"throw\""
            arguments[1]: Identifier[983,988] name="error"
```

## prints {"mode":"beautify"}: code

```
console.log(
  "separator",
  "a_b".split({
    toString() {
      console.log("convert separator");
      return "_";
    },
  })
    .join("-")
);
console.log(
  "limit",
  "a_b".split("_", {
    valueOf() {
      console.log("convert limit");
      return 1;
    },
  })
    .join("-")
);
console.log(
  "getter",
  {
    get text() {
      console.log("get");
      return "a_b";
    },
  }.text
    .split("_")
    .join("-")
);
globalThis.optionalSplitJoin = (value) => value?.split("_")?.join("-");
console.log(
  "optional",
  globalThis.optionalSplitJoin(null),
  globalThis.optionalSplitJoin("a_b")
);
console.log(
  "computed",
  "a_b"[console.log("split key"), "split"]("_")[
    console.log("join key"), "join"
  ]("-")
);
console.log(
  "spread",
  "a_b".split(
    ...function* () {
      console.log("spread args");
      yield "_";
    }()
  )
    .join("-")
);
try {
  console.log(
    "a_b".split("_", {
      valueOf() {
        throw 23;
      },
    })
      .join("-")
  );
} catch (error) {
  console.log("throw", error);
}
```

## prints {"mode":"minify"}: code

```
console.log("separator","a_b".split({toString(){console.log("convert separator");return"_"}}).join("-"));console.log("limit","a_b".split("_",{valueOf(){console.log("convert limit");return 1}}).join("-"));console.log("getter",{get text(){console.log("get");return"a_b"}}.text.split("_").join("-"));globalThis.optionalSplitJoin=value=>value?.split("_")?.join("-");console.log("optional",globalThis.optionalSplitJoin(null),globalThis.optionalSplitJoin("a_b"));console.log("computed","a_b"[console.log("split key"),"split"]("_")[console.log("join key"),"join"]("-"));console.log("spread","a_b".split(...function*(){console.log("spread args");yield"_"}()).join("-"));try{console.log("a_b".split("_",{valueOf(){throw 23}}).join("-"))}catch(error){console.log("throw",error)}
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_getters":false,"pure_conversions":false},"mangle":true}: code

```
console.log("separator","a_b".split({toString:()=>(console.log("convert separator"),"_")}).join("-"));console.log("limit","a_b".split("_",{valueOf:()=>(console.log("convert limit"),1)}).join("-"));console.log("getter",{get text(){return console.log("get"),"a_b"}}.text.split("_").join("-"));globalThis.optionalSplitJoin=o=>o?.split("_")?.join("-");console.log("optional",globalThis.optionalSplitJoin(null),globalThis.optionalSplitJoin("a_b"));console.log("computed","a_b"[console.log("split key"),"split"]("_")[console.log("join key"),"join"]("-"));console.log("spread","a_b".split(...function*(){console.log("spread args");yield"_"}()).join("-"));try{console.log("a_b".split("_",{valueOf(){throw 23}}).join("-"))}catch(o){console.log("throw",o)}
```

## prints {"mode":"minify","compress":{"toplevel":true,"evaluate":false},"mangle":true}: code

```
console.log("separator","a_b".split({toString:()=>(console.log("convert separator"),"_")}).join("-"));console.log("limit","a_b".split("_",{valueOf:()=>(console.log("convert limit"),1)}).join("-"));console.log("getter",{get text(){return console.log("get"),"a_b"}}.text.split("_").join("-"));globalThis.optionalSplitJoin=o=>o?.split("_")?.join("-");console.log("optional",globalThis.optionalSplitJoin(null),globalThis.optionalSplitJoin("a_b"));console.log("computed","a_b"[console.log("split key"),"split"]("_")[console.log("join key"),"join"]("-"));console.log("spread","a_b".split(...function*(){console.log("spread args");yield"_"}()).join("-"));try{console.log("a_b".split("_",{valueOf(){throw 23}}).join("-"))}catch(o){console.log("throw",o)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"format":{"comments":"all"}}: code

```
console.log("separator","a_b".split({toString:()=>(console.log("convert separator"),"_")}).join("-"));console.log("limit","a_b".split("_",{valueOf:()=>(console.log("convert limit"),1)}).join("-"));console.log("getter",{get text(){return console.log("get"),"a_b"}}.text.split("_").join("-"));globalThis.optionalSplitJoin=o=>o?.split("_")?.join("-");console.log("optional",globalThis.optionalSplitJoin(null),globalThis.optionalSplitJoin("a_b"));console.log("computed","a_b"[console.log("split key"),"split"]("_")[console.log("join key"),"join"]("-"));console.log("spread","a_b".split(...function*(){console.log("spread args");yield"_"}()).join("-"));try{console.log("a_b".split("_",{valueOf(){throw 23}}).join("-"))}catch(o){console.log("throw",o)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false,"sourceType":"script"}: code

```
console.log("separator","a_b".split({toString:()=>(console.log("convert separator"),"_")}).join("-")),console.log("limit","a_b".split("_",{valueOf:()=>(console.log("convert limit"),1)}).join("-")),console.log("getter",{get text(){return console.log("get"),"a_b"}}.text.split("_").join("-")),globalThis.optionalSplitJoin=value=>value?.split("_")?.join("-"),console.log("optional",globalThis.optionalSplitJoin(null),globalThis.optionalSplitJoin("a_b")),console.log("computed","a_b"[console.log("split key"),"split"]("_")[console.log("join key"),"join"]("-")),console.log("spread","a_b".split(...function*(){console.log("spread args"),yield"_"}()).join("-"));try{console.log("a_b".split("_",{valueOf(){throw 23}}).join("-"))}catch(error){console.log("throw",error)}
```

## prints {"mode":"copy"}: code

```
console.log(
	"separator",
	"a_b"
		.split({
			toString() {
				console.log("convert separator");
				return "_";
			}
		})
		.join("-")
);
console.log(
	"limit",
	"a_b"
		.split("_", {
			valueOf() {
				console.log("convert limit");
				return 1;
			}
		})
		.join("-")
);
console.log(
	"getter",
	{
		get text() {
			console.log("get");
			return "a_b";
		}
	}.text
		.split("_")
		.join("-")
);
globalThis.optionalSplitJoin = (value) => value?.split("_")?.join("-");
console.log(
	"optional",
	globalThis.optionalSplitJoin(null),
	globalThis.optionalSplitJoin("a_b")
);
console.log(
	"computed",
	"a_b"
		[(console.log("split key"), "split")]("_")
		[(console.log("join key"), "join")]("-")
);
console.log(
	"spread",
	"a_b"
		.split(
			...(function* () {
				console.log("spread args");
				yield "_";
			})()
		)
		.join("-")
);
try {
	console.log(
		"a_b"
			.split("_", {
				valueOf() {
					throw 23;
				}
			})
			.join("-")
	);
} catch (error) {
	console.log("throw", error);
}

```
