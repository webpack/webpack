## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] name[29,33] )[33,34] {[35,36] name[38,41] .[41,42] name[42,46] ([46,47] string[47,55|48,54]="value " +/-[56,57] name[58,62] )[62,63] ;[63,64] return[66,72] {[73,74] name[75,79] :[79,80] name[81,85] ,[85,86] name[87,89] :[89,90] name[91,95] ==/!=/===/!==[96,99] string[100,103|101,102]="b" }[104,105] ;[105,106] }[107,108] function[109,117] name[118,122] ([122,123] name[123,127] )[127,128] {[129,130] name[132,135] .[135,136] name[136,140] ([140,141] name[141,145] )[145,146] ;[146,147] }[148,149] comment[150,222|152,222|150,152]// ([223,224] function[224,232] ([233,234] name[234,238] )[238,239] {[240,241] if[243,245] ([246,247] name[247,251] .[251,252] name[252,254] )[254,255] name[256,260] ([260,261] string[261,265|262,264]="on" )[265,266] ;[266,267] name[269,273] ([273,274] string[274,281|275,280]="after" )[281,282] ;[282,283] }[284,285] )[285,286] ([286,287] name[287,292] ([292,293] string[293,296|294,295]="a" )[296,297] )[297,298] ;[298,299] comment[300,362|302,362|300,302]// var[363,366] name[367,373] =[374,375] {[376,377] name[378,382] :[382,383] name[384,389] ([389,390] string[390,393|391,392]="c" )[393,394] }[395,396] ;[396,397] ([398,399] function[399,407] ([408,409] name[409,413] )[413,414] {[415,416] name[418,422] .[422,423] name[423,426] =[427,428] string[429,434|430,433]="set" ;[434,435] function[437,445] name[446,452] ([452,453] )[453,454] {[455,456] }[456,457] }[458,459] )[459,460] ([460,461] ([461,462] name[462,468] .[468,469] name[469,473] =[474,475] name[476,482] .[482,483] name[483,487] )[487,488] )[488,489] ;[489,490] name[491,495] ([495,496] name[496,502] .[502,503] name[503,507] .[507,508] name[508,511] )[511,512] ;[512,513] comment[514,562|516,562|514,516]// ([563,564] function[564,572] ([573,574] name[574,578] )[578,579] {[580,581] name[583,587] ([587,588] string[588,595|589,594]="read " +/-[596,597] name[598,602] .[602,603] name[603,607] )[607,608] ;[608,609] name[611,615] ([615,616] string[616,624|617,623]="twice " +/-[625,626] name[627,631] .[631,632] name[632,636] )[636,637] ;[637,638] }[639,640] )[640,641] ([641,642] name[642,647] ([647,648] string[648,651|649,650]="b" )[651,652] )[652,653] ;[653,654] comment[655,716|657,716|655,657]// var[717,720] name[721,725] =[726,727] string[728,735|729,734]="outer" ;[735,736] ([737,738] function[738,746] ([747,748] name[748,752] )[752,753] {[754,755] var[757,760] name[761,765] =[766,767] name[768,772] .[772,773] name[773,777] +/-[778,779] string[780,783|781,782]="!" ;[783,784] name[786,790] ([790,791] name[791,795] +/-[796,797] name[798,802] )[802,803] ;[803,804] }[805,806] )[806,807] ([807,808] name[808,813] ([813,814] name[814,818] )[818,819] )[819,820] ;[820,821] name[822,829] .[829,830] name[830,833] ([833,834] name[834,837] .[837,838] name[838,842] ([842,843] )[843,844] )[844,845] ;[845,846] comment[848,922|850,922|848,850]// var[923,926] name[927,934] =[935,936] num[937,938] ;[938,939] ([940,941] function[941,949] ([950,951] name[951,956] )[956,957] {[958,959] name[961,966] &&[967,969] name[970,977] .[977,978] name[978,981] ([981,982] string[982,989|983,988]="first" )[989,990] ;[990,991] for[993,996] ([997,998] var[998,1001] name[1002,1007] =[1008,1009] num[1010,1011] ;[1011,1012] name[1013,1018] </>/<=/>=[1019,1020] num[1021,1022] ;[1022,1023] name[1024,1029] ++/--[1029,1031] )[1031,1032] name[1033,1040] .[1040,1041] name[1041,1044] ([1044,1045] name[1045,1050] )[1050,1051] ;[1051,1052] }[1053,1054] )[1054,1055] ([1055,1056] name[1056,1063] ++/--[1063,1065] )[1065,1066] ;[1066,1067] comment[1069,1129|1071,1129|1069,1071]// ([1130,1131] function[1131,1139] ([1140,1141] name[1141,1150] )[1150,1151] {[1152,1153] name[1155,1162] .[1162,1163] name[1163,1166] ([1166,1167] name[1167,1176] )[1176,1177] ;[1177,1178] }[1179,1180] )[1180,1181] ([1181,1182] name[1182,1186] ([1186,1187] string[1187,1196|1188,1195]="counter" )[1196,1197] )[1197,1198] ;[1198,1199] end=1200
```

## parses: tree

```
Program[0,1200] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,108]
    id: Identifier[23,28] name="value"
    params: Identifier[29,33] name="name"
    body: BlockStatement[35,108]
      body[0]: ExpressionStatement[38,64]
        expression: CallExpression[38,63]
          callee: MemberExpression[38,46]
            object: Identifier[38,41] name="log"
            property: Identifier[42,46] name="push"
          arguments: BinaryExpression[47,62] operator="+"
            left: Literal[47,55] value="value " raw="\"value \""
            right: Identifier[58,62] name="name"
      body[1]: ReturnStatement[66,106]
        argument: ObjectExpression[73,105]
          properties[0]: Property[75,85] kind="init"
            key: Identifier[75,79] name="name"
            value: Identifier[81,85] name="name"
          properties[1]: Property[87,103] kind="init"
            key: Identifier[87,89] name="on"
            value: BinaryExpression[91,103] operator="!=="
              left: Identifier[91,95] name="name"
              right: Literal[100,103] value="b" raw="\"b\""
  body[2]: FunctionDeclaration[109,149]
    id: Identifier[118,122] name="note"
    params: Identifier[123,127] name="text"
    body: BlockStatement[129,149]
      body: ExpressionStatement[132,147]
        expression: CallExpression[132,146]
          callee: MemberExpression[132,140]
            object: Identifier[132,135] name="log"
            property: Identifier[136,140] name="push"
          arguments: Identifier[141,145] name="text"
  body[3]: ExpressionStatement[223,299]
    expression: CallExpression[223,298]
      callee: FunctionExpression[224,285]
        params: Identifier[234,238] name="item"
        body: BlockStatement[240,285]
          body[0]: IfStatement[243,267]
            test: MemberExpression[247,254]
              object: Identifier[247,251] name="item"
              property: Identifier[252,254] name="on"
            consequent: ExpressionStatement[256,267]
              expression: CallExpression[256,266]
                callee: Identifier[256,260] name="note"
                arguments: Literal[261,265] value="on" raw="\"on\""
          body[1]: ExpressionStatement[269,283]
            expression: CallExpression[269,282]
              callee: Identifier[269,273] name="note"
              arguments: Literal[274,281] value="after" raw="\"after\""
      arguments: CallExpression[287,297]
        callee: Identifier[287,292] name="value"
        arguments: Literal[293,296] value="a" raw="\"a\""
  body[4]: VariableDeclaration[363,397] kind="var"
    declarations: VariableDeclarator[367,396]
      id: Identifier[367,373] name="holder"
      init: ObjectExpression[376,396]
        properties: Property[378,394] kind="init"
          key: Identifier[378,382] name="made"
          value: CallExpression[384,394]
            callee: Identifier[384,389] name="value"
            arguments: Literal[390,393] value="c" raw="\"c\""
  body[5]: ExpressionStatement[398,490]
    expression: CallExpression[398,489]
      callee: FunctionExpression[399,459]
        params: Identifier[409,413] name="item"
        body: BlockStatement[415,459]
          body[0]: ExpressionStatement[418,435]
            expression: AssignmentExpression[418,434] operator="="
              left: MemberExpression[418,426]
                object: Identifier[418,422] name="item"
                property: Identifier[423,426] name="set"
              right: Literal[429,434] value="set" raw="\"set\""
          body[1]: FunctionDeclaration[437,457]
            id: Identifier[446,452] name="unused"
            body: BlockStatement[455,457]
      arguments: AssignmentExpression[462,487] operator="="
        left: MemberExpression[462,473]
          object: Identifier[462,468] name="holder"
          property: Identifier[469,473] name="item"
        right: MemberExpression[476,487]
          object: Identifier[476,482] name="holder"
          property: Identifier[483,487] name="made"
  body[6]: ExpressionStatement[491,513]
    expression: CallExpression[491,512]
      callee: Identifier[491,495] name="note"
      arguments: MemberExpression[496,511]
        object: MemberExpression[496,507]
          object: Identifier[496,502] name="holder"
          property: Identifier[503,507] name="item"
        property: Identifier[508,511] name="set"
  body[7]: ExpressionStatement[563,654]
    expression: CallExpression[563,653]
      callee: FunctionExpression[564,640]
        params: Identifier[574,578] name="item"
        body: BlockStatement[580,640]
          body[0]: ExpressionStatement[583,609]
            expression: CallExpression[583,608]
              callee: Identifier[583,587] name="note"
              arguments: BinaryExpression[588,607] operator="+"
                left: Literal[588,595] value="read " raw="\"read \""
                right: MemberExpression[598,607]
                  object: Identifier[598,602] name="item"
                  property: Identifier[603,607] name="name"
          body[1]: ExpressionStatement[611,638]
            expression: CallExpression[611,637]
              callee: Identifier[611,615] name="note"
              arguments: BinaryExpression[616,636] operator="+"
                left: Literal[616,624] value="twice " raw="\"twice \""
                right: MemberExpression[627,636]
                  object: Identifier[627,631] name="item"
                  property: Identifier[632,636] name="name"
      arguments: CallExpression[642,652]
        callee: Identifier[642,647] name="value"
        arguments: Literal[648,651] value="b" raw="\"b\""
  body[8]: VariableDeclaration[717,736] kind="var"
    declarations: VariableDeclarator[721,735]
      id: Identifier[721,725] name="name"
      init: Literal[728,735] value="outer" raw="\"outer\""
  body[9]: ExpressionStatement[737,821]
    expression: CallExpression[737,820]
      callee: FunctionExpression[738,806]
        params: Identifier[748,752] name="item"
        body: BlockStatement[754,806]
          body[0]: VariableDeclaration[757,784] kind="var"
            declarations: VariableDeclarator[761,783]
              id: Identifier[761,765] name="name"
              init: BinaryExpression[768,783] operator="+"
                left: MemberExpression[768,777]
                  object: Identifier[768,772] name="item"
                  property: Identifier[773,777] name="name"
                right: Literal[780,783] value="!" raw="\"!\""
          body[1]: ExpressionStatement[786,804]
            expression: CallExpression[786,803]
              callee: Identifier[786,790] name="note"
              arguments: BinaryExpression[791,802] operator="+"
                left: Identifier[791,795] name="name"
                right: Identifier[798,802] name="name"
      arguments: CallExpression[808,819]
        callee: Identifier[808,813] name="value"
        arguments: Identifier[814,818] name="name"
  body[10]: ExpressionStatement[822,846]
    expression: CallExpression[822,845]
      callee: MemberExpression[822,833]
        object: Identifier[822,829] name="console"
        property: Identifier[830,833] name="log"
      arguments: CallExpression[834,844]
        callee: MemberExpression[834,842]
          object: Identifier[834,837] name="log"
          property: Identifier[838,842] name="join"
  body[11]: VariableDeclaration[923,939] kind="var"
    declarations: VariableDeclarator[927,938]
      id: Identifier[927,934] name="counter"
      init: Literal[937,938] value=0 raw="0"
  body[12]: ExpressionStatement[940,1067]
    expression: CallExpression[940,1066]
      callee: FunctionExpression[941,1054]
        params: Identifier[951,956] name="first"
        body: BlockStatement[958,1054]
          body[0]: ExpressionStatement[961,991]
            expression: LogicalExpression[961,990] operator="&&"
              left: Identifier[961,966] name="first"
              right: CallExpression[970,990]
                callee: MemberExpression[970,981]
                  object: Identifier[970,977] name="console"
                  property: Identifier[978,981] name="log"
                arguments: Literal[982,989] value="first" raw="\"first\""
          body[1]: ForStatement[993,1052]
            init: VariableDeclaration[998,1011] kind="var"
              declarations: VariableDeclarator[1002,1011]
                id: Identifier[1002,1007] name="index"
                init: Literal[1010,1011] value=0 raw="0"
            test: BinaryExpression[1013,1022] operator="<"
              left: Identifier[1013,1018] name="index"
              right: Literal[1021,1022] value=2 raw="2"
            update: UpdateExpression[1024,1031] operator="++"
              argument: Identifier[1024,1029] name="index"
            body: ExpressionStatement[1033,1052]
              expression: CallExpression[1033,1051]
                callee: MemberExpression[1033,1044]
                  object: Identifier[1033,1040] name="console"
                  property: Identifier[1041,1044] name="log"
                arguments: Identifier[1045,1050] name="index"
      arguments: UpdateExpression[1056,1065] operator="++"
        argument: Identifier[1056,1063] name="counter"
  body[13]: ExpressionStatement[1130,1199]
    expression: CallExpression[1130,1198]
      callee: FunctionExpression[1131,1180]
        params: Identifier[1141,1150] name="evaluated"
        body: BlockStatement[1152,1180]
          body: ExpressionStatement[1155,1178]
            expression: CallExpression[1155,1177]
              callee: MemberExpression[1155,1166]
                object: Identifier[1155,1162] name="console"
                property: Identifier[1163,1166] name="log"
              arguments: Identifier[1167,1176] name="evaluated"
      arguments: CallExpression[1182,1197]
        callee: Identifier[1182,1186] name="eval"
        arguments: Literal[1187,1196] value="counter" raw="\"counter\""
