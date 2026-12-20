## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] ([13,14] name[14,18] )[18,19] =>[20,22] import[23,29] ([29,30] string[30,34|31,33]="./" +/-[35,36] name[37,41] )[41,42] ;[42,43] const[44,49] name[50,57] =[58,59] ([60,61] name[61,65] )[65,66] =>[67,69] import[70,76] ([76,77] string[77,81|78,80]="./" +/-[82,83] name[84,88] )[88,89] ;[89,90] const[91,96] name[97,101] =[102,103] ([104,105] name[105,109] )[109,110] =>[111,113] import[114,120] ([120,121] string[121,125|122,124]="./" +/-[126,127] name[128,132] )[132,133] ;[133,134] const[135,140] name[141,147] =[148,149] ([150,151] name[151,155] )[155,156] =>[157,159] import[160,166] ([166,167] string[167,171|168,170]="./" +/-[172,173] name[174,178] )[178,179] ;[179,180] const[181,186] name[187,191] =[192,193] ([194,195] name[195,199] )[199,200] =>[201,203] import[204,210] ([210,211] string[211,215|212,214]="./" +/-[216,217] name[218,222] ,[222,223] {[224,225] with[226,230] :[230,231] {[232,233] name[234,238] :[238,239] string[240,246|241,245]="json" }[247,248] }[249,250] )[250,251] ;[251,252] function[253,261] name[262,267] ([267,268] name[268,271] ,[271,272] name[273,277] )[277,278] {[279,280] if[282,284] ([285,286] name[286,289] )[289,290] {[291,292] name[295,299] ([299,300] string[300,303|301,302]="a" )[303,304] .[304,305] name[305,309] ([309,310] name[310,314] )[314,315] ;[315,316] name[319,326] ([326,327] string[327,330|328,329]="b" )[330,331] ?.[331,333] name[333,337] ([337,338] name[338,342] )[342,343] ;[343,344] new[347,350] ([351,352] name[352,356] ([356,357] string[357,360|358,359]="c" )[360,361] )[361,362] ([362,363] )[363,364] ;[364,365] name[368,374] ([374,375] string[375,378|376,377]="d" )[378,379] `[379,380] template[380,381] `[381,382] ;[382,383] name[386,390] ([390,391] string[391,394|392,393]="f" )[394,395] .[395,396] name[396,400] ([400,401] name[401,405] )[405,406] ;[406,407] }[409,410] name[412,419] .[419,420] name[420,423] ([423,424] string[424,432|425,431]="loaded" )[432,433] ;[433,434] }[435,436] name[437,442] ([442,443] name[443,447] .[447,448] name[448,454] ([454,455] )[455,456] </>/<=/>=[457,458] num[459,460] ,[460,461] name[462,469] .[469,470] name[470,473] )[473,474] ;[474,475] end=476
```

## parses: tree

```
Program[0,476] sourceType="module"
  body[0]: VariableDeclaration[0,43] kind="const"
    declarations: VariableDeclarator[6,42]
      id: Identifier[6,10] name="load"
      init: ArrowFunctionExpression[13,42] expression
        params: Identifier[14,18] name="name"
        body: ImportExpression[23,42]
          source: BinaryExpression[30,41] operator="+"
            left: Literal[30,34] value="./" raw="\"./\""
            right: Identifier[37,41] name="name"
  body[1]: VariableDeclaration[44,90] kind="const"
    declarations: VariableDeclarator[50,89]
      id: Identifier[50,57] name="chained"
      init: ArrowFunctionExpression[60,89] expression
        params: Identifier[61,65] name="name"
        body: ImportExpression[70,89]
          source: BinaryExpression[77,88] operator="+"
            left: Literal[77,81] value="./" raw="\"./\""
            right: Identifier[84,88] name="name"
  body[2]: VariableDeclaration[91,134] kind="const"
    declarations: VariableDeclarator[97,133]
      id: Identifier[97,101] name="made"
      init: ArrowFunctionExpression[104,133] expression
        params: Identifier[105,109] name="name"
        body: ImportExpression[114,133]
          source: BinaryExpression[121,132] operator="+"
            left: Literal[121,125] value="./" raw="\"./\""
            right: Identifier[128,132] name="name"
  body[3]: VariableDeclaration[135,180] kind="const"
    declarations: VariableDeclarator[141,179]
      id: Identifier[141,147] name="tagged"
      init: ArrowFunctionExpression[150,179] expression
        params: Identifier[151,155] name="name"
        body: ImportExpression[160,179]
          source: BinaryExpression[167,178] operator="+"
            left: Literal[167,171] value="./" raw="\"./\""
            right: Identifier[174,178] name="name"
  body[4]: VariableDeclaration[181,252] kind="const"
    declarations: VariableDeclarator[187,251]
      id: Identifier[187,191] name="json"
      init: ArrowFunctionExpression[194,251] expression
        params: Identifier[195,199] name="name"
        body: ImportExpression[204,251]
          source: BinaryExpression[211,222] operator="+"
            left: Literal[211,215] value="./" raw="\"./\""
            right: Identifier[218,222] name="name"
          options: ObjectExpression[224,250]
            properties: Property[226,248] kind="init"
              key: Identifier[226,230] name="with"
              value: ObjectExpression[232,248]
                properties: Property[234,246] kind="init"
                  key: Identifier[234,238] name="type"
                  value: Literal[240,246] value="json" raw="\"json\""
  body[5]: FunctionDeclaration[253,436]
    id: Identifier[262,267] name="later"
    params[0]: Identifier[268,271] name="run"
    params[1]: Identifier[273,277] name="done"
    body: BlockStatement[279,436]
      body[0]: IfStatement[282,410]
        test: Identifier[286,289] name="run"
        consequent: BlockStatement[291,410]
          body[0]: ExpressionStatement[295,316]
            expression: CallExpression[295,315]
              callee: MemberExpression[295,309]
                object: CallExpression[295,304]
                  callee: Identifier[295,299] name="load"
                  arguments: Literal[300,303] value="a" raw="\"a\""
                property: Identifier[305,309] name="then"
              arguments: Identifier[310,314] name="done"
          body[1]: ExpressionStatement[319,344]
            expression: ChainExpression[319,343]
              expression: CallExpression[319,343]
                callee: MemberExpression[319,337] optional
                  object: CallExpression[319,331]
                    callee: Identifier[319,326] name="chained"
                    arguments: Literal[327,330] value="b" raw="\"b\""
                  property: Identifier[333,337] name="then"
                arguments: Identifier[338,342] name="done"
          body[2]: ExpressionStatement[347,365]
            expression: NewExpression[347,364]
              callee: CallExpression[352,361]
                callee: Identifier[352,356] name="made"
                arguments: Literal[357,360] value="c" raw="\"c\""
          body[3]: ExpressionStatement[368,383]
            expression: TaggedTemplateExpression[368,382]
              tag: CallExpression[368,379]
                callee: Identifier[368,374] name="tagged"
                arguments: Literal[375,378] value="d" raw="\"d\""
              quasi: TemplateLiteral[379,382]
                quasis: TemplateElement[380,381] value={"raw":"e","cooked":"e"} tail
          body[4]: ExpressionStatement[386,407]
            expression: CallExpression[386,406]
              callee: MemberExpression[386,400]
                object: CallExpression[386,395]
                  callee: Identifier[386,390] name="json"
                  arguments: Literal[391,394] value="f" raw="\"f\""
                property: Identifier[396,400] name="then"
              arguments: Identifier[401,405] name="done"
      body[1]: ExpressionStatement[412,434]
        expression: CallExpression[412,433]
          callee: MemberExpression[412,423]
            object: Identifier[412,419] name="console"
            property: Identifier[420,423] name="log"
          arguments: Literal[424,432] value="loaded" raw="\"loaded\""
  body[6]: ExpressionStatement[437,475]
    expression: CallExpression[437,474]
      callee: Identifier[437,442] name="later"
      arguments[0]: BinaryExpression[443,460] operator="<"
        left: CallExpression[443,456]
          callee: MemberExpression[443,454]
            object: Identifier[443,447] name="Math"
            property: Identifier[448,454] name="random"
        right: Literal[459,460] value=0 raw="0"
      arguments[1]: MemberExpression[462,473]
        object: Identifier[462,469] name="console"
        property: Identifier[470,473] name="log"
