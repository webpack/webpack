## tokenizes: tokens

```
comment[0,73|2,73|0,2]// var[74,77] name[78,79] =[80,81] num[82,83] ;[83,84] function[85,93] name[94,96] ([96,97] )[97,98] {[99,100] return[101,107] name[108,109] ++/--[109,111] ;[111,112] }[113,114] name[115,122] .[122,123] name[123,126] ([126,127] name[127,129] ([129,130] )[130,131] +/-[132,133] num[134,135] )[135,136] ;[136,137] function[138,146] name[147,149] ([149,150] )[150,151] {[152,153] return[154,160] name[161,162] ++/--[162,164] ;[164,165] }[166,167] name[168,175] .[175,176] name[176,179] ([179,180] num[180,181] +/-[182,183] name[184,186] ([186,187] )[187,188] )[188,189] ;[189,190] function[191,199] name[200,202] ([202,203] )[203,204] {[205,206] return[207,213] name[214,215] ++/--[215,217] ;[217,218] }[219,220] name[221,228] .[228,229] name[229,232] ([232,233] +/-[233,234] name[234,236] ([236,237] )[237,238] )[238,239] ;[239,240] function[241,249] name[250,252] ([252,253] )[253,254] {[255,256] return[257,263] name[264,265] ++/--[265,267] ;[267,268] }[269,270] name[271,278] .[278,279] name[279,282] ([282,283] name[283,285] ([285,286] )[286,287] **[288,290] num[291,292] )[292,293] ;[293,294] function[295,303] name[304,306] ([306,307] )[307,308] {[309,310] return[311,317] name[318,319] ++/--[319,321] ;[321,322] }[323,324] name[325,332] .[332,333] name[333,336] ([336,337] typeof[337,343] name[344,346] ([346,347] )[347,348] )[348,349] ;[349,350] function[351,359] name[360,362] ([362,363] )[363,364] {[365,366] return[367,373] name[374,375] ++/--[375,377] ;[377,378] }[379,380] name[381,388] .[388,389] name[389,392] ([392,393] name[393,399] ([399,400] name[400,402] ([402,403] )[403,404] )[404,405] .[405,406] name[406,412] )[412,413] ;[413,414] function[415,423] name[424,426] ([426,427] )[427,428] {[429,430] return[431,437] name[438,439] ++/--[439,441] ;[441,442] }[443,444] name[445,452] .[452,453] name[453,456] ([456,457] name[457,459] ([459,460] )[460,461] .[461,462] name[462,470] ([470,471] )[471,472] )[472,473] ;[473,474] function[475,483] name[484,486] ([486,487] )[487,488] {[489,490] return[491,497] name[498,499] ++/--[499,501] ;[501,502] }[503,504] name[505,512] .[512,513] name[513,516] ([516,517] num[517,518] +/-[519,520] name[521,523] ([523,524] )[524,525] )[525,526] ;[526,527] function[528,536] name[537,539] ([539,540] )[540,541] {[542,543] return[544,550] name[551,552] ++/--[552,554] ;[554,555] }[556,557] name[558,565] .[565,566] name[566,569] ([569,570] name[570,572] ([572,573] )[573,574] ||[575,577] num[578,579] ,[579,580] name[581,582] )[582,583] ;[583,584] function[585,593] name[594,597] ([597,598] )[598,599] {[600,601] return[602,608] name[609,610] ++/--[610,612] ;[612,613] }[614,615] var[616,619] name[620,621] =[622,623] name[624,627] ([627,628] )[628,629] ?[630,631] string[632,635|633,634]="t" :[636,637] string[638,641|639,640]="f" ;[641,642] name[643,650] .[650,651] name[651,654] ([654,655] name[655,656] ,[656,657] name[658,659] )[659,660] ;[660,661] function[662,670] name[671,674] ([674,675] )[675,676] {[677,678] return[679,685] name[686,687] ++/--[687,689] ;[689,690] }[691,692] name[693,700] .[700,701] name[701,704] ([704,705] num[705,706] +/-[707,708] +/-[709,710] name[710,713] ([713,714] )[714,715] )[715,716] ;[716,717] var[718,721] name[722,723] =[724,725] num[726,727] ;[727,728] function[729,737] name[738,739] ([739,740] )[740,741] {[742,743] return[745,751] name[752,753] ++/--[753,755] ;[755,756] }[757,758] name[759,760] ([760,761] )[761,762] ?[763,764] ([765,766] name[766,767] _=[768,770] num[771,772] )[772,773] :[774,775] ([776,777] name[777,778] _=[779,781] num[782,783] )[783,784] ;[784,785] name[786,793] .[793,794] name[794,797] ([797,798] name[798,799] )[799,800] ;[800,801] end=802
```

