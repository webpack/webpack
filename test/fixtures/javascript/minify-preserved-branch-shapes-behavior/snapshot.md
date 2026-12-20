## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,22] )[22,23] {[24,25] var[27,30] name[31,32] =[33,34] num[35,36] ;[36,37] var[39,42] name[43,49] =[50,51] [[52,53] ][53,54] ;[54,55] if[57,59] ([60,61] name[61,68] )[68,69] do[72,74] do[78,80] name[81,87] .[87,88] name[88,92] ([92,93] name[93,94] )[94,95] ;[95,96] while[100,105] ([106,107] ++/--[107,109] name[109,110] )[110,111] ;[111,112] while[115,120] ([121,122] name[122,123] )[123,124] ;[124,125] else[127,131] name[132,138] .[138,139] name[139,143] ([143,144] string[144,150|145,149]="else" )[150,151] ;[151,152] return[154,160] name[161,167] .[167,168] name[168,172] ([172,173] string[173,176|174,175]="," )[176,177] ;[177,178] }[179,180] name[181,188] .[188,189] name[189,192] ([192,193] name[193,198] ([198,199] true[199,203] )[203,204] ,[204,205] name[206,211] ([211,212] false[212,217] )[217,218] )[218,219] ;[219,220] name[221,224] name[225,231] =[232,233] [[234,235] ][235,236] ;[236,237] name[238,241] name[242,246] =[247,248] false[249,254] ;[254,255] name[256,266] .[266,267] name[267,268] =[269,270] true[271,275] ;[275,276] name[277,287] .[287,288] name[288,289] =[290,291] function[292,300] ([301,302] )[302,303] {[304,305] name[307,313] .[313,314] name[314,318] ([318,319] string[319,322|320,321]="g" )[322,323] ;[323,324] if[326,328] ([329,330] name[330,334] )[334,335] throw[336,341] string[342,350|343,349]="failed" ;[350,351] return[353,359] string[360,367|361,366]="value" ;[367,368] }[369,370] ;[370,371] name[372,382] .[382,383] name[383,384] =[385,386] function[387,395] ([396,397] )[397,398] {[399,400] name[402,408] .[408,409] name[409,413] ([413,414] string[414,417|415,416]="i" )[417,418] ;[418,419] return[421,427] string[428,434|429,433]="else" ;[434,435] }[436,437] ;[437,438] name[439,445] .[445,446] name[446,460] ([460,461] name[461,471] ,[471,472] string[473,476|474,475]="d" ,[476,477] {[478,479] name[480,483] ([483,484] )[484,485] {[486,487] name[488,494] .[494,495] name[495,499] ([499,500] string[500,503|501,502]="d" )[503,504] ;[504,505] return[506,512] num[513,514] ;[514,515] }[516,517] }[518,519] )[519,520] ;[520,521] function[522,530] name[531,532] ([532,533] )[533,534] {[535,536] if[538,540] ([541,542] name[542,543] )[543,544] try[545,548] {[549,550] return[551,557] name[558,559] ([559,560] )[560,561] ;[561,562] }[563,564] catch[565,570] {[571,572] name[573,574] ;[574,575] }[576,577] finally[578,585] {[586,587] name[588,589] ;[589,590] }[591,592] else[594,598] throw[599,604] name[605,606] ([606,607] )[607,608] ;[608,609] }[610,611] name[612,619] .[619,620] name[620,623] ([623,624] name[624,625] ([625,626] )[626,627] ,[627,628] name[629,635] .[635,636] name[636,640] ([640,641] string[641,644|642,643]="," )[644,645] )[645,646] ;[646,647] name[648,654] =[655,656] [[657,658] ][658,659] ;[659,660] name[661,665] =[666,667] true[668,672] ;[672,673] name[674,681] .[681,682] name[682,685] ([685,686] name[686,687] ([687,688] )[688,689] ,[689,690] name[691,697] .[697,698] name[698,702] ([702,703] string[703,706|704,705]="," )[706,707] )[707,708] ;[708,709] name[710,716] =[717,718] [[719,720] ][720,721] ;[721,722] name[723,733] .[733,734] name[734,735] =[736,737] false[738,743] ;[743,744] try[745,748] {[749,750] name[751,752] ([752,753] )[753,754] ;[754,755] }[756,757] catch[758,763] ([764,765] name[765,770] )[770,771] {[772,773] name[774,781] .[781,782] name[782,785] ([785,786] name[786,791] ,[791,792] name[793,799] .[799,800] name[800,804] ([804,805] string[805,808|806,807]="," )[808,809] )[809,810] ;[810,811] }[812,813] end=814
```

## parses: tree

```
Program[0,814] sourceType="module"
  body[0]: FunctionDeclaration[0,180]
    id: Identifier[9,14] name="loops"
    params: Identifier[15,22] name="enabled"
    body: BlockStatement[24,180]
      body[0]: VariableDeclaration[27,37] kind="var"
        declarations: VariableDeclarator[31,36]
          id: Identifier[31,32] name="x"
          init: Literal[35,36] value=3 raw="3"
      body[1]: VariableDeclaration[39,55] kind="var"
        declarations: VariableDeclarator[43,54]
          id: Identifier[43,49] name="values"
          init: ArrayExpression[52,54]
      body[2]: IfStatement[57,152]
        test: Identifier[61,68] name="enabled"
        consequent: DoWhileStatement[72,125]
          body: DoWhileStatement[78,112]
            body: ExpressionStatement[81,96]
              expression: CallExpression[81,95]
                callee: MemberExpression[81,92]
                  object: Identifier[81,87] name="values"
                  property: Identifier[88,92] name="push"
                arguments: Identifier[93,94] name="x"
            test: UpdateExpression[107,110] prefix operator="--"
              argument: Identifier[109,110] name="x"
          test: Identifier[122,123] name="x"
        alternate: ExpressionStatement[132,152]
          expression: CallExpression[132,151]
            callee: MemberExpression[132,143]
              object: Identifier[132,138] name="values"
              property: Identifier[139,143] name="push"
            arguments: Literal[144,150] value="else" raw="\"else\""
      body[3]: ReturnStatement[154,178]
        argument: CallExpression[161,177]
          callee: MemberExpression[161,172]
            object: Identifier[161,167] name="values"
            property: Identifier[168,172] name="join"
          arguments: Literal[173,176] value="," raw="\",\""
  body[1]: ExpressionStatement[181,220]
    expression: CallExpression[181,219]
      callee: MemberExpression[181,192]
        object: Identifier[181,188] name="console"
        property: Identifier[189,192] name="log"
      arguments[0]: CallExpression[193,204]
        callee: Identifier[193,198] name="loops"
        arguments: Literal[199,203] value=true raw="true"
      arguments[1]: CallExpression[206,218]
        callee: Identifier[206,211] name="loops"
        arguments: Literal[212,217] value=false raw="false"
  body[2]: VariableDeclaration[221,237] kind="let"
    declarations: VariableDeclarator[225,236]
      id: Identifier[225,231] name="events"
      init: ArrayExpression[234,236]
  body[3]: VariableDeclaration[238,255] kind="let"
    declarations: VariableDeclarator[242,254]
      id: Identifier[242,246] name="fail"
      init: Literal[249,254] value=false raw="false"
  body[4]: ExpressionStatement[256,276]
    expression: AssignmentExpression[256,275] operator="="
      left: MemberExpression[256,268]
        object: Identifier[256,266] name="globalThis"
        property: Identifier[267,268] name="a"
      right: Literal[271,275] value=true raw="true"
  body[5]: ExpressionStatement[277,371]
    expression: AssignmentExpression[277,370] operator="="
      left: MemberExpression[277,289]
        object: Identifier[277,287] name="globalThis"
        property: Identifier[288,289] name="g"
      right: FunctionExpression[292,370]
        body: BlockStatement[304,370]
          body[0]: ExpressionStatement[307,324]
            expression: CallExpression[307,323]
              callee: MemberExpression[307,318]
                object: Identifier[307,313] name="events"
                property: Identifier[314,318] name="push"
              arguments: Literal[319,322] value="g" raw="\"g\""
          body[1]: IfStatement[326,351]
            test: Identifier[330,334] name="fail"
            consequent: ThrowStatement[336,351]
              argument: Literal[342,350] value="failed" raw="\"failed\""
          body[2]: ReturnStatement[353,368]
            argument: Literal[360,367] value="value" raw="\"value\""
  body[6]: ExpressionStatement[372,438]
    expression: AssignmentExpression[372,437] operator="="
      left: MemberExpression[372,384]
        object: Identifier[372,382] name="globalThis"
        property: Identifier[383,384] name="i"
      right: FunctionExpression[387,437]
        body: BlockStatement[399,437]
          body[0]: ExpressionStatement[402,419]
            expression: CallExpression[402,418]
              callee: MemberExpression[402,413]
                object: Identifier[402,408] name="events"
                property: Identifier[409,413] name="push"
              arguments: Literal[414,417] value="i" raw="\"i\""
          body[1]: ReturnStatement[421,435]
            argument: Literal[428,434] value="else" raw="\"else\""
  body[7]: ExpressionStatement[439,521]
    expression: CallExpression[439,520]
      callee: MemberExpression[439,460]
        object: Identifier[439,445] name="Object"
        property: Identifier[446,460] name="defineProperty"
      arguments[0]: Identifier[461,471] name="globalThis"
      arguments[1]: Literal[473,476] value="d" raw="\"d\""
      arguments[2]: ObjectExpression[478,519]
        properties: Property[480,517] method kind="init"
          key: Identifier[480,483] name="get"
          value: FunctionExpression[483,517]
            body: BlockStatement[486,517]
              body[0]: ExpressionStatement[488,505]
                expression: CallExpression[488,504]
                  callee: MemberExpression[488,499]
                    object: Identifier[488,494] name="events"
                    property: Identifier[495,499] name="push"
                  arguments: Literal[500,503] value="d" raw="\"d\""
              body[1]: ReturnStatement[506,515]
                argument: Literal[513,514] value=1 raw="1"
  body[8]: FunctionDeclaration[522,611]
    id: Identifier[531,532] name="f"
    body: BlockStatement[535,611]
      body: IfStatement[538,609]
        test: Identifier[542,543] name="a"
        consequent: TryStatement[545,592]
          block: BlockStatement[549,564]
            body: ReturnStatement[551,562]
              argument: CallExpression[558,561]
                callee: Identifier[558,559] name="g"
          handler: CatchClause[565,577]
            body: BlockStatement[571,577]
              body: ExpressionStatement[573,575]
                expression: Identifier[573,574] name="d"
          finalizer: BlockStatement[586,592]
            body: ExpressionStatement[588,590]
              expression: Identifier[588,589] name="d"
        alternate: ThrowStatement[599,609]
          argument: CallExpression[605,608]
            callee: Identifier[605,606] name="i"
  body[9]: ExpressionStatement[612,647]
    expression: CallExpression[612,646]
      callee: MemberExpression[612,623]
        object: Identifier[612,619] name="console"
        property: Identifier[620,623] name="log"
      arguments[0]: CallExpression[624,627]
        callee: Identifier[624,625] name="f"
      arguments[1]: CallExpression[629,645]
        callee: MemberExpression[629,640]
          object: Identifier[629,635] name="events"
          property: Identifier[636,640] name="join"
        arguments: Literal[641,644] value="," raw="\",\""
  body[10]: ExpressionStatement[648,660]
    expression: AssignmentExpression[648,659] operator="="
      left: Identifier[648,654] name="events"
      right: ArrayExpression[657,659]
  body[11]: ExpressionStatement[661,673]
    expression: AssignmentExpression[661,672] operator="="
      left: Identifier[661,665] name="fail"
      right: Literal[668,672] value=true raw="true"
  body[12]: ExpressionStatement[674,709]
    expression: CallExpression[674,708]
      callee: MemberExpression[674,685]
        object: Identifier[674,681] name="console"
        property: Identifier[682,685] name="log"
      arguments[0]: CallExpression[686,689]
        callee: Identifier[686,687] name="f"
      arguments[1]: CallExpression[691,707]
        callee: MemberExpression[691,702]
          object: Identifier[691,697] name="events"
          property: Identifier[698,702] name="join"
        arguments: Literal[703,706] value="," raw="\",\""
  body[13]: ExpressionStatement[710,722]
    expression: AssignmentExpression[710,721] operator="="
      left: Identifier[710,716] name="events"
      right: ArrayExpression[719,721]
  body[14]: ExpressionStatement[723,744]
    expression: AssignmentExpression[723,743] operator="="
      left: MemberExpression[723,735]
        object: Identifier[723,733] name="globalThis"
        property: Identifier[734,735] name="a"
      right: Literal[738,743] value=false raw="false"
  body[15]: TryStatement[745,813]
    block: BlockStatement[749,757]
      body: ExpressionStatement[751,755]
        expression: CallExpression[751,754]
          callee: Identifier[751,752] name="f"
    handler: CatchClause[758,813]
      param: Identifier[765,770] name="error"
      body: BlockStatement[772,813]
        body: ExpressionStatement[774,811]
          expression: CallExpression[774,810]
            callee: MemberExpression[774,785]
              object: Identifier[774,781] name="console"
              property: Identifier[782,785] name="log"
            arguments[0]: Identifier[786,791] name="error"
            arguments[1]: CallExpression[793,809]
              callee: MemberExpression[793,804]
                object: Identifier[793,799] name="events"
                property: Identifier[800,804] name="join"
              arguments: Literal[805,808] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