```

## prints {"mode":"beautify"}: code

```
var log = [];
function value(name) {
  log.push("value " + name);
  return { name: name, on: name !== "b" };
}
function note(text) {
  log.push(text);
}
(
  function(item) {
    if (item.on) note("on");
    note("after");
  }
)(value("a"));
var holder = { made: value("c") };
(
  function(item) {
    item.set = "set";
    function unused() {}
  }
)(holder.item = holder.made);
note(holder.item.set);
(
  function(item) {
    note("read " + item.name);
    note("twice " + item.name);
  }
)(value("b"));
var name = "outer";
(
  function(item) {
    var name = item.name + "!";
    note(name + name);
  }
)(value(name));
console.log(log.join());
var counter = 0;
(
  function(first) {
    first && console.log("first");
    for (var index = 0; index < 2; index++) console.log(index);
  }
)(counter++);
(
  function(evaluated) {
    console.log(evaluated);
  }
)(eval("counter"));
```

## prints {"mode":"minify"}: code

```
var log=[];function value(name){log.push("value "+name);return{name:name,on:name!=="b"}}function note(text){log.push(text)}(function(item){if(item.on)note("on");note("after")})(value("a"));var holder={made:value("c")};(function(item){item.set="set";function unused(){}})(holder.item=holder.made);note(holder.item.set);(function(item){note("read "+item.name);note("twice "+item.name)})(value("b"));var name="outer";(function(item){var name=item.name+"!";note(name+name)})(value(name));console.log(log.join());var counter=0;(function(first){first&&console.log("first");for(var index=0;index<2;index++)console.log(index)})(counter++);(function(evaluated){console.log(evaluated)})(eval("counter"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function value(name){log.push("value "+name);return{name:name,on:name!=="b"}}function note(text){log.push(text)}value("a").on&&note("on"),note("after");var holder={made:value("c")};(holder.item=holder.made).set="set";note(holder.item.set),function(item){note("read "+item.name),note("twice "+item.name)}(value("b"));var name="outer";(function(item){var name=item.name+"!";note(name+name)})(value(name));console.log(log.join());var counter=0;(function(){counter++&&console.log("first");for(var index=0;index<2;index++)console.log(index)})();(function(evaluated){console.log(evaluated)})(eval("counter"));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function value(name){log.push(`value `+name);return{name,on:name!==`b`}}function note(text){log.push(text)}value(`a`).on&&note(`on`),note(`after`);var holder={made:value(`c`)};(holder.item=holder.made).set=`set`;note(holder.item.set),function(item){note(`read `+item.name),note(`twice `+item.name)}(value(`b`));var name=`outer`;(function(item){var name=item.name+`!`;note(name+name)})(value(name));console.log(log.join());var counter=0;(function(){counter++&&console.log(`first`);for(var index=0;index<2;index++)console.log(index)})();(function(evaluated){console.log(evaluated)})(eval(`counter`));
```

## prints {"mode":"copy"}: code

```
var log = [];
function value(name) {
	log.push("value " + name);
	return { name: name, on: name !== "b" };
}
function note(text) {
	log.push(text);
}
// The argument runs at its parameter's only read, in place of the call.
(function (item) {
	if (item.on) note("on");
	note("after");
})(value("a"));
// Parenthesized, it prints no argument before its statements.
var holder = { made: value("c") };
(function (item) {
	item.set = "set";
	function unused() {}
})((holder.item = holder.made));
note(holder.item.set);
// Read twice, the parameter keeps its argument.
(function (item) {
	note("read " + item.name);
	note("twice " + item.name);
})(value("b"));
// A body binding the name the argument reads keeps the call.
var name = "outer";
(function (item) {
	var name = item.name + "!";
	note(name + name);
})(value(name));
console.log(log.join());

// A body binding a name the mangler may give the argument's read keeps it
var counter = 0;
(function (first) {
	first && console.log("first");
	for (var index = 0; index < 2; index++) console.log(index);
})(counter++);

// A direct eval in the argument could declare into the body
(function (evaluated) {
	console.log(evaluated);
})(eval("counter"));

```
