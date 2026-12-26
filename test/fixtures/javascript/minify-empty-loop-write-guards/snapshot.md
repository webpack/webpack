## tokenizes: tokens

```
const[0,5] name[6,18] =[19,20] [[21,22] ][22,23] ;[23,24] function[25,33] name[34,39] ([39,40] name[40,45] ,[45,46] name[47,50] )[50,51] {[52,53] try[56,59] {[60,61] name[62,65] ([65,66] )[66,67] ;[67,68] }[69,70] catch[71,76] ([77,78] name[78,83] )[83,84] {[85,86] name[87,99] .[99,100] name[100,104] ([104,105] name[105,110] +/-[111,112] string[113,116|114,115]=":" +/-[117,118] name[119,124] .[124,125] name[125,129] )[129,130] ;[130,131] }[132,133] }[134,135] function[136,144] name[145,153] ([153,154] name[154,159] )[159,160] {[161,162] name[165,177] .[177,178] name[178,182] ([182,183] string[183,192|184,191]="before:" +/-[193,194] name[195,201] ([201,202] name[202,207] )[207,208] )[208,209] ;[209,210] throw[213,218] new[219,222] name[223,228] ([228,229] string[229,235|230,234]="stop" )[235,236] ;[236,237] }[238,239] name[240,246] .[246,247] name[247,261] ([261,262] name[262,270] ([270,271] string[271,284|272,283]="return this" )[284,285] ([285,286] )[286,287] ,[287,288] string[289,301|290,300]="writeGuard" ,[301,302] {[303,304] name[307,319] :[319,320] true[321,325] ,[325,326] name[329,332] ([332,333] name[333,338] )[338,339] {[340,341] name[342,354] .[354,355] name[355,359] ([359,360] string[360,366|361,365]="set:" +/-[367,368] name[369,374] )[374,375] ;[375,376] throw[377,382] new[383,386] name[387,392] ([392,393] string[393,399|394,398]="stop" )[399,400] ;[400,401] }[402,403] }[404,405] )[405,406] ;[406,407] name[408,413] ([413,414] string[414,422|415,421]="global" ,[422,423] function[424,432] ([433,434] )[434,435] {[436,437] while[438,443] ([444,445] name[445,455] =[456,457] num[458,459] )[459,460] ;[460,461] name[462,474] .[474,475] name[475,479] ([479,480] string[480,491|481,490]="unreached" )[491,492] ;[492,493] }[494,495] )[495,496] ;[496,497] name[498,503] ([503,504] string[504,509|505,508]="tdz" ,[509,510] function[511,519] ([520,521] )[521,522] {[523,524] while[525,530] ([531,532] name[532,539] =[540,541] num[542,543] )[543,544] ;[544,545] name[546,549] name[550,557] ;[557,558] }[559,560] )[560,561] ;[561,562] name[563,568] ([568,569] string[569,576|570,575]="const" ,[576,577] function[578,586] ([587,588] )[588,589] {[590,591] const[592,597] name[598,603] =[604,605] num[606,607] ;[607,608] while[609,614] ([615,616] name[616,621] =[622,623] num[624,625] )[625,626] ;[626,627] }[628,629] )[629,630] ;[630,631] name[632,637] ([637,638] string[638,646|639,645]="before" ,[646,647] function[648,656] ([657,658] )[658,659] {[660,661] var[662,665] name[666,671] ;[671,672] name[673,681] ([681,682] name[682,687] )[687,688] ;[688,689] while[690,695] ([696,697] name[697,702] =[703,704] num[705,706] )[706,707] ;[707,708] name[709,721] .[721,722] name[722,726] ([726,727] name[727,732] )[732,733] ;[733,734] }[735,736] )[736,737] ;[737,738] ([739,740] function[740,748] ([749,750] )[750,751] {[752,753] var[754,757] name[758,763] ;[763,764] while[765,770] ([771,772] name[772,777] =[778,779] num[780,781] )[781,782] {[783,784] break[785,790] ;[790,791] }[792,793] name[794,806] .[806,807] name[807,811] ([811,812] string[812,819|813,818]="body:" +/-[820,821] name[822,827] )[827,828] ;[828,829] }[830,831] )[831,832] ([832,833] )[833,834] ;[834,835] ([836,837] function[837,845] ([846,847] )[847,848] {[849,850] var[851,854] name[855,860] ;[860,861] while[862,867] ([868,869] name[869,874] =[875,876] num[877,878] )[878,879] ;[879,880] name[881,893] .[893,894] name[894,898] ([898,899] string[899,907|900,906]="false:" +/-[908,909] name[910,915] )[915,916] ;[916,917] }[918,919] )[919,920] ([920,921] )[921,922] ;[922,923] name[924,931] .[931,932] name[932,935] ([935,936] name[936,948] .[948,949] name[949,953] ([953,954] string[954,957|955,956]="," )[957,958] )[958,959] ;[959,960] end=961
```

