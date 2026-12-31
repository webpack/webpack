## tokenizes: tokens

```
comment[0,80|2,80|0,2]// var[81,84] name[85,86] =[87,88] {[89,90] name[92,93] ([93,94] )[94,95] {[96,97] string[100,112|101,111]="use strict" ;[112,113] return[116,122] this[123,127] ==/!=/===/!==[128,131] name[132,141] ;[141,142] }[144,145] }[146,147] ;[147,148] function[149,157] name[158,163] ([163,164] )[164,165] {[166,167] var[169,172] name[173,174] ;[174,175] try[177,180] {[181,182] return[185,191] typeof[192,198] ([199,200] name[200,201] =[202,203] name[204,211] )[211,212] ;[212,213] }[215,216] catch[217,222] ([223,224] name[224,227] )[227,228] {[229,230] return[233,239] name[240,243] .[243,244] name[244,248] ;[248,249] }[251,252] }[253,254] function[255,263] name[264,273] ([273,274] )[274,275] {[276,277] var[279,282] name[283,284] ;[284,285] try[287,290] {[291,292] return[295,301] typeof[302,308] ([309,310] name[310,311] =[312,313] num[314,315] ,[315,316] name[317,324] )[324,325] ;[325,326] }[328,329] catch[330,335] ([336,337] name[337,340] )[340,341] {[342,343] return[346,352] name[353,356] .[356,357] name[357,361] ;[361,362] }[364,365] }[366,367] function[368,376] name[377,383] ([383,384] name[384,385] )[385,386] {[387,388] var[390,393] name[394,395] ;[395,396] return[398,404] ([405,406] name[406,407] =[408,409] name[410,411] .[411,412] name[412,413] )[413,414] ([414,415] )[415,416] ;[416,417] }[418,419] function[420,428] name[429,439] ([439,440] name[440,441] )[441,442] {[443,444] var[446,449] name[450,451] ;[451,452] return[454,460] ([461,462] name[462,463] =[464,465] num[466,467] ,[467,468] name[469,470] .[470,471] name[471,472] )[472,473] ([473,474] )[474,475] ;[475,476] }[477,478] function[479,487] name[488,499] ([499,500] name[500,501] ,[501,502] name[503,504] )[504,505] {[506,507] var[509,512] name[513,514] ;[514,515] return[517,523] [[524,525] ([525,526] name[526,527] =[528,529] name[530,531] .[531,532] name[532,533] )[533,534] ([534,535] )[535,536] ,[536,537] ([538,539] name[539,540] =[541,542] name[543,544] .[544,545] name[545,546] )[546,547] ([547,548] num[548,549] )[549,550] ][550,551] ;[551,552] }[553,554] function[555,563] name[564,570] ([570,571] name[571,572] )[572,573] {[574,575] var[577,580] name[581,582] ;[582,583] return[585,591] ([592,593] name[593,594] =[595,596] name[597,598] .[598,599] name[599,600] )[600,601] `[601,602] template[602,603] `[603,604] ;[604,605] }[606,607] function[608,616] name[617,626] ([626,627] name[627,631] )[631,632] {[633,634] var[636,639] name[640,641] =[642,643] num[644,645] ,[645,646] name[647,648] ;[648,649] return[651,657] ([658,659] name[659,660] =[661,662] name[663,667] )[667,668] ([668,669] name[669,673] )[673,674] ;[674,675] }[676,677] function[678,686] name[687,698] ([698,699] name[699,700] )[700,701] {[702,703] var[705,708] name[709,710] ;[710,711] return[713,719] typeof[720,726] ([727,728] name[728,729] =[730,731] name[732,733] .[733,734] name[734,735] )[735,736] ;[736,737] }[738,739] name[740,747] .[747,748] name[748,751] ([751,752] name[752,757] ([757,758] )[758,759] ,[759,760] name[761,766] ([766,767] )[767,768] ,[768,769] name[770,779] ([779,780] )[780,781] ,[781,782] name[783,792] ([792,793] )[793,794] )[794,795] ;[795,796] name[797,804] .[804,805] name[805,808] ([808,809] name[809,815] ([815,816] name[816,817] )[817,818] ,[818,819] name[820,826] ([826,827] name[827,828] )[828,829] ,[829,830] name[831,841] ([841,842] name[842,843] )[843,844] ,[844,845] name[846,856] ([856,857] name[857,858] )[858,859] )[859,860] ;[860,861] name[862,869] .[869,870] name[870,873] ([873,874] name[874,885] ([885,886] name[886,887] ,[887,888] name[889,890] )[890,891] ,[891,892] name[893,904] ([904,905] name[905,906] ,[906,907] name[908,909] )[909,910] ,[910,911] name[912,918] ([918,919] name[919,920] )[920,921] ,[921,922] name[923,929] ([929,930] name[930,931] )[931,932] )[932,933] ;[933,934] name[935,942] .[942,943] name[943,946] ([946,947] name[947,956] ([956,957] string[957,967|958,966]="typeof x" )[967,968] ,[968,969] name[970,979] ([979,980] string[980,983|981,982]="1" )[983,984] ,[984,985] name[986,997] ([997,998] name[998,999] )[999,1000] ,[1000,1001] name[1002,1013] ([1013,1014] name[1014,1015] )[1015,1016] )[1016,1017] ;[1017,1018] end=1019
```

