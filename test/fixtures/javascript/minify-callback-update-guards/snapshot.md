## tokenizes: tokens

```
name[0,3] name[4,7] =[8,9] num[10,11] ;[11,12] function[13,21] name[22,30] ([30,31] name[31,35] )[35,36] {[37,38] const[40,45] name[46,51] =[52,53] name[54,58] ([58,59] )[59,60] ;[60,61] name[63,66] _=[67,69] name[70,75] ;[75,76] }[77,78] function[79,87] name[88,95] ([95,96] )[96,97] {[98,99] return[101,107] ([108,109] ([109,110] name[110,113] =[114,115] num[116,117] )[117,118] ,[118,119] num[120,121] )[121,122] ;[122,123] }[124,125] name[126,134] ([134,135] name[135,142] )[142,143] ;[143,144] name[145,148] name[149,152] =[153,154] num[155,156] ;[156,157] function[158,166] name[167,175] ([175,176] name[176,180] )[180,181] {[182,183] const[185,190] [[191,192] name[192,197] ][197,198] =[199,200] name[201,205] ([205,206] )[206,207] ;[207,208] name[210,213] _=[214,216] name[217,222] ;[222,223] }[224,225] function[226,234] name[235,242] ([242,243] )[243,244] {[245,246] name[248,251] =[252,253] num[254,255] ;[255,256] return[258,264] [[265,266] num[266,267] ][267,268] ;[268,269] }[270,271] name[272,280] ([280,281] name[281,288] )[288,289] ;[289,290] name[291,294] name[295,300] =[301,302] num[303,304] ;[304,305] function[306,314] name[315,325] ([325,326] name[326,330] )[330,331] {[332,333] const[335,340] name[341,346] =[347,348] name[349,353] ([353,354] )[354,355] ;[355,356] name[358,361] _=[362,364] name[365,370] ;[370,371] }[372,373] function[374,382] name[383,392] ([392,393] )[393,394] {[395,396] name[398,403] =[404,405] num[406,407] ;[407,408] return[410,416] num[417,418] ;[418,419] }[420,421] name[422,432] ([432,433] name[433,442] )[442,443] ;[443,444] name[445,448] name[449,453] =[454,455] num[456,457] ;[457,458] function[459,467] name[468,477] ([477,478] name[478,482] )[482,483] {[484,485] const[487,492] name[493,498] =[499,500] name[501,505] ([505,506] )[506,507] ;[507,508] name[510,514] _=[515,517] name[518,523] ;[523,524] }[525,526] function[527,535] name[536,544] ([544,545] )[545,546] {[547,548] name[550,554] =[555,556] num[557,558] ;[558,559] return[561,567] num[568,569] ;[569,570] }[571,572] name[573,582] ([582,583] name[583,591] )[591,592] ;[592,593] name[594,597] name[598,602] =[603,604] num[605,606] ;[606,607] function[608,616] name[617,626] ([626,627] name[627,631] )[631,632] {[633,634] const[636,641] name[642,647] =[648,649] name[650,654] ([654,655] )[655,656] ;[656,657] name[659,663] _=[664,666] name[667,672] ;[672,673] }[674,675] function[676,684] name[685,693] ([693,694] )[694,695] {[696,697] name[699,703] =[704,705] num[706,707] ;[707,708] return[710,716] num[717,718] ;[718,719] }[720,721] name[722,731] ([731,732] name[732,740] )[740,741] ;[741,742] name[743,752] ([752,753] name[753,761] )[761,762] ;[762,763] name[764,767] name[768,771] =[772,773] num[774,775] ;[775,776] function[777,785] name[786,794] ([794,795] name[795,799] )[799,800] {[801,802] const[804,809] name[810,815] =[816,817] name[818,822] ([822,823] )[823,824] ;[824,825] name[827,830] =[831,832] name[833,838] +/-[839,840] name[841,844] ;[844,845] }[846,847] function[848,856] name[857,864] ([864,865] )[865,866] {[867,868] name[870,873] =[874,875] num[876,877] ;[877,878] return[880,886] num[887,888] ;[888,889] }[890,891] name[892,900] ([900,901] name[901,908] )[908,909] ;[909,910] name[911,914] name[915,920] =[921,922] num[923,924] ;[924,925] function[926,934] name[935,945] ([945,946] name[946,950] )[950,951] {[952,953] const[955,960] name[961,966] =[967,968] name[969,973] ([973,974] )[974,975] ;[975,976] name[978,983] _=[984,986] name[987,992] ;[992,993] }[994,995] function[996,1004] name[1005,1014] ([1014,1015] )[1015,1016] {[1017,1018] name[1020,1025] =[1026,1027] num[1028,1029] ;[1029,1030] return[1032,1038] string[1039,1042|1040,1041]="1" ;[1042,1043] }[1044,1045] name[1046,1056] ([1056,1057] name[1057,1066] )[1066,1067] ;[1067,1068] name[1069,1076] .[1076,1077] name[1077,1080] ([1080,1081] name[1081,1084] ,[1084,1085] name[1086,1089] ,[1089,1090] name[1091,1096] ,[1096,1097] name[1098,1102] ,[1102,1103] name[1104,1108] ,[1108,1109] name[1110,1113] ,[1113,1114] name[1115,1120] )[1120,1121] ;[1121,1122] end=1123
```