## parses: tree

```
Program[0,802] sourceType="module"
  body[0]: VariableDeclaration[74,84] kind="var"
    declarations: VariableDeclarator[78,83]
      id: Identifier[78,79] name="b"
      init: Literal[82,83] value=1 raw="1"
  body[1]: FunctionDeclaration[85,114]
    id: Identifier[94,96] name="g1"
    body: BlockStatement[99,114]
      body: ReturnStatement[101,112]
        argument: UpdateExpression[108,111] operator="++"
          argument: Identifier[108,109] name="b"
  body[2]: ExpressionStatement[115,137]
    expression: CallExpression[115,136]
      callee: MemberExpression[115,126]
        object: Identifier[115,122] name="console"
        property: Identifier[123,126] name="log"
      arguments: BinaryExpression[127,135] operator="+"
        left: CallExpression[127,131]
          callee: Identifier[127,129] name="g1"
        right: Literal[134,135] value=1 raw="1"
  body[3]: FunctionDeclaration[138,167]
    id: Identifier[147,149] name="g2"
    body: BlockStatement[152,167]
      body: ReturnStatement[154,165]
        argument: UpdateExpression[161,164] operator="++"
          argument: Identifier[161,162] name="b"
  body[4]: ExpressionStatement[168,190]
    expression: CallExpression[168,189]
      callee: MemberExpression[168,179]
        object: Identifier[168,175] name="console"
        property: Identifier[176,179] name="log"
      arguments: BinaryExpression[180,188] operator="+"
        left: Literal[180,181] value=1 raw="1"
        right: CallExpression[184,188]
          callee: Identifier[184,186] name="g2"
  body[5]: FunctionDeclaration[191,220]
    id: Identifier[200,202] name="g3"
    body: BlockStatement[205,220]
      body: ReturnStatement[207,218]
        argument: UpdateExpression[214,217] operator="++"
          argument: Identifier[214,215] name="b"
  body[6]: ExpressionStatement[221,240]
    expression: CallExpression[221,239]
      callee: MemberExpression[221,232]
        object: Identifier[221,228] name="console"
        property: Identifier[229,232] name="log"
      arguments: UnaryExpression[233,238] prefix operator="-"
        argument: CallExpression[234,238]
          callee: Identifier[234,236] name="g3"
  body[7]: FunctionDeclaration[241,270]
    id: Identifier[250,252] name="g4"
    body: BlockStatement[255,270]
      body: ReturnStatement[257,268]
        argument: UpdateExpression[264,267] operator="++"
          argument: Identifier[264,265] name="b"
  body[8]: ExpressionStatement[271,294]
    expression: CallExpression[271,293]
      callee: MemberExpression[271,282]
        object: Identifier[271,278] name="console"
        property: Identifier[279,282] name="log"
      arguments: BinaryExpression[283,292] operator="**"
        left: CallExpression[283,287]
          callee: Identifier[283,285] name="g4"
        right: Literal[291,292] value=2 raw="2"
  body[9]: FunctionDeclaration[295,324]
    id: Identifier[304,306] name="g5"
    body: BlockStatement[309,324]
      body: ReturnStatement[311,322]
        argument: UpdateExpression[318,321] operator="++"
          argument: Identifier[318,319] name="b"
  body[10]: ExpressionStatement[325,350]
    expression: CallExpression[325,349]
      callee: MemberExpression[325,336]
        object: Identifier[325,332] name="console"
        property: Identifier[333,336] name="log"
      arguments: UnaryExpression[337,348] prefix operator="typeof"
        argument: CallExpression[344,348]
          callee: Identifier[344,346] name="g5"
  body[11]: FunctionDeclaration[351,380]
    id: Identifier[360,362] name="g6"
    body: BlockStatement[365,380]
      body: ReturnStatement[367,378]
        argument: UpdateExpression[374,377] operator="++"
          argument: Identifier[374,375] name="b"
  body[12]: ExpressionStatement[381,414]
    expression: CallExpression[381,413]
      callee: MemberExpression[381,392]
        object: Identifier[381,388] name="console"
        property: Identifier[389,392] name="log"
      arguments: MemberExpression[393,412]
        object: CallExpression[393,405]
          callee: Identifier[393,399] name="String"
          arguments: CallExpression[400,404]
            callee: Identifier[400,402] name="g6"
        property: Identifier[406,412] name="length"
  body[13]: FunctionDeclaration[415,444]
    id: Identifier[424,426] name="g7"
    body: BlockStatement[429,444]
      body: ReturnStatement[431,442]
        argument: UpdateExpression[438,441] operator="++"
          argument: Identifier[438,439] name="b"
  body[14]: ExpressionStatement[445,474]
    expression: CallExpression[445,473]
      callee: MemberExpression[445,456]
        object: Identifier[445,452] name="console"
        property: Identifier[453,456] name="log"
      arguments: CallExpression[457,472]
        callee: MemberExpression[457,470]
          object: CallExpression[457,461]
            callee: Identifier[457,459] name="g7"
          property: Identifier[462,470] name="toString"
  body[15]: FunctionDeclaration[475,504]
    id: Identifier[484,486] name="g8"
    body: BlockStatement[489,504]
      body: ReturnStatement[491,502]
        argument: UpdateExpression[498,501] operator="--"
          argument: Identifier[498,499] name="b"
  body[16]: ExpressionStatement[505,527]
    expression: CallExpression[505,526]
      callee: MemberExpression[505,516]
        object: Identifier[505,512] name="console"
        property: Identifier[513,516] name="log"
      arguments: BinaryExpression[517,525] operator="-"
        left: Literal[517,518] value=2 raw="2"
        right: CallExpression[521,525]
          callee: Identifier[521,523] name="g8"
  body[17]: FunctionDeclaration[528,557]
    id: Identifier[537,539] name="g9"
    body: BlockStatement[542,557]
      body: ReturnStatement[544,555]
        argument: UpdateExpression[551,554] operator="--"
          argument: Identifier[551,552] name="b"
  body[18]: ExpressionStatement[558,584]
    expression: CallExpression[558,583]
      callee: MemberExpression[558,569]
        object: Identifier[558,565] name="console"
        property: Identifier[566,569] name="log"
      arguments[0]: LogicalExpression[570,579] operator="||"
        left: CallExpression[570,574]
          callee: Identifier[570,572] name="g9"
        right: Literal[578,579] value=7 raw="7"
      arguments[1]: Identifier[581,582] name="b"
  body[19]: FunctionDeclaration[585,615]
    id: Identifier[594,597] name="g10"
    body: BlockStatement[600,615]
      body: ReturnStatement[602,613]
        argument: UpdateExpression[609,612] operator="++"
          argument: Identifier[609,610] name="b"
  body[20]: VariableDeclaration[616,642] kind="var"
    declarations: VariableDeclarator[620,641]
      id: Identifier[620,621] name="q"
      init: ConditionalExpression[624,641]
        test: CallExpression[624,629]
          callee: Identifier[624,627] name="g10"
        consequent: Literal[632,635] value="t" raw="\"t\""
        alternate: Literal[638,641] value="f" raw="\"f\""
  body[21]: ExpressionStatement[643,661]
    expression: CallExpression[643,660]
      callee: MemberExpression[643,654]
        object: Identifier[643,650] name="console"
        property: Identifier[651,654] name="log"
      arguments[0]: Identifier[655,656] name="q"
      arguments[1]: Identifier[658,659] name="b"
  body[22]: FunctionDeclaration[662,692]
    id: Identifier[671,674] name="g11"
    body: BlockStatement[677,692]
      body: ReturnStatement[679,690]
        argument: UpdateExpression[686,689] operator="--"
          argument: Identifier[686,687] name="b"
  body[23]: ExpressionStatement[693,717]
    expression: CallExpression[693,716]
      callee: MemberExpression[693,704]
        object: Identifier[693,700] name="console"
        property: Identifier[701,704] name="log"
      arguments: BinaryExpression[705,715] operator="-"
        left: Literal[705,706] value=1 raw="1"
        right: UnaryExpression[709,715] prefix operator="-"
          argument: CallExpression[710,715]
            callee: Identifier[710,713] name="g11"
  body[24]: VariableDeclaration[718,728] kind="var"
    declarations: VariableDeclarator[722,727]
      id: Identifier[722,723] name="a"
      init: Literal[726,727] value=0 raw="0"
  body[25]: FunctionDeclaration[729,758]
    id: Identifier[738,739] name="f"
    body: BlockStatement[742,758]
      body: ReturnStatement[745,756]
        argument: UpdateExpression[752,755] operator="++"
          argument: Identifier[752,753] name="a"
  body[26]: ExpressionStatement[759,785]
    expression: ConditionalExpression[759,784]
      test: CallExpression[759,762]
        callee: Identifier[759,760] name="f"
      consequent: AssignmentExpression[766,772] operator="+="
        left: Identifier[766,767] name="a"
        right: Literal[771,772] value=2 raw="2"
      alternate: AssignmentExpression[777,783] operator="+="
        left: Identifier[777,778] name="a"
        right: Literal[782,783] value=4 raw="4"
  body[27]: ExpressionStatement[786,801]
    expression: CallExpression[786,800]
      callee: MemberExpression[786,797]
        object: Identifier[786,793] name="console"
        property: Identifier[794,797] name="log"
      arguments: Identifier[798,799] name="a"
```

