## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[28,29] name[31,34] .[34,35] name[35,39] ([39,40] name[40,41] )[41,42] ;[42,43] return[45,51] name[52,53] ;[53,54] }[55,56] var[57,60] name[61,62] =[63,64] string[65,71|66,70]="FAIL" ;[71,72] switch[73,79] ([80,81] num[81,82] )[82,83] {[84,85] case[87,91] ([92,93] ([93,94] name[94,95] =[96,97] string[98,104|99,103]="PASS" )[104,105] ,[105,106] num[107,108] )[108,109] :[109,110] }[111,112] name[113,120] .[120,121] name[121,124] ([124,125] name[125,126] )[126,127] ;[127,128] var[129,132] name[133,134] =[135,136] num[137,138] ,[138,139] name[141,142] =[143,144] num[145,146] ;[146,147] switch[148,154] ([155,156] true[156,160] )[160,161] {[162,163] case[165,169] ([170,171] name[171,172] ,[172,173] true[174,178] )[178,179] :[179,180] default[182,189] :[189,190] name[193,194] =[195,196] num[197,198] ;[198,199] case[201,205] true[206,210] :[210,211] }[212,213] name[214,221] .[221,222] name[222,225] ([225,226] name[226,227] ,[227,228] name[229,230] )[230,231] ;[231,232] switch[233,239] ([240,241] num[241,242] )[242,243] {[244,245] case[247,251] ([252,253] name[253,254] ([254,255] num[255,256] )[256,257] ,[257,258] num[259,260] )[260,261] :[261,262] name[265,266] ([266,267] num[267,268] )[268,269] ;[269,270] default[272,279] :[279,280] name[283,284] ([284,285] num[285,286] )[286,287] ;[287,288] case[290,294] ([295,296] name[296,297] ([297,298] num[298,299] )[299,300] ,[300,301] num[302,303] )[303,304] :[304,305] name[308,309] ([309,310] num[310,311] )[311,312] ;[312,313] }[314,315] switch[316,322] ([323,324] num[324,325] )[325,326] {[327,328] case[330,334] ([335,336] name[336,337] ([337,338] num[338,339] )[339,340] ,[340,341] num[342,343] )[343,344] :[344,345] name[348,349] ([349,350] num[350,351] )[351,352] ;[352,353] case[355,359] null[360,364] .[364,365] name[365,366] :[366,367] name[370,371] ([371,372] num[372,373] )[373,374] ;[374,375] }[376,377] var[378,381] name[382,383] =[384,385] num[386,387] ;[387,388] try[389,392] {[393,394] switch[396,402] ([403,404] num[404,405] )[405,406] {[407,408] case[411,415] ([416,417] name[417,418] ([418,419] num[419,420] )[420,421] ,[421,422] name[423,424] )[424,425] :[425,426] break[430,435] ;[435,436] case[439,443] num[444,445] :[445,446] break[450,455] ;[455,456] default[459,466] :[466,467] name[471,474] name[475,476] ;[476,477] }[479,480] }[481,482] catch[483,488] ([489,490] name[490,491] )[491,492] {[493,494] name[496,497] ([497,498] name[498,499] .[499,500] name[500,504] )[504,505] ;[505,506] }[507,508] var[509,512] name[513,514] =[515,516] {[517,518] name[520,523] name[524,525] ([525,526] name[526,527] )[527,528] {[529,530] name[533,534] ([534,535] string[535,540|536,539]="set" +/-[541,542] name[543,544] )[544,545] ;[545,546] }[548,549] }[550,551] ;[551,552] switch[553,559] ([560,561] num[561,562] )[562,563] {[564,565] case[567,571] ([572,573] name[573,574] .[574,575] name[575,576] =[577,578] num[579,580] )[580,581] :[581,582] name[585,586] ([586,587] num[587,589] )[589,590] ;[590,591] case[593,597] ([598,599] name[599,600] .[600,601] name[601,602] =[603,604] num[605,606] )[606,607] :[607,608] name[611,612] ([612,613] num[613,615] )[615,616] ;[616,617] }[618,619] name[620,627] .[627,628] name[628,631] ([631,632] name[632,635] .[635,636] name[636,640] ([640,641] string[641,644|642,643]="," )[644,645] )[645,646] ;[646,647] end=648
```

## parses: tree

```
Program[0,648] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,56]
    id: Identifier[23,24] name="f"
    params: Identifier[25,26] name="v"
    body: BlockStatement[28,56]
      body[0]: ExpressionStatement[31,43]
        expression: CallExpression[31,42]
          callee: MemberExpression[31,39]
            object: Identifier[31,34] name="log"
            property: Identifier[35,39] name="push"
          arguments: Identifier[40,41] name="v"
      body[1]: ReturnStatement[45,54]
        argument: Identifier[52,53] name="v"
  body[2]: VariableDeclaration[57,72] kind="var"
    declarations: VariableDeclarator[61,71]
      id: Identifier[61,62] name="c"
      init: Literal[65,71] value="FAIL" raw="\"FAIL\""
  body[3]: SwitchStatement[73,112]
    discriminant: Literal[81,82] value=0 raw="0"
    cases: SwitchCase[87,110]
      test: SequenceExpression[93,108]
        expressions[0]: AssignmentExpression[94,104] operator="="
          left: Identifier[94,95] name="c"
          right: Literal[98,104] value="PASS" raw="\"PASS\""
        expressions[1]: Literal[107,108] value=0 raw="0"
  body[4]: ExpressionStatement[113,128]
    expression: CallExpression[113,127]
      callee: MemberExpression[113,124]
        object: Identifier[113,120] name="console"
        property: Identifier[121,124] name="log"
      arguments: Identifier[125,126] name="c"
  body[5]: VariableDeclaration[129,147] kind="var"
    declarations[0]: VariableDeclarator[133,138]
      id: Identifier[133,134] name="a"
      init: Literal[137,138] value=0 raw="0"
    declarations[1]: VariableDeclarator[141,146]
      id: Identifier[141,142] name="b"
      init: Literal[145,146] value=1 raw="1"
  body[6]: SwitchStatement[148,213]
    discriminant: Literal[156,160] value=true raw="true"
    cases[0]: SwitchCase[165,180]
      test: SequenceExpression[171,178]
        expressions[0]: Identifier[171,172] name="a"
        expressions[1]: Literal[174,178] value=true raw="true"
    cases[1]: SwitchCase[182,199]
      consequent: ExpressionStatement[193,199]
        expression: AssignmentExpression[193,198] operator="="
          left: Identifier[193,194] name="b"
          right: Literal[197,198] value=2 raw="2"
    cases[2]: SwitchCase[201,211]
      test: Literal[206,210] value=true raw="true"
  body[7]: ExpressionStatement[214,232]
    expression: CallExpression[214,231]
      callee: MemberExpression[214,225]
        object: Identifier[214,221] name="console"
        property: Identifier[222,225] name="log"
      arguments[0]: Identifier[226,227] name="a"
      arguments[1]: Identifier[229,230] name="b"
  body[8]: SwitchStatement[233,315]
    discriminant: Literal[241,242] value=3 raw="3"
    cases[0]: SwitchCase[247,270]
      test: SequenceExpression[253,260]
        expressions[0]: CallExpression[253,257]
          callee: Identifier[253,254] name="f"
          arguments: Literal[255,256] value=1 raw="1"
        expressions[1]: Literal[259,260] value=1 raw="1"
      consequent: ExpressionStatement[265,270]
        expression: CallExpression[265,269]
          callee: Identifier[265,266] name="f"
          arguments: Literal[267,268] value=2 raw="2"
    cases[1]: SwitchCase[272,288]
      consequent: ExpressionStatement[283,288]
        expression: CallExpression[283,287]
          callee: Identifier[283,284] name="f"
          arguments: Literal[285,286] value=3 raw="3"
    cases[2]: SwitchCase[290,313]
      test: SequenceExpression[296,303]
        expressions[0]: CallExpression[296,300]
          callee: Identifier[296,297] name="f"
          arguments: Literal[298,299] value=4 raw="4"
        expressions[1]: Literal[302,303] value=2 raw="2"
      consequent: ExpressionStatement[308,313]
        expression: CallExpression[308,312]
          callee: Identifier[308,309] name="f"
          arguments: Literal[310,311] value=5 raw="5"
  body[9]: SwitchStatement[316,377]
    discriminant: Literal[324,325] value=1 raw="1"
    cases[0]: SwitchCase[330,353]
      test: SequenceExpression[336,343]
        expressions[0]: CallExpression[336,340]
          callee: Identifier[336,337] name="f"
          arguments: Literal[338,339] value=6 raw="6"
        expressions[1]: Literal[342,343] value=1 raw="1"
      consequent: ExpressionStatement[348,353]
        expression: CallExpression[348,352]
          callee: Identifier[348,349] name="f"
          arguments: Literal[350,351] value=7 raw="7"
    cases[1]: SwitchCase[355,375]
      test: MemberExpression[360,366]
        object: Literal[360,364] raw="null"
        property: Identifier[365,366] name="x"
      consequent: ExpressionStatement[370,375]
        expression: CallExpression[370,374]
          callee: Identifier[370,371] name="f"
          arguments: Literal[372,373] value=8 raw="8"
  body[10]: VariableDeclaration[378,388] kind="var"
    declarations: VariableDeclarator[382,387]
      id: Identifier[382,383] name="y"
      init: Literal[386,387] value=5 raw="5"
  body[11]: TryStatement[389,508]
    block: BlockStatement[393,482]
      body: SwitchStatement[396,480]
        discriminant: Literal[404,405] value=1 raw="1"
        cases[0]: SwitchCase[411,436]
          test: SequenceExpression[417,424]
            expressions[0]: CallExpression[417,421]
              callee: Identifier[417,418] name="f"
              arguments: Literal[419,420] value=9 raw="9"
            expressions[1]: Identifier[423,424] name="y"
          consequent: BreakStatement[430,436]
        cases[1]: SwitchCase[439,456]
          test: Literal[444,445] value=1 raw="1"
          consequent: BreakStatement[450,456]
        cases[2]: SwitchCase[459,477]
          consequent: VariableDeclaration[471,477] kind="let"
            declarations: VariableDeclarator[475,476]
              id: Identifier[475,476] name="y"
    handler: CatchClause[483,508]
      param: Identifier[490,491] name="e"
      body: BlockStatement[493,508]
        body: ExpressionStatement[496,506]
          expression: CallExpression[496,505]
            callee: Identifier[496,497] name="f"
            arguments: MemberExpression[498,504]
              object: Identifier[498,499] name="e"
              property: Identifier[500,504] name="name"
  body[12]: VariableDeclaration[509,552] kind="var"
    declarations: VariableDeclarator[513,551]
      id: Identifier[513,514] name="o"
      init: ObjectExpression[517,551]
        properties: Property[520,549] kind="set"
          key: Identifier[524,525] name="s"
          value: FunctionExpression[525,549]
            params: Identifier[526,527] name="v"
            body: BlockStatement[529,549]
              body: ExpressionStatement[533,546]
                expression: CallExpression[533,545]
                  callee: Identifier[533,534] name="f"
                  arguments: BinaryExpression[535,544] operator="+"
                    left: Literal[535,540] value="set" raw="\"set\""
                    right: Identifier[543,544] name="v"
  body[13]: SwitchStatement[553,619]
    discriminant: Literal[561,562] value=2 raw="2"
    cases[0]: SwitchCase[567,591]
      test: AssignmentExpression[573,580] operator="="
        left: MemberExpression[573,576]
          object: Identifier[573,574] name="o"
          property: Identifier[575,576] name="s"
        right: Literal[579,580] value=1 raw="1"
      consequent: ExpressionStatement[585,591]
        expression: CallExpression[585,590]
          callee: Identifier[585,586] name="f"
          arguments: Literal[587,589] value=10 raw="10"
    cases[1]: SwitchCase[593,617]
      test: AssignmentExpression[599,606] operator="="
        left: MemberExpression[599,602]
          object: Identifier[599,600] name="o"
          property: Identifier[601,602] name="s"
        right: Literal[605,606] value=2 raw="2"
      consequent: ExpressionStatement[611,617]
        expression: CallExpression[611,616]
          callee: Identifier[611,612] name="f"
          arguments: Literal[613,615] value=11 raw="11"
  body[14]: ExpressionStatement[620,647]
    expression: CallExpression[620,646]
      callee: MemberExpression[620,631]
        object: Identifier[620,627] name="console"
        property: Identifier[628,631] name="log"
      arguments: CallExpression[632,645]
        callee: MemberExpression[632,640]
          object: Identifier[632,635] name="log"
          property: Identifier[636,640] name="join"
        arguments: Literal[641,644] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var log = [];
