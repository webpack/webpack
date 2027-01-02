## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[28,29] name[31,34] .[34,35] name[35,39] ([39,40] name[40,41] )[41,42] ;[42,43] return[45,51] name[52,53] ;[53,54] }[55,56] var[57,60] name[61,62] =[63,64] ([65,66] name[66,67] ([67,68] num[68,69] )[69,70] ,[70,71] num[72,73] )[73,74] ?[75,76] ([77,78] ([78,79] name[79,80] ([80,81] num[81,82] )[82,83] ,[83,84] num[85,86] )[86,87] ?[88,89] name[90,91] ([91,92] string[92,95|93,94]="a" )[95,96] :[97,98] string[99,102|100,101]="b" )[102,103] :[104,105] string[106,109|107,108]="c" ;[109,110] var[111,114] name[115,116] =[117,118] ([119,120] name[120,121] ([121,122] num[122,123] )[123,124] ,[124,125] num[126,127] )[127,128] ?[129,130] ([131,132] name[132,133] ([133,134] num[134,135] )[135,136] ,[136,137] name[138,139] ([139,140] string[140,145|141,144]="seq" )[145,146] )[146,147] :[148,149] string[150,153|151,152]="d" ;[153,154] name[155,162] .[162,163] name[163,166] ([166,167] name[167,168] +/-[169,170] name[171,172] ,[172,173] name[174,175] ,[175,176] name[177,178] ,[178,179] `[180,181] template[181,181] ${[181,183] ([183,184] name[184,185] ([185,186] num[186,187] )[187,188] ,[188,189] num[190,191] )[191,192] ?[193,194] ([195,196] ([196,197] name[197,198] ([198,199] num[199,200] )[200,201] ,[201,202] num[203,204] )[204,205] ?[206,207] string[208,211|209,210]="t" :[212,213] string[214,217|215,216]="u" )[217,218] :[219,220] string[221,224|222,223]="v" }[224,225] template[225,225] `[225,226] )[226,227] ;[227,228] var[229,232] name[233,234] =[235,236] {[237,238] name[240,248] :[248,249] function[250,258] ([259,260] )[260,261] {[262,263] name[266,269] .[269,270] name[270,274] ([274,275] string[275,285|276,284]="toString" )[285,286] ;[286,287] return[290,296] string[297,299|298,298]="" ;[299,300] }[302,303] }[304,305] ;[305,306] function[307,315] name[316,320] ([320,321] name[321,322] )[322,323] {[324,325] return[327,333] string[334,337|335,336]="0" +/-[338,339] name[340,341] ?[342,343] ([344,345] string[345,348|346,347]="1" +/-[349,350] name[351,352] ?[353,354] string[355,358|356,357]="y" :[359,360] string[361,364|362,363]="z" )[364,365] :[366,367] string[368,371|369,370]="n" ;[371,372] }[373,374] name[375,382] .[382,383] name[383,386] ([386,387] name[387,391] ([391,392] name[392,393] )[393,394] ,[394,395] string[396,399|397,398]="0" +/-[400,401] name[402,403] ?[404,405] ([406,407] string[407,410|408,409]="1" +/-[411,412] name[413,414] ?[415,416] num[417,418] :[419,420] num[421,422] )[422,423] :[424,425] num[426,427] )[427,428] ;[428,429] for[430,433] ([434,435] var[435,438] name[439,440] =[441,442] ([443,444] name[444,445] ([445,446] num[446,447] )[447,448] ,[448,449] num[450,451] )[451,452] ?[453,454] ([455,456] ([456,457] name[457,458] ([458,459] num[459,460] )[460,461] ,[461,462] num[463,464] )[464,465] ?[466,467] string[468,471|469,470]="k" in[472,474] name[475,476] :[477,478] num[479,480] )[480,481] :[482,483] num[484,485] ;[485,486] name[487,488] ;[488,489] name[490,491] =[492,493] num[494,495] )[495,496] name[497,500] .[500,501] name[501,505] ([505,506] name[506,507] )[507,508] ;[508,509] name[510,517] .[517,518] name[518,521] ([521,522] name[522,525] .[525,526] name[526,530] ([530,531] )[531,532] )[532,533] ;[533,534] end=535
```

## parses: tree

```
Program[0,535] sourceType="module"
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
  body[2]: VariableDeclaration[57,110] kind="var"
    declarations: VariableDeclarator[61,109]
      id: Identifier[61,62] name="x"
      init: ConditionalExpression[65,109]
        test: SequenceExpression[66,73]
          expressions[0]: CallExpression[66,70]
            callee: Identifier[66,67] name="f"
            arguments: Literal[68,69] value=1 raw="1"
          expressions[1]: Literal[72,73] value=1 raw="1"
        consequent: ConditionalExpression[78,102]
          test: SequenceExpression[79,86]
            expressions[0]: CallExpression[79,83]
              callee: Identifier[79,80] name="f"
              arguments: Literal[81,82] value=2 raw="2"
            expressions[1]: Literal[85,86] value=1 raw="1"
          consequent: CallExpression[90,96]
            callee: Identifier[90,91] name="f"
            arguments: Literal[92,95] value="a" raw="\"a\""
          alternate: Literal[99,102] value="b" raw="\"b\""
        alternate: Literal[106,109] value="c" raw="\"c\""
  body[3]: VariableDeclaration[111,154] kind="var"
    declarations: VariableDeclarator[115,153]
      id: Identifier[115,116] name="y"
      init: ConditionalExpression[119,153]
        test: SequenceExpression[120,127]
          expressions[0]: CallExpression[120,124]
            callee: Identifier[120,121] name="f"
            arguments: Literal[122,123] value=3 raw="3"
          expressions[1]: Literal[126,127] value=1 raw="1"
        consequent: SequenceExpression[132,146]
          expressions[0]: CallExpression[132,136]
            callee: Identifier[132,133] name="f"
            arguments: Literal[134,135] value=4 raw="4"
          expressions[1]: CallExpression[138,146]
            callee: Identifier[138,139] name="f"
            arguments: Literal[140,145] value="seq" raw="\"seq\""
        alternate: Literal[150,153] value="d" raw="\"d\""
  body[4]: ExpressionStatement[155,228]
    expression: CallExpression[155,227]
      callee: MemberExpression[155,166]
        object: Identifier[155,162] name="console"
        property: Identifier[163,166] name="log"
      arguments[0]: BinaryExpression[167,172] operator="+"
        left: Identifier[167,168] name="x"
        right: Identifier[171,172] name="y"
      arguments[1]: Identifier[174,175] name="x"
      arguments[2]: Identifier[177,178] name="y"
      arguments[3]: TemplateLiteral[180,226]
        quasis[0]: TemplateElement[181,181] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[225,225] value={"raw":"","cooked":""} tail
        expressions: ConditionalExpression[183,224]
          test: SequenceExpression[184,191]
            expressions[0]: CallExpression[184,188]
              callee: Identifier[184,185] name="f"
              arguments: Literal[186,187] value=5 raw="5"
            expressions[1]: Literal[190,191] value=1 raw="1"
          consequent: ConditionalExpression[196,217]
            test: SequenceExpression[197,204]
              expressions[0]: CallExpression[197,201]
                callee: Identifier[197,198] name="f"
                arguments: Literal[199,200] value=6 raw="6"
              expressions[1]: Literal[203,204] value=1 raw="1"
            consequent: Literal[208,211] value="t" raw="\"t\""
            alternate: Literal[214,217] value="u" raw="\"u\""
          alternate: Literal[221,224] value="v" raw="\"v\""
  body[5]: VariableDeclaration[229,306] kind="var"
    declarations: VariableDeclarator[233,305]
      id: Identifier[233,234] name="o"
      init: ObjectExpression[237,305]
        properties: Property[240,303] kind="init"
          key: Identifier[240,248] name="toString"
          value: FunctionExpression[250,303]
            body: BlockStatement[262,303]
              body[0]: ExpressionStatement[266,287]
                expression: CallExpression[266,286]
                  callee: MemberExpression[266,274]
                    object: Identifier[266,269] name="log"
                    property: Identifier[270,274] name="push"
                  arguments: Literal[275,285] value="toString" raw="\"toString\""
              body[1]: ReturnStatement[290,300]
                argument: Literal[297,299] raw="\"\""
  body[6]: FunctionDeclaration[307,374]
    id: Identifier[316,320] name="pick"
    params: Identifier[321,322] name="p"
    body: BlockStatement[324,374]
      body: ReturnStatement[327,372]
        argument: ConditionalExpression[334,371]
          test: BinaryExpression[334,341] operator="+"
            left: Literal[334,337] value="0" raw="\"0\""
            right: Identifier[340,341] name="p"
          consequent: ConditionalExpression[345,364]
            test: BinaryExpression[345,352] operator="+"
              left: Literal[345,348] value="1" raw="\"1\""
              right: Identifier[351,352] name="p"
            consequent: Literal[355,358] value="y" raw="\"y\""
            alternate: Literal[361,364] value="z" raw="\"z\""
          alternate: Literal[368,371] value="n" raw="\"n\""
  body[7]: ExpressionStatement[375,429]
    expression: CallExpression[375,428]
      callee: MemberExpression[375,386]
        object: Identifier[375,382] name="console"
        property: Identifier[383,386] name="log"
      arguments[0]: CallExpression[387,394]
        callee: Identifier[387,391] name="pick"
        arguments: Identifier[392,393] name="o"
      arguments[1]: ConditionalExpression[396,427]
        test: BinaryExpression[396,403] operator="+"
          left: Literal[396,399] value="0" raw="\"0\""
          right: Identifier[402,403] name="o"
        consequent: ConditionalExpression[407,422]
          test: BinaryExpression[407,414] operator="+"
            left: Literal[407,410] value="1" raw="\"1\""
            right: Identifier[413,414] name="o"
          consequent: Literal[417,418] value=1 raw="1"
          alternate: Literal[421,422] value=2 raw="2"
        alternate: Literal[426,427] value=3 raw="3"
  body[8]: ForStatement[430,509]
    init: VariableDeclaration[435,485] kind="var"
      declarations: VariableDeclarator[439,485]
        id: Identifier[439,440] name="i"
        init: ConditionalExpression[443,485]
          test: SequenceExpression[444,451]
            expressions[0]: CallExpression[444,448]
              callee: Identifier[444,445] name="f"
              arguments: Literal[446,447] value=7 raw="7"
            expressions[1]: Literal[450,451] value=1 raw="1"
          consequent: ConditionalExpression[456,480]
            test: SequenceExpression[457,464]
              expressions[0]: CallExpression[457,461]
                callee: Identifier[457,458] name="f"
                arguments: Literal[459,460] value=8 raw="8"
              expressions[1]: Literal[463,464] value=1 raw="1"
            consequent: BinaryExpression[468,476] operator="in"
              left: Literal[468,471] value="k" raw="\"k\""
              right: Identifier[475,476] name="o"
            alternate: Literal[479,480] value=0 raw="0"
          alternate: Literal[484,485] value=0 raw="0"
    test: Identifier[487,488] name="i"
    update: AssignmentExpression[490,495] operator="="
      left: Identifier[490,491] name="i"
      right: Literal[494,495] value=0 raw="0"
    body: ExpressionStatement[497,509]
      expression: CallExpression[497,508]
        callee: MemberExpression[497,505]
          object: Identifier[497,500] name="log"
          property: Identifier[501,505] name="push"
        arguments: Identifier[506,507] name="i"
  body[9]: ExpressionStatement[510,534]
    expression: CallExpression[510,533]
      callee: MemberExpression[510,521]
        object: Identifier[510,517] name="console"
        property: Identifier[518,521] name="log"
      arguments: CallExpression[522,532]
        callee: MemberExpression[522,530]
          object: Identifier[522,525] name="log"
          property: Identifier[526,530] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function f(v) {
  log.push(v);
  return v;
}
var x = (f(1), 1) ? (f(2), 1) ? f("a") : "b" : "c";
var y = (f(3), 1) ? (f(4), f("seq")) : "d";
console.log(x + y, x, y, `${(f(5), 1) ? (f(6), 1) ? "t" : "u" : "v"}`);
var o = {
  toString: function () {
    log.push("toString");
    return "";
  },
};
function pick(p) {
  return "0" + p ? "1" + p ? "y" : "z" : "n";
}
console.log(pick(o), "0" + o ? "1" + o ? 1 : 2 : 3);
for (var i = ((f(7), 1) ? (f(8), 1) ? "k" in o : 0 : 0); i; i = 0) log.push(i);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function f(v){log.push(v);return v}var x=(f(1),1)?(f(2),1)?f("a"):"b":"c";var y=(f(3),1)?(f(4),f("seq")):"d";console.log(x+y,x,y,`${(f(5),1)?(f(6),1)?"t":"u":"v"}`);var o={toString:function(){log.push("toString");return""}};function pick(p){return"0"+p?"1"+p?"y":"z":"n"}console.log(pick(o),"0"+o?"1"+o?1:2:3);for(var i=((f(7),1)?(f(8),1)?"k"in o:0:0);i;i=0)log.push(i);console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_conversions":false},"mangle":false}: code