## parses: tree

```
Program[0,961] sourceType="module"
  body[0]: VariableDeclaration[0,24] kind="const"
    declarations: VariableDeclarator[6,23]
      id: Identifier[6,18] name="observations"
      init: ArrayExpression[21,23]
  body[1]: FunctionDeclaration[25,135]
    id: Identifier[34,39] name="check"
    params[0]: Identifier[40,45] name="label"
    params[1]: Identifier[47,50] name="run"
    body: BlockStatement[52,135]
      body: TryStatement[56,133]
        block: BlockStatement[60,70]
          body: ExpressionStatement[62,68]
            expression: CallExpression[62,67]
              callee: Identifier[62,65] name="run"
        handler: CatchClause[71,133]
          param: Identifier[78,83] name="error"
          body: BlockStatement[85,133]
            body: ExpressionStatement[87,131]
              expression: CallExpression[87,130]
                callee: MemberExpression[87,104]
                  object: Identifier[87,99] name="observations"
                  property: Identifier[100,104] name="push"
                arguments: BinaryExpression[105,129] operator="+"
                  left: BinaryExpression[105,116] operator="+"
                    left: Identifier[105,110] name="label"
                    right: Literal[113,116] value=":" raw="\":\""
                  right: MemberExpression[119,129]
                    object: Identifier[119,124] name="error"
                    property: Identifier[125,129] name="name"
  body[2]: FunctionDeclaration[136,239]
    id: Identifier[145,153] name="sentinel"
    params: Identifier[154,159] name="value"
    body: BlockStatement[161,239]
      body[0]: ExpressionStatement[165,210]
        expression: CallExpression[165,209]
          callee: MemberExpression[165,182]
            object: Identifier[165,177] name="observations"
            property: Identifier[178,182] name="push"
          arguments: BinaryExpression[183,208] operator="+"
            left: Literal[183,192] value="before:" raw="\"before:\""
            right: CallExpression[195,208]
              callee: Identifier[195,201] name="String"
              arguments: Identifier[202,207] name="value"
      body[1]: ThrowStatement[213,237]
        argument: NewExpression[219,236]
          callee: Identifier[223,228] name="Error"
          arguments: Literal[229,235] value="stop" raw="\"stop\""
  body[3]: ExpressionStatement[240,407]
    expression: CallExpression[240,406]
      callee: MemberExpression[240,261]
        object: Identifier[240,246] name="Object"
        property: Identifier[247,261] name="defineProperty"
      arguments[0]: CallExpression[262,287]
        callee: CallExpression[262,285]
          callee: Identifier[262,270] name="Function"
          arguments: Literal[271,284] value="return this" raw="\"return this\""
      arguments[1]: Literal[289,301] value="writeGuard" raw="\"writeGuard\""
      arguments[2]: ObjectExpression[303,405]
        properties[0]: Property[307,325] kind="init"
          key: Identifier[307,319] name="configurable"
          value: Literal[321,325] value=true raw="true"
        properties[1]: Property[329,403] method kind="init"
          key: Identifier[329,332] name="set"
          value: FunctionExpression[332,403]
            params: Identifier[333,338] name="value"
            body: BlockStatement[340,403]
              body[0]: ExpressionStatement[342,376]
                expression: CallExpression[342,375]
                  callee: MemberExpression[342,359]
                    object: Identifier[342,354] name="observations"
                    property: Identifier[355,359] name="push"
                  arguments: BinaryExpression[360,374] operator="+"
                    left: Literal[360,366] value="set:" raw="\"set:\""
                    right: Identifier[369,374] name="value"
              body[1]: ThrowStatement[377,401]
                argument: NewExpression[383,400]
                  callee: Identifier[387,392] name="Error"
                  arguments: Literal[393,399] value="stop" raw="\"stop\""
  body[4]: ExpressionStatement[408,497]
    expression: CallExpression[408,496]
      callee: Identifier[408,413] name="check"
      arguments[0]: Literal[414,422] value="global" raw="\"global\""
      arguments[1]: FunctionExpression[424,495]
        body: BlockStatement[436,495]
          body[0]: WhileStatement[438,461]
            test: AssignmentExpression[445,459] operator="="
              left: Identifier[445,455] name="writeGuard"
              right: Literal[458,459] value=2 raw="2"
            body: EmptyStatement[460,461]
          body[1]: ExpressionStatement[462,493]
            expression: CallExpression[462,492]
              callee: MemberExpression[462,479]
                object: Identifier[462,474] name="observations"
                property: Identifier[475,479] name="push"
              arguments: Literal[480,491] value="unreached" raw="\"unreached\""
  body[5]: ExpressionStatement[498,562]
    expression: CallExpression[498,561]
      callee: Identifier[498,503] name="check"
      arguments[0]: Literal[504,509] value="tdz" raw="\"tdz\""
      arguments[1]: FunctionExpression[511,560]
        body: BlockStatement[523,560]
          body[0]: WhileStatement[525,545]
            test: AssignmentExpression[532,543] operator="="
              left: Identifier[532,539] name="lexical"
              right: Literal[542,543] value=2 raw="2"
            body: EmptyStatement[544,545]
          body[1]: VariableDeclaration[546,558] kind="let"
            declarations: VariableDeclarator[550,557]
              id: Identifier[550,557] name="lexical"
  body[6]: ExpressionStatement[563,631]
    expression: CallExpression[563,630]
      callee: Identifier[563,568] name="check"
      arguments[0]: Literal[569,576] value="const" raw="\"const\""
      arguments[1]: FunctionExpression[578,629]
        body: BlockStatement[590,629]
          body[0]: VariableDeclaration[592,608] kind="const"
            declarations: VariableDeclarator[598,607]
              id: Identifier[598,603] name="fixed"
              init: Literal[606,607] value=0 raw="0"
          body[1]: WhileStatement[609,627]
            test: AssignmentExpression[616,625] operator="="
              left: Identifier[616,621] name="fixed"
              right: Literal[624,625] value=2 raw="2"
            body: EmptyStatement[626,627]
  body[7]: ExpressionStatement[632,738]
    expression: CallExpression[632,737]
      callee: Identifier[632,637] name="check"
      arguments[0]: Literal[638,646] value="before" raw="\"before\""
      arguments[1]: FunctionExpression[648,736]
        body: BlockStatement[660,736]
          body[0]: VariableDeclaration[662,672] kind="var"
            declarations: VariableDeclarator[666,671]
              id: Identifier[666,671] name="value"
          body[1]: ExpressionStatement[673,689]
            expression: CallExpression[673,688]
              callee: Identifier[673,681] name="sentinel"
              arguments: Identifier[682,687] name="value"
          body[2]: WhileStatement[690,708]
            test: AssignmentExpression[697,706] operator="="
              left: Identifier[697,702] name="value"
              right: Literal[705,706] value=2 raw="2"
            body: EmptyStatement[707,708]
          body[3]: ExpressionStatement[709,734]
            expression: CallExpression[709,733]
              callee: MemberExpression[709,726]
                object: Identifier[709,721] name="observations"
                property: Identifier[722,726] name="push"
              arguments: Identifier[727,732] name="value"
  body[8]: ExpressionStatement[739,835]
    expression: CallExpression[739,834]
      callee: FunctionExpression[740,831]
        body: BlockStatement[752,831]
          body[0]: VariableDeclaration[754,764] kind="var"
            declarations: VariableDeclarator[758,763]
              id: Identifier[758,763] name="value"
          body[1]: WhileStatement[765,793]
            test: AssignmentExpression[772,781] operator="="
              left: Identifier[772,777] name="value"
              right: Literal[780,781] value=2 raw="2"
            body: BlockStatement[783,793]
              body: BreakStatement[785,791]
          body[2]: ExpressionStatement[794,829]
            expression: CallExpression[794,828]
              callee: MemberExpression[794,811]
                object: Identifier[794,806] name="observations"
                property: Identifier[807,811] name="push"
              arguments: BinaryExpression[812,827] operator="+"
                left: Literal[812,819] value="body:" raw="\"body:\""
                right: Identifier[822,827] name="value"
  body[9]: ExpressionStatement[836,923]
    expression: CallExpression[836,922]
      callee: FunctionExpression[837,919]
        body: BlockStatement[849,919]
          body[0]: VariableDeclaration[851,861] kind="var"
            declarations: VariableDeclarator[855,860]
              id: Identifier[855,860] name="value"
          body[1]: WhileStatement[862,880]
            test: AssignmentExpression[869,878] operator="="
              left: Identifier[869,874] name="value"
              right: Literal[877,878] value=0 raw="0"
            body: EmptyStatement[879,880]
          body[2]: ExpressionStatement[881,917]
            expression: CallExpression[881,916]
              callee: MemberExpression[881,898]
                object: Identifier[881,893] name="observations"
                property: Identifier[894,898] name="push"
              arguments: BinaryExpression[899,915] operator="+"
                left: Literal[899,907] value="false:" raw="\"false:\""
                right: Identifier[910,915] name="value"
  body[10]: ExpressionStatement[924,960]
    expression: CallExpression[924,959]
      callee: MemberExpression[924,935]
        object: Identifier[924,931] name="console"
        property: Identifier[932,935] name="log"
      arguments: CallExpression[936,958]
        callee: MemberExpression[936,953]
          object: Identifier[936,948] name="observations"
          property: Identifier[949,953] name="join"
        arguments: Literal[954,957] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
const observations = [];
function check(label, run) {
  try {
    run();
  } catch (error) {
    observations.push(label + ":" + error.name);
  }
}
function sentinel(value) {
  observations.push("before:" + String(value));
  throw new Error("stop");
}
Object.defineProperty(
  Function("return this")(),
  "writeGuard",
  {
    configurable: true,
    set(value) {
      observations.push("set:" + value);
      throw new Error("stop");
    },
  }
);
check("global", function () {
  while (writeGuard = 2) ;
  observations.push("unreached");
});
check("tdz", function () {
  while (lexical = 2) ;
  let lexical;
});
check("const", function () {
  const fixed = 0;
  while (fixed = 2) ;
});
check("before", function () {
  var value;
  sentinel(value);
  while (value = 2) ;
  observations.push(value);
});
(
  function () {
    var value;
    while (value = 2) {
      break;
    }
    observations.push("body:" + value);
  }
)();
(
  function () {
    var value;
    while (value = 0) ;
    observations.push("false:" + value);
  }
)();
console.log(observations.join(","));
```

