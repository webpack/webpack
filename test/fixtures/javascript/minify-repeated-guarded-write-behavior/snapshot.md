## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] name[12,20] ([20,21] string[21,34|22,33]="return this" )[34,35] ([35,36] )[36,37] ;[37,38] var[39,42] name[43,48] =[49,50] [[51,52] ][52,53] ;[53,54] var[55,58] name[59,64] =[65,66] true[67,71] ;[71,72] var[73,76] name[77,83] =[84,85] true[86,90] ;[90,91] var[92,95] name[96,100] =[101,102] false[103,108] ;[108,109] name[110,116] .[116,117] name[117,131] ([131,132] name[132,137] ,[137,138] string[139,142|140,141]="x" ,[142,143] {[144,145] name[146,158] :[158,159] true[160,164] ,[164,165] name[166,169] :[169,170] function[171,179] ([180,181] )[181,182] {[183,184] name[185,190] .[190,191] name[191,195] ([195,196] string[196,199|197,198]="x" )[199,200] ;[200,201] return[202,208] name[209,214] ;[214,215] }[216,217] }[218,219] )[219,220] ;[220,221] name[222,228] .[228,229] name[229,243] ([243,244] name[244,249] ,[249,250] string[251,254|252,253]="y" ,[254,255] {[256,257] name[262,274] :[274,275] true[276,280] ,[280,281] name[286,289] :[289,290] function[291,299] ([300,301] )[301,302] {[303,304] name[305,310] .[310,311] name[311,315] ([315,316] string[316,319|317,318]="y" )[319,320] ;[320,321] return[322,328] name[329,335] ;[335,336] }[337,338] ,[338,339] name[344,347] :[347,348] function[349,357] ([358,359] name[359,364] )[364,365] {[366,367] name[368,373] .[373,374] name[374,378] ([378,379] string[379,385|380,384]="set:" +/-[386,387] name[388,393] )[393,394] ;[394,395] if[396,398] ([399,400] name[400,404] )[404,405] throw[406,411] new[412,415] name[416,421] ([421,422] string[422,427|423,426]="set" )[427,428] ;[428,429] }[430,431] }[432,433] )[433,434] ;[434,435] function[436,444] name[445,446] ([446,447] )[447,448] {[449,450] if[451,453] ([454,455] name[455,456] )[456,457] name[458,459] =[460,461] num[462,463] ;[463,464] if[465,467] ([468,469] name[469,470] )[470,471] name[472,473] =[474,475] num[476,477] ;[477,478] }[479,480] name[481,482] ([482,483] )[483,484] ;[484,485] name[486,491] =[492,493] false[494,499] ;[499,500] name[501,502] ([502,503] )[503,504] ;[504,505] name[506,512] =[513,514] false[515,520] ;[520,521] name[522,523] ([523,524] )[524,525] ;[525,526] name[527,532] =[533,534] true[535,539] ;[539,540] name[541,545] =[546,547] true[548,552] ;[552,553] try[554,557] {[558,559] name[560,561] ([561,562] )[562,563] ;[563,564] }[565,566] catch[567,572] ([573,574] name[574,579] )[579,580] {[581,582] name[583,588] .[588,589] name[589,593] ([593,594] name[594,599] .[599,600] name[600,607] )[607,608] ;[608,609] }[610,611] name[612,619] .[619,620] name[620,623] ([623,624] name[624,629] .[629,630] name[630,634] ([634,635] string[635,638|636,637]="," )[638,639] )[639,640] ;[640,641] delete[642,648] name[649,654] .[654,655] name[655,656] ;[656,657] delete[658,664] name[665,670] .[670,671] name[671,672] ;[672,673] end=674
```

## parses: tree

```
Program[0,674] sourceType="module"
  body[0]: VariableDeclaration[0,38] kind="var"
    declarations: VariableDeclarator[4,37]
      id: Identifier[4,9] name="realm"
      init: CallExpression[12,37]
        callee: CallExpression[12,35]
          callee: Identifier[12,20] name="Function"
          arguments: Literal[21,34] value="return this" raw="\"return this\""
  body[1]: VariableDeclaration[39,54] kind="var"
    declarations: VariableDeclarator[43,53]
      id: Identifier[43,48] name="trace"
      init: ArrayExpression[51,53]
  body[2]: VariableDeclaration[55,72] kind="var"
    declarations: VariableDeclarator[59,71]
      id: Identifier[59,64] name="first"
      init: Literal[67,71] value=true raw="true"
  body[3]: VariableDeclaration[73,91] kind="var"
    declarations: VariableDeclarator[77,90]
      id: Identifier[77,83] name="second"
      init: Literal[86,90] value=true raw="true"
  body[4]: VariableDeclaration[92,109] kind="var"
    declarations: VariableDeclarator[96,108]
      id: Identifier[96,100] name="fail"
      init: Literal[103,108] value=false raw="false"
  body[5]: ExpressionStatement[110,221]
    expression: CallExpression[110,220]
      callee: MemberExpression[110,131]
        object: Identifier[110,116] name="Object"
        property: Identifier[117,131] name="defineProperty"
      arguments[0]: Identifier[132,137] name="realm"
      arguments[1]: Literal[139,142] value="x" raw="\"x\""
      arguments[2]: ObjectExpression[144,219]
        properties[0]: Property[146,164] kind="init"
          key: Identifier[146,158] name="configurable"
          value: Literal[160,164] value=true raw="true"
        properties[1]: Property[166,217] kind="init"
          key: Identifier[166,169] name="get"
          value: FunctionExpression[171,217]
            body: BlockStatement[183,217]
              body[0]: ExpressionStatement[185,201]
                expression: CallExpression[185,200]
                  callee: MemberExpression[185,195]
                    object: Identifier[185,190] name="trace"
                    property: Identifier[191,195] name="push"
                  arguments: Literal[196,199] value="x" raw="\"x\""
              body[1]: ReturnStatement[202,215]
                argument: Identifier[209,214] name="first"
  body[6]: ExpressionStatement[222,435]
    expression: CallExpression[222,434]
      callee: MemberExpression[222,243]
        object: Identifier[222,228] name="Object"
        property: Identifier[229,243] name="defineProperty"
      arguments[0]: Identifier[244,249] name="realm"
      arguments[1]: Literal[251,254] value="y" raw="\"y\""
      arguments[2]: ObjectExpression[256,433]
        properties[0]: Property[262,280] kind="init"
          key: Identifier[262,274] name="configurable"
          value: Literal[276,280] value=true raw="true"
        properties[1]: Property[286,338] kind="init"
          key: Identifier[286,289] name="get"
          value: FunctionExpression[291,338]
            body: BlockStatement[303,338]
              body[0]: ExpressionStatement[305,321]
                expression: CallExpression[305,320]
                  callee: MemberExpression[305,315]
                    object: Identifier[305,310] name="trace"
                    property: Identifier[311,315] name="push"
                  arguments: Literal[316,319] value="y" raw="\"y\""
              body[1]: ReturnStatement[322,336]
                argument: Identifier[329,335] name="second"
        properties[2]: Property[344,431] kind="init"
          key: Identifier[344,347] name="set"
          value: FunctionExpression[349,431]
            params: Identifier[359,364] name="value"
            body: BlockStatement[366,431]
              body[0]: ExpressionStatement[368,395]
                expression: CallExpression[368,394]
                  callee: MemberExpression[368,378]
                    object: Identifier[368,373] name="trace"
                    property: Identifier[374,378] name="push"
                  arguments: BinaryExpression[379,393] operator="+"
                    left: Literal[379,385] value="set:" raw="\"set:\""
                    right: Identifier[388,393] name="value"
              body[1]: IfStatement[396,429]
                test: Identifier[400,404] name="fail"
                consequent: ThrowStatement[406,429]
                  argument: NewExpression[412,428]
                    callee: Identifier[416,421] name="Error"
                    arguments: Literal[422,427] value="set" raw="\"set\""
  body[7]: FunctionDeclaration[436,480]
    id: Identifier[445,446] name="f"
    body: BlockStatement[449,480]
      body[0]: IfStatement[451,464]
        test: Identifier[455,456] name="x"
        consequent: ExpressionStatement[458,464]
          expression: AssignmentExpression[458,463] operator="="
            left: Identifier[458,459] name="y"
            right: Literal[462,463] value=0 raw="0"
      body[1]: IfStatement[465,478]
        test: Identifier[469,470] name="y"
        consequent: ExpressionStatement[472,478]
          expression: AssignmentExpression[472,477] operator="="
            left: Identifier[472,473] name="y"
            right: Literal[476,477] value=0 raw="0"
  body[8]: ExpressionStatement[481,485]
    expression: CallExpression[481,484]
      callee: Identifier[481,482] name="f"
  body[9]: ExpressionStatement[486,500]
    expression: AssignmentExpression[486,499] operator="="
      left: Identifier[486,491] name="first"
      right: Literal[494,499] value=false raw="false"
  body[10]: ExpressionStatement[501,505]
    expression: CallExpression[501,504]
      callee: Identifier[501,502] name="f"
  body[11]: ExpressionStatement[506,521]
    expression: AssignmentExpression[506,520] operator="="
      left: Identifier[506,512] name="second"
      right: Literal[515,520] value=false raw="false"
  body[12]: ExpressionStatement[522,526]
    expression: CallExpression[522,525]
      callee: Identifier[522,523] name="f"
  body[13]: ExpressionStatement[527,540]
    expression: AssignmentExpression[527,539] operator="="
      left: Identifier[527,532] name="first"
      right: Literal[535,539] value=true raw="true"
  body[14]: ExpressionStatement[541,553]
    expression: AssignmentExpression[541,552] operator="="
      left: Identifier[541,545] name="fail"
      right: Literal[548,552] value=true raw="true"
  body[15]: TryStatement[554,611]
    block: BlockStatement[558,566]
      body: ExpressionStatement[560,564]
        expression: CallExpression[560,563]
          callee: Identifier[560,561] name="f"
    handler: CatchClause[567,611]
      param: Identifier[574,579] name="error"
      body: BlockStatement[581,611]
        body: ExpressionStatement[583,609]
          expression: CallExpression[583,608]
            callee: MemberExpression[583,593]
              object: Identifier[583,588] name="trace"
              property: Identifier[589,593] name="push"
            arguments: MemberExpression[594,607]
              object: Identifier[594,599] name="error"
              property: Identifier[600,607] name="message"
  body[16]: ExpressionStatement[612,641]
    expression: CallExpression[612,640]
      callee: MemberExpression[612,623]
        object: Identifier[612,619] name="console"
        property: Identifier[620,623] name="log"
      arguments: CallExpression[624,639]
        callee: MemberExpression[624,634]
          object: Identifier[624,629] name="trace"
          property: Identifier[630,634] name="join"
        arguments: Literal[635,638] value="," raw="\",\""
  body[17]: ExpressionStatement[642,657]
    expression: UnaryExpression[642,656] prefix operator="delete"
      argument: MemberExpression[649,656]
        object: Identifier[649,654] name="realm"
        property: Identifier[655,656] name="x"
  body[18]: ExpressionStatement[658,673]
    expression: UnaryExpression[658,672] prefix operator="delete"
      argument: MemberExpression[665,672]
        object: Identifier[665,670] name="realm"
        property: Identifier[671,672] name="y"
