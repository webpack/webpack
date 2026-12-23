## tokenizes: tokens

```
const[0,5] name[6,14] =[15,16] {[17,18] name[23,28] :[28,29] string[30,49|31,48]="variable receiver" ,[49,50] name[55,59] :[59,60] function[61,69] ([70,71] )[71,72] {[73,74] return[83,89] this[90,94] .[94,95] name[95,100] ;[100,101] }[106,107] ,[107,108] }[109,110] ;[110,111] name[113,120] .[120,121] name[121,124] ([124,125] name[125,133] .[133,134] name[134,138] ([138,139] )[139,140] )[140,141] ;[141,142] name[143,150] .[150,151] name[151,154] ([154,155] {[160,161] name[170,175] :[175,176] string[177,194|178,193]="direct receiver" ,[194,195] name[204,208] :[208,209] function[210,218] ([219,220] )[220,221] {[222,223] return[236,242] this[243,247] .[247,248] name[248,253] ;[253,254] }[263,264] ,[264,265] }[270,271] .[271,272] name[272,276] ([276,277] )[277,278] )[279,280] ;[280,281] function[283,291] name[292,296] ([296,297] )[297,298] {[299,300] return[305,311] this[312,316] .[316,317] name[317,322] ;[322,323] }[324,325] const[327,332] name[333,350] =[351,352] {[353,354] name[359,364] :[364,365] string[366,386|367,385]="shorthand receiver" ,[386,387] name[392,396] ,[396,397] }[398,399] ;[399,400] name[402,409] .[409,410] name[410,413] ([413,414] name[414,431] .[431,432] name[432,436] ([436,437] )[437,438] )[438,439] ;[439,440] function[442,450] name[451,463] ([463,464] )[464,465] {[466,467] return[472,478] this[479,483] .[483,484] name[484,489] ;[489,490] }[491,492] const[494,499] name[500,516] =[517,518] {[519,520] name[525,530] :[530,531] string[532,551|533,550]="explicit receiver" ,[551,552] name[557,561] :[561,562] name[563,575] ,[575,576] }[577,578] ;[578,579] name[581,588] .[588,589] name[589,592] ([592,593] name[593,609] .[609,610] name[610,614] ([614,615] )[615,616] )[616,617] ;[617,618] name[619,626] .[626,627] name[627,630] ([630,631] {[636,637] name[646,651] :[651,652] string[653,681|654,680]="direct identifier receiver" ,[681,682] name[691,695] :[695,696] name[697,709] ,[709,710] }[715,716] .[716,717] name[717,721] ([721,722] )[722,723] )[724,725] ;[725,726] const[728,733] name[734,751] =[752,753] {[754,755] name[760,765] :[765,766] string[767,787|768,786]="parameter receiver" ,[787,788] name[793,797] :[797,798] function[799,807] ([808,809] name[809,814] =[815,816] this[817,821] .[821,822] name[822,827] )[827,828] {[829,830] return[839,845] name[846,851] ;[851,852] }[857,858] ,[858,859] }[860,861] ;[861,862] name[864,871] .[871,872] name[872,875] ([875,876] name[876,893] .[893,894] name[894,898] ([898,899] )[899,900] )[900,901] ;[901,902] name[903,910] .[910,911] name[911,914] ([914,915] {[920,921] name[930,935] :[935,936] string[937,964|938,963]="direct parameter receiver" ,[964,965] name[974,978] :[978,979] function[980,988] ([989,990] name[990,995] =[996,997] this[998,1002] .[1002,1003] name[1003,1008] )[1008,1009] {[1010,1011] return[1024,1030] name[1031,1036] ;[1036,1037] }[1046,1047] ,[1047,1048] }[1053,1054] .[1054,1055] name[1055,1059] ([1059,1060] )[1060,1061] )[1062,1063] ;[1063,1064] const[1066,1071] name[1072,1088] =[1089,1090] {[1091,1092] name[1097,1102] :[1102,1103] string[1104,1123|1105,1122]="captured receiver" ,[1123,1124] name[1129,1133] :[1133,1134] function[1135,1143] ([1144,1145] )[1145,1146] {[1147,1148] return[1157,1163] ([1164,1165] ([1165,1166] )[1166,1167] =>[1168,1170] this[1171,1175] .[1175,1176] name[1176,1181] )[1181,1182] ([1182,1183] )[1183,1184] ;[1184,1185] }[1190,1191] ,[1191,1192] }[1193,1194] ;[1194,1195] name[1197,1204] .[1204,1205] name[1205,1208] ([1208,1209] name[1209,1225] .[1225,1226] name[1226,1230] ([1230,1231] )[1231,1232] )[1232,1233] ;[1233,1234] end=1235
```