## prints {"mode":"minify"}: code

```
const observations=[];function check(label,run){try{run()}catch(error){observations.push(label+":"+error.name)}}function sentinel(value){observations.push("before:"+String(value));throw new Error("stop")}Object.defineProperty(Function("return this")(),"writeGuard",{configurable:true,set(value){observations.push("set:"+value);throw new Error("stop")}});check("global",function(){while(writeGuard=2);observations.push("unreached")});check("tdz",function(){while(lexical=2);let lexical});check("const",function(){const fixed=0;while(fixed=2);});check("before",function(){var value;sentinel(value);while(value=2);observations.push(value)});(function(){var value;while(value=2){break}observations.push("body:"+value)})();(function(){var value;while(value=0);observations.push("false:"+value)})();console.log(observations.join(","));
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"reduce_funcs":true,"reduce_vars":true,"sequences":true,"side_effects":true,"unused":true},"mangle":false,"module":false}: code

```
const observations=[];function check(label,run){try{run()}catch(error){observations.push(label+":"+error.name)}}function sentinel(value){observations.push("before:"+String(value));throw Error("stop")}Object.defineProperty(Function("return this")(),"writeGuard",{configurable:!0,set(value){observations.push("set:"+value);throw Error("stop")}}),check("global",function(){while(writeGuard=2);observations.push("unreached")}),check("tdz",function(){while(lexical=2);let lexical}),check("const",function(){const fixed=0;while(fixed=2);}),check("before",function(){var value;sentinel(value);while(value=2);observations.push(value)}),function(){var value;value=2,observations.push("body:"+value)}(),function(){var value;value=0,observations.push("false:"+value)}(),console.log(observations.join(","));
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"reduce_funcs":true,"reduce_vars":true,"sequences":true,"side_effects":true,"unused":true},"mangle":true,"module":false}: code

