## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ,[13,14] name[16,22] =[23,24] num[25,26] ;[26,27] name[28,35] .[35,36] name[36,39] ([39,40] string[40,48|41,47]="logged" )[48,49] &&[50,52] ([53,54] name[54,59] ++/--[59,61] ,[61,62] name[63,69] ++/--[69,71] )[71,72] ;[72,73] name[75,78] name[79,86] =[87,88] num[89,90] ;[90,91] name[92,99] ++/--[99,101] ,[101,102] name[103,110] ++/--[110,112] ,[112,113] name[114,121] ++/--[121,123] ;[123,124] function[126,134] name[135,140] ([140,141] )[141,142] {[143,144] name[146,149] name[150,155] =[156,157] num[158,159] ;[159,160] name[162,167] ++/--[167,169] ;[169,170] name[172,177] ++/--[177,179] ;[179,180] return[182,188] string[189,196|190,195]="local" ;[196,197] }[198,199] name[200,207] .[207,208] name[208,211] ([211,212] name[212,217] ([217,218] )[218,219] )[219,220] ;[220,221] var[223,226] name[227,231] =[232,233] num[234,235] ;[235,236] var[237,240] name[241,245] =[246,247] name[248,255] .[255,256] name[256,259] ([259,260] ([260,261] name[261,265] ++/--[265,267] ,[267,268] string[269,276|270,275]="value" )[276,277] )[277,278] ;[278,279] var[281,284] name[285,291] =[292,293] num[294,295] ;[295,296] name[297,303] =[304,305] {[306,307] name[309,316] :[316,317] function[318,326] ([327,328] )[328,329] {[330,331] name[334,341] .[341,342] name[342,345] ([345,346] string[346,355|347,354]="valueOf" )[355,356] ;[356,357] return[360,366] num[367,368] ;[368,369] }[371,372] }[373,374] ;[374,375] name[376,382] ++/--[382,384] ;[384,385] var[387,390] name[391,395] =[396,397] num[398,399] ;[399,400] name[401,405] ++/--[405,407] ;[407,408] name[409,416] .[416,417] name[417,420] ([420,421] name[421,425] )[425,426] ;[426,427] function[429,437] name[438,443] ([443,444] )[444,445] {[446,447] name[449,453] ++/--[453,455] ;[455,456] }[457,458] try[459,462] {[463,464] name[466,471] ([471,472] )[472,473] ;[473,474] }[475,476] catch[477,482] ([483,484] name[484,489] )[489,490] {[491,492] name[494,501] .[501,502] name[502,505] ([505,506] name[506,511] .[511,512] name[512,516] )[516,517] ;[517,518] }[519,520] name[521,524] name[525,529] =[530,531] num[532,533] ;[533,534] name[535,540] ([540,541] )[541,542] ;[542,543] var[545,548] name[549,555] =[556,557] num[558,559] ;[559,560] name[561,568] .[568,569] name[569,572] ([572,573] string[573,579|574,578]="test" )[579,580] ?[581,582] ([583,584] name[584,590] ++/--[590,592] ,[592,593] name[594,601] .[601,602] name[602,605] ([605,606] string[606,611|607,610]="yes" )[611,612] )[612,613] :[614,615] ([616,617] name[617,623] ++/--[623,625] ,[625,626] name[627,634] .[634,635] name[635,638] ([638,639] string[639,643|640,642]="no" )[643,644] )[644,645] ;[645,646] var[648,651] name[652,658] =[659,660] num[661,662] ;[662,663] for[664,667] ([668,669] var[669,672] name[673,678] =[679,680] num[681,682] ;[682,683] name[684,689] </>/<=/>=[690,691] num[692,693] ;[693,694] name[695,700] ++/--[700,702] )[702,703] name[704,710] ++/--[710,712] ;[712,713] name[714,721] .[721,722] name[722,725] ([725,726] name[726,731] )[731,732] ;[732,733] end=734
```

## parses: tree

```
Program[0,734] sourceType="module"
  body[0]: VariableDeclaration[0,27] kind="var"
    declarations[0]: VariableDeclarator[4,13]
      id: Identifier[4,9] name="first"
      init: Literal[12,13] value=0 raw="0"
    declarations[1]: VariableDeclarator[16,26]
      id: Identifier[16,22] name="second"
      init: Literal[25,26] value=0 raw="0"
  body[1]: ExpressionStatement[28,73]
    expression: LogicalExpression[28,72] operator="&&"
      left: CallExpression[28,49]
        callee: MemberExpression[28,39]
          object: Identifier[28,35] name="console"
          property: Identifier[36,39] name="log"
        arguments: Literal[40,48] value="logged" raw="\"logged\""
      right: SequenceExpression[54,71]
        expressions[0]: UpdateExpression[54,61] operator="++"
          argument: Identifier[54,59] name="first"
        expressions[1]: UpdateExpression[63,71] operator="++"
          argument: Identifier[63,69] name="second"
  body[2]: VariableDeclaration[75,91] kind="let"
    declarations: VariableDeclarator[79,90]
      id: Identifier[79,86] name="counter"
      init: Literal[89,90] value=0 raw="0"
  body[3]: ExpressionStatement[92,124]
    expression: SequenceExpression[92,123]
      expressions[0]: UpdateExpression[92,101] operator="++"
        argument: Identifier[92,99] name="counter"
      expressions[1]: UpdateExpression[103,112] operator="++"
        argument: Identifier[103,110] name="counter"
      expressions[2]: UpdateExpression[114,123] operator="--"
        argument: Identifier[114,121] name="counter"
  body[4]: FunctionDeclaration[126,199]
    id: Identifier[135,140] name="local"
    body: BlockStatement[143,199]
      body[0]: VariableDeclaration[146,160] kind="let"
        declarations: VariableDeclarator[150,159]
          id: Identifier[150,155] name="count"
          init: Literal[158,159] value=0 raw="0"
      body[1]: ExpressionStatement[162,170]
        expression: UpdateExpression[162,169] operator="++"
          argument: Identifier[162,167] name="count"
      body[2]: ExpressionStatement[172,180]
        expression: UpdateExpression[172,179] operator="++"
          argument: Identifier[172,177] name="count"
      body[3]: ReturnStatement[182,197]
        argument: Literal[189,196] value="local" raw="\"local\""
  body[5]: ExpressionStatement[200,221]
    expression: CallExpression[200,220]
      callee: MemberExpression[200,211]
        object: Identifier[200,207] name="console"
        property: Identifier[208,211] name="log"
      arguments: CallExpression[212,219]
        callee: Identifier[212,217] name="local"
  body[6]: VariableDeclaration[223,236] kind="var"
    declarations: VariableDeclarator[227,235]
      id: Identifier[227,231] name="seen"
      init: Literal[234,235] value=0 raw="0"
  body[7]: VariableDeclaration[237,279] kind="var"
    declarations: VariableDeclarator[241,278]
      id: Identifier[241,245] name="kept"
      init: CallExpression[248,278]
        callee: MemberExpression[248,259]
          object: Identifier[248,255] name="console"
          property: Identifier[256,259] name="log"
        arguments: SequenceExpression[261,276]
          expressions[0]: UpdateExpression[261,267] operator="++"
            argument: Identifier[261,265] name="seen"
          expressions[1]: Literal[269,276] value="value" raw="\"value\""
  body[8]: VariableDeclaration[281,296] kind="var"
    declarations: VariableDeclarator[285,295]
      id: Identifier[285,291] name="object"
      init: Literal[294,295] value=0 raw="0"
  body[9]: ExpressionStatement[297,375]
    expression: AssignmentExpression[297,374] operator="="
      left: Identifier[297,303] name="object"
      right: ObjectExpression[306,374]
        properties: Property[309,372] kind="init"
          key: Identifier[309,316] name="valueOf"
          value: FunctionExpression[318,372]
            body: BlockStatement[330,372]
              body[0]: ExpressionStatement[334,357]
                expression: CallExpression[334,356]
                  callee: MemberExpression[334,345]
                    object: Identifier[334,341] name="console"
                    property: Identifier[342,345] name="log"
                  arguments: Literal[346,355] value="valueOf" raw="\"valueOf\""
              body[1]: ReturnStatement[360,369]
                argument: Literal[367,368] value=1 raw="1"
  body[10]: ExpressionStatement[376,385]
    expression: UpdateExpression[376,384] operator="++"
      argument: Identifier[376,382] name="object"
  body[11]: VariableDeclaration[387,400] kind="var"
    declarations: VariableDeclarator[391,399]
      id: Identifier[391,395] name="read"
      init: Literal[398,399] value=0 raw="0"
  body[12]: ExpressionStatement[401,408]
    expression: UpdateExpression[401,407] operator="++"
      argument: Identifier[401,405] name="read"
  body[13]: ExpressionStatement[409,427]
    expression: CallExpression[409,426]
      callee: MemberExpression[409,420]
        object: Identifier[409,416] name="console"
        property: Identifier[417,420] name="log"
      arguments: Identifier[421,425] name="read"
  body[14]: FunctionDeclaration[429,458]
    id: Identifier[438,443] name="early"
    body: BlockStatement[446,458]
      body: ExpressionStatement[449,456]
        expression: UpdateExpression[449,455] operator="++"
          argument: Identifier[449,453] name="late"
  body[15]: TryStatement[459,520]
    block: BlockStatement[463,476]
      body: ExpressionStatement[466,474]
        expression: CallExpression[466,473]
          callee: Identifier[466,471] name="early"
    handler: CatchClause[477,520]
      param: Identifier[484,489] name="error"
      body: BlockStatement[491,520]
        body: ExpressionStatement[494,518]
          expression: CallExpression[494,517]
            callee: MemberExpression[494,505]
              object: Identifier[494,501] name="console"
              property: Identifier[502,505] name="log"
            arguments: MemberExpression[506,516]
              object: Identifier[506,511] name="error"
              property: Identifier[512,516] name="name"
  body[16]: VariableDeclaration[521,534] kind="let"
    declarations: VariableDeclarator[525,533]
      id: Identifier[525,529] name="late"
      init: Literal[532,533] value=0 raw="0"
  body[17]: ExpressionStatement[535,543]
    expression: CallExpression[535,542]
      callee: Identifier[535,540] name="early"
  body[18]: VariableDeclaration[545,560] kind="var"
    declarations: VariableDeclarator[549,559]
      id: Identifier[549,555] name="branch"
      init: Literal[558,559] value=0 raw="0"
  body[19]: ExpressionStatement[561,646]
    expression: ConditionalExpression[561,645]
      test: CallExpression[561,580]
        callee: MemberExpression[561,572]
          object: Identifier[561,568] name="console"
          property: Identifier[569,572] name="log"
        arguments: Literal[573,579] value="test" raw="\"test\""
      consequent: SequenceExpression[584,612]
        expressions[0]: UpdateExpression[584,592] operator="++"
          argument: Identifier[584,590] name="branch"
        expressions[1]: CallExpression[594,612]
          callee: MemberExpression[594,605]
            object: Identifier[594,601] name="console"
            property: Identifier[602,605] name="log"
          arguments: Literal[606,611] value="yes" raw="\"yes\""
      alternate: SequenceExpression[617,644]
        expressions[0]: UpdateExpression[617,625] operator="--"
          argument: Identifier[617,623] name="branch"
        expressions[1]: CallExpression[627,644]
          callee: MemberExpression[627,638]
            object: Identifier[627,634] name="console"
            property: Identifier[635,638] name="log"
          arguments: Literal[639,643] value="no" raw="\"no\""
  body[20]: VariableDeclaration[648,663] kind="var"
    declarations: VariableDeclarator[652,662]
      id: Identifier[652,658] name="looped"
      init: Literal[661,662] value=0 raw="0"
  body[21]: ForStatement[664,713]
    init: VariableDeclaration[669,682] kind="var"
      declarations: VariableDeclarator[673,682]
        id: Identifier[673,678] name="index"
        init: Literal[681,682] value=0 raw="0"
    test: BinaryExpression[684,693] operator="<"
      left: Identifier[684,689] name="index"
      right: Literal[692,693] value=3 raw="3"
    update: UpdateExpression[695,702] operator="++"
      argument: Identifier[695,700] name="index"
    body: ExpressionStatement[704,713]
      expression: UpdateExpression[704,712] operator="++"
        argument: Identifier[704,710] name="looped"
  body[22]: ExpressionStatement[714,733]
    expression: CallExpression[714,732]
      callee: MemberExpression[714,725]
        object: Identifier[714,721] name="console"
        property: Identifier[722,725] name="log"
      arguments: Identifier[726,731] name="index"