```

## prints {"mode":"beautify"}: code

```
var realm = Function("return this")();
var trace = [];
var first = true;
var second = true;
var fail = false;
Object.defineProperty(
  realm,
  "x",
  {
    configurable: true,
    get: function () {
      trace.push("x");
      return first;
    },
  }
);
Object.defineProperty(
  realm,
  "y",
  {
    configurable: true,
    get: function () {
      trace.push("y");
      return second;
    },
    set: function (value) {
      trace.push("set:" + value);
      if (fail) throw new Error("set");
    },
  }
);
function f() {
  if (x) y = 0;
  if (y) y = 0;
}
f();
first = false;
f();
second = false;
f();
first = true;
fail = true;
try {
  f();
} catch (error) {
  trace.push(error.message);
}
console.log(trace.join(","));
delete realm.x;
delete realm.y;
```

## prints {"mode":"minify"}: code

```
var realm=Function("return this")();var trace=[];var first=true;var second=true;var fail=false;Object.defineProperty(realm,"x",{configurable:true,get:function(){trace.push("x");return first}});Object.defineProperty(realm,"y",{configurable:true,get:function(){trace.push("y");return second},set:function(value){trace.push("set:"+value);if(fail)throw new Error("set")}});function f(){if(x)y=0;if(y)y=0}f();first=false;f();second=false;f();first=true;fail=true;try{f()}catch(error){trace.push(error.message)}console.log(trace.join(","));delete realm.x;delete realm.y;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020,"module":false,"sourceType":"script"}: code