```
const observations=[];function check(e,o){try{o()}catch(o){observations.push(e+":"+o.name)}}function sentinel(e){observations.push("before:"+String(e));throw Error("stop")}Object.defineProperty(Function("return this")(),"writeGuard",{configurable:!0,set(e){observations.push("set:"+e);throw Error("stop")}}),check("global",function(){while(writeGuard=2);observations.push("unreached")}),check("tdz",function(){while(e=2);let e}),check("const",function(){const e=0;while(e=2);}),check("before",function(){var e;sentinel(e);while(e=2);observations.push(e)}),function(){var e;e=2,observations.push("body:"+e)}(),function(){var e;e=0,observations.push("false:"+e)}(),console.log(observations.join(","));
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":false,"reduce_funcs":true,"reduce_vars":true,"sequences":true,"side_effects":true,"unused":true},"mangle":false,"module":false}: code

```
const observations=[];function check(label,run){try{run()}catch(error){observations.push(label+":"+error.name)}}function sentinel(value){observations.push("before:"+String(value));throw Error("stop")}Object.defineProperty(Function("return this")(),"writeGuard",{configurable:!0,set(value){observations.push("set:"+value);throw Error("stop")}}),check("global",function(){while(writeGuard=2);observations.push("unreached")}),check("tdz",function(){while(lexical=2);let lexical}),check("const",function(){const fixed=0;while(fixed=2);}),check("before",function(){var value;sentinel(value);while(value=2);observations.push(value)}),function(){var value;value=2,observations.push("body:"+value)}(),function(){var value;value=0,observations.push("false:"+value)}(),console.log(observations.join(","));
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"reduce_funcs":true,"reduce_vars":false,"sequences":true,"side_effects":true,"unused":true},"mangle":false,"module":false}: code

