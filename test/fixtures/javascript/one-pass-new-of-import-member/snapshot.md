## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] ([13,14] name[14,18] )[18,19] =>[20,22] import[23,29] ([29,30] string[30,34|31,33]="./" +/-[35,36] name[37,41] )[41,42] ;[42,43] const[44,49] name[50,54] =[55,56] ([57,58] name[58,62] )[62,63] =>[64,66] import[67,73] ([73,74] string[74,78|75,77]="./" +/-[79,80] name[81,85] ,[85,86] {[87,88] with[89,93] :[93,94] {[95,96] name[97,101] :[101,102] string[103,109|104,108]="json" }[110,111] }[112,113] )[113,114] ;[114,115] function[116,124] name[125,130] ([130,131] name[131,134] ,[134,135] name[136,139] )[139,140] {[141,142] if[144,146] ([147,148] name[148,151] )[151,152] {[153,154] new[157,160] ([161,162] import[162,168] ([168,169] string[169,174|170,173]="./a" )[174,175] .[175,176] name[176,177] )[177,178] ([178,179] )[179,180] ;[180,181] new[184,187] ([188,189] import[189,195] ([195,196] string[196,201|197,200]="./b" )[201,202] .[202,203] name[203,204] )[204,205] ([205,206] )[206,207] ;[207,208] new[211,214] ([215,216] import[216,222] ([222,223] string[223,228|224,227]="./c" )[228,229] [[229,230] name[230,233] ][233,234] )[234,235] ([235,236] num[236,237] )[237,238] ;[238,239] new[242,245] ([246,247] import[247,253] ([253,254] string[254,259|255,258]="./d" )[259,260] .[260,261] name[261,265] ([265,266] name[266,269] )[269,270] .[270,271] name[271,272] )[272,273] ([273,274] )[274,275] ;[275,276] new[279,282] ([283,284] import[284,290] ([290,291] string[291,296|292,295]="./e" )[296,297] .[297,298] name[298,299] .[299,300] name[300,301] )[301,302] ([302,303] )[303,304] ;[304,305] new[308,311] ([312,313] import[313,319] ([319,320] string[320,325|321,324]="./f" )[325,326] ?.[326,328] name[328,329] )[329,330] ([330,331] )[331,332] ;[332,333] new[336,339] ([340,341] name[341,345] ([345,346] string[346,349|347,348]="g" )[349,350] .[350,351] name[351,352] )[352,353] ([353,354] )[354,355] ;[355,356] new[359,362] ([363,364] name[364,368] ([368,369] string[369,372|370,371]="h" )[372,373] [[373,374] num[374,375] ][375,376] )[376,377] ([377,378] )[378,379] ;[379,380] new[383,386] ([387,388] name[388,392] ([392,393] string[393,396|394,395]="i" )[396,397] .[397,398] name[398,399] )[399,400] ([400,401] )[401,402] ;[402,403] }[405,406] name[408,415] .[415,416] name[416,419] ([419,420] string[420,427|421,426]="built" )[427,428] ;[428,429] }[430,431] name[432,437] ([437,438] name[438,442] .[442,443] name[443,449] ([449,450] )[450,451] </>/<=/>=[452,453] num[454,455] ,[455,456] string[457,460|458,459]="k" )[460,461] ;[461,462] end=463
```

## parses: tree

```
Program[0,463] sourceType="module"
  body[0]: VariableDeclaration[0,43] kind="const"
    declarations: VariableDeclarator[6,42]
      id: Identifier[6,10] name="load"
      init: ArrowFunctionExpression[13,42] expression
        params: Identifier[14,18] name="name"
        body: ImportExpression[23,42]
          source: BinaryExpression[30,41] operator="+"
            left: Literal[30,34] value="./" raw="\"./\""
            right: Identifier[37,41] name="name"
  body[1]: VariableDeclaration[44,115] kind="const"
    declarations: VariableDeclarator[50,114]
      id: Identifier[50,54] name="json"
      init: ArrowFunctionExpression[57,114] expression
        params: Identifier[58,62] name="name"
        body: ImportExpression[67,114]
          source: BinaryExpression[74,85] operator="+"
            left: Literal[74,78] value="./" raw="\"./\""
            right: Identifier[81,85] name="name"
          options: ObjectExpression[87,113]
            properties: Property[89,111] kind="init"
              key: Identifier[89,93] name="with"
              value: ObjectExpression[95,111]
                properties: Property[97,109] kind="init"
                  key: Identifier[97,101] name="type"
                  value: Literal[103,109] value="json" raw="\"json\""
  body[2]: FunctionDeclaration[116,431]
    id: Identifier[125,130] name="later"
    params[0]: Identifier[131,134] name="run"
    params[1]: Identifier[136,139] name="key"
    body: BlockStatement[141,431]
      body[0]: IfStatement[144,406]
        test: Identifier[148,151] name="run"
        consequent: BlockStatement[153,406]
          body[0]: ExpressionStatement[157,181]
            expression: NewExpression[157,180]
              callee: MemberExpression[162,177]
                object: ImportExpression[162,175]
                  source: Literal[169,174] value="./a" raw="\"./a\""
                property: Identifier[176,177] name="y"
          body[1]: ExpressionStatement[184,208]
            expression: NewExpression[184,207]
              callee: MemberExpression[189,204]
                object: ImportExpression[189,202]
                  source: Literal[196,201] value="./b" raw="\"./b\""
                property: Identifier[203,204] name="y"
          body[2]: ExpressionStatement[211,239]
            expression: NewExpression[211,238]
              callee: MemberExpression[216,234] computed
                object: ImportExpression[216,229]
                  source: Literal[223,228] value="./c" raw="\"./c\""
                property: Identifier[230,233] name="key"
              arguments: Literal[236,237] value=1 raw="1"
          body[3]: ExpressionStatement[242,276]
            expression: NewExpression[242,275]
              callee: MemberExpression[247,272]
                object: CallExpression[247,270]
                  callee: MemberExpression[247,265]
                    object: ImportExpression[247,260]
                      source: Literal[254,259] value="./d" raw="\"./d\""
                    property: Identifier[261,265] name="then"
                  arguments: Identifier[266,269] name="key"
                property: Identifier[271,272] name="y"
          body[4]: ExpressionStatement[279,305]
            expression: NewExpression[279,304]
              callee: MemberExpression[284,301]
                object: MemberExpression[284,299]
                  object: ImportExpression[284,297]
                    source: Literal[291,296] value="./e" raw="\"./e\""
                  property: Identifier[298,299] name="y"
                property: Identifier[300,301] name="z"
          body[5]: ExpressionStatement[308,333]
            expression: NewExpression[308,332]
              callee: ChainExpression[313,329]
                expression: MemberExpression[313,329] optional
                  object: ImportExpression[313,326]
                    source: Literal[320,325] value="./f" raw="\"./f\""
                  property: Identifier[328,329] name="y"
          body[6]: ExpressionStatement[336,356]
            expression: NewExpression[336,355]
              callee: MemberExpression[341,352]
                object: CallExpression[341,350]
                  callee: Identifier[341,345] name="load"
                  arguments: Literal[346,349] value="g" raw="\"g\""
                property: Identifier[351,352] name="y"
          body[7]: ExpressionStatement[359,380]
            expression: NewExpression[359,379]
              callee: MemberExpression[364,376] computed
                object: CallExpression[364,373]
                  callee: Identifier[364,368] name="load"
                  arguments: Literal[369,372] value="h" raw="\"h\""
                property: Literal[374,375] value=0 raw="0"
          body[8]: ExpressionStatement[383,403]
            expression: NewExpression[383,402]
              callee: MemberExpression[388,399]
                object: CallExpression[388,397]
                  callee: Identifier[388,392] name="json"
                  arguments: Literal[393,396] value="i" raw="\"i\""
                property: Identifier[398,399] name="y"
      body[1]: ExpressionStatement[408,429]
        expression: CallExpression[408,428]
          callee: MemberExpression[408,419]
            object: Identifier[408,415] name="console"
            property: Identifier[416,419] name="log"
          arguments: Literal[420,427] value="built" raw="\"built\""
  body[3]: ExpressionStatement[432,462]
    expression: CallExpression[432,461]
      callee: Identifier[432,437] name="later"
      arguments[0]: BinaryExpression[438,455] operator="<"
        left: CallExpression[438,451]
          callee: MemberExpression[438,449]
            object: Identifier[438,442] name="Math"
            property: Identifier[443,449] name="random"
        right: Literal[454,455] value=0 raw="0"
      arguments[1]: Literal[457,460] value="k" raw="\"k\""