## parses: tree

```
Program[0,1019] sourceType="module"
  body[0]: VariableDeclaration[81,148] kind="var"
    declarations: VariableDeclarator[85,147]
      id: Identifier[85,86] name="o"
      init: ObjectExpression[89,147]
        properties: Property[92,145] method kind="init"
          key: Identifier[92,93] name="f"
          value: FunctionExpression[93,145]
            body: BlockStatement[96,145]
              body[0]: ExpressionStatement[100,113] directive="use strict"
                expression: Literal[100,112] value="use strict" raw="\"use strict\""
              body[1]: ReturnStatement[116,142]
                argument: BinaryExpression[123,141] operator="==="
                  left: ThisExpression[123,127]
                  right: Identifier[132,141] name="undefined"
  body[1]: FunctionDeclaration[149,254]
    id: Identifier[158,163] name="asked"
    body: BlockStatement[166,254]
      body[0]: VariableDeclaration[169,175] kind="var"
        declarations: VariableDeclarator[173,174]
          id: Identifier[173,174] name="t"
      body[1]: TryStatement[177,252]
        block: BlockStatement[181,216]
          body: ReturnStatement[185,213]
            argument: UnaryExpression[192,212] prefix operator="typeof"
              argument: AssignmentExpression[200,211] operator="="
                left: Identifier[200,201] name="t"
                right: Identifier[204,211] name="missing"
        handler: CatchClause[217,252]
          param: Identifier[224,227] name="err"
          body: BlockStatement[229,252]
            body: ReturnStatement[233,249]
              argument: MemberExpression[240,248]
                object: Identifier[240,243] name="err"
                property: Identifier[244,248] name="name"
  body[2]: FunctionDeclaration[255,367]
    id: Identifier[264,273] name="lastAsked"
    body: BlockStatement[276,367]
      body[0]: VariableDeclaration[279,285] kind="var"
        declarations: VariableDeclarator[283,284]
          id: Identifier[283,284] name="t"
      body[1]: TryStatement[287,365]
        block: BlockStatement[291,329]
          body: ReturnStatement[295,326]
            argument: UnaryExpression[302,325] prefix operator="typeof"
              argument: SequenceExpression[310,324]
                expressions[0]: AssignmentExpression[310,315] operator="="
                  left: Identifier[310,311] name="t"
                  right: Literal[314,315] value=1 raw="1"
                expressions[1]: Identifier[317,324] name="missing"
        handler: CatchClause[330,365]
          param: Identifier[337,340] name="err"
          body: BlockStatement[342,365]
            body: ReturnStatement[346,362]
              argument: MemberExpression[353,361]
                object: Identifier[353,356] name="err"
                property: Identifier[357,361] name="name"
  body[3]: FunctionDeclaration[368,419]
    id: Identifier[377,383] name="called"
    params: Identifier[384,385] name="a"
    body: BlockStatement[387,419]
      body[0]: VariableDeclaration[390,396] kind="var"
        declarations: VariableDeclarator[394,395]
          id: Identifier[394,395] name="t"
      body[1]: ReturnStatement[398,417]
        argument: CallExpression[405,416]
          callee: AssignmentExpression[406,413] operator="="
            left: Identifier[406,407] name="t"
            right: MemberExpression[410,413]
              object: Identifier[410,411] name="a"
              property: Identifier[412,413] name="f"
  body[4]: FunctionDeclaration[420,478]
    id: Identifier[429,439] name="calledLast"
    params: Identifier[440,441] name="a"
    body: BlockStatement[443,478]
      body[0]: VariableDeclaration[446,452] kind="var"
        declarations: VariableDeclarator[450,451]
          id: Identifier[450,451] name="t"
      body[1]: ReturnStatement[454,476]
        argument: CallExpression[461,475]
          callee: SequenceExpression[462,472]
            expressions[0]: AssignmentExpression[462,467] operator="="
              left: Identifier[462,463] name="t"
              right: Literal[466,467] value=1 raw="1"
            expressions[1]: MemberExpression[469,472]
              object: Identifier[469,470] name="a"
              property: Identifier[471,472] name="f"
  body[5]: FunctionDeclaration[479,554]
    id: Identifier[488,499] name="calledTwice"
    params[0]: Identifier[500,501] name="a"
    params[1]: Identifier[503,504] name="b"
    body: BlockStatement[506,554]
      body[0]: VariableDeclaration[509,515] kind="var"
        declarations: VariableDeclarator[513,514]
          id: Identifier[513,514] name="t"
      body[1]: ReturnStatement[517,552]
        argument: ArrayExpression[524,551]
          elements[0]: CallExpression[525,536]
            callee: AssignmentExpression[526,533] operator="="
              left: Identifier[526,527] name="t"
              right: MemberExpression[530,533]
                object: Identifier[530,531] name="a"
                property: Identifier[532,533] name="f"
          elements[1]: CallExpression[538,550]
            callee: AssignmentExpression[539,546] operator="="
              left: Identifier[539,540] name="t"
              right: MemberExpression[543,546]
                object: Identifier[543,544] name="b"
                property: Identifier[545,546] name="f"
            arguments: Literal[548,549] value=1 raw="1"
  body[6]: FunctionDeclaration[555,607]
    id: Identifier[564,570] name="tagged"
    params: Identifier[571,572] name="a"
    body: BlockStatement[574,607]
      body[0]: VariableDeclaration[577,583] kind="var"
        declarations: VariableDeclarator[581,582]
          id: Identifier[581,582] name="t"
      body[1]: ReturnStatement[585,605]
        argument: TaggedTemplateExpression[592,604]
          tag: AssignmentExpression[593,600] operator="="
            left: Identifier[593,594] name="t"
            right: MemberExpression[597,600]
              object: Identifier[597,598] name="a"
              property: Identifier[599,600] name="f"
          quasi: TemplateLiteral[601,604]
            quasis: TemplateElement[602,603] value={"raw":"x","cooked":"x"} tail
  body[7]: FunctionDeclaration[608,677]
    id: Identifier[617,626] name="evaluated"
    params: Identifier[627,631] name="code"
    body: BlockStatement[633,677]
      body[0]: VariableDeclaration[636,649] kind="var"
        declarations[0]: VariableDeclarator[640,645]
          id: Identifier[640,641] name="x"
          init: Literal[644,645] value=2 raw="2"
        declarations[1]: VariableDeclarator[647,648]
          id: Identifier[647,648] name="t"
      body[1]: ReturnStatement[651,675]
        argument: CallExpression[658,674]
          callee: AssignmentExpression[659,667] operator="="
            left: Identifier[659,660] name="t"
            right: Identifier[663,667] name="eval"
          arguments: Identifier[669,673] name="code"
  body[8]: FunctionDeclaration[678,739]
    id: Identifier[687,698] name="askedMember"
    params: Identifier[699,700] name="a"
    body: BlockStatement[702,739]
      body[0]: VariableDeclaration[705,711] kind="var"
        declarations: VariableDeclarator[709,710]
          id: Identifier[709,710] name="t"
      body[1]: ReturnStatement[713,737]
        argument: UnaryExpression[720,736] prefix operator="typeof"
          argument: AssignmentExpression[728,735] operator="="
            left: Identifier[728,729] name="t"
            right: MemberExpression[732,735]
              object: Identifier[732,733] name="a"
              property: Identifier[734,735] name="f"
  body[9]: ExpressionStatement[740,796]
    expression: CallExpression[740,795]
      callee: MemberExpression[740,751]
        object: Identifier[740,747] name="console"
        property: Identifier[748,751] name="log"
      arguments[0]: CallExpression[752,759]
        callee: Identifier[752,757] name="asked"
      arguments[1]: CallExpression[761,768]
        callee: Identifier[761,766] name="asked"
      arguments[2]: CallExpression[770,781]
        callee: Identifier[770,779] name="lastAsked"
      arguments[3]: CallExpression[783,794]
        callee: Identifier[783,792] name="lastAsked"
  body[10]: ExpressionStatement[797,861]
    expression: CallExpression[797,860]
      callee: MemberExpression[797,808]
        object: Identifier[797,804] name="console"
        property: Identifier[805,808] name="log"
      arguments[0]: CallExpression[809,818]
        callee: Identifier[809,815] name="called"
        arguments: Identifier[816,817] name="o"
      arguments[1]: CallExpression[820,829]
        callee: Identifier[820,826] name="called"
        arguments: Identifier[827,828] name="o"
      arguments[2]: CallExpression[831,844]
        callee: Identifier[831,841] name="calledLast"
        arguments: Identifier[842,843] name="o"
      arguments[3]: CallExpression[846,859]
        callee: Identifier[846,856] name="calledLast"
        arguments: Identifier[857,858] name="o"
  body[11]: ExpressionStatement[862,934]
    expression: CallExpression[862,933]
      callee: MemberExpression[862,873]
        object: Identifier[862,869] name="console"
        property: Identifier[870,873] name="log"
      arguments[0]: CallExpression[874,891]
        callee: Identifier[874,885] name="calledTwice"
        arguments[0]: Identifier[886,887] name="o"
        arguments[1]: Identifier[889,890] name="o"
      arguments[1]: CallExpression[893,910]
        callee: Identifier[893,904] name="calledTwice"
        arguments[0]: Identifier[905,906] name="o"
        arguments[1]: Identifier[908,909] name="o"
      arguments[2]: CallExpression[912,921]
        callee: Identifier[912,918] name="tagged"
        arguments: Identifier[919,920] name="o"
      arguments[3]: CallExpression[923,932]
        callee: Identifier[923,929] name="tagged"
        arguments: Identifier[930,931] name="o"
  body[12]: ExpressionStatement[935,1018]
    expression: CallExpression[935,1017]
      callee: MemberExpression[935,946]
        object: Identifier[935,942] name="console"
        property: Identifier[943,946] name="log"
      arguments[0]: CallExpression[947,968]
        callee: Identifier[947,956] name="evaluated"
        arguments: Literal[957,967] value="typeof x" raw="\"typeof x\""
      arguments[1]: CallExpression[970,984]
        callee: Identifier[970,979] name="evaluated"
        arguments: Literal[980,983] value="1" raw="\"1\""
      arguments[2]: CallExpression[986,1000]
        callee: Identifier[986,997] name="askedMember"
        arguments: Identifier[998,999] name="o"
      arguments[3]: CallExpression[1002,1016]
        callee: Identifier[1002,1013] name="askedMember"
        arguments: Identifier[1014,1015] name="o"
```