```
var realm=Function(`return this`)(),trace=[],first=!0,second=!0,fail=!1;Object.defineProperty(realm,"x",{configurable:!0,get:function(){return trace.push(`x`),first}}),Object.defineProperty(realm,"y",{configurable:!0,get:function(){return trace.push(`y`),second},set:function(value){trace.push(`set:`+value);if(fail)throw Error(`set`)}});function f(){x&&(y=0),y&&(y=0)}f(),first=!1,f(),second=!1,f(),first=!0,fail=!0;try{f()}catch(error){trace.push(error.message)}console.log(trace.join(`,`)),delete realm.x,delete realm.y;
```

## prints {"mode":"minify","compress":{"conditionals":false},"mangle":false,"ecma":2020,"module":false,"sourceType":"script"}: code

```
var realm=Function(`return this`)(),trace=[],first=!0,second=!0,fail=!1;Object.defineProperty(realm,"x",{configurable:!0,get:function(){return trace.push(`x`),first}}),Object.defineProperty(realm,"y",{configurable:!0,get:function(){return trace.push(`y`),second},set:function(value){trace.push(`set:`+value);if(fail)throw Error(`set`)}});function f(){if(x)y=0;if(y)y=0}f(),first=!1,f(),second=!1,f(),first=!0,fail=!0;try{f()}catch(error){trace.push(error.message)}console.log(trace.join(`,`)),delete realm.x,delete realm.y;
```