```
const observations=[];function check(label,run){try{run()}catch(error){observations.push(label+":"+error.name)}}function sentinel(value){observations.push("before:"+String(value));throw Error("stop")}Object.defineProperty(Function("return this")(),"writeGuard",{configurable:!0,set(value){observations.push("set:"+value);throw Error("stop")}}),check("global",function(){while(writeGuard=2);observations.push("unreached")}),check("tdz",function(){while(lexical=2);let lexical}),check("const",function(){const fixed=0;while(fixed=2);}),check("before",function(){var value;sentinel(value);while(value=2);observations.push(value)}),function(){var value;value=2,observations.push("body:"+value)}(),function(){var value;value=0,observations.push("false:"+value)}(),console.log(observations.join(","));
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"reduce_funcs":true,"reduce_vars":true,"sequences":true,"side_effects":true,"unused":false},"mangle":false,"module":false}: code

```
const observations=[];function check(label,run){try{run()}catch(error){observations.push(label+":"+error.name)}}function sentinel(value){observations.push("before:"+String(value));throw Error("stop")}Object.defineProperty(Function("return this")(),"writeGuard",{configurable:!0,set(value){observations.push("set:"+value);throw Error("stop")}}),check("global",function(){while(writeGuard=2);observations.push("unreached")}),check("tdz",function(){while(lexical=2);let lexical}),check("const",function(){const fixed=0;while(fixed=2);}),check("before",function(){var value;sentinel(value);while(value=2);observations.push(value)}),function(){var value;value=2,observations.push("body:"+value)}(),function(){var value;value=0,observations.push("false:"+value)}(),console.log(observations.join(","));
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":false,"reduce_funcs":true,"reduce_vars":true,"sequences":true,"side_effects":true,"unused":true},"mangle":true,"module":false}: code