function loops(enabled) {
  var x = 3;
  var values = [];
  if (enabled) do {
    do {
      values.push(x);
    } while (--x);
  } while (x); else values.push("else");
  return values.join(",");
}
console.log(loops(true), loops(false));
let events = [];
let fail = false;
globalThis.a = true;
globalThis.g = function () {
  events.push("g");
  if (fail) throw "failed";
  return "value";
};
globalThis.i = function () {
  events.push("i");
  return "else";
};
Object.defineProperty(
  globalThis,
  "d",
  {
    get() {
      events.push("d");
      return 1;
    },
  }
);
function f() {
  if (a) try {
    return g();
  } catch {
    d;
  } finally {
    d;
  } else throw i();
}
console.log(f(), events.join(","));
events = [];
fail = true;
console.log(f(), events.join(","));
events = [];
globalThis.a = false;
try {
  f();
} catch (error) {
  console.log(error, events.join(","));
}
```

## prints {"mode":"minify"}: code

```
function loops(enabled){var x=3;var values=[];if(enabled)do{do{values.push(x)}while(--x)}while(x);else values.push("else");return values.join(",")}console.log(loops(true),loops(false));let events=[];let fail=false;globalThis.a=true;globalThis.g=function(){events.push("g");if(fail)throw"failed";return"value"};globalThis.i=function(){events.push("i");return"else"};Object.defineProperty(globalThis,"d",{get(){events.push("d");return 1}});function f(){if(a)try{return g()}catch{d}finally{d}else throw i()}console.log(f(),events.join(","));events=[];fail=true;console.log(f(),events.join(","));events=[];globalThis.a=false;try{f()}catch(error){console.log(error,events.join(","))}
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"ecma":2020}: code