## prints {"mode":"minify","compress":{"sequences":false},"mangle":false,"ecma":2020,"module":false,"sourceType":"script"}: code

```
var realm=Function(`return this`)(),trace=[],first=!0,second=!0,fail=!1;Object.defineProperty(realm,"x",{configurable:!0,get:function(){trace.push(`x`);return first}});Object.defineProperty(realm,"y",{configurable:!0,get:function(){trace.push(`y`);return second},set:function(value){trace.push(`set:`+value);if(fail)throw Error(`set`)}});function f(){if(x)y=0;if(y)y=0}f();first=!1;f();second=!1;f();first=!0;fail=!0;try{f()}catch(error){trace.push(error.message)}console.log(trace.join(`,`));delete realm.x;delete realm.y;
```

## prints {"mode":"copy"}: code

```
var realm = Function("return this")();
var trace = [];
var first = true;
var second = true;
var fail = false;
Object.defineProperty(realm, "x", { configurable: true, get: function () { trace.push("x"); return first; } });
Object.defineProperty(realm, "y", {
    configurable: true,
    get: function () { trace.push("y"); return second; },
    set: function (value) { trace.push("set:" + value); if (fail) throw new Error("set"); }
});
function f() { if (x) y = 0; if (y) y = 0; }
f();
first = false;
f();
second = false;
f();
first = true;
fail = true;
try { f(); } catch (error) { trace.push(error.message); }
console.log(trace.join(","));
delete realm.x;
delete realm.y;

```