## prints {"mode":"beautify"}: code

```
var o = {
  f() {
    "use strict";
    return this === undefined;
  },
};
function asked() {
  var t;
  try {
    return typeof (t = missing);
  } catch (err) {
    return err.name;
  }
}
function lastAsked() {
  var t;
  try {
    return typeof (t = 1, missing);
  } catch (err) {
    return err.name;
  }
}
function called(a) {
  var t;
  return (t = a.f)();
}
function calledLast(a) {
  var t;
  return (t = 1, a.f)();
}
function calledTwice(a, b) {
  var t;
  return [(t = a.f)(), (t = b.f)(1)];
}
function tagged(a) {
  var t;
  return (t = a.f)`x`;
}
function evaluated(code) {
  var x = 2, t;
  return (t = eval)(code);
}
function askedMember(a) {
  var t;
  return typeof (t = a.f);
}
console.log(asked(), asked(), lastAsked(), lastAsked());
console.log(called(o), called(o), calledLast(o), calledLast(o));
console.log(calledTwice(o, o), calledTwice(o, o), tagged(o), tagged(o));
console.log(
  evaluated("typeof x"),
  evaluated("1"),
  askedMember(o),
  askedMember(o)
);
```

## prints {"mode":"minify"}: code

```
var o={f(){"use strict";return this===undefined}};function asked(){var t;try{return typeof(t=missing)}catch(err){return err.name}}function lastAsked(){var t;try{return typeof(t=1,missing)}catch(err){return err.name}}function called(a){var t;return(t=a.f)()}function calledLast(a){var t;return(t=1,a.f)()}function calledTwice(a,b){var t;return[(t=a.f)(),(t=b.f)(1)]}function tagged(a){var t;return(t=a.f)`x`}function evaluated(code){var x=2,t;return(t=eval)(code)}function askedMember(a){var t;return typeof(t=a.f)}console.log(asked(),asked(),lastAsked(),lastAsked());console.log(called(o),called(o),calledLast(o),calledLast(o));console.log(calledTwice(o,o),calledTwice(o,o),tagged(o),tagged(o));console.log(evaluated("typeof x"),evaluated("1"),askedMember(o),askedMember(o));
```