```
function loops(enabled){var x=3,values=[];if(enabled){do{do{values.push(x)}while(--x)}while(x)}else values.push(`else`);return values.join(`,`)}console.log(loops(!0),loops(!1));let events=[],fail=!1;globalThis.a=!0,globalThis.g=function(){events.push(`g`);if(fail)throw`failed`;return`value`},globalThis.i=function(){events.push(`i`);return`else`},Object.defineProperty(globalThis,"d",{get:()=>(events.push(`d`),1)});function f(){if(a)try{return g()}catch{d}finally{d}else throw i()}console.log(f(),events.join(`,`)),events=[],fail=!0,console.log(f(),events.join(`,`)),events=[],globalThis.a=!1;try{f()}catch(error){console.log(error,events.join(`,`))}
```

## prints {"mode":"copy"}: code

```
function loops(enabled) {
	var x = 3;
	var values = [];
	if (enabled)
		do
			do values.push(x);
			while (--x);
		while (x);
	else values.push("else");
	return values.join(",");
}
console.log(loops(true), loops(false));
let events = [];
let fail = false;
globalThis.a = true;
globalThis.g = function () {
	events.push("g");
	if (fail) throw "failed";
	return "value";
};
globalThis.i = function () {
	events.push("i");
	return "else";
};
Object.defineProperty(globalThis, "d", { get() { events.push("d"); return 1; } });
function f() {
	if (a) try { return g(); } catch { d; } finally { d; }
	else throw i();
}
console.log(f(), events.join(","));
events = [];
fail = true;
console.log(f(), events.join(","));
events = [];
globalThis.a = false;
try { f(); } catch (error) { console.log(error, events.join(",")); }

```