## parses: tree

```
Program[0,1235] sourceType="module"
  body[0]: VariableDeclaration[0,111] kind="const"
    declarations: VariableDeclarator[6,110]
      id: Identifier[6,14] name="receiver"
      init: ObjectExpression[17,110]
        properties[0]: Property[23,49] kind="init"
          key: Identifier[23,28] name="value"
          value: Literal[30,49] value="variable receiver" raw="\"variable receiver\""
        properties[1]: Property[55,107] kind="init"
          key: Identifier[55,59] name="read"
          value: FunctionExpression[61,107]
            body: BlockStatement[73,107]
              body: ReturnStatement[83,101]
                argument: MemberExpression[90,100]
                  object: ThisExpression[90,94]
                  property: Identifier[95,100] name="value"
  body[1]: ExpressionStatement[113,142]
    expression: CallExpression[113,141]
      callee: MemberExpression[113,124]
        object: Identifier[113,120] name="console"
        property: Identifier[121,124] name="log"
      arguments: CallExpression[125,140]
        callee: MemberExpression[125,138]
          object: Identifier[125,133] name="receiver"
          property: Identifier[134,138] name="read"
  body[2]: ExpressionStatement[143,281]
    expression: CallExpression[143,280]
      callee: MemberExpression[143,154]
        object: Identifier[143,150] name="console"
        property: Identifier[151,154] name="log"
      arguments: CallExpression[160,278]
        callee: MemberExpression[160,276]
          object: ObjectExpression[160,271]
            properties[0]: Property[170,194] kind="init"
              key: Identifier[170,175] name="value"
              value: Literal[177,194] value="direct receiver" raw="\"direct receiver\""
            properties[1]: Property[204,264] kind="init"
              key: Identifier[204,208] name="read"
              value: FunctionExpression[210,264]
                body: BlockStatement[222,264]
                  body: ReturnStatement[236,254]
                    argument: MemberExpression[243,253]
                      object: ThisExpression[243,247]
                      property: Identifier[248,253] name="value"
          property: Identifier[272,276] name="read"
  body[3]: FunctionDeclaration[283,325]
    id: Identifier[292,296] name="read"
    body: BlockStatement[299,325]
      body: ReturnStatement[305,323]
        argument: MemberExpression[312,322]
          object: ThisExpression[312,316]
          property: Identifier[317,322] name="value"
  body[4]: VariableDeclaration[327,400] kind="const"
    declarations: VariableDeclarator[333,399]
      id: Identifier[333,350] name="shorthandReceiver"
      init: ObjectExpression[353,399]
        properties[0]: Property[359,386] kind="init"
          key: Identifier[359,364] name="value"
          value: Literal[366,386] value="shorthand receiver" raw="\"shorthand receiver\""
        properties[1]: Property[392,396] shorthand kind="init"
          key: Identifier[392,396] name="read"
          value: Identifier[392,396] name="read"
  body[5]: ExpressionStatement[402,440]
    expression: CallExpression[402,439]
      callee: MemberExpression[402,413]
        object: Identifier[402,409] name="console"
        property: Identifier[410,413] name="log"
      arguments: CallExpression[414,438]
        callee: MemberExpression[414,436]
          object: Identifier[414,431] name="shorthandReceiver"
          property: Identifier[432,436] name="read"
  body[6]: FunctionDeclaration[442,492]
    id: Identifier[451,463] name="readExplicit"
    body: BlockStatement[466,492]
      body: ReturnStatement[472,490]
        argument: MemberExpression[479,489]
          object: ThisExpression[479,483]
          property: Identifier[484,489] name="value"
  body[7]: VariableDeclaration[494,579] kind="const"
    declarations: VariableDeclarator[500,578]
      id: Identifier[500,516] name="explicitReceiver"
      init: ObjectExpression[519,578]
        properties[0]: Property[525,551] kind="init"
          key: Identifier[525,530] name="value"
          value: Literal[532,551] value="explicit receiver" raw="\"explicit receiver\""
        properties[1]: Property[557,575] kind="init"
          key: Identifier[557,561] name="read"
          value: Identifier[563,575] name="readExplicit"
  body[8]: ExpressionStatement[581,618]
    expression: CallExpression[581,617]
      callee: MemberExpression[581,592]
        object: Identifier[581,588] name="console"
        property: Identifier[589,592] name="log"
      arguments: CallExpression[593,616]
        callee: MemberExpression[593,614]
          object: Identifier[593,609] name="explicitReceiver"
          property: Identifier[610,614] name="read"
  body[9]: ExpressionStatement[619,726]
    expression: CallExpression[619,725]
      callee: MemberExpression[619,630]
        object: Identifier[619,626] name="console"
        property: Identifier[627,630] name="log"
      arguments: CallExpression[636,723]
        callee: MemberExpression[636,721]
          object: ObjectExpression[636,716]
            properties[0]: Property[646,681] kind="init"
              key: Identifier[646,651] name="value"
              value: Literal[653,681] value="direct identifier receiver" raw="\"direct identifier receiver\""
            properties[1]: Property[691,709] kind="init"
              key: Identifier[691,695] name="read"
              value: Identifier[697,709] name="readExplicit"
          property: Identifier[717,721] name="read"
  body[10]: VariableDeclaration[728,862] kind="const"
    declarations: VariableDeclarator[734,861]
      id: Identifier[734,751] name="parameterReceiver"
      init: ObjectExpression[754,861]
        properties[0]: Property[760,787] kind="init"
          key: Identifier[760,765] name="value"
          value: Literal[767,787] value="parameter receiver" raw="\"parameter receiver\""
        properties[1]: Property[793,858] kind="init"
          key: Identifier[793,797] name="read"
          value: FunctionExpression[799,858]
            params: AssignmentPattern[809,827]
              left: Identifier[809,814] name="value"
              right: MemberExpression[817,827]
                object: ThisExpression[817,821]
                property: Identifier[822,827] name="value"
            body: BlockStatement[829,858]
              body: ReturnStatement[839,852]
                argument: Identifier[846,851] name="value"
  body[11]: ExpressionStatement[864,902]
    expression: CallExpression[864,901]
      callee: MemberExpression[864,875]
        object: Identifier[864,871] name="console"
        property: Identifier[872,875] name="log"
      arguments: CallExpression[876,900]
        callee: MemberExpression[876,898]
          object: Identifier[876,893] name="parameterReceiver"
          property: Identifier[894,898] name="read"
  body[12]: ExpressionStatement[903,1064]
    expression: CallExpression[903,1063]
      callee: MemberExpression[903,914]
        object: Identifier[903,910] name="console"
        property: Identifier[911,914] name="log"
      arguments: CallExpression[920,1061]
        callee: MemberExpression[920,1059]
          object: ObjectExpression[920,1054]
            properties[0]: Property[930,964] kind="init"
              key: Identifier[930,935] name="value"
              value: Literal[937,964] value="direct parameter receiver" raw="\"direct parameter receiver\""
            properties[1]: Property[974,1047] kind="init"
              key: Identifier[974,978] name="read"
              value: FunctionExpression[980,1047]
                params: AssignmentPattern[990,1008]
                  left: Identifier[990,995] name="value"
                  right: MemberExpression[998,1008]
                    object: ThisExpression[998,1002]
                    property: Identifier[1003,1008] name="value"
                body: BlockStatement[1010,1047]
                  body: ReturnStatement[1024,1037]
                    argument: Identifier[1031,1036] name="value"
          property: Identifier[1055,1059] name="read"
  body[13]: VariableDeclaration[1066,1195] kind="const"
    declarations: VariableDeclarator[1072,1194]
      id: Identifier[1072,1088] name="capturedReceiver"
      init: ObjectExpression[1091,1194]
        properties[0]: Property[1097,1123] kind="init"
          key: Identifier[1097,1102] name="value"
          value: Literal[1104,1123] value="captured receiver" raw="\"captured receiver\""
        properties[1]: Property[1129,1191] kind="init"
          key: Identifier[1129,1133] name="read"
          value: FunctionExpression[1135,1191]
            body: BlockStatement[1147,1191]
              body: ReturnStatement[1157,1185]
                argument: CallExpression[1164,1184]
                  callee: ArrowFunctionExpression[1165,1181] expression
                    body: MemberExpression[1171,1181]
                      object: ThisExpression[1171,1175]
                      property: Identifier[1176,1181] name="value"
  body[14]: ExpressionStatement[1197,1234]
    expression: CallExpression[1197,1233]
      callee: MemberExpression[1197,1208]
        object: Identifier[1197,1204] name="console"
        property: Identifier[1205,1208] name="log"
      arguments: CallExpression[1209,1232]
        callee: MemberExpression[1209,1230]
          object: Identifier[1209,1225] name="capturedReceiver"
          property: Identifier[1226,1230] name="read"
```