```
var log=[];function f(v){return log.push(v),v}var x=(f(1),f(2),f("a")),y=(f(3),f(4),f("seq"));console.log(x+y,x,y,`${f(5),f(6),"t"}`);var o={toString:function(){return log.push("toString"),""}};console.log((""+o,""+o,"y"),(""+o,""+o,1));for(var i=(f(7),f(8),"k"in o);i;i=0)log.push(i);console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function f(v){return log.push(v),v}var x=(f(1),f(2),f("a")),y=(f(3),f(4),f("seq"));console.log(x+y,x,y,`${f(5),f(6),"t"}`);var o={toString:function(){return log.push("toString"),""}};console.log((""+o,""+o,"y"),(""+o,""+o,1));for(var i=(f(7),f(8),"k"in o);i;i=0)log.push(i);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function f(v){return log.push(v),v}var x=(f(1),f(2),f("a")),y=(f(3),f(4),f("seq"));console.log(x+y,x,y,`${f(5),f(6),"t"}`);var o={toString:function(){return log.push("toString"),""}};function pick(p){return""+p,""+p,"y"}console.log(pick(o),(""+o,""+o,1));for(var i=(f(7),f(8),"k"in o);i;i=0)log.push(i);console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function f(v) {
	log.push(v);
	return v;
}
var x = (f(1), 1) ? ((f(2), 1) ? f("a") : "b") : "c";
var y = (f(3), 1) ? (f(4), f("seq")) : "d";
console.log(x + y, x, y, `${(f(5), 1) ? ((f(6), 1) ? "t" : "u") : "v"}`);
var o = {
	toString: function () {
		log.push("toString");
		return "";
	}
};
function pick(p) {
	return "0" + p ? ("1" + p ? "y" : "z") : "n";
}
console.log(pick(o), "0" + o ? ("1" + o ? 1 : 2) : 3);
for (var i = (f(7), 1) ? ((f(8), 1) ? "k" in o : 0) : 0; i; i = 0) log.push(i);
console.log(log.join());

```