```

## prints {"mode":"beautify"}: code

```
var first = 0, second = 0;
console.log("logged") && (first++, second++);

let counter = 0;
counter++, counter++, counter--;

function local() {
  let count = 0;
  count++;
  count++;
  return "local";
}
console.log(local());

var seen = 0;
var kept = console.log((seen++, "value"));

var object = 0;
object = {
  valueOf: function () {
    console.log("valueOf");
    return 1;
  },
};
object++;

var read = 0;
read++;
console.log(read);

function early() {
  late++;
}
try {
  early();
} catch (error) {
  console.log(error.name);
}
let late = 0;
early();

var branch = 0;
console.log("test") ? (branch++, console.log("yes")) : (
  branch--,
  console.log("no")
);

var looped = 0;
for (var index = 0; index < 3; index++) looped++;
console.log(index);
```

## prints {"mode":"minify"}: code

```
var first=0,second=0;console.log("logged")&&(first++,second++);let counter=0;counter++,counter++,counter--;function local(){let count=0;count++;count++;return"local"}console.log(local());var seen=0;var kept=console.log((seen++,"value"));var object=0;object={valueOf:function(){console.log("valueOf");return 1}};object++;var read=0;read++;console.log(read);function early(){late++}try{early()}catch(error){console.log(error.name)}let late=0;early();var branch=0;console.log("test")?(branch++,console.log("yes")):(branch--,console.log("no"));var looped=0;for(var index=0;index<3;index++)looped++;console.log(index);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("logged"),console.log("local"),console.log("value");var object={valueOf:function(){return console.log("valueOf"),1}};object++,console.log(1);function early(){late++}try{early()}catch(error){console.log(error.name)}let late=0;early(),console.log("test")?console.log("yes"):console.log("no");for(var looped=0,index=0;index<3;index++)looped++;console.log(index);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var first=0,second=0;console.log("logged")&&(first++,second++);let counter=0;counter++,counter++,counter--;function local(){return"local"}console.log(local());var seen=0,kept=console.log((seen++,"value")),object=0;object={valueOf:function(){return console.log("valueOf"),1}},object++;var read=0;read++,console.log(read);function early(){late++}try{early()}catch(error){console.log(error.name)}let late=0;early();var branch=0;console.log("test")?(branch++,console.log("yes")):(branch--,console.log("no"));for(var looped=0,index=0;index<3;index++)looped++;console.log(index);
```

## prints {"mode":"copy"}: code

```
var first = 0,
	second = 0;
console.log("logged") && (first++, second++);

let counter = 0;
counter++, counter++, counter--;

function local() {
	let count = 0;
	count++;
	count++;
	return "local";
}
console.log(local());

var seen = 0;
var kept = console.log((seen++, "value"));

var object = 0;
object = {
	valueOf: function () {
		console.log("valueOf");
		return 1;
	}
};
object++;

var read = 0;
read++;
console.log(read);

function early() {
	late++;
}
try {
	early();
} catch (error) {
	console.log(error.name);
}
let late = 0;
early();

var branch = 0;
console.log("test") ? (branch++, console.log("yes")) : (branch--, console.log("no"));

var looped = 0;
for (var index = 0; index < 3; index++) looped++;
console.log(index);

```

## prints {"mode":"minify","compress":{},"mangle":true,"sourceType":"module","module":true}: code

```
console.log("logged"),console.log("local"),console.log("value");var r={valueOf:function(){return console.log("valueOf"),1}};r++,console.log(1);function a(){t++}try{a()}catch(o){console.log(o.name)}let t=0;a(),console.log("test")?console.log("yes"):console.log("no");for(var u=0,d=0;d<3;d++)u++;console.log(d);
```