## prints {"mode":"beautify"}: code

```
var b = 1;
function g1() {
  return b++;
}
console.log(g1() + 1);
function g2() {
  return b++;
}
console.log(1 + g2());
function g3() {
  return b++;
}
console.log(-g3());
function g4() {
  return b++;
}
console.log(g4() ** 2);
function g5() {
  return b++;
}
console.log(typeof g5());
function g6() {
  return b++;
}
console.log(String(g6()).length);
function g7() {
  return b++;
}
console.log(g7().toString());
function g8() {
  return b--;
}
console.log(2 - g8());
function g9() {
  return b--;
}
console.log(g9() || 7, b);
function g10() {
  return b++;
}
var q = g10() ? "t" : "f";
console.log(q, b);
function g11() {
  return b--;
}
console.log(1 - -g11());
var a = 0;
function f() {
  return a++;
}
f() ? a += 2 : a += 4;
console.log(a);
```

## prints {"mode":"minify"}: code

```
var b=1;function g1(){return b++}console.log(g1()+1);function g2(){return b++}console.log(1+g2());function g3(){return b++}console.log(-g3());function g4(){return b++}console.log(g4()**2);function g5(){return b++}console.log(typeof g5());function g6(){return b++}console.log(String(g6()).length);function g7(){return b++}console.log(g7().toString());function g8(){return b--}console.log(2-g8());function g9(){return b--}console.log(g9()||7,b);function g10(){return b++}var q=g10()?"t":"f";console.log(q,b);function g11(){return b--}console.log(1- -g11());var a=0;function f(){return a++}f()?a+=2:a+=4;console.log(a);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var b=1;console.log(b+++1),console.log(1+b++),console.log(-b++),console.log(b++**2),console.log(typeof b++),console.log(String(b++).length),console.log((b++).toString()),console.log(2-b--),console.log(b--||7,b);var q=b++?"t":"f";console.log(q,b),console.log(1- -b--);var a=0;a++?a+=2:a+=4,console.log(a);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var b=1;function g1(){return b++}console.log(g1()+1);function g2(){return b++}console.log(1+g2());function g3(){return b++}console.log(-g3());function g4(){return b++}console.log(g4()**2);function g5(){return b++}console.log(typeof g5());function g6(){return b++}console.log(String(g6()).length);function g7(){return b++}console.log(g7().toString());function g8(){return b--}console.log(2-g8());function g9(){return b--}console.log(g9()||7,b);function g10(){return b++}var q=g10()?"t":"f";console.log(q,b);function g11(){return b--}console.log(1- -g11());var a=0;function f(){return a++}f()?a+=2:a+=4,console.log(a);
```

## prints {"mode":"copy"}: code

```
// A call printing as the postfix update it returns takes no parentheses.
var b = 1;
function g1() { return b++; } console.log(g1() + 1);
function g2() { return b++; } console.log(1 + g2());
function g3() { return b++; } console.log(-g3());
function g4() { return b++; } console.log(g4() ** 2);
function g5() { return b++; } console.log(typeof g5());
function g6() { return b++; } console.log(String(g6()).length);
function g7() { return b++; } console.log(g7().toString());
function g8() { return b--; } console.log(2 - g8());
function g9() { return b--; } console.log(g9() || 7, b);
function g10() { return b++; } var q = g10() ? "t" : "f"; console.log(q, b);
function g11() { return b--; } console.log(1 - -g11());
var a = 0;
function f() {
	return a++;
}
f() ? (a += 2) : (a += 4);
console.log(a);

```