## prints {"mode":"minify","ecma":2020,"sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
var o={f(){"use strict";return this===void 0}};function asked(){var t;try{return typeof(t=missing)}catch(err){return err.name}}function lastAsked(){try{return typeof(0,missing)}catch(err){return err.name}}function called(a){return(0,a.f)()}function calledLast(a){return(0,a.f)()}function calledTwice(a,b){return[(0,a.f)(),(0,b.f)(1)]}function tagged(a){return(0,a.f)`x`}function evaluated(code){return(0,eval)(code)}function askedMember(a){return typeof a.f}console.log(asked(),asked(),lastAsked(),lastAsked()),console.log(called(o),called(o),calledLast(o),calledLast(o)),console.log(calledTwice(o,o),calledTwice(o,o),tagged(o),tagged(o)),console.log(evaluated("typeof x"),evaluated("1"),askedMember(o),askedMember(o));
```

## prints {"mode":"copy"}: code

```
// A write nothing reads goes, its value no reference where one reads otherwise.
var o = {
	f() {
		"use strict";
		return this === undefined;
	}
};
function asked() {
	var t;
	try {
		return typeof (t = missing);
	} catch (err) {
		return err.name;
	}
}
function lastAsked() {
	var t;
	try {
		return typeof (t = 1, missing);
	} catch (err) {
		return err.name;
	}
}
function called(a) {
	var t;
	return (t = a.f)();
}
function calledLast(a) {
	var t;
	return (t = 1, a.f)();
}
function calledTwice(a, b) {
	var t;
	return [(t = a.f)(), (t = b.f)(1)];
}
function tagged(a) {
	var t;
	return (t = a.f)`x`;
}
function evaluated(code) {
	var x = 2, t;
	return (t = eval)(code);
}
function askedMember(a) {
	var t;
	return typeof (t = a.f);
}
console.log(asked(), asked(), lastAsked(), lastAsked());
console.log(called(o), called(o), calledLast(o), calledLast(o));
console.log(calledTwice(o, o), calledTwice(o, o), tagged(o), tagged(o));
console.log(evaluated("typeof x"), evaluated("1"), askedMember(o), askedMember(o));

```