function f(v) {
  log.push(v);
  return v;
}
var c = "FAIL";
switch (0) {
  case c = "PASS", 0:
}
console.log(c);
var a = 0, b = 1;
switch (true) {
  case a, true:
  default:
    b = 2;
  case true:
}
console.log(a, b);
switch (3) {
  case f(1), 1:
    f(2);
  default:
    f(3);
  case f(4), 2:
    f(5);
}
switch (1) {
  case f(6), 1:
    f(7);
  case null.x:
    f(8);
}
var y = 5;
try {
  switch (1) {
    case f(9), y:
      break;
    case 1:
      break;
    default:
      let y;
  }
} catch (e) {
  f(e.name);
}
var o = {
  set s(v) {
    f("set" + v);
  },
};
switch (2) {
  case o.s = 1:
    f(10);
  case o.s = 2:
    f(11);
}
console.log(log.join(","));
```

## prints {"mode":"minify"}: code

```
var log=[];function f(v){log.push(v);return v}var c="FAIL";switch(0){case c="PASS",0:}console.log(c);var a=0,b=1;switch(true){case a,true:default:b=2;case true:}console.log(a,b);switch(3){case f(1),1:f(2);default:f(3);case f(4),2:f(5)}switch(1){case f(6),1:f(7);case null.x:f(8)}var y=5;try{switch(1){case f(9),y:break;case 1:break;default:let y}}catch(e){f(e.name)}var o={set s(v){f("set"+v)}};switch(2){case o.s=1:f(10);case o.s=2:f(11)}console.log(log.join(","));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function f(v){return log.push(v),v}console.log("PASS"),console.log(0,2),f(1),f(4),f(3),f(5),f(6),f(7),f(8);try{switch(1){case f(9),y:case 1:break;let y}}catch(e){f(e.name)}var o={set s(v){f("set"+v)}};o.s=1,o.s=2,f(11),console.log(log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function f(v){return log.push(v),v}var c="FAIL";c="PASS",console.log(c);var a=0,b=1;b=2,console.log(a,b),f(1),f(4),f(3),f(5),f(6),f(7),f(8);var y=5;try{switch(1){case f(9),y:case 1:break;let y}}catch(e){f(e.name)}var o={set s(v){f("set"+v)}};o.s=1,o.s=2,f(11),console.log(log.join(","));
```

## prints {"mode":"copy"}: code

```
var log = [];
function f(v) {
	log.push(v);
	return v;
}
var c = "FAIL";
switch (0) {
	case ((c = "PASS"), 0):
}
console.log(c);
var a = 0,
	b = 1;
switch (true) {
	case (a, true):
	default:
		b = 2;
	case true:
}
console.log(a, b);
switch (3) {
	case (f(1), 1):
		f(2);
	default:
		f(3);
	case (f(4), 2):
		f(5);
}
switch (1) {
	case (f(6), 1):
		f(7);
	case null.x:
		f(8);
}
var y = 5;
try {
	switch (1) {
		case (f(9), y):
			break;
		case 1:
			break;
		default:
			let y;
	}
} catch (e) {
	f(e.name);
}
var o = {
	set s(v) {
		f("set" + v);
	}
};
switch (2) {
	case (o.s = 1):
		f(10);
	case (o.s = 2):
		f(11);
}
console.log(log.join(","));

```