## parses: tree

```
Program[0,1123] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="let"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,7] name="one"
      init: Literal[10,11] value=1 raw="1"
  body[1]: FunctionDeclaration[13,78]
    id: Identifier[22,30] name="applyOne"
    params: Identifier[31,35] name="read"
    body: BlockStatement[37,78]
      body[0]: VariableDeclaration[40,61] kind="const"
        declarations: VariableDeclarator[46,60]
          id: Identifier[46,51] name="delta"
          init: CallExpression[54,60]
            callee: Identifier[54,58] name="read"
      body[1]: ExpressionStatement[63,76]
        expression: AssignmentExpression[63,75] operator="+="
          left: Identifier[63,66] name="one"
          right: Identifier[70,75] name="delta"
  body[2]: FunctionDeclaration[79,125]
    id: Identifier[88,95] name="seedOne"
    body: BlockStatement[98,125]
      body: ReturnStatement[101,123]
        argument: SequenceExpression[109,121]
          expressions[0]: AssignmentExpression[110,117] operator="="
            left: Identifier[110,113] name="one"
            right: Literal[116,117] value=2 raw="2"
          expressions[1]: Literal[120,121] value=1 raw="1"
  body[3]: ExpressionStatement[126,144]
    expression: CallExpression[126,143]
      callee: Identifier[126,134] name="applyOne"
      arguments: Identifier[135,142] name="seedOne"
  body[4]: VariableDeclaration[145,157] kind="let"
    declarations: VariableDeclarator[149,156]
      id: Identifier[149,152] name="two"
      init: Literal[155,156] value=1 raw="1"
  body[5]: FunctionDeclaration[158,225]
    id: Identifier[167,175] name="applyTwo"
    params: Identifier[176,180] name="read"
    body: BlockStatement[182,225]
      body[0]: VariableDeclaration[185,208] kind="const"
        declarations: VariableDeclarator[191,207]
          id: ArrayPattern[191,198]
            elements: Identifier[192,197] name="delta"
          init: CallExpression[201,207]
            callee: Identifier[201,205] name="read"
      body[1]: ExpressionStatement[210,223]
        expression: AssignmentExpression[210,222] operator="+="
          left: Identifier[210,213] name="two"
          right: Identifier[217,222] name="delta"
  body[6]: FunctionDeclaration[226,271]
    id: Identifier[235,242] name="seedTwo"
    body: BlockStatement[245,271]
      body[0]: ExpressionStatement[248,256]
        expression: AssignmentExpression[248,255] operator="="
          left: Identifier[248,251] name="two"
          right: Literal[254,255] value=2 raw="2"
      body[1]: ReturnStatement[258,269]
        argument: ArrayExpression[265,268]
          elements: Literal[266,267] value=1 raw="1"
  body[7]: ExpressionStatement[272,290]
    expression: CallExpression[272,289]
      callee: Identifier[272,280] name="applyTwo"
      arguments: Identifier[281,288] name="seedTwo"
  body[8]: VariableDeclaration[291,305] kind="let"
    declarations: VariableDeclarator[295,304]
      id: Identifier[295,300] name="three"
      init: Literal[303,304] value=1 raw="1"
  body[9]: FunctionDeclaration[306,373]
    id: Identifier[315,325] name="applyThree"
    params: Identifier[326,330] name="read"
    body: BlockStatement[332,373]
      body[0]: VariableDeclaration[335,356] kind="const"
        declarations: VariableDeclarator[341,355]
          id: Identifier[341,346] name="delta"
          init: CallExpression[349,355]
            callee: Identifier[349,353] name="read"
      body[1]: ExpressionStatement[358,371]
        expression: AssignmentExpression[358,370] operator="+="
          left: Identifier[358,361] name="one"
          right: Identifier[365,370] name="delta"
  body[10]: FunctionDeclaration[374,421]
    id: Identifier[383,392] name="seedThree"
    body: BlockStatement[395,421]
      body[0]: ExpressionStatement[398,408]
        expression: AssignmentExpression[398,407] operator="="
          left: Identifier[398,403] name="three"
          right: Literal[406,407] value=2 raw="2"
      body[1]: ReturnStatement[410,419]
        argument: Literal[417,418] value=1 raw="1"
  body[11]: ExpressionStatement[422,444]
    expression: CallExpression[422,443]
      callee: Identifier[422,432] name="applyThree"
      arguments: Identifier[433,442] name="seedThree"
  body[12]: VariableDeclaration[445,458] kind="let"
    declarations: VariableDeclarator[449,457]
      id: Identifier[449,453] name="four"
      init: Literal[456,457] value=1 raw="1"
  body[13]: FunctionDeclaration[459,526]
    id: Identifier[468,477] name="applyFour"
    params: Identifier[478,482] name="read"
    body: BlockStatement[484,526]
      body[0]: VariableDeclaration[487,508] kind="const"
        declarations: VariableDeclarator[493,507]
          id: Identifier[493,498] name="delta"
          init: CallExpression[501,507]
            callee: Identifier[501,505] name="read"
      body[1]: ExpressionStatement[510,524]
        expression: AssignmentExpression[510,523] operator="-="
          left: Identifier[510,514] name="four"
          right: Identifier[518,523] name="delta"
  body[14]: FunctionDeclaration[527,572]
    id: Identifier[536,544] name="seedFour"
    body: BlockStatement[547,572]
      body[0]: ExpressionStatement[550,559]
        expression: AssignmentExpression[550,558] operator="="
          left: Identifier[550,554] name="four"
          right: Literal[557,558] value=2 raw="2"
      body[1]: ReturnStatement[561,570]
        argument: Literal[568,569] value=5 raw="5"
  body[15]: ExpressionStatement[573,593]
    expression: CallExpression[573,592]
      callee: Identifier[573,582] name="applyFour"
      arguments: Identifier[583,591] name="seedFour"
  body[16]: VariableDeclaration[594,607] kind="let"
    declarations: VariableDeclarator[598,606]
      id: Identifier[598,602] name="five"
      init: Literal[605,606] value=1 raw="1"
  body[17]: FunctionDeclaration[608,675]
    id: Identifier[617,626] name="applyFive"
    params: Identifier[627,631] name="read"
    body: BlockStatement[633,675]
      body[0]: VariableDeclaration[636,657] kind="const"
        declarations: VariableDeclarator[642,656]
          id: Identifier[642,647] name="delta"
          init: CallExpression[650,656]
            callee: Identifier[650,654] name="read"
      body[1]: ExpressionStatement[659,673]
        expression: AssignmentExpression[659,672] operator="+="
          left: Identifier[659,663] name="five"
          right: Identifier[667,672] name="delta"
  body[18]: FunctionDeclaration[676,721]
    id: Identifier[685,693] name="seedFive"
    body: BlockStatement[696,721]
      body[0]: ExpressionStatement[699,708]
        expression: AssignmentExpression[699,707] operator="="
          left: Identifier[699,703] name="five"
          right: Literal[706,707] value=2 raw="2"
      body[1]: ReturnStatement[710,719]
        argument: Literal[717,718] value=1 raw="1"
  body[19]: ExpressionStatement[722,742]
    expression: CallExpression[722,741]
      callee: Identifier[722,731] name="applyFive"
      arguments: Identifier[732,740] name="seedFive"
  body[20]: ExpressionStatement[743,763]
    expression: CallExpression[743,762]
      callee: Identifier[743,752] name="applyFive"
      arguments: Identifier[753,761] name="seedFive"
  body[21]: VariableDeclaration[764,776] kind="let"
    declarations: VariableDeclarator[768,775]
      id: Identifier[768,771] name="six"
      init: Literal[774,775] value=1 raw="1"
  body[22]: FunctionDeclaration[777,847]
    id: Identifier[786,794] name="applySix"
    params: Identifier[795,799] name="read"
    body: BlockStatement[801,847]
      body[0]: VariableDeclaration[804,825] kind="const"
        declarations: VariableDeclarator[810,824]
          id: Identifier[810,815] name="delta"
          init: CallExpression[818,824]
            callee: Identifier[818,822] name="read"
      body[1]: ExpressionStatement[827,845]
        expression: AssignmentExpression[827,844] operator="="
          left: Identifier[827,830] name="six"
          right: BinaryExpression[833,844] operator="-"
            left: Identifier[833,838] name="delta"
            right: Identifier[841,844] name="six"
  body[23]: FunctionDeclaration[848,891]
    id: Identifier[857,864] name="seedSix"
    body: BlockStatement[867,891]
      body[0]: ExpressionStatement[870,878]
        expression: AssignmentExpression[870,877] operator="="
          left: Identifier[870,873] name="six"
          right: Literal[876,877] value=2 raw="2"
      body[1]: ReturnStatement[880,889]
        argument: Literal[887,888] value=5 raw="5"
  body[24]: ExpressionStatement[892,910]
    expression: CallExpression[892,909]
      callee: Identifier[892,900] name="applySix"
      arguments: Identifier[901,908] name="seedSix"
  body[25]: VariableDeclaration[911,925] kind="let"
    declarations: VariableDeclarator[915,924]
      id: Identifier[915,920] name="seven"
      init: Literal[923,924] value=1 raw="1"
  body[26]: FunctionDeclaration[926,995]
    id: Identifier[935,945] name="applySeven"
    params: Identifier[946,950] name="read"
    body: BlockStatement[952,995]
      body[0]: VariableDeclaration[955,976] kind="const"
        declarations: VariableDeclarator[961,975]
          id: Identifier[961,966] name="delta"
          init: CallExpression[969,975]
            callee: Identifier[969,973] name="read"
      body[1]: ExpressionStatement[978,993]
        expression: AssignmentExpression[978,992] operator="+="
          left: Identifier[978,983] name="seven"
          right: Identifier[987,992] name="delta"
  body[27]: FunctionDeclaration[996,1045]
    id: Identifier[1005,1014] name="seedSeven"
    body: BlockStatement[1017,1045]
      body[0]: ExpressionStatement[1020,1030]
        expression: AssignmentExpression[1020,1029] operator="="
          left: Identifier[1020,1025] name="seven"
          right: Literal[1028,1029] value=2 raw="2"
      body[1]: ReturnStatement[1032,1043]
        argument: Literal[1039,1042] value="1" raw="\"1\""
  body[28]: ExpressionStatement[1046,1068]
    expression: CallExpression[1046,1067]
      callee: Identifier[1046,1056] name="applySeven"
      arguments: Identifier[1057,1066] name="seedSeven"
  body[29]: ExpressionStatement[1069,1122]
    expression: CallExpression[1069,1121]
      callee: MemberExpression[1069,1080]
        object: Identifier[1069,1076] name="console"
        property: Identifier[1077,1080] name="log"
      arguments[0]: Identifier[1081,1084] name="one"
      arguments[1]: Identifier[1086,1089] name="two"
      arguments[2]: Identifier[1091,1096] name="three"
      arguments[3]: Identifier[1098,1102] name="four"
      arguments[4]: Identifier[1104,1108] name="five"
      arguments[5]: Identifier[1110,1113] name="six"
      arguments[6]: Identifier[1115,1120] name="seven"
```