## prints {"mode":"beautify"}: code

```
const receiver = {
  value: "variable receiver",
  read: function () {
    return this.value;
  },
};

console.log(receiver.read());
console.log(
  {
    value: "direct receiver",
    read: function () {
      return this.value;
    },
  }.read()
);

function read() {
  return this.value;
}

const shorthandReceiver = {
  value: "shorthand receiver",
  read: read,
};

console.log(shorthandReceiver.read());

function readExplicit() {
  return this.value;
}

const explicitReceiver = {
  value: "explicit receiver",
  read: readExplicit,
};

console.log(explicitReceiver.read());
console.log(
  {
    value: "direct identifier receiver",
    read: readExplicit,
  }.read()
);

const parameterReceiver = {
  value: "parameter receiver",
  read: function (value = this.value) {
    return value;
  },
};

console.log(parameterReceiver.read());
console.log(
  {
    value: "direct parameter receiver",
    read: function (value = this.value) {
      return value;
    },
  }.read()
);

const capturedReceiver = {
  value: "captured receiver",
  read: function () {
    return (() => this.value)();
  },
};

console.log(capturedReceiver.read());
```

## prints {"mode":"minify"}: code

```
const receiver={value:"variable receiver",read:function(){return this.value}};console.log(receiver.read());console.log({value:"direct receiver",read:function(){return this.value}}.read());function read(){return this.value}const shorthandReceiver={value:"shorthand receiver",read:read};console.log(shorthandReceiver.read());function readExplicit(){return this.value}const explicitReceiver={value:"explicit receiver",read:readExplicit};console.log(explicitReceiver.read());console.log({value:"direct identifier receiver",read:readExplicit}.read());const parameterReceiver={value:"parameter receiver",read:function(value=this.value){return value}};console.log(parameterReceiver.read());console.log({value:"direct parameter receiver",read:function(value=this.value){return value}}.read());const capturedReceiver={value:"captured receiver",read:function(){return(()=>this.value)()}};console.log(capturedReceiver.read());
```