```

## prints {"mode":"beautify"}: code

```
const load = (name) => import("./" + name);
const json = (name) => import("./" + name, { with: { type: "json" } });
function later(run, key) {
  if (run) {
    new (import("./a").y)();
    new (import("./b").y)();
    new (import("./c")[key])(1);
    new (import("./d").then(key).y)();
    new (import("./e").y.z)();
    new (import("./f")?.y)();
    new (load("g").y)();
    new (load("h")[0])();
    new (json("i").y)();
  }
  console.log("built");
}
later(Math.random() < 0, "k");
```

## prints {"mode":"minify"}: code

```
const load=name=>import("./"+name);const json=name=>import("./"+name,{with:{type:"json"}});function later(run,key){if(run){new(import("./a").y);new(import("./b").y);new(import("./c")[key])(1);new(import("./d").then(key).y);new(import("./e").y.z);new(import("./f")?.y);new(load("g").y);new(load("h")[0]);new(json("i").y)}console.log("built")}later(Math.random()<0,"k");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":true}: code

```
let load=name=>import("./"+name);!function(run){if(run)new(import("./a").y),new(import("./b").y),new(import("./c").k)(1),new(import("./d").then("k").y),new(import("./e").y.z),new(import("./f")?.y),new(load("g").y),new(load("h")[0]),new(import("./i",{with:{type:"json"}}).y);console.log("built")}(Math.random()<0);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
let load=name=>import("./"+name);!function(run){if(run)new(import("./a").y),new(import("./b").y),new(import("./c").k)(1),new(import("./d").then("k").y),new(import("./e").y.z),new(import("./f")?.y),new(load("g").y),new(load("h")[0]),new(import("./i",{with:{type:"json"}}).y);console.log("built")}(Math.random()<0);
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":true}: code

```
const load=name=>import("./"+name);const json=name=>import("./"+name,{with:{type:"json"}});function later(run,key){if(run){new(import("./a").y);new(import("./b").y);new(import("./c")[key])(1);new(import("./d").then(key).y);new(import("./e").y.z);new(import("./f")?.y);new(load("g").y);new(load("h")[0]);new(json("i").y)}console.log("built")}later(Math.random()<0,"k");
```

## prints {"mode":"copy"}: code

```
const load = (name) => import("./" + name);
const json = (name) => import("./" + name, { with: { type: "json" } });
function later(run, key) {
	if (run) {
		new (import("./a").y)();
		new (import("./b").y)();
		new (import("./c")[key])(1);
		new (import("./d").then(key).y)();
		new (import("./e").y.z)();
		new (import("./f")?.y)();
		new (load("g").y)();
		new (load("h")[0])();
		new (json("i").y)();
	}
	console.log("built");
}
later(Math.random() < 0, "k");

```