```

## prints {"mode":"beautify"}: code

```
const load = (name) => import("./" + name);
const chained = (name) => import("./" + name);
const made = (name) => import("./" + name);
const tagged = (name) => import("./" + name);
const json = (name) => import("./" + name, { with: { type: "json" } });
function later(run, done) {
  if (run) {
    load("a").then(done);
    chained("b")?.then(done);
    new (made("c"))();
    tagged("d")`e`;
    json("f").then(done);
  }
  console.log("loaded");
}
later(Math.random() < 0, console.log);
```

## prints {"mode":"minify"}: code

```
const load=name=>import("./"+name);const chained=name=>import("./"+name);const made=name=>import("./"+name);const tagged=name=>import("./"+name);const json=name=>import("./"+name,{with:{type:"json"}});function later(run,done){if(run){load("a").then(done);chained("b")?.then(done);new(made("c"));tagged("d")`e`;json("f").then(done)}console.log("loaded")}later(Math.random()<0,console.log);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":true}: code

```
!function(run,done){if(run)import("./a").then(done),import("./b")?.then(done),new(import("./c")),import("./d")`e`,import("./f",{with:{type:"json"}}).then(done);console.log("loaded")}(Math.random()<0,console.log);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
!function(run,done){if(run)import("./a").then(done),import("./b")?.then(done),new(import("./c")),import("./d")`e`,import("./f",{with:{type:"json"}}).then(done);console.log("loaded")}(Math.random()<0,console.log);
```

## prints {"mode":"copy"}: code

```
const load = (name) => import("./" + name);
const chained = (name) => import("./" + name);
const made = (name) => import("./" + name);
const tagged = (name) => import("./" + name);
const json = (name) => import("./" + name, { with: { type: "json" } });
function later(run, done) {
	if (run) {
		load("a").then(done);
		chained("b")?.then(done);
		new (made("c"))();
		tagged("d")`e`;
		json("f").then(done);
	}
	console.log("loaded");
}
later(Math.random() < 0, console.log);

```