## prints {"mode":"minify","compress":{"defaults":true,"hoist_props":true,"passes":10,"properties":true,"reduce_funcs":false,"reduce_vars":false,"toplevel":true},"mangle":false,"module":false}: code

```
function readExplicit(){return this.value}console.log({value:"variable receiver",read:function(){return this.value}}.read()),console.log({value:"direct receiver",read:function(){return this.value}}.read()),console.log({value:"shorthand receiver",read:function(){return this.value}}.read()),console.log({value:"explicit receiver",read:readExplicit}.read()),console.log({value:"direct identifier receiver",read:readExplicit}.read()),console.log({value:"parameter receiver",read:function(value=this.value){return value}}.read()),console.log({value:"direct parameter receiver",read:function(value=this.value){return value}}.read()),console.log({value:"captured receiver",read:function(){return this.value}}.read());
```

## prints {"mode":"copy"}: code

```
const receiver = {
    value: "variable receiver",
    read: function () {
        return this.value;
    },
};

console.log(receiver.read());
console.log(
    {
        value: "direct receiver",
        read: function () {
            return this.value;
        },
    }.read()
);

function read() {
    return this.value;
}

const shorthandReceiver = {
    value: "shorthand receiver",
    read,
};

console.log(shorthandReceiver.read());

function readExplicit() {
    return this.value;
}

const explicitReceiver = {
    value: "explicit receiver",
    read: readExplicit,
};

console.log(explicitReceiver.read());
console.log(
    {
        value: "direct identifier receiver",
        read: readExplicit,
    }.read()
);

const parameterReceiver = {
    value: "parameter receiver",
    read: function (value = this.value) {
        return value;
    },
};

console.log(parameterReceiver.read());
console.log(
    {
        value: "direct parameter receiver",
        read: function (value = this.value) {
            return value;
        },
    }.read()
);

const capturedReceiver = {
    value: "captured receiver",
    read: function () {
        return (() => this.value)();
    },
};

console.log(capturedReceiver.read());

```

