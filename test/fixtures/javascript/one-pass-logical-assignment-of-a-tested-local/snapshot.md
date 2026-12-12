## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,32] )[32,33] {[34,35] name[37,40] .[40,41] name[41,45] ([45,46] name[46,50] )[50,51] ;[51,52] return[54,60] name[61,65] ;[65,66] }[67,68] function[69,77] name[78,85] ([85,86] name[86,91] )[91,92] {[93,94] if[96,98] ([99,100] !/~[100,101] name[101,106] )[106,107] name[108,113] =[114,115] name[116,120] ([120,121] string[121,130|122,129]="missing" )[130,131] ;[131,132] return[134,140] name[141,146] ;[146,147] }[148,149] function[150,158] name[159,166] ([166,167] name[167,172] )[172,173] {[174,175] if[177,179] ([180,181] name[181,186] )[186,187] {[188,189] name[192,197] =[198,199] name[200,205] .[205,206] name[206,211] ;[211,212] }[214,215] return[217,223] name[224,229] ;[229,230] }[231,232] function[233,241] name[242,249] ([249,250] name[250,255] )[255,256] {[257,258] if[260,262] ([263,264] name[264,269] ==/!=/===/!==[270,272] null[273,277] )[277,278] name[279,284] =[285,286] name[287,291] ([291,292] string[292,301|293,300]="nullish" )[301,302] ;[302,303] return[305,311] name[312,317] ;[317,318] }[319,320] function[321,329] name[330,342] ([342,343] name[343,348] )[348,349] {[350,351] name[353,356] .[356,357] name[357,361] ([361,362] name[362,367] ||[368,370] ([371,372] name[372,377] =[378,379] name[380,384] ([384,385] string[385,397|386,396]="expression" )[397,398] )[398,399] )[399,400] ;[400,401] return[403,409] name[410,415] ;[415,416] }[417,418] function[419,427] name[428,435] ([435,436] name[436,441] ,[441,442] name[443,448] )[448,449] {[450,451] return[453,459] ([460,461] name[461,466] ||[467,469] ([470,471] name[471,476] =[477,478] name[479,483] ([483,484] name[484,489] )[489,490] )[490,491] )[491,492] ||[493,495] name[496,501] ;[501,502] }[503,504] function[505,513] name[514,520] ([520,521] name[521,526] )[526,527] {[528,529] return[531,537] name[538,543] &&[544,546] ([547,548] name[548,553] =[554,555] name[556,560] ([560,561] string[561,569|562,568]="tested" )[569,570] )[570,571] ?[572,573] name[574,579] :[580,581] string[582,588|583,587]="none" ;[588,589] }[590,591] function[592,600] name[601,607] ([607,608] name[608,613] )[613,614] {[615,616] var[618,621] name[622,627] ;[627,628] for[630,633] ([634,635] var[635,638] name[639,640] =[641,642] num[643,644] ;[644,645] name[646,647] </>/<=/>=[648,649] name[650,655] ;[655,656] name[657,658] ++/--[658,660] )[660,661] if[662,664] ([665,666] name[666,671] ==/!=/===/!==[672,674] null[675,679] )[679,680] name[681,686] =[687,688] name[689,693] ([693,694] name[694,695] )[695,696] ;[696,697] return[699,705] name[706,711] ;[711,712] }[713,714] name[715,722] .[722,723] name[723,726] ([726,727] name[729,736] ([736,737] num[737,738] )[738,739] ,[739,740] name[742,749] ([749,750] string[750,756|751,755]="kept" )[756,757] ,[757,758] name[760,767] ([767,768] {[768,769] name[770,775] :[775,776] num[777,778] }[779,780] )[780,781] ,[781,782] name[784,791] ([791,792] null[792,796] )[796,797] ,[797,798] name[800,807] ([807,808] name[808,817] )[817,818] ,[818,819] name[821,828] ([828,829] false[829,834] )[834,835] ,[835,836] name[838,850] ([850,851] string[851,853|852,852]="" )[853,854] ,[854,855] name[857,864] ([864,865] num[865,866] ,[866,867] string[868,875|869,874]="other" )[875,876] ,[876,877] name[879,885] ([885,886] num[886,887] )[887,888] ,[888,889] name[891,897] ([897,898] num[898,899] )[899,900] ,[900,901] name[903,909] ([909,910] num[910,911] )[911,912] ,[912,913] name[915,918] )[919,920] ;[920,921] end=922
```

## parses: tree

```
Program[0,922] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,68]
    id: Identifier[23,27] name="make"
    params: Identifier[28,32] name="name"
    body: BlockStatement[34,68]
      body[0]: ExpressionStatement[37,52]
        expression: CallExpression[37,51]
          callee: MemberExpression[37,45]
            object: Identifier[37,40] name="log"
            property: Identifier[41,45] name="push"
          arguments: Identifier[46,50] name="name"
      body[1]: ReturnStatement[54,66]
        argument: Identifier[61,65] name="name"
  body[2]: FunctionDeclaration[69,149]
    id: Identifier[78,85] name="missing"
    params: Identifier[86,91] name="value"
    body: BlockStatement[93,149]
      body[0]: IfStatement[96,132]
        test: UnaryExpression[100,106] prefix operator="!"
          argument: Identifier[101,106] name="value"
        consequent: ExpressionStatement[108,132]
          expression: AssignmentExpression[108,131] operator="="
            left: Identifier[108,113] name="value"
            right: CallExpression[116,131]
              callee: Identifier[116,120] name="make"
              arguments: Literal[121,130] value="missing" raw="\"missing\""
      body[1]: ReturnStatement[134,147]
        argument: Identifier[141,146] name="value"
  body[3]: FunctionDeclaration[150,232]
    id: Identifier[159,166] name="present"
    params: Identifier[167,172] name="value"
    body: BlockStatement[174,232]
      body[0]: IfStatement[177,215]
        test: Identifier[181,186] name="value"
        consequent: BlockStatement[188,215]
          body: ExpressionStatement[192,212]
            expression: AssignmentExpression[192,211] operator="="
              left: Identifier[192,197] name="value"
              right: MemberExpression[200,211]
                object: Identifier[200,205] name="value"
                property: Identifier[206,211] name="inner"
      body[1]: ReturnStatement[217,230]
        argument: Identifier[224,229] name="value"
  body[4]: FunctionDeclaration[233,320]
    id: Identifier[242,249] name="nullish"
    params: Identifier[250,255] name="value"
    body: BlockStatement[257,320]
      body[0]: IfStatement[260,303]
        test: BinaryExpression[264,277] operator="=="
          left: Identifier[264,269] name="value"
          right: Literal[273,277] raw="null"
        consequent: ExpressionStatement[279,303]
          expression: AssignmentExpression[279,302] operator="="
            left: Identifier[279,284] name="value"
            right: CallExpression[287,302]
              callee: Identifier[287,291] name="make"
              arguments: Literal[292,301] value="nullish" raw="\"nullish\""
      body[1]: ReturnStatement[305,318]
        argument: Identifier[312,317] name="value"
  body[5]: FunctionDeclaration[321,418]
    id: Identifier[330,342] name="inExpression"
    params: Identifier[343,348] name="value"
    body: BlockStatement[350,418]
      body[0]: ExpressionStatement[353,401]
        expression: CallExpression[353,400]
          callee: MemberExpression[353,361]
            object: Identifier[353,356] name="log"
            property: Identifier[357,361] name="push"
          arguments: LogicalExpression[362,399] operator="||"
            left: Identifier[362,367] name="value"
            right: AssignmentExpression[372,398] operator="="
              left: Identifier[372,377] name="value"
              right: CallExpression[380,398]
                callee: Identifier[380,384] name="make"
                arguments: Literal[385,397] value="expression" raw="\"expression\""
      body[1]: ReturnStatement[403,416]
        argument: Identifier[410,415] name="value"
  body[6]: FunctionDeclaration[419,504]
    id: Identifier[428,435] name="operand"
    params[0]: Identifier[436,441] name="value"
    params[1]: Identifier[443,448] name="other"
    body: BlockStatement[450,504]
      body: ReturnStatement[453,502]
        argument: LogicalExpression[460,501] operator="||"
          left: LogicalExpression[461,491] operator="||"
            left: Identifier[461,466] name="value"
            right: AssignmentExpression[471,490] operator="="
              left: Identifier[471,476] name="value"
              right: CallExpression[479,490]
                callee: Identifier[479,483] name="make"
                arguments: Identifier[484,489] name="other"
          right: Identifier[496,501] name="other"
  body[7]: FunctionDeclaration[505,591]
    id: Identifier[514,520] name="tested"
    params: Identifier[521,526] name="value"
    body: BlockStatement[528,591]
      body: ReturnStatement[531,589]
        argument: ConditionalExpression[538,588]
          test: LogicalExpression[538,571] operator="&&"
            left: Identifier[538,543] name="value"
            right: AssignmentExpression[548,570] operator="="
              left: Identifier[548,553] name="value"
              right: CallExpression[556,570]
                callee: Identifier[556,560] name="make"
                arguments: Literal[561,569] value="tested" raw="\"tested\""
          consequent: Identifier[574,579] name="value"
          alternate: Literal[582,588] value="none" raw="\"none\""
  body[8]: FunctionDeclaration[592,714]
    id: Identifier[601,607] name="looped"
    params: Identifier[608,613] name="count"
    body: BlockStatement[615,714]
      body[0]: VariableDeclaration[618,628] kind="var"
        declarations: VariableDeclarator[622,627]
          id: Identifier[622,627] name="total"
      body[1]: ForStatement[630,697]
        init: VariableDeclaration[635,644] kind="var"
          declarations: VariableDeclarator[639,644]
            id: Identifier[639,640] name="i"
            init: Literal[643,644] value=0 raw="0"
        test: BinaryExpression[646,655] operator="<"
          left: Identifier[646,647] name="i"
          right: Identifier[650,655] name="count"
        update: UpdateExpression[657,660] operator="++"
          argument: Identifier[657,658] name="i"
        body: IfStatement[662,697]
          test: BinaryExpression[666,679] operator="=="
            left: Identifier[666,671] name="total"
            right: Literal[675,679] raw="null"
          consequent: ExpressionStatement[681,697]
            expression: AssignmentExpression[681,696] operator="="
              left: Identifier[681,686] name="total"
              right: CallExpression[689,696]
                callee: Identifier[689,693] name="make"
                arguments: Identifier[694,695] name="i"
      body[2]: ReturnStatement[699,712]
        argument: Identifier[706,711] name="total"
  body[9]: ExpressionStatement[715,921]
    expression: CallExpression[715,920]
      callee: MemberExpression[715,726]
        object: Identifier[715,722] name="console"
        property: Identifier[723,726] name="log"
      arguments[0]: CallExpression[729,739]
        callee: Identifier[729,736] name="missing"
        arguments: Literal[737,738] value=0 raw="0"
      arguments[1]: CallExpression[742,757]
        callee: Identifier[742,749] name="missing"
        arguments: Literal[750,756] value="kept" raw="\"kept\""
      arguments[2]: CallExpression[760,781]
        callee: Identifier[760,767] name="present"
        arguments: ObjectExpression[768,780]
          properties: Property[770,778] kind="init"
            key: Identifier[770,775] name="inner"
            value: Literal[777,778] value=1 raw="1"
      arguments[3]: CallExpression[784,797]
        callee: Identifier[784,791] name="present"
        arguments: Literal[792,796] raw="null"
      arguments[4]: CallExpression[800,818]
        callee: Identifier[800,807] name="nullish"
        arguments: Identifier[808,817] name="undefined"
      arguments[5]: CallExpression[821,835]
        callee: Identifier[821,828] name="nullish"
        arguments: Literal[829,834] value=false raw="false"
      arguments[6]: CallExpression[838,854]
        callee: Identifier[838,850] name="inExpression"
        arguments: Literal[851,853] raw="\"\""
      arguments[7]: CallExpression[857,876]
        callee: Identifier[857,864] name="operand"
        arguments[0]: Literal[865,866] value=0 raw="0"
        arguments[1]: Literal[868,875] value="other" raw="\"other\""
      arguments[8]: CallExpression[879,888]
        callee: Identifier[879,885] name="tested"
        arguments: Literal[886,887] value=1 raw="1"
      arguments[9]: CallExpression[891,900]
        callee: Identifier[891,897] name="tested"
        arguments: Literal[898,899] value=0 raw="0"
      arguments[10]: CallExpression[903,912]
        callee: Identifier[903,909] name="looped"
        arguments: Literal[910,911] value=3 raw="3"
      arguments[11]: Identifier[915,918] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function make(name) {
  log.push(name);
  return name;
}
function missing(value) {
  if (!value) value = make("missing");
  return value;
}
function present(value) {
  if (value) {
    value = value.inner;
  }
  return value;
}
function nullish(value) {
  if (value == null) value = make("nullish");
  return value;
}
function inExpression(value) {
  log.push(value || (value = make("expression")));
  return value;
}
function operand(value, other) {
  return value || (value = make(other)) || other;
}
function tested(value) {
  return value && (value = make("tested")) ? value : "none";
}
function looped(count) {
  var total;
  for (var i = 0; i < count; i++) if (total == null) total = make(i);
  return total;
}
console.log(
  missing(0),
  missing("kept"),
  present({ inner: 1 }),
  present(null),
  nullish(undefined),
  nullish(false),
  inExpression(""),
  operand(0, "other"),
  tested(1),
  tested(0),
  looped(3),
  log
);
```

## prints {"mode":"minify"}: code

```
var log=[];function make(name){log.push(name);return name}function missing(value){if(!value)value=make("missing");return value}function present(value){if(value){value=value.inner}return value}function nullish(value){if(value==null)value=make("nullish");return value}function inExpression(value){log.push(value||(value=make("expression")));return value}function operand(value,other){return value||(value=make(other))||other}function tested(value){return value&&(value=make("tested"))?value:"none"}function looped(count){var total;for(var i=0;i<count;i++)if(total==null)total=make(i);return total}console.log(missing(0),missing("kept"),present({inner:1}),present(null),nullish(undefined),nullish(false),inExpression(""),operand(0,"other"),tested(1),tested(0),looped(3),log);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2021}: code