```
const observations=[];function check(e,o){try{o()}catch(o){observations.push(e+":"+o.name)}}function sentinel(e){observations.push("before:"+String(e));throw Error("stop")}Object.defineProperty(Function("return this")(),"writeGuard",{configurable:!0,set(e){observations.push("set:"+e);throw Error("stop")}}),check("global",function(){while(writeGuard=2);observations.push("unreached")}),check("tdz",function(){while(e=2);let e}),check("const",function(){const e=0;while(e=2);}),check("before",function(){var e;sentinel(e);while(e=2);observations.push(e)}),function(){var e;e=2,observations.push("body:"+e)}(),function(){var e;e=0,observations.push("false:"+e)}(),console.log(observations.join(","));
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"reduce_funcs":true,"reduce_vars":false,"sequences":true,"side_effects":true,"unused":true},"mangle":true,"module":false}: code

```
const observations=[];function check(e,o){try{o()}catch(o){observations.push(e+":"+o.name)}}function sentinel(e){observations.push("before:"+String(e));throw Error("stop")}Object.defineProperty(Function("return this")(),"writeGuard",{configurable:!0,set(e){observations.push("set:"+e);throw Error("stop")}}),check("global",function(){while(writeGuard=2);observations.push("unreached")}),check("tdz",function(){while(e=2);let e}),check("const",function(){const e=0;while(e=2);}),check("before",function(){var e;sentinel(e);while(e=2);observations.push(e)}),function(){var e;e=2,observations.push("body:"+e)}(),function(){var e;e=0,observations.push("false:"+e)}(),console.log(observations.join(","));
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"reduce_funcs":true,"reduce_vars":true,"sequences":true,"side_effects":true,"unused":false},"mangle":true,"module":false}: code

```
const observations=[];function check(e,o){try{o()}catch(o){observations.push(e+":"+o.name)}}function sentinel(e){observations.push("before:"+String(e));throw Error("stop")}Object.defineProperty(Function("return this")(),"writeGuard",{configurable:!0,set(e){observations.push("set:"+e);throw Error("stop")}}),check("global",function(){while(writeGuard=2);observations.push("unreached")}),check("tdz",function(){while(e=2);let e}),check("const",function(){const e=0;while(e=2);}),check("before",function(){var e;sentinel(e);while(e=2);observations.push(e)}),function(){var e;e=2,observations.push("body:"+e)}(),function(){var e;e=0,observations.push("false:"+e)}(),console.log(observations.join(","));
```

## prints {"mode":"copy"}: code

```
const observations = [];
function check(label, run) {
  try { run(); } catch (error) { observations.push(label + ":" + error.name); }
}
function sentinel(value) {
  observations.push("before:" + String(value));
  throw new Error("stop");
}
Object.defineProperty(Function("return this")(), "writeGuard", {
  configurable: true,
  set(value) { observations.push("set:" + value); throw new Error("stop"); }
});
check("global", function () { while (writeGuard = 2); observations.push("unreached"); });
check("tdz", function () { while (lexical = 2); let lexical; });
check("const", function () { const fixed = 0; while (fixed = 2); });
check("before", function () { var value; sentinel(value); while (value = 2); observations.push(value); });
(function () { var value; while (value = 2) { break; } observations.push("body:" + value); })();
(function () { var value; while (value = 0); observations.push("false:" + value); })();
console.log(observations.join(","));

```