## prints {"mode":"minify","compress":{"defaults":true,"hoist_props":true,"properties":true,"reduce_funcs":false,"reduce_vars":false,"toplevel":true,"hoist_funs":false},"mangle":false,"module":false}: code

```
console.log({value:"variable receiver",read:function(){return this.value}}.read()),console.log({value:"direct receiver",read:function(){return this.value}}.read()),console.log({value:"shorthand receiver",read:function(){return this.value}}.read());function readExplicit(){return this.value}console.log({value:"explicit receiver",read:readExplicit}.read()),console.log({value:"direct identifier receiver",read:readExplicit}.read()),console.log({value:"parameter receiver",read:function(value=this.value){return value}}.read()),console.log({value:"direct parameter receiver",read:function(value=this.value){return value}}.read()),console.log({value:"captured receiver",read:function(){return this.value}}.read());
```

## prints {"mode":"minify","compress":{"defaults":true,"hoist_props":true,"properties":true,"reduce_funcs":false,"reduce_vars":false,"toplevel":true,"sequences":false},"mangle":false,"module":false}: code

```
console.log({value:"variable receiver",read:function(){return this.value}}.read());console.log({value:"direct receiver",read:function(){return this.value}}.read());console.log({value:"shorthand receiver",read:function(){return this.value}}.read());function readExplicit(){return this.value}console.log({value:"explicit receiver",read:readExplicit}.read());console.log({value:"direct identifier receiver",read:readExplicit}.read());console.log({value:"parameter receiver",read:function(value=this.value){return value}}.read());console.log({value:"direct parameter receiver",read:function(value=this.value){return value}}.read());console.log({value:"captured receiver",read:function(){return this.value}}.read());
```

## prints {"mode":"minify","compress":{"defaults":true,"hoist_props":true,"properties":true,"reduce_funcs":false,"reduce_vars":false,"toplevel":true,"inline":false},"mangle":false,"module":false}: code

```
console.log({value:"variable receiver",read:function(){return this.value}}.read()),console.log({value:"direct receiver",read:function(){return this.value}}.read());function read(){return this.value}console.log({value:"shorthand receiver",read:read}.read());function readExplicit(){return this.value}console.log({value:"explicit receiver",read:readExplicit}.read()),console.log({value:"direct identifier receiver",read:readExplicit}.read()),console.log({value:"parameter receiver",read:function(value=this.value){return value}}.read()),console.log({value:"direct parameter receiver",read:function(value=this.value){return value}}.read()),console.log({value:"captured receiver",read:function(){return(()=>this.value)()}}.read());
```
