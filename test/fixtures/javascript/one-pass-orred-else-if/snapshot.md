## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,29] ,[29,30] name[31,36] )[36,37] {[38,39] name[41,44] .[44,45] name[45,49] ([49,50] name[50,54] )[54,55] ;[55,56] return[58,64] name[65,70] ;[70,71] }[72,73] function[74,82] name[83,84] ([84,85] )[85,86] {[87,88] name[90,93] .[93,94] name[94,98] ([98,99] string[99,102|100,101]="x" )[102,103] ;[103,104] }[105,106] function[107,115] name[116,117] ([117,118] )[118,119] {[120,121] name[123,126] .[126,127] name[127,131] ([131,132] string[132,135|133,134]="y" )[135,136] ;[136,137] }[138,139] for[140,143] ([144,145] var[145,148] name[149,150] =[151,152] num[153,154] ;[154,155] name[156,157] </>/<=/>=[158,159] num[160,161] ;[161,162] name[163,164] ++/--[164,166] )[166,167] {[168,169] if[171,173] ([174,175] name[175,176] ([176,177] string[177,180|178,179]="a" ,[180,181] name[182,183] ==/!=/===/!==[184,186] num[187,188] )[188,189] )[189,190] {[191,192] name[195,196] ([196,197] )[197,198] ;[198,199] }[201,202] else[203,207] if[208,210] ([211,212] name[212,213] ([213,214] string[214,217|215,216]="b" ,[217,218] name[219,220] ==/!=/===/!==[221,223] num[224,225] )[225,226] )[226,227] {[228,229] name[232,233] ([233,234] )[234,235] ;[235,236] }[238,239] else[240,244] if[245,247] ([248,249] name[249,250] ([250,251] string[251,254|252,253]="c" ,[254,255] name[256,257] ==/!=/===/!==[258,260] num[261,262] )[262,263] )[263,264] {[265,266] name[269,270] ([270,271] )[271,272] ;[272,273] }[275,276] if[278,280] ([281,282] name[282,283] ([283,284] string[284,287|285,286]="d" ,[287,288] name[289,290] )[290,291] )[291,292] name[293,294] ([294,295] )[295,296] ;[296,297] else[299,303] if[304,306] ([307,308] name[308,309] ([309,310] string[310,313|311,312]="e" ,[313,314] name[315,316] </>/<=/>=[317,318] num[319,320] )[320,321] )[321,322] name[323,324] ([324,325] )[325,326] ;[326,327] }[328,329] var[330,333] name[334,335] ,[335,336] name[337,338] ;[338,339] if[340,342] ([343,344] ([344,345] name[345,346] =[347,348] name[349,350] </>/<=/>=[351,352] num[353,354] )[354,355] )[355,356] name[357,358] ([358,359] )[359,360] ;[360,361] else[362,366] if[367,369] ([370,371] name[371,372] ([372,373] string[373,376|374,375]="f" ,[376,377] num[378,379] )[379,380] ?[381,382] name[383,384] :[385,386] num[387,388] )[388,389] name[390,391] ([391,392] )[392,393] ;[393,394] function[395,403] name[404,410] ([410,411] name[411,412] ,[412,413] name[414,415] ,[415,416] name[417,418] )[418,419] {[420,421] if[423,425] ([426,427] name[427,428] )[428,429] {[430,431] if[434,436] ([437,438] name[438,439] )[439,440] name[441,444] .[444,445] name[445,449] ([449,450] string[450,453|451,452]="p" )[453,454] ;[454,455] else[458,462] if[463,465] ([466,467] name[467,468] )[468,469] name[470,473] .[473,474] name[474,478] ([478,479] string[479,482|480,481]="p" )[482,483] ;[483,484] }[486,487] else[488,492] name[493,496] .[496,497] name[497,501] ([501,502] string[502,505|503,504]="z" )[505,506] ;[506,507] }[508,509] name[510,516] ([516,517] num[517,518] ,[518,519] num[520,521] ,[521,522] num[523,524] )[524,525] ;[525,526] name[527,533] ([533,534] num[534,535] ,[535,536] num[537,538] ,[538,539] num[540,541] )[541,542] ;[542,543] if[544,546] ([547,548] name[548,549] ([549,550] string[550,553|551,552]="g" ,[553,554] name[555,556] )[556,557] ||[558,560] name[561,562] )[562,563] name[564,565] ([565,566] )[566,567] ;[567,568] else[569,573] if[574,576] ([577,578] name[578,579] ([579,580] string[580,583|581,582]="h" ,[583,584] num[585,586] )[586,587] &&[588,590] !/~[591,592] name[592,593] )[593,594] name[595,596] ([596,597] )[597,598] ;[598,599] name[600,607] .[607,608] name[608,611] ([611,612] name[612,615] .[615,616] name[616,620] ([620,621] )[621,622] ,[622,623] name[624,625] ,[625,626] name[627,628] )[628,629] ;[629,630] end=631
```

## parses: tree

```
Program[0,631] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,73]
    id: Identifier[23,24] name="t"
    params[0]: Identifier[25,29] name="name"
    params[1]: Identifier[31,36] name="value"
    body: BlockStatement[38,73]
      body[0]: ExpressionStatement[41,56]
        expression: CallExpression[41,55]
          callee: MemberExpression[41,49]
            object: Identifier[41,44] name="log"
            property: Identifier[45,49] name="push"
          arguments: Identifier[50,54] name="name"
      body[1]: ReturnStatement[58,71]
        argument: Identifier[65,70] name="value"
  body[2]: FunctionDeclaration[74,106]
    id: Identifier[83,84] name="x"
    body: BlockStatement[87,106]
      body: ExpressionStatement[90,104]
        expression: CallExpression[90,103]
          callee: MemberExpression[90,98]
            object: Identifier[90,93] name="log"
            property: Identifier[94,98] name="push"
          arguments: Literal[99,102] value="x" raw="\"x\""
  body[3]: FunctionDeclaration[107,139]
    id: Identifier[116,117] name="y"
    body: BlockStatement[120,139]
      body: ExpressionStatement[123,137]
        expression: CallExpression[123,136]
          callee: MemberExpression[123,131]
            object: Identifier[123,126] name="log"
            property: Identifier[127,131] name="push"
          arguments: Literal[132,135] value="y" raw="\"y\""
  body[4]: ForStatement[140,329]
    init: VariableDeclaration[145,154] kind="var"
      declarations: VariableDeclarator[149,154]
        id: Identifier[149,150] name="i"
        init: Literal[153,154] value=0 raw="0"
    test: BinaryExpression[156,161] operator="<"
      left: Identifier[156,157] name="i"
      right: Literal[160,161] value=4 raw="4"
    update: UpdateExpression[163,166] operator="++"
      argument: Identifier[163,164] name="i"
    body: BlockStatement[168,329]
      body[0]: IfStatement[171,276]
        test: CallExpression[175,189]
          callee: Identifier[175,176] name="t"
          arguments[0]: Literal[177,180] value="a" raw="\"a\""
          arguments[1]: BinaryExpression[182,188] operator="=="
            left: Identifier[182,183] name="i"
            right: Literal[187,188] value=1 raw="1"
        consequent: BlockStatement[191,202]
          body: ExpressionStatement[195,199]
            expression: CallExpression[195,198]
              callee: Identifier[195,196] name="x"
        alternate: IfStatement[208,276]
          test: CallExpression[212,226]
            callee: Identifier[212,213] name="t"
            arguments[0]: Literal[214,217] value="b" raw="\"b\""
            arguments[1]: BinaryExpression[219,225] operator="=="
              left: Identifier[219,220] name="i"
              right: Literal[224,225] value=2 raw="2"
          consequent: BlockStatement[228,239]
            body: ExpressionStatement[232,236]
              expression: CallExpression[232,235]
                callee: Identifier[232,233] name="x"
          alternate: IfStatement[245,276]
            test: CallExpression[249,263]
              callee: Identifier[249,250] name="t"
              arguments[0]: Literal[251,254] value="c" raw="\"c\""
              arguments[1]: BinaryExpression[256,262] operator="=="
                left: Identifier[256,257] name="i"
                right: Literal[261,262] value=3 raw="3"
            consequent: BlockStatement[265,276]
              body: ExpressionStatement[269,273]
                expression: CallExpression[269,272]
                  callee: Identifier[269,270] name="x"
      body[1]: IfStatement[278,327]
        test: CallExpression[282,291]
          callee: Identifier[282,283] name="t"
          arguments[0]: Literal[284,287] value="d" raw="\"d\""
          arguments[1]: Identifier[289,290] name="i"
        consequent: ExpressionStatement[293,297]
          expression: CallExpression[293,296]
            callee: Identifier[293,294] name="x"
        alternate: IfStatement[304,327]
          test: CallExpression[308,321]
            callee: Identifier[308,309] name="t"
            arguments[0]: Literal[310,313] value="e" raw="\"e\""
            arguments[1]: BinaryExpression[315,320] operator=">"
              left: Identifier[315,316] name="i"
              right: Literal[319,320] value=1 raw="1"
          consequent: ExpressionStatement[323,327]
            expression: CallExpression[323,326]
              callee: Identifier[323,324] name="y"
  body[5]: VariableDeclaration[330,339] kind="var"
    declarations[0]: VariableDeclarator[334,335]
      id: Identifier[334,335] name="a"
    declarations[1]: VariableDeclarator[337,338]
      id: Identifier[337,338] name="b"
  body[6]: IfStatement[340,394]
    test: AssignmentExpression[345,354] operator="="
      left: Identifier[345,346] name="a"
      right: BinaryExpression[349,354] operator=">"
        left: Identifier[349,350] name="i"
        right: Literal[353,354] value=3 raw="3"
    consequent: ExpressionStatement[357,361]
      expression: CallExpression[357,360]
        callee: Identifier[357,358] name="x"
    alternate: IfStatement[367,394]
      test: ConditionalExpression[371,388]
        test: CallExpression[371,380]
          callee: Identifier[371,372] name="t"
          arguments[0]: Literal[373,376] value="f" raw="\"f\""
          arguments[1]: Literal[378,379] value=0 raw="0"
        consequent: Identifier[383,384] name="a"
        alternate: Literal[387,388] value=1 raw="1"
      consequent: ExpressionStatement[390,394]
        expression: CallExpression[390,393]
          callee: Identifier[390,391] name="x"
  body[7]: FunctionDeclaration[395,509]
    id: Identifier[404,410] name="nested"
    params[0]: Identifier[411,412] name="z"
    params[1]: Identifier[414,415] name="p"
    params[2]: Identifier[417,418] name="q"
    body: BlockStatement[420,509]
      body: IfStatement[423,507]
        test: Identifier[427,428] name="z"
        consequent: BlockStatement[430,487]
          body: IfStatement[434,484]
            test: Identifier[438,439] name="p"
            consequent: ExpressionStatement[441,455]
              expression: CallExpression[441,454]
                callee: MemberExpression[441,449]
                  object: Identifier[441,444] name="log"
                  property: Identifier[445,449] name="push"
                arguments: Literal[450,453] value="p" raw="\"p\""
            alternate: IfStatement[463,484]
              test: Identifier[467,468] name="q"
              consequent: ExpressionStatement[470,484]
                expression: CallExpression[470,483]
                  callee: MemberExpression[470,478]
                    object: Identifier[470,473] name="log"
                    property: Identifier[474,478] name="push"
                  arguments: Literal[479,482] value="p" raw="\"p\""
        alternate: ExpressionStatement[493,507]
          expression: CallExpression[493,506]
            callee: MemberExpression[493,501]
              object: Identifier[493,496] name="log"
              property: Identifier[497,501] name="push"
            arguments: Literal[502,505] value="z" raw="\"z\""
  body[8]: ExpressionStatement[510,526]
    expression: CallExpression[510,525]
      callee: Identifier[510,516] name="nested"
      arguments[0]: Literal[517,518] value=1 raw="1"
      arguments[1]: Literal[520,521] value=0 raw="0"
      arguments[2]: Literal[523,524] value=1 raw="1"
  body[9]: ExpressionStatement[527,543]
    expression: CallExpression[527,542]
      callee: Identifier[527,533] name="nested"
      arguments[0]: Literal[534,535] value=0 raw="0"
      arguments[1]: Literal[537,538] value=1 raw="1"
      arguments[2]: Literal[540,541] value=1 raw="1"
  body[10]: IfStatement[544,599]
    test: LogicalExpression[548,562] operator="||"
      left: CallExpression[548,557]
        callee: Identifier[548,549] name="t"
        arguments[0]: Literal[550,553] value="g" raw="\"g\""
        arguments[1]: Identifier[555,556] name="a"
      right: Identifier[561,562] name="b"
    consequent: ExpressionStatement[564,568]
      expression: CallExpression[564,567]
        callee: Identifier[564,565] name="x"
    alternate: IfStatement[574,599]
      test: LogicalExpression[578,593] operator="&&"
        left: CallExpression[578,587]
          callee: Identifier[578,579] name="t"
          arguments[0]: Literal[580,583] value="h" raw="\"h\""
          arguments[1]: Literal[585,586] value=1 raw="1"
        right: UnaryExpression[591,593] prefix operator="!"
          argument: Identifier[592,593] name="b"
      consequent: ExpressionStatement[595,599]
        expression: CallExpression[595,598]
          callee: Identifier[595,596] name="x"
  body[11]: ExpressionStatement[600,630]
    expression: CallExpression[600,629]
      callee: MemberExpression[600,611]
        object: Identifier[600,607] name="console"
        property: Identifier[608,611] name="log"
      arguments[0]: CallExpression[612,622]
        callee: MemberExpression[612,620]
          object: Identifier[612,615] name="log"
          property: Identifier[616,620] name="join"
      arguments[1]: Identifier[624,625] name="a"
      arguments[2]: Identifier[627,628] name="b"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function t(name, value) {
  log.push(name);
  return value;
}
function x() {
  log.push("x");
}
function y() {
  log.push("y");
}
for (var i = 0; i < 4; i++) {
  if (t("a", i == 1)) {
    x();
  } else if (t("b", i == 2)) {
    x();
  } else if (t("c", i == 3)) {
    x();
  }
  if (t("d", i)) x(); else if (t("e", i > 1)) y();
}
var a, b;
if (a = i > 3) x(); else if (t("f", 0) ? a : 1) x();
function nested(z, p, q) {
  if (z) {
    if (p) log.push("p"); else if (q) log.push("p");
  } else log.push("z");
}
nested(1, 0, 1);
nested(0, 1, 1);
if (t("g", a) || b) x(); else if (t("h", 1) && !b) x();
console.log(log.join(), a, b);
```

## prints {"mode":"minify"}: code

```
var log=[];function t(name,value){log.push(name);return value}function x(){log.push("x")}function y(){log.push("y")}for(var i=0;i<4;i++){if(t("a",i==1)){x()}else if(t("b",i==2)){x()}else if(t("c",i==3)){x()}if(t("d",i))x();else if(t("e",i>1))y()}var a,b;if(a=i>3)x();else if(t("f",0)?a:1)x();function nested(z,p,q){if(z){if(p)log.push("p");else if(q)log.push("p")}else log.push("z")}nested(1,0,1);nested(0,1,1);if(t("g",a)||b)x();else if(t("h",1)&&!b)x();console.log(log.join(),a,b);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[],a,b;function t(name,value){return log.push(name),value}function x(){log.push("x")}for(var i=0;i<4;i++){if(t("a",i==1)||t("b",i==2)||t("c",i==3))x();if(t("d",i))x();else if(t("e",i>1))log.push("y")}if(a=i>3)x();else if(!t("f",0)||a)x();function nested(z,p,q){if(z){if(p)log.push("p");else if(q)log.push("p")}else log.push("z")}nested(1,0,1),nested(0,1,1);if(t("g",a)||t("h",1))x();console.log(log.join(),a,b);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],a,b;function t(name,value){return log.push(name),value}function x(){log.push("x")}function y(){log.push("y")}for(var i=0;i<4;i++){if(t("a",i==1)||t("b",i==2)||t("c",i==3))x();if(t("d",i))x();else if(t("e",i>1))y()}if(a=i>3)x();else if(!t("f",0)||a)x();function nested(z,p,q){if(z){if(p)log.push("p");else if(q)log.push("p")}else log.push("z")}nested(1,0,1),nested(0,1,1);if(t("g",a)||b||t("h",1)&&!b)x();console.log(log.join(),a,b);
```

## prints {"mode":"copy"}: code

```
var log = [];
function t(name, value) {
	log.push(name);
	return value;
}
function x() {
	log.push("x");
}
function y() {
	log.push("y");
}
for (var i = 0; i < 4; i++) {
	if (t("a", i == 1)) {
		x();
	} else if (t("b", i == 2)) {
		x();
	} else if (t("c", i == 3)) {
		x();
	}
	if (t("d", i)) x();
	else if (t("e", i > 1)) y();
}
var a, b;
if ((a = i > 3)) x();
else if (t("f", 0) ? a : 1) x();
function nested(z, p, q) {
	if (z) {
		if (p) log.push("p");
		else if (q) log.push("p");
	} else log.push("z");
}
nested(1, 0, 1);
nested(0, 1, 1);
if (t("g", a) || b) x();
else if (t("h", 1) && !b) x();
console.log(log.join(), a, b);

```
