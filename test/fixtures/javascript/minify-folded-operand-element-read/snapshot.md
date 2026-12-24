## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] name[12,16] ([16,17] )[17,18] ][18,19] ;[19,20] name[21,28] .[28,29] name[29,32] ([32,33] ([33,34] num[34,35] ?[36,37] name[38,42] :[43,44] num[45,46] )[46,47] [[47,48] num[48,49] ][49,50] ||[51,53] num[54,55] )[55,56] ;[56,57] name[58,65] .[65,66] name[66,69] ([69,70] ([70,71] num[71,72] ||[73,75] name[76,80] )[80,81] [[81,82] num[82,83] ][83,84] ||[85,87] num[88,89] )[89,90] ;[90,91] name[92,99] .[99,100] name[100,103] ([103,104] ([104,105] num[105,106] &&[107,109] name[110,114] )[114,115] [[115,116] num[116,117] ][117,118] &&[119,121] num[122,123] )[123,124] ;[124,125] name[126,133] .[133,134] name[134,137] ([137,138] ([138,139] num[139,140] ?[141,142] name[143,147] :[148,149] num[150,151] )[151,152] [[152,153] num[153,154] ][154,155] ??[156,158] num[159,160] )[160,161] ;[161,162] name[163,170] .[170,171] name[171,174] ([174,175] ([175,176] num[176,177] ?[178,179] num[180,181] :[182,183] name[184,188] )[188,189] [[189,190] num[190,191] ][191,192] ?[193,194] num[195,196] :[197,198] num[199,200] )[200,201] ;[201,202] name[203,210] .[210,211] name[211,214] ([214,215] num[215,216] ||[217,219] ([220,221] num[221,222] ?[223,224] name[225,229] :[230,231] num[232,233] )[233,234] [[234,235] num[235,236] ][236,237] ||[238,240] ([241,242] num[242,243] ||[244,246] name[247,251] )[251,252] [[252,253] num[253,254] ][254,255] )[255,256] ;[256,257] name[258,265] .[265,266] name[266,269] ([269,270] ([270,271] num[271,272] ?[273,274] name[275,279] :[280,281] num[282,283] )[283,284] .[284,285] name[285,291] ||[292,294] num[295,296] ,[296,297] ([298,299] num[299,300] ?[301,302] name[303,307] :[308,309] num[310,311] )[311,312] [[312,313] string[313,321|314,320]="length" ][321,322] ?[323,324] num[325,326] :[327,328] num[329,330] )[330,331] ;[331,332] if[333,335] ([336,337] ([337,338] num[338,339] ?[340,341] name[342,346] :[347,348] num[349,350] )[350,351] [[351,352] num[352,353] ][353,354] )[354,355] name[356,363] .[363,364] name[364,367] ([367,368] string[368,374|369,373]="read" )[374,375] ;[375,376] function[377,385] name[386,391] ([391,392] )[392,393] {[394,395] var[397,400] name[401,404] =[405,406] [[407,408] name[408,412] ([412,413] )[413,414] ][414,415] ;[415,416] return[418,424] ([425,426] num[426,427] ?[428,429] name[430,433] :[434,435] num[436,437] )[437,438] [[438,439] num[439,440] ][440,441] ||[442,444] name[445,448] ;[448,449] }[450,451] name[452,459] .[459,460] name[460,463] ([463,464] name[464,469] ([469,470] )[470,471] )[471,472] ;[472,473] function[474,482] name[483,487] ([487,488] )[488,489] {[490,491] return[493,499] name[500,504] .[504,505] name[505,508] ([508,509] )[509,510] </>/<=/>=[511,512] num[513,514] ?[515,516] num[517,518] :[519,520] num[521,522] ;[522,523] }[524,525] var[526,529] name[530,536] =[537,538] {[539,540] name[542,546] :[546,547] string[548,556|549,555]="holder" ,[556,557] name[559,562] ([562,563] )[563,564] {[565,566] return[569,575] this[576,580] ==/!=/===/!==[581,584] name[585,591] ;[591,592] }[594,595] }[596,597] ;[597,598] name[599,606] .[606,607] name[607,610] ([610,611] ([611,612] num[612,613] ?[614,615] name[616,622] .[622,623] name[623,626] :[627,628] num[629,630] )[630,631] ([631,632] )[632,633] ,[633,634] ([635,636] num[636,637] ||[638,640] name[641,647] .[647,648] name[648,651] )[651,652] ([652,653] )[653,654] )[654,655] ;[655,656] end=657
```

## parses: tree

```
Program[0,657] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="var"
    declarations: VariableDeclarator[4,19]
      id: Identifier[4,8] name="list"
      init: ArrayExpression[11,19]
        elements: CallExpression[12,18]
          callee: Identifier[12,16] name="read"
  body[1]: ExpressionStatement[21,57]
    expression: CallExpression[21,56]
      callee: MemberExpression[21,32]
        object: Identifier[21,28] name="console"
        property: Identifier[29,32] name="log"
      arguments: LogicalExpression[33,55] operator="||"
        left: MemberExpression[33,50] computed
          object: ConditionalExpression[34,46]
            test: Literal[34,35] value=1 raw="1"
            consequent: Identifier[38,42] name="list"
            alternate: Literal[45,46] value=0 raw="0"
          property: Literal[48,49] value=0 raw="0"
        right: Literal[54,55] value=0 raw="0"
  body[2]: ExpressionStatement[58,91]
    expression: CallExpression[58,90]
      callee: MemberExpression[58,69]
        object: Identifier[58,65] name="console"
        property: Identifier[66,69] name="log"
      arguments: LogicalExpression[70,89] operator="||"
        left: MemberExpression[70,84] computed
          object: LogicalExpression[71,80] operator="||"
            left: Literal[71,72] value=0 raw="0"
            right: Identifier[76,80] name="list"
          property: Literal[82,83] value=0 raw="0"
        right: Literal[88,89] value=0 raw="0"
  body[3]: ExpressionStatement[92,125]
    expression: CallExpression[92,124]
      callee: MemberExpression[92,103]
        object: Identifier[92,99] name="console"
        property: Identifier[100,103] name="log"
      arguments: LogicalExpression[104,123] operator="&&"
        left: MemberExpression[104,118] computed
          object: LogicalExpression[105,114] operator="&&"
            left: Literal[105,106] value=1 raw="1"
            right: Identifier[110,114] name="list"
          property: Literal[116,117] value=0 raw="0"
        right: Literal[122,123] value=2 raw="2"
  body[4]: ExpressionStatement[126,162]
    expression: CallExpression[126,161]
      callee: MemberExpression[126,137]
        object: Identifier[126,133] name="console"
        property: Identifier[134,137] name="log"
      arguments: LogicalExpression[138,160] operator="??"
        left: MemberExpression[138,155] computed
          object: ConditionalExpression[139,151]
            test: Literal[139,140] value=1 raw="1"
            consequent: Identifier[143,147] name="list"
            alternate: Literal[150,151] value=0 raw="0"
          property: Literal[153,154] value=0 raw="0"
        right: Literal[159,160] value=0 raw="0"
  body[5]: ExpressionStatement[163,202]
    expression: CallExpression[163,201]
      callee: MemberExpression[163,174]
        object: Identifier[163,170] name="console"
        property: Identifier[171,174] name="log"
      arguments: ConditionalExpression[175,200]
        test: MemberExpression[175,192] computed
          object: ConditionalExpression[176,188]
            test: Literal[176,177] value=0 raw="0"
            consequent: Literal[180,181] value=0 raw="0"
            alternate: Identifier[184,188] name="list"
          property: Literal[190,191] value=0 raw="0"
        consequent: Literal[195,196] value=1 raw="1"
        alternate: Literal[199,200] value=2 raw="2"
  body[6]: ExpressionStatement[203,257]
    expression: CallExpression[203,256]
      callee: MemberExpression[203,214]
        object: Identifier[203,210] name="console"
        property: Identifier[211,214] name="log"
      arguments: LogicalExpression[215,255] operator="||"
        left: LogicalExpression[215,237] operator="||"
          left: Literal[215,216] value=0 raw="0"
          right: MemberExpression[220,237] computed
            object: ConditionalExpression[221,233]
              test: Literal[221,222] value=1 raw="1"
              consequent: Identifier[225,229] name="list"
              alternate: Literal[232,233] value=0 raw="0"
            property: Literal[235,236] value=0 raw="0"
        right: MemberExpression[241,255] computed
          object: LogicalExpression[242,251] operator="||"
            left: Literal[242,243] value=0 raw="0"
            right: Identifier[247,251] name="list"
          property: Literal[253,254] value=0 raw="0"
  body[7]: ExpressionStatement[258,332]
    expression: CallExpression[258,331]
      callee: MemberExpression[258,269]
        object: Identifier[258,265] name="console"
        property: Identifier[266,269] name="log"
      arguments[0]: LogicalExpression[270,296] operator="||"
        left: MemberExpression[270,291]
          object: ConditionalExpression[271,283]
            test: Literal[271,272] value=1 raw="1"
            consequent: Identifier[275,279] name="list"
            alternate: Literal[282,283] value=0 raw="0"
          property: Identifier[285,291] name="length"
        right: Literal[295,296] value=0 raw="0"
      arguments[1]: ConditionalExpression[298,330]
        test: MemberExpression[298,322] computed
          object: ConditionalExpression[299,311]
            test: Literal[299,300] value=1 raw="1"
            consequent: Identifier[303,307] name="list"
            alternate: Literal[310,311] value=0 raw="0"
          property: Literal[313,321] value="length" raw="\"length\""
        consequent: Literal[325,326] value=1 raw="1"
        alternate: Literal[329,330] value=2 raw="2"
  body[8]: IfStatement[333,376]
    test: MemberExpression[337,354] computed
      object: ConditionalExpression[338,350]
        test: Literal[338,339] value=1 raw="1"
        consequent: Identifier[342,346] name="list"
        alternate: Literal[349,350] value=0 raw="0"
      property: Literal[352,353] value=0 raw="0"
    consequent: ExpressionStatement[356,376]
      expression: CallExpression[356,375]
        callee: MemberExpression[356,367]
          object: Identifier[356,363] name="console"
          property: Identifier[364,367] name="log"
        arguments: Literal[368,374] value="read" raw="\"read\""
  body[9]: FunctionDeclaration[377,451]
    id: Identifier[386,391] name="first"
    body: BlockStatement[394,451]
      body[0]: VariableDeclaration[397,416] kind="var"
        declarations: VariableDeclarator[401,415]
          id: Identifier[401,404] name="own"
          init: ArrayExpression[407,415]
            elements: CallExpression[408,414]
              callee: Identifier[408,412] name="read"
      body[1]: ReturnStatement[418,449]
        argument: LogicalExpression[425,448] operator="||"
          left: MemberExpression[425,441] computed
            object: ConditionalExpression[426,437]
              test: Literal[426,427] value=1 raw="1"
              consequent: Identifier[430,433] name="own"
              alternate: Literal[436,437] value=0 raw="0"
            property: Literal[439,440] value=0 raw="0"
          right: Identifier[445,448] name="own"
  body[10]: ExpressionStatement[452,473]
    expression: CallExpression[452,472]
      callee: MemberExpression[452,463]
        object: Identifier[452,459] name="console"
        property: Identifier[460,463] name="log"
      arguments: CallExpression[464,471]
        callee: Identifier[464,469] name="first"
  body[11]: FunctionDeclaration[474,525]
    id: Identifier[483,487] name="read"
    body: BlockStatement[490,525]
      body: ReturnStatement[493,523]
        argument: ConditionalExpression[500,522]
          test: BinaryExpression[500,514] operator=">"
            left: CallExpression[500,510]
              callee: MemberExpression[500,508]
                object: Identifier[500,504] name="Date"
                property: Identifier[505,508] name="now"
            right: Literal[513,514] value=0 raw="0"
          consequent: Literal[517,518] value=5 raw="5"
          alternate: Literal[521,522] value=6 raw="6"
  body[12]: VariableDeclaration[526,598] kind="var"
    declarations: VariableDeclarator[530,597]
      id: Identifier[530,536] name="holder"
      init: ObjectExpression[539,597]
        properties[0]: Property[542,556] kind="init"
          key: Identifier[542,546] name="name"
          value: Literal[548,556] value="holder" raw="\"holder\""
        properties[1]: Property[559,595] method kind="init"
          key: Identifier[559,562] name="who"
          value: FunctionExpression[562,595]
            body: BlockStatement[565,595]
              body: ReturnStatement[569,592]
                argument: BinaryExpression[576,591] operator="==="
                  left: ThisExpression[576,580]
                  right: Identifier[585,591] name="holder"
  body[13]: ExpressionStatement[599,656]
    expression: CallExpression[599,655]
      callee: MemberExpression[599,610]
        object: Identifier[599,606] name="console"
        property: Identifier[607,610] name="log"
      arguments[0]: CallExpression[611,633]
        callee: ConditionalExpression[612,630]
          test: Literal[612,613] value=1 raw="1"
          consequent: MemberExpression[616,626]
            object: Identifier[616,622] name="holder"
            property: Identifier[623,626] name="who"
          alternate: Literal[629,630] value=0 raw="0"
      arguments[1]: CallExpression[635,654]
        callee: LogicalExpression[636,651] operator="||"
          left: Literal[636,637] value=0 raw="0"
          right: MemberExpression[641,651]
            object: Identifier[641,647] name="holder"
            property: Identifier[648,651] name="who"