## prints {"mode":"beautify"}: code

```
let one = 1;
function applyOne(read) {
  const delta = read();
  one += delta;
}
function seedOne() {
  return one = 2, 1;
}
applyOne(seedOne);
let two = 1;
function applyTwo(read) {
  const [delta] = read();
  two += delta;
}
function seedTwo() {
  two = 2;
  return [1];
}
applyTwo(seedTwo);
let three = 1;
function applyThree(read) {
  const delta = read();
  one += delta;
}
function seedThree() {
  three = 2;
  return 1;
}
applyThree(seedThree);
let four = 1;
function applyFour(read) {
  const delta = read();
  four -= delta;
}
function seedFour() {
  four = 2;
  return 5;
}
applyFour(seedFour);
let five = 1;
function applyFive(read) {
  const delta = read();
  five += delta;
}
function seedFive() {
  five = 2;
  return 1;
}
applyFive(seedFive);
applyFive(seedFive);
let six = 1;
function applySix(read) {
  const delta = read();
  six = delta - six;
}
function seedSix() {
  six = 2;
  return 5;
}
applySix(seedSix);
let seven = 1;
function applySeven(read) {
  const delta = read();
  seven += delta;
}
function seedSeven() {
  seven = 2;
  return "1";
}
applySeven(seedSeven);
console.log(one, two, three, four, five, six, seven);
```