```
var log=[];function make(name){return log.push(name),name}function missing(value){value||=make(`missing`);return value}function present(value){value&&=value.inner;return value}function nullish(value){value??=make(`nullish`);return value}function inExpression(value){return log.push(value||=make(`expression`)),value}function operand(value,other){return value||make(other)||other}function tested(value){return value&&(value=make(`tested`))?value:`none`}function looped(count){for(var total,i=0;i<count;i++)total??=make(i);return total}console.log(missing(0),missing(`kept`),present({inner:1}),present(null),nullish(void 0),nullish(!1),inExpression(``),operand(0,`other`),tested(1),tested(0),looped(3),log);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2021}: code

```
var log=[];function make(e){return log.push(e),e}function missing(e){e||=make(`missing`);return e}function present(e){e&&=e.inner;return e}function nullish(e){e??=make(`nullish`);return e}function inExpression(e){return log.push(e||=make(`expression`)),e}function operand(e,n){return e||make(n)||n}function tested(e){return e&&(e=make(`tested`))?e:`none`}function looped(e){for(var n,u=0;u<e;u++)n??=make(u);return n}console.log(missing(0),missing(`kept`),present({inner:1}),present(null),nullish(void 0),nullish(!1),inExpression(``),operand(0,`other`),tested(1),tested(0),looped(3),log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function make(name){return log.push(name),name}function missing(value){return value||(value=make("missing")),value}function present(value){if(value)value=value.inner;return value}function nullish(value){if(value==null)value=make("nullish");return value}function inExpression(value){return log.push(value||(value=make("expression"))),value}function operand(value,other){return value||make(other)||other}function tested(value){return value&&(value=make("tested"))?value:"none"}function looped(count){for(var total,i=0;i<count;i++)if(total==null)total=make(i);return total}console.log(missing(0),missing("kept"),present({inner:1}),present(null),nullish(void 0),nullish(!1),inExpression(""),operand(0,"other"),tested(1),tested(0),looped(3),log);
```

## prints {"mode":"copy"}: code

```
var log = [];
function make(name) {
	log.push(name);
	return name;
}
function missing(value) {
	if (!value) value = make("missing");
	return value;
}
function present(value) {
	if (value) {
		value = value.inner;
	}
	return value;
}
function nullish(value) {
	if (value == null) value = make("nullish");
	return value;
}
function inExpression(value) {
	log.push(value || (value = make("expression")));
	return value;
}
function operand(value, other) {
	return (value || (value = make(other))) || other;
}
function tested(value) {
	return value && (value = make("tested")) ? value : "none";
}
function looped(count) {
	var total;
	for (var i = 0; i < count; i++) if (total == null) total = make(i);
	return total;
}
console.log(
	missing(0),
	missing("kept"),
	present({ inner: 1 }),
	present(null),
	nullish(undefined),
	nullish(false),
	inExpression(""),
	operand(0, "other"),
	tested(1),
	tested(0),
	looped(3),
	log
);

```