```

## prints {"mode":"beautify"}: code

```
var list = [read()];
console.log((1 ? list : 0)[0] || 0);
console.log((0 || list)[0] || 0);
console.log((1 && list)[0] && 2);
console.log((1 ? list : 0)[0] ?? 0);
console.log((0 ? 0 : list)[0] ? 1 : 2);
console.log(0 || (1 ? list : 0)[0] || (0 || list)[0]);
console.log((1 ? list : 0).length || 0, (1 ? list : 0)["length"] ? 1 : 2);
if ((1 ? list : 0)[0]) console.log("read");
function first() {
  var own = [read()];
  return (1 ? own : 0)[0] || own;
}
console.log(first());
function read() {
  return Date.now() > 0 ? 5 : 6;
}
var holder = {
  name: "holder",
  who() {
    return this === holder;
  },
};
console.log((1 ? holder.who : 0)(), (0 || holder.who)());
```

## prints {"mode":"minify"}: code

```
var list=[read()];console.log((1?list:0)[0]||0);console.log((0||list)[0]||0);console.log((1&&list)[0]&&2);console.log((1?list:0)[0]??0);console.log((0?0:list)[0]?1:2);console.log(0||(1?list:0)[0]||(0||list)[0]);console.log((1?list:0).length||0,(1?list:0)["length"]?1:2);if((1?list:0)[0])console.log("read");function first(){var own=[read()];return(1?own:0)[0]||own}console.log(first());function read(){return Date.now()>0?5:6}var holder={name:"holder",who(){return this===holder}};console.log((1?holder.who:0)(),(0||holder.who)());
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var list=[read()];console.log(list[0]||0),console.log(list[0]||0),console.log(list[0]&&2),console.log(list[0]??0),console.log(list[0]?1:2),console.log(list[0]||list[0]),console.log(list.length||0,list.length?1:2),list[0]&&console.log("read");function first(){var o=[read()];return o[0]||o}console.log(first());function read(){return Date.now()>0?5:6}var holder={name:"holder",who(){return this===holder}};console.log((0,holder.who)(),(0,holder.who)());
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
var o=[l()];console.log(o[0]||0),console.log(o[0]||0),console.log(o[0]&&2),console.log(o[0]??0),console.log(o[0]?1:2),console.log(o[0]||o[0]),console.log(o.length||0,o.length?1:2),o[0]&&console.log("read"),console.log(function(){var o=[l()];return o[0]||o}());function l(){return Date.now()>0?5:6}var e={name:"holder",who(){return this===e}};console.log((0,e.who)(),(0,e.who)());
```

## prints {"mode":"copy"}: code

```
var list = [read()];
console.log((1 ? list : 0)[0] || 0);
console.log((0 || list)[0] || 0);
console.log((1 && list)[0] && 2);
console.log((1 ? list : 0)[0] ?? 0);
console.log((0 ? 0 : list)[0] ? 1 : 2);
console.log(0 || (1 ? list : 0)[0] || (0 || list)[0]);
console.log((1 ? list : 0).length || 0, (1 ? list : 0)["length"] ? 1 : 2);
if ((1 ? list : 0)[0]) console.log("read");
function first() {
	var own = [read()];
	return (1 ? own : 0)[0] || own;
}
console.log(first());
function read() {
	return Date.now() > 0 ? 5 : 6;
}
var holder = {
	name: "holder",
	who() {
		return this === holder;
	}
};
console.log((1 ? holder.who : 0)(), (0 || holder.who)());

```
