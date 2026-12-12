## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,33] )[33,34] {[35,36] if[38,40] ([41,42] name[42,47] .[47,48] name[48,51] )[51,52] return[53,59] name[60,65] .[65,66] name[66,71] ;[71,72] name[74,79] .[79,80] name[80,83] =[84,85] true[86,90] ;[90,91] name[93,98] .[98,99] name[99,104] =[105,106] name[107,110] .[110,111] name[111,117] ;[117,118] name[120,123] .[123,124] name[124,128] ([128,129] string[129,134|130,133]="ran" )[134,135] ;[135,136] return[138,144] name[145,150] .[150,151] name[151,156] ;[156,157] }[158,159] function[160,168] name[169,175] ([175,176] name[176,180] )[180,181] {[182,183] if[185,187] ([188,189] name[189,193] .[193,194] name[194,200] </>/<=/>=[201,202] num[203,204] )[204,205] return[206,212] name[213,217] .[217,218] name[218,224] ;[224,225] name[227,231] .[231,232] name[232,236] ([236,237] num[237,238] )[238,239] ;[239,240] return[242,248] name[249,253] .[253,254] name[254,260] ;[260,261] }[262,263] function[264,272] name[273,280] ([280,281] name[281,286] ,[286,287] name[288,292] )[292,293] {[294,295] if[297,299] ([300,301] name[301,305] )[305,306] return[307,313] name[314,319] .[319,320] name[320,325] ;[325,326] name[328,333] .[333,334] name[334,339] =[340,341] name[342,346] ?[347,348] num[349,350] :[351,352] num[353,354] ;[354,355] return[357,363] name[364,369] .[369,370] name[370,375] ;[375,376] }[377,378] var[379,382] name[383,388] =[389,390] num[391,392] ;[392,393] function[394,402] name[403,407] ([407,408] )[408,409] {[410,411] return[413,419] ++/--[420,422] name[422,427] ;[427,428] }[429,430] function[431,439] name[440,447] ([447,448] name[448,449] ,[449,450] name[451,452] )[452,453] {[454,455] if[457,459] ([460,461] name[461,462] )[462,463] return[464,470] num[471,472] ;[472,473] if[475,477] ([478,479] name[479,480] )[480,481] return[482,488] name[489,493] ([493,494] )[494,495] ;[495,496] name[498,501] .[501,502] name[502,506] ([506,507] string[507,513|508,512]="tail" )[513,514] ;[514,515] return[517,523] name[524,528] ([528,529] )[529,530] ;[530,531] }[532,533] var[534,537] name[538,543] =[544,545] {[546,547] }[547,548] ;[548,549] name[550,554] ([554,555] name[555,560] )[560,561] ;[561,562] name[563,567] ([567,568] name[568,573] )[573,574] ;[574,575] name[576,583] .[583,584] name[584,587] ([587,588] name[588,595] ([595,596] num[596,597] ,[597,598] num[599,600] )[600,601] ,[601,602] name[603,610] ([610,611] num[611,612] ,[612,613] num[614,615] )[615,616] ,[616,617] name[618,625] ([625,626] num[626,627] ,[627,628] num[629,630] )[630,631] ,[631,632] name[633,638] )[638,639] ;[639,640] name[641,648] .[648,649] name[649,652] ([652,653] name[653,658] .[658,659] name[659,664] ,[664,665] name[666,672] ([672,673] [[673,674] num[674,675] ,[675,676] num[677,678] ][678,679] )[679,680] ,[680,681] name[682,688] ([688,689] [[689,690] num[690,691] ][691,692] )[692,693] ,[693,694] name[695,702] ([702,703] {[703,704] name[705,710] :[710,711] num[712,713] }[714,715] ,[715,716] num[717,718] )[718,719] ,[719,720] name[721,728] ([728,729] {[729,730] }[730,731] ,[731,732] num[733,734] )[734,735] ,[735,736] name[737,740] .[740,741] name[741,745] ([745,746] )[746,747] )[747,748] ;[748,749] end=750
```

## parses: tree

```
Program[0,750] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,159]
    id: Identifier[23,27] name="once"
    params: Identifier[28,33] name="state"
    body: BlockStatement[35,159]
      body[0]: IfStatement[38,72]
        test: MemberExpression[42,51]
          object: Identifier[42,47] name="state"
          property: Identifier[48,51] name="ran"
        consequent: ReturnStatement[53,72]
          argument: MemberExpression[60,71]
            object: Identifier[60,65] name="state"
            property: Identifier[66,71] name="value"
      body[1]: ExpressionStatement[74,91]
        expression: AssignmentExpression[74,90] operator="="
          left: MemberExpression[74,83]
            object: Identifier[74,79] name="state"
            property: Identifier[80,83] name="ran"
          right: Literal[86,90] value=true raw="true"
      body[2]: ExpressionStatement[93,118]
        expression: AssignmentExpression[93,117] operator="="
          left: MemberExpression[93,104]
            object: Identifier[93,98] name="state"
            property: Identifier[99,104] name="value"
          right: MemberExpression[107,117]
            object: Identifier[107,110] name="log"
            property: Identifier[111,117] name="length"
      body[3]: ExpressionStatement[120,136]
        expression: CallExpression[120,135]
          callee: MemberExpression[120,128]
            object: Identifier[120,123] name="log"
            property: Identifier[124,128] name="push"
          arguments: Literal[129,134] value="ran" raw="\"ran\""
      body[4]: ReturnStatement[138,157]
        argument: MemberExpression[145,156]
          object: Identifier[145,150] name="state"
          property: Identifier[151,156] name="value"
  body[2]: FunctionDeclaration[160,263]
    id: Identifier[169,175] name="single"
    params: Identifier[176,180] name="list"
    body: BlockStatement[182,263]
      body[0]: IfStatement[185,225]
        test: BinaryExpression[189,204] operator=">"
          left: MemberExpression[189,200]
            object: Identifier[189,193] name="list"
            property: Identifier[194,200] name="length"
          right: Literal[203,204] value=1 raw="1"
        consequent: ReturnStatement[206,225]
          argument: MemberExpression[213,224]
            object: Identifier[213,217] name="list"
            property: Identifier[218,224] name="length"
      body[1]: ExpressionStatement[227,240]
        expression: CallExpression[227,239]
          callee: MemberExpression[227,236]
            object: Identifier[227,231] name="list"
            property: Identifier[232,236] name="push"
          arguments: Literal[237,238] value=0 raw="0"
      body[2]: ReturnStatement[242,261]
        argument: MemberExpression[249,260]
          object: Identifier[249,253] name="list"
          property: Identifier[254,260] name="length"
  body[3]: FunctionDeclaration[264,378]
    id: Identifier[273,280] name="wrapped"
    params[0]: Identifier[281,286] name="state"
    params[1]: Identifier[288,292] name="flag"
    body: BlockStatement[294,378]
      body[0]: IfStatement[297,326]
        test: Identifier[301,305] name="flag"
        consequent: ReturnStatement[307,326]
          argument: MemberExpression[314,325]
            object: Identifier[314,319] name="state"
            property: Identifier[320,325] name="count"
      body[1]: ExpressionStatement[328,355]
        expression: AssignmentExpression[328,354] operator="="
          left: MemberExpression[328,339]
            object: Identifier[328,333] name="state"
            property: Identifier[334,339] name="count"
          right: ConditionalExpression[342,354]
            test: Identifier[342,346] name="flag"
            consequent: Literal[349,350] value=1 raw="1"
            alternate: Literal[353,354] value=2 raw="2"
      body[2]: ReturnStatement[357,376]
        argument: MemberExpression[364,375]
          object: Identifier[364,369] name="state"
          property: Identifier[370,375] name="count"
  body[4]: VariableDeclaration[379,393] kind="var"
    declarations: VariableDeclarator[383,392]
      id: Identifier[383,388] name="reads"
      init: Literal[391,392] value=0 raw="0"
  body[5]: FunctionDeclaration[394,430]
    id: Identifier[403,407] name="read"
    body: BlockStatement[410,430]
      body: ReturnStatement[413,428]
        argument: UpdateExpression[420,427] prefix operator="++"
          argument: Identifier[422,427] name="reads"
  body[6]: FunctionDeclaration[431,533]
    id: Identifier[440,447] name="chained"
    params[0]: Identifier[448,449] name="a"
    params[1]: Identifier[451,452] name="b"
    body: BlockStatement[454,533]
      body[0]: IfStatement[457,473]
        test: Identifier[461,462] name="a"
        consequent: ReturnStatement[464,473]
          argument: Literal[471,472] value=2 raw="2"
      body[1]: IfStatement[475,496]
        test: Identifier[479,480] name="b"
        consequent: ReturnStatement[482,496]
          argument: CallExpression[489,495]
            callee: Identifier[489,493] name="read"
      body[2]: ExpressionStatement[498,515]
        expression: CallExpression[498,514]
          callee: MemberExpression[498,506]
            object: Identifier[498,501] name="log"
            property: Identifier[502,506] name="push"
          arguments: Literal[507,513] value="tail" raw="\"tail\""
      body[3]: ReturnStatement[517,531]
        argument: CallExpression[524,530]
          callee: Identifier[524,528] name="read"
  body[7]: VariableDeclaration[534,549] kind="var"
    declarations: VariableDeclarator[538,548]
      id: Identifier[538,543] name="state"
      init: ObjectExpression[546,548]
  body[8]: ExpressionStatement[550,562]
    expression: CallExpression[550,561]
      callee: Identifier[550,554] name="once"
      arguments: Identifier[555,560] name="state"
  body[9]: ExpressionStatement[563,575]
    expression: CallExpression[563,574]
      callee: Identifier[563,567] name="once"
      arguments: Identifier[568,573] name="state"
  body[10]: ExpressionStatement[576,640]
    expression: CallExpression[576,639]
      callee: MemberExpression[576,587]
        object: Identifier[576,583] name="console"
        property: Identifier[584,587] name="log"
      arguments[0]: CallExpression[588,601]
        callee: Identifier[588,595] name="chained"
        arguments[0]: Literal[596,597] value=1 raw="1"
        arguments[1]: Literal[599,600] value=0 raw="0"
      arguments[1]: CallExpression[603,616]
        callee: Identifier[603,610] name="chained"
        arguments[0]: Literal[611,612] value=0 raw="0"
        arguments[1]: Literal[614,615] value=1 raw="1"
      arguments[2]: CallExpression[618,631]
        callee: Identifier[618,625] name="chained"
        arguments[0]: Literal[626,627] value=0 raw="0"
        arguments[1]: Literal[629,630] value=0 raw="0"
      arguments[3]: Identifier[633,638] name="reads"
  body[11]: ExpressionStatement[641,749]
    expression: CallExpression[641,748]
      callee: MemberExpression[641,652]
        object: Identifier[641,648] name="console"
        property: Identifier[649,652] name="log"
      arguments[0]: MemberExpression[653,664]
        object: Identifier[653,658] name="state"
        property: Identifier[659,664] name="value"
      arguments[1]: CallExpression[666,680]
        callee: Identifier[666,672] name="single"
        arguments: ArrayExpression[673,679]
          elements[0]: Literal[674,675] value=1 raw="1"
          elements[1]: Literal[677,678] value=2 raw="2"
      arguments[2]: CallExpression[682,693]
        callee: Identifier[682,688] name="single"
        arguments: ArrayExpression[689,692]
          elements: Literal[690,691] value=1 raw="1"
      arguments[3]: CallExpression[695,719]
        callee: Identifier[695,702] name="wrapped"
        arguments[0]: ObjectExpression[703,715]
          properties: Property[705,713] kind="init"
            key: Identifier[705,710] name="count"
            value: Literal[712,713] value=5 raw="5"
        arguments[1]: Literal[717,718] value=1 raw="1"
      arguments[4]: CallExpression[721,735]
        callee: Identifier[721,728] name="wrapped"
        arguments[0]: ObjectExpression[729,731]
        arguments[1]: Literal[733,734] value=0 raw="0"
      arguments[5]: CallExpression[737,747]
        callee: MemberExpression[737,745]
          object: Identifier[737,740] name="log"
          property: Identifier[741,745] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function once(state) {
  if (state.ran) return state.value;
  state.ran = true;
  state.value = log.length;
  log.push("ran");
  return state.value;
}
function single(list) {
  if (list.length > 1) return list.length;
  list.push(0);
  return list.length;
}
function wrapped(state, flag) {
  if (flag) return state.count;
  state.count = flag ? 1 : 2;
  return state.count;
}
var reads = 0;
function read() {
  return ++reads;
}
function chained(a, b) {
  if (a) return 2;
  if (b) return read();
  log.push("tail");
  return read();
}
var state = {};
once(state);
once(state);
console.log(chained(1, 0), chained(0, 1), chained(0, 0), reads);
console.log(
  state.value,
  single([1, 2]),
  single([1]),
  wrapped({ count: 5 }, 1),
  wrapped({}, 0),
  log.join()
);
```

## prints {"mode":"minify"}: code

```
var log=[];function once(state){if(state.ran)return state.value;state.ran=true;state.value=log.length;log.push("ran");return state.value}function single(list){if(list.length>1)return list.length;list.push(0);return list.length}function wrapped(state,flag){if(flag)return state.count;state.count=flag?1:2;return state.count}var reads=0;function read(){return++reads}function chained(a,b){if(a)return 2;if(b)return read();log.push("tail");return read()}var state={};once(state);once(state);console.log(chained(1,0),chained(0,1),chained(0,0),reads);console.log(state.value,single([1,2]),single([1]),wrapped({count:5},1),wrapped({},0),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function once(state){return state.ran||(state.ran=!0,state.value=log.length,log.push("ran")),state.value}function single(list){return list.length>1||list.push(0),list.length}function wrapped(state,flag){return flag||(state.count=flag?1:2),state.count}var reads=0;function read(){return++reads}function chained(a,b){return a?2:b?read():(log.push("tail"),read())}var state={};once(state),once(state),console.log(chained(1,0),chained(0,1),chained(0,0),reads),console.log(state.value,single([1,2]),single([1]),wrapped({count:5},1),wrapped({},0),log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function once(state){return state.ran||(state.ran=!0,state.value=log.length,log.push(`ran`)),state.value}function single(list){return list.length>1||list.push(0),list.length}function wrapped(state,flag){return flag||(state.count=flag?1:2),state.count}var reads=0;function read(){return++reads}function chained(a,b){return a?2:b?read():(log.push(`tail`),read())}var state={};once(state),once(state),console.log(chained(1,0),chained(0,1),chained(0,0),reads),console.log(state.value,single([1,2]),single([1]),wrapped({count:5},1),wrapped({},0),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function once(state) {
	if (state.ran) return state.value;
	state.ran = true;
	state.value = log.length;
	log.push("ran");
	return state.value;
}
function single(list) {
	if (list.length > 1) return list.length;
	list.push(0);
	return list.length;
}
function wrapped(state, flag) {
	if (flag) return state.count;
	state.count = flag ? 1 : 2;
	return state.count;
}
var reads = 0;
function read() {
	return ++reads;
}
function chained(a, b) {
	if (a) return 2;
	if (b) return read();
	log.push("tail");
	return read();
}
var state = {};
once(state);
once(state);
console.log(chained(1, 0), chained(0, 1), chained(0, 0), reads);
console.log(state.value, single([1, 2]), single([1]), wrapped({ count: 5 }, 1), wrapped({}, 0), log.join());

```
