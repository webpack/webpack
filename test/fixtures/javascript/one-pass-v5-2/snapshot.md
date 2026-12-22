## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] ,[20,21] name[22,30] )[30,31] {[32,33] if[35,37] ([38,39] name[39,44] )[44,45] return[46,52] name[53,58] ;[58,59] return[61,67] name[68,76] ([76,77] )[77,78] ;[78,79] }[80,81] name[82,89] .[89,90] name[90,93] ([93,94] name[94,99] ([99,100] string[100,107|101,106]="given" ,[107,108] name[109,115] )[115,116] ,[116,117] name[118,123] ([123,124] string[124,126|125,125]="" ,[126,127] ([128,129] )[129,130] =>[131,133] string[134,144|135,143]="fallback" )[144,145] )[145,146] ;[146,147] function[148,156] name[157,165] ([165,166] name[166,171] )[171,172] {[173,174] if[176,178] ([179,180] name[180,185] )[185,186] {[187,188] return[191,197] name[198,203] ;[203,204] }[206,207] else[208,212] {[213,214] return[217,223] string[224,230|225,229]="else" ;[230,231] }[233,234] }[235,236] name[237,244] .[244,245] name[245,248] ([248,249] name[249,257] ([257,258] num[258,259] )[259,260] ,[260,261] name[262,270] ([270,271] num[271,272] )[272,273] )[273,274] ;[274,275] function[276,284] name[285,291] ([291,292] name[292,297] ,[297,298] name[299,304] )[304,305] {[306,307] if[309,311] ([312,313] name[313,318] )[318,319] return[320,326] name[327,332] ;[332,333] return[335,341] name[342,347] ||[348,350] string[351,357|352,356]="none" ;[357,358] }[359,360] name[361,368] .[368,369] name[369,372] ([372,373] name[373,379] ([379,380] num[380,381] ,[381,382] num[383,384] )[384,385] ,[385,386] name[387,393] ([393,394] num[394,395] ,[395,396] num[397,398] )[398,399] ,[399,400] name[401,407] ([407,408] num[408,409] ,[409,410] num[411,412] )[412,413] )[413,414] ;[414,415] function[416,424] name[425,436] ([436,437] name[437,442] ,[442,443] name[444,449] )[449,450] {[451,452] if[454,456] ([457,458] name[458,463] )[463,464] return[465,471] name[472,477] ;[477,478] return[480,486] name[487,492] ?[493,494] string[495,500|496,499]="yes" :[501,502] string[503,507|504,506]="no" ;[507,508] }[509,510] name[511,518] .[518,519] name[519,522] ([522,523] name[523,534] ([534,535] num[535,536] ,[536,537] num[538,539] )[539,540] ,[540,541] name[542,553] ([553,554] num[554,555] ,[555,556] num[557,558] )[558,559] ,[559,560] name[561,572] ([572,573] num[573,574] ,[574,575] num[576,577] )[577,578] )[578,579] ;[579,580] function[581,589] name[590,597] ([597,598] name[598,603] ,[603,604] name[605,610] )[610,611] {[612,613] if[615,617] ([618,619] name[619,624] )[624,625] return[626,632] name[633,638] ;[638,639] return[641,647] name[648,653] ??[654,656] string[657,666|658,665]="nullish" ;[666,667] }[668,669] name[670,677] .[677,678] name[678,681] ([681,682] name[682,689] ([689,690] num[690,691] ,[691,692] num[693,694] )[694,695] ,[695,696] name[697,704] ([704,705] num[705,706] ,[706,707] null[708,712] )[712,713] )[713,714] ;[714,715] function[716,724] name[725,732] ([732,733] name[733,738] ,[738,739] name[740,745] )[745,746] {[747,748] if[750,752] ([753,754] name[754,759] )[759,760] return[761,767] name[768,773] ;[773,774] return[776,782] string[783,792|784,791]="differs" ;[792,793] }[794,795] name[796,803] .[803,804] name[804,807] ([807,808] name[808,815] ([815,816] num[816,817] ,[817,818] num[819,820] )[820,821] ,[821,822] name[823,830] ([830,831] num[831,832] ,[832,833] num[834,835] )[835,836] )[836,837] ;[837,838] function[839,847] name[848,862] ([862,863] name[863,868] ,[868,869] name[870,875] )[875,876] {[877,878] if[880,882] ([883,884] name[884,889] )[889,890] return[891,897] comment[898,910|900,908|898,900]/* name[911,916] ;[916,917] return[919,925] name[926,931] ;[931,932] }[933,934] name[935,942] .[942,943] name[943,946] ([946,947] name[947,961] ([961,962] num[962,963] ,[963,964] num[965,966] )[966,967] ,[967,968] name[969,983] ([983,984] num[984,985] ,[985,986] num[987,988] )[988,989] )[989,990] ;[990,991] end=992
```

## parses: tree

```
Program[0,992] sourceType="module"
  body[0]: FunctionDeclaration[0,81]
    id: Identifier[9,14] name="first"
    params[0]: Identifier[15,20] name="value"
    params[1]: Identifier[22,30] name="fallback"
    body: BlockStatement[32,81]
      body[0]: IfStatement[35,59]
        test: Identifier[39,44] name="value"
        consequent: ReturnStatement[46,59]
          argument: Identifier[53,58] name="value"
      body[1]: ReturnStatement[61,79]
        argument: CallExpression[68,78]
          callee: Identifier[68,76] name="fallback"
  body[1]: ExpressionStatement[82,147]
    expression: CallExpression[82,146]
      callee: MemberExpression[82,93]
        object: Identifier[82,89] name="console"
        property: Identifier[90,93] name="log"
      arguments[0]: CallExpression[94,116]
        callee: Identifier[94,99] name="first"
        arguments[0]: Literal[100,107] value="given" raw="\"given\""
        arguments[1]: Identifier[109,115] name="String"
      arguments[1]: CallExpression[118,145]
        callee: Identifier[118,123] name="first"
        arguments[0]: Literal[124,126] raw="\"\""
        arguments[1]: ArrowFunctionExpression[128,144] expression
          body: Literal[134,144] value="fallback" raw="\"fallback\""
  body[2]: FunctionDeclaration[148,236]
    id: Identifier[157,165] name="withElse"
    params: Identifier[166,171] name="value"
    body: BlockStatement[173,236]
      body: IfStatement[176,234]
        test: Identifier[180,185] name="value"
        consequent: BlockStatement[187,207]
          body: ReturnStatement[191,204]
            argument: Identifier[198,203] name="value"
        alternate: BlockStatement[213,234]
          body: ReturnStatement[217,231]
            argument: Literal[224,230] value="else" raw="\"else\""
  body[3]: ExpressionStatement[237,275]
    expression: CallExpression[237,274]
      callee: MemberExpression[237,248]
        object: Identifier[237,244] name="console"
        property: Identifier[245,248] name="log"
      arguments[0]: CallExpression[249,260]
        callee: Identifier[249,257] name="withElse"
        arguments: Literal[258,259] value=1 raw="1"
      arguments[1]: CallExpression[262,273]
        callee: Identifier[262,270] name="withElse"
        arguments: Literal[271,272] value=0 raw="0"
  body[4]: FunctionDeclaration[276,360]
    id: Identifier[285,291] name="joined"
    params[0]: Identifier[292,297] name="value"
    params[1]: Identifier[299,304] name="other"
    body: BlockStatement[306,360]
      body[0]: IfStatement[309,333]
        test: Identifier[313,318] name="value"
        consequent: ReturnStatement[320,333]
          argument: Identifier[327,332] name="value"
      body[1]: ReturnStatement[335,358]
        argument: LogicalExpression[342,357] operator="||"
          left: Identifier[342,347] name="other"
          right: Literal[351,357] value="none" raw="\"none\""
  body[5]: ExpressionStatement[361,415]
    expression: CallExpression[361,414]
      callee: MemberExpression[361,372]
        object: Identifier[361,368] name="console"
        property: Identifier[369,372] name="log"
      arguments[0]: CallExpression[373,385]
        callee: Identifier[373,379] name="joined"
        arguments[0]: Literal[380,381] value=1 raw="1"
        arguments[1]: Literal[383,384] value=2 raw="2"
      arguments[1]: CallExpression[387,399]
        callee: Identifier[387,393] name="joined"
        arguments[0]: Literal[394,395] value=0 raw="0"
        arguments[1]: Literal[397,398] value=2 raw="2"
      arguments[2]: CallExpression[401,413]
        callee: Identifier[401,407] name="joined"
        arguments[0]: Literal[408,409] value=0 raw="0"
        arguments[1]: Literal[411,412] value=0 raw="0"
  body[6]: FunctionDeclaration[416,510]
    id: Identifier[425,436] name="conditional"
    params[0]: Identifier[437,442] name="value"
    params[1]: Identifier[444,449] name="other"
    body: BlockStatement[451,510]
      body[0]: IfStatement[454,478]
        test: Identifier[458,463] name="value"
        consequent: ReturnStatement[465,478]
          argument: Identifier[472,477] name="value"
      body[1]: ReturnStatement[480,508]
        argument: ConditionalExpression[487,507]
          test: Identifier[487,492] name="other"
          consequent: Literal[495,500] value="yes" raw="\"yes\""
          alternate: Literal[503,507] value="no" raw="\"no\""
  body[7]: ExpressionStatement[511,580]
    expression: CallExpression[511,579]
      callee: MemberExpression[511,522]
        object: Identifier[511,518] name="console"
        property: Identifier[519,522] name="log"
      arguments[0]: CallExpression[523,540]
        callee: Identifier[523,534] name="conditional"
        arguments[0]: Literal[535,536] value=1 raw="1"
        arguments[1]: Literal[538,539] value=0 raw="0"
      arguments[1]: CallExpression[542,559]
        callee: Identifier[542,553] name="conditional"
        arguments[0]: Literal[554,555] value=0 raw="0"
        arguments[1]: Literal[557,558] value=1 raw="1"
      arguments[2]: CallExpression[561,578]
        callee: Identifier[561,572] name="conditional"
        arguments[0]: Literal[573,574] value=0 raw="0"
        arguments[1]: Literal[576,577] value=0 raw="0"
  body[8]: FunctionDeclaration[581,669]
    id: Identifier[590,597] name="nullish"
    params[0]: Identifier[598,603] name="value"
    params[1]: Identifier[605,610] name="other"
    body: BlockStatement[612,669]
      body[0]: IfStatement[615,639]
        test: Identifier[619,624] name="value"
        consequent: ReturnStatement[626,639]
          argument: Identifier[633,638] name="value"
      body[1]: ReturnStatement[641,667]
        argument: LogicalExpression[648,666] operator="??"
          left: Identifier[648,653] name="other"
          right: Literal[657,666] value="nullish" raw="\"nullish\""
  body[9]: ExpressionStatement[670,715]
    expression: CallExpression[670,714]
      callee: MemberExpression[670,681]
        object: Identifier[670,677] name="console"
        property: Identifier[678,681] name="log"
      arguments[0]: CallExpression[682,695]
        callee: Identifier[682,689] name="nullish"
        arguments[0]: Literal[690,691] value=1 raw="1"
        arguments[1]: Literal[693,694] value=2 raw="2"
      arguments[1]: CallExpression[697,713]
        callee: Identifier[697,704] name="nullish"
        arguments[0]: Literal[705,706] value=0 raw="0"
        arguments[1]: Literal[708,712] raw="null"
  body[10]: FunctionDeclaration[716,795]
    id: Identifier[725,732] name="differs"
    params[0]: Identifier[733,738] name="value"
    params[1]: Identifier[740,745] name="other"
    body: BlockStatement[747,795]
      body[0]: IfStatement[750,774]
        test: Identifier[754,759] name="value"
        consequent: ReturnStatement[761,774]
          argument: Identifier[768,773] name="other"
      body[1]: ReturnStatement[776,793]
        argument: Literal[783,792] value="differs" raw="\"differs\""
  body[11]: ExpressionStatement[796,838]
    expression: CallExpression[796,837]
      callee: MemberExpression[796,807]
        object: Identifier[796,803] name="console"
        property: Identifier[804,807] name="log"
      arguments[0]: CallExpression[808,821]
        callee: Identifier[808,815] name="differs"
        arguments[0]: Literal[816,817] value=1 raw="1"
        arguments[1]: Literal[819,820] value=2 raw="2"
      arguments[1]: CallExpression[823,836]
        callee: Identifier[823,830] name="differs"
        arguments[0]: Literal[831,832] value=0 raw="0"
        arguments[1]: Literal[834,835] value=2 raw="2"
  body[12]: FunctionDeclaration[839,934]
    id: Identifier[848,862] name="commentedValue"
    params[0]: Identifier[863,868] name="value"
    params[1]: Identifier[870,875] name="other"
    body: BlockStatement[877,934]
      body[0]: IfStatement[880,917]
        test: Identifier[884,889] name="value"
        consequent: ReturnStatement[891,917]
          argument: Identifier[911,916] name="value"
      body[1]: ReturnStatement[919,932]
        argument: Identifier[926,931] name="other"
  body[13]: ExpressionStatement[935,991]
    expression: CallExpression[935,990]
      callee: MemberExpression[935,946]
        object: Identifier[935,942] name="console"
        property: Identifier[943,946] name="log"
      arguments[0]: CallExpression[947,967]
        callee: Identifier[947,961] name="commentedValue"
        arguments[0]: Literal[962,963] value=1 raw="1"
        arguments[1]: Literal[965,966] value=2 raw="2"
      arguments[1]: CallExpression[969,989]
        callee: Identifier[969,983] name="commentedValue"
        arguments[0]: Literal[984,985] value=0 raw="0"
        arguments[1]: Literal[987,988] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function first(value, fallback) {
  if (value) return value;
  return fallback();
}
console.log(first("given", String), first("", () => "fallback"));
function withElse(value) {
  if (value) {
    return value;
  } else {
    return "else";
  }
}
console.log(withElse(1), withElse(0));
function joined(value, other) {
  if (value) return value;
  return other || "none";
}
console.log(joined(1, 2), joined(0, 2), joined(0, 0));
function conditional(value, other) {
  if (value) return value;
  return other ? "yes" : "no";
}
console.log(conditional(1, 0), conditional(0, 1), conditional(0, 0));
function nullish(value, other) {
  if (value) return value;
  return other ?? "nullish";
}
console.log(nullish(1, 2), nullish(0, null));
function differs(value, other) {
  if (value) return other;
  return "differs";
}
console.log(differs(1, 2), differs(0, 2));
function commentedValue(value, other) {
  if (value) return value;
  return other;
}
console.log(commentedValue(1, 2), commentedValue(0, 2));
```

## prints {"mode":"minify"}: code

```
function first(value,fallback){if(value)return value;return fallback()}console.log(first("given",String),first("",()=>"fallback"));function withElse(value){if(value){return value}else{return"else"}}console.log(withElse(1),withElse(0));function joined(value,other){if(value)return value;return other||"none"}console.log(joined(1,2),joined(0,2),joined(0,0));function conditional(value,other){if(value)return value;return other?"yes":"no"}console.log(conditional(1,0),conditional(0,1),conditional(0,0));function nullish(value,other){if(value)return value;return other??"nullish"}console.log(nullish(1,2),nullish(0,null));function differs(value,other){if(value)return other;return"differs"}console.log(differs(1,2),differs(0,2));function commentedValue(value,other){if(value)return value;return other}console.log(commentedValue(1,2),commentedValue(0,2));
```

## prints {"mode":"copy"}: code

```
function first(value, fallback) {
	if (value) return value;
	return fallback();
}
console.log(first("given", String), first("", () => "fallback"));
function withElse(value) {
	if (value) {
		return value;
	} else {
		return "else";
	}
}
console.log(withElse(1), withElse(0));
function joined(value, other) {
	if (value) return value;
	return other || "none";
}
console.log(joined(1, 2), joined(0, 2), joined(0, 0));
function conditional(value, other) {
	if (value) return value;
	return other ? "yes" : "no";
}
console.log(conditional(1, 0), conditional(0, 1), conditional(0, 0));
function nullish(value, other) {
	if (value) return value;
	return other ?? "nullish";
}
console.log(nullish(1, 2), nullish(0, null));
function differs(value, other) {
	if (value) return other;
	return "differs";
}
console.log(differs(1, 2), differs(0, 2));
function commentedValue(value, other) {
	if (value) return /*! value */ value;
	return other;
}
console.log(commentedValue(1, 2), commentedValue(0, 2));

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function first(value,fallback){return value||fallback()}console.log(first("given",String),first("",()=>"fallback"));function withElse(value){return value||"else"}console.log(withElse(1),withElse(0));function joined(value,other){return value||other||"none"}console.log(joined(1,2),joined(0,2),joined(0,0));function conditional(value,other){return value?value:other?"yes":"no"}console.log(conditional(1,0),conditional(0,1),conditional(0,0));function nullish(value,other){return value?value:other??"nullish"}console.log(nullish(1,2),nullish(0,null));function differs(value,other){return value?other:"differs"}console.log(differs(1,2),differs(0,2));function commentedValue(value,other){return value?/*! value */value:other}console.log(commentedValue(1,2),commentedValue(0,2));
```