## prints {"mode":"minify"}: code

```
let one=1;function applyOne(read){const delta=read();one+=delta}function seedOne(){return one=2,1}applyOne(seedOne);let two=1;function applyTwo(read){const[delta]=read();two+=delta}function seedTwo(){two=2;return[1]}applyTwo(seedTwo);let three=1;function applyThree(read){const delta=read();one+=delta}function seedThree(){three=2;return 1}applyThree(seedThree);let four=1;function applyFour(read){const delta=read();four-=delta}function seedFour(){four=2;return 5}applyFour(seedFour);let five=1;function applyFive(read){const delta=read();five+=delta}function seedFive(){five=2;return 1}applyFive(seedFive);applyFive(seedFive);let six=1;function applySix(read){const delta=read();six=delta-six}function seedSix(){six=2;return 5}applySix(seedSix);let seven=1;function applySeven(read){const delta=read();seven+=delta}function seedSeven(){seven=2;return"1"}applySeven(seedSeven);console.log(one,two,three,four,five,six,seven);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false}: code

```
let one=1;!function(read){let delta=read();one+=delta}(function(){return one=2,1});let two=1;!function(read){let[delta]=read();two+=delta}(function(){return two=2,[1]});let three=1;!function(read){let delta=read();one+=delta}(function(){return three=2,1});let four=1;!function(read){let delta=read();four-=delta}(function(){return four=2,5});let five=1;function applyFive(read){let delta=read();five+=delta}function seedFive(){return five=2,1}applyFive(seedFive),applyFive(seedFive);let six=1;!function(read){six=read()-six}(function(){return six=2,5});let seven=1;!function(read){let delta=read();seven+=delta}(function(){return seven=2,"1"}),console.log(one,two,three,four,five,six,seven);
```

## prints {"mode":"copy"}: code

```
let one = 1;
function applyOne(read) {
	const delta = read();
	one += delta;
}
function seedOne() {
	return ((one = 2), 1);
}
applyOne(seedOne);
let two = 1;
function applyTwo(read) {
	const [delta] = read();
	two += delta;
}
function seedTwo() {
	two = 2;
	return [1];
}
applyTwo(seedTwo);
let three = 1;
function applyThree(read) {
	const delta = read();
	one += delta;
}
function seedThree() {
	three = 2;
	return 1;
}
applyThree(seedThree);
let four = 1;
function applyFour(read) {
	const delta = read();
	four -= delta;
}
function seedFour() {
	four = 2;
	return 5;
}
applyFour(seedFour);
let five = 1;
function applyFive(read) {
	const delta = read();
	five += delta;
}
function seedFive() {
	five = 2;
	return 1;
}
applyFive(seedFive);
applyFive(seedFive);
let six = 1;
function applySix(read) {
	const delta = read();
	six = delta - six;
}
function seedSix() {
	six = 2;
	return 5;
}
applySix(seedSix);
let seven = 1;
function applySeven(read) {
	const delta = read();
	seven += delta;
}
function seedSeven() {
	seven = 2;
	return "1";
}
applySeven(seedSeven);
console.log(one, two, three, four, five, six, seven);

```
