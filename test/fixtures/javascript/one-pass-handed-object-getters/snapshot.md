## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,17] )[17,18] {[19,20] name[22,29] .[29,30] name[30,33] ([33,34] string[34,39|35,38]="got" ,[39,40] name[41,45] )[45,46] ;[46,47] }[48,49] const[50,55] name[56,63] =[64,65] {[66,67] }[67,68] ;[68,69] name[70,76] .[76,77] name[77,91] ([91,92] name[92,99] ,[99,100] string[101,104|102,103]="x" ,[104,105] {[106,107] name[109,112] :[112,113] function[114,122] ([123,124] )[124,125] {[126,127] name[130,133] ([133,134] string[134,143|135,142]="defined" )[143,144] ;[144,145] }[147,148] }[149,150] )[150,151] ;[151,152] name[153,160] .[160,161] name[161,162] ;[162,163] const[164,169] name[170,176] =[177,178] {[179,180] }[180,181] ;[181,182] name[183,189] .[189,190] name[190,206] ([206,207] name[207,213] ,[213,214] {[215,216] name[218,219] :[219,220] {[221,222] name[225,228] :[228,229] function[230,238] ([239,240] )[240,241] {[242,243] name[247,250] ([250,251] string[251,259|252,258]="listed" )[259,260] ;[260,261] }[264,265] }[267,268] }[269,270] )[270,271] ;[271,272] name[273,279] .[279,280] name[280,281] ;[281,282] const[283,288] name[289,298] =[299,300] {[301,302] }[302,303] ;[303,304] name[305,312] .[312,313] name[313,327] ([327,328] name[328,337] ,[337,338] string[339,342|340,341]="x" ,[342,343] {[344,345] name[347,350] :[350,351] function[352,360] ([361,362] )[362,363] {[364,365] name[368,371] ([371,372] string[372,383|373,382]="reflected" )[383,384] ;[384,385] }[387,388] }[389,390] )[390,391] ;[391,392] name[393,402] .[402,403] name[403,404] ;[404,405] const[406,411] name[412,418] =[419,420] {[421,422] }[422,423] ;[423,424] name[425,431] .[431,432] name[432,448] ([448,449] string[449,452|450,451]="x" ,[452,453] function[454,462] ([463,464] )[464,465] {[466,467] name[469,472] ([472,473] string[473,481|474,480]="legacy" )[481,482] ;[482,483] }[484,485] )[485,486] ;[486,487] name[488,494] .[494,495] name[495,496] ;[496,497] function[498,506] name[507,513] ([513,514] name[514,520] )[520,521] {[522,523] name[525,531] .[531,532] name[532,546] ([546,547] name[547,553] ,[553,554] string[555,558|556,557]="x" ,[558,559] {[560,561] name[564,567] :[567,568] function[569,577] ([578,579] )[579,580] {[581,582] name[586,589] ([589,590] string[590,598|591,597]="handed" )[598,599] ;[599,600] }[603,604] }[606,607] )[607,608] ;[608,609] }[610,611] const[612,617] name[618,624] =[625,626] {[627,628] }[628,629] ;[629,630] name[631,637] ([637,638] name[638,644] )[644,645] ;[645,646] name[647,653] .[653,654] name[654,655] ;[655,656] const[657,662] name[663,670] =[671,672] {[673,674] }[674,675] ;[675,676] var[677,680] name[681,686] =[687,688] name[689,696] ;[696,697] name[698,704] ([704,705] name[705,710] )[710,711] ;[711,712] name[713,720] .[720,721] name[721,722] ;[722,723] const[724,729] name[730,736] =[737,738] {[739,740] name[742,743] :[743,744] function[745,753] ([754,755] )[755,756] {[757,758] name[761,767] ([767,768] this[768,772] )[772,773] ;[773,774] }[776,777] }[778,779] ;[779,780] name[781,787] .[787,788] name[788,789] ([789,790] )[790,791] ;[791,792] name[793,799] .[799,800] name[800,801] ;[801,802] function[803,811] name[812,814] ([814,815] )[815,816] {[817,818] }[818,819] name[820,826] ([826,827] name[827,829] )[829,830] ;[830,831] name[832,834] .[834,835] name[835,836] ;[836,837] const[838,843] name[844,849] =[850,851] {[852,853] name[854,855] :[855,856] num[857,858] }[859,860] ;[860,861] var[862,865] name[866,872] =[873,874] name[875,880] .[880,881] name[881,882] ;[882,883] name[884,891] .[891,892] name[892,895] ([895,896] string[896,901|897,900]="end" )[901,902] ;[902,903] end=904
```

## parses: tree

```
Program[0,904] sourceType="module"
  body[0]: FunctionDeclaration[0,49]
    id: Identifier[9,12] name="log"
    params: Identifier[13,17] name="name"
    body: BlockStatement[19,49]
      body: ExpressionStatement[22,47]
        expression: CallExpression[22,46]
          callee: MemberExpression[22,33]
            object: Identifier[22,29] name="console"
            property: Identifier[30,33] name="log"
          arguments[0]: Literal[34,39] value="got" raw="\"got\""
          arguments[1]: Identifier[41,45] name="name"
  body[1]: VariableDeclaration[50,69] kind="const"
    declarations: VariableDeclarator[56,68]
      id: Identifier[56,63] name="defined"
      init: ObjectExpression[66,68]
  body[2]: ExpressionStatement[70,152]
    expression: CallExpression[70,151]
      callee: MemberExpression[70,91]
        object: Identifier[70,76] name="Object"
        property: Identifier[77,91] name="defineProperty"
      arguments[0]: Identifier[92,99] name="defined"
      arguments[1]: Literal[101,104] value="x" raw="\"x\""
      arguments[2]: ObjectExpression[106,150]
        properties: Property[109,148] kind="init"
          key: Identifier[109,112] name="get"
          value: FunctionExpression[114,148]
            body: BlockStatement[126,148]
              body: ExpressionStatement[130,145]
                expression: CallExpression[130,144]
                  callee: Identifier[130,133] name="log"
                  arguments: Literal[134,143] value="defined" raw="\"defined\""
  body[3]: ExpressionStatement[153,163]
    expression: MemberExpression[153,162]
      object: Identifier[153,160] name="defined"
      property: Identifier[161,162] name="x"
  body[4]: VariableDeclaration[164,182] kind="const"
    declarations: VariableDeclarator[170,181]
      id: Identifier[170,176] name="listed"
      init: ObjectExpression[179,181]
  body[5]: ExpressionStatement[183,272]
    expression: CallExpression[183,271]
      callee: MemberExpression[183,206]
        object: Identifier[183,189] name="Object"
        property: Identifier[190,206] name="defineProperties"
      arguments[0]: Identifier[207,213] name="listed"
      arguments[1]: ObjectExpression[215,270]
        properties: Property[218,268] kind="init"
          key: Identifier[218,219] name="x"
          value: ObjectExpression[221,268]
            properties: Property[225,265] kind="init"
              key: Identifier[225,228] name="get"
              value: FunctionExpression[230,265]
                body: BlockStatement[242,265]
                  body: ExpressionStatement[247,261]
                    expression: CallExpression[247,260]
                      callee: Identifier[247,250] name="log"
                      arguments: Literal[251,259] value="listed" raw="\"listed\""
  body[6]: ExpressionStatement[273,282]
    expression: MemberExpression[273,281]
      object: Identifier[273,279] name="listed"
      property: Identifier[280,281] name="x"
  body[7]: VariableDeclaration[283,304] kind="const"
    declarations: VariableDeclarator[289,303]
      id: Identifier[289,298] name="reflected"
      init: ObjectExpression[301,303]
  body[8]: ExpressionStatement[305,392]
    expression: CallExpression[305,391]
      callee: MemberExpression[305,327]
        object: Identifier[305,312] name="Reflect"
        property: Identifier[313,327] name="defineProperty"
      arguments[0]: Identifier[328,337] name="reflected"
      arguments[1]: Literal[339,342] value="x" raw="\"x\""
      arguments[2]: ObjectExpression[344,390]
        properties: Property[347,388] kind="init"
          key: Identifier[347,350] name="get"
          value: FunctionExpression[352,388]
            body: BlockStatement[364,388]
              body: ExpressionStatement[368,385]
                expression: CallExpression[368,384]
                  callee: Identifier[368,371] name="log"
                  arguments: Literal[372,383] value="reflected" raw="\"reflected\""
  body[9]: ExpressionStatement[393,405]
    expression: MemberExpression[393,404]
      object: Identifier[393,402] name="reflected"
      property: Identifier[403,404] name="x"
  body[10]: VariableDeclaration[406,424] kind="const"
    declarations: VariableDeclarator[412,423]
      id: Identifier[412,418] name="legacy"
      init: ObjectExpression[421,423]
  body[11]: ExpressionStatement[425,487]
    expression: CallExpression[425,486]
      callee: MemberExpression[425,448]
        object: Identifier[425,431] name="legacy"
        property: Identifier[432,448] name="__defineGetter__"
      arguments[0]: Literal[449,452] value="x" raw="\"x\""
      arguments[1]: FunctionExpression[454,485]
        body: BlockStatement[466,485]
          body: ExpressionStatement[469,483]
            expression: CallExpression[469,482]
              callee: Identifier[469,472] name="log"
              arguments: Literal[473,481] value="legacy" raw="\"legacy\""
  body[12]: ExpressionStatement[488,497]
    expression: MemberExpression[488,496]
      object: Identifier[488,494] name="legacy"
      property: Identifier[495,496] name="x"
  body[13]: FunctionDeclaration[498,611]
    id: Identifier[507,513] name="define"
    params: Identifier[514,520] name="target"
    body: BlockStatement[522,611]
      body: ExpressionStatement[525,609]
        expression: CallExpression[525,608]
          callee: MemberExpression[525,546]
            object: Identifier[525,531] name="Object"
            property: Identifier[532,546] name="defineProperty"
          arguments[0]: Identifier[547,553] name="target"
          arguments[1]: Literal[555,558] value="x" raw="\"x\""
          arguments[2]: ObjectExpression[560,607]
            properties: Property[564,604] kind="init"
              key: Identifier[564,567] name="get"
              value: FunctionExpression[569,604]
                body: BlockStatement[581,604]
                  body: ExpressionStatement[586,600]
                    expression: CallExpression[586,599]
                      callee: Identifier[586,589] name="log"
                      arguments: Literal[590,598] value="handed" raw="\"handed\""
  body[14]: VariableDeclaration[612,630] kind="const"
    declarations: VariableDeclarator[618,629]
      id: Identifier[618,624] name="handed"
      init: ObjectExpression[627,629]
  body[15]: ExpressionStatement[631,646]
    expression: CallExpression[631,645]
      callee: Identifier[631,637] name="define"
      arguments: Identifier[638,644] name="handed"
  body[16]: ExpressionStatement[647,656]
    expression: MemberExpression[647,655]
      object: Identifier[647,653] name="handed"
      property: Identifier[654,655] name="x"
  body[17]: VariableDeclaration[657,676] kind="const"
    declarations: VariableDeclarator[663,675]
      id: Identifier[663,670] name="aliased"
      init: ObjectExpression[673,675]
  body[18]: VariableDeclaration[677,697] kind="var"
    declarations: VariableDeclarator[681,696]
      id: Identifier[681,686] name="alias"
      init: Identifier[689,696] name="aliased"
  body[19]: ExpressionStatement[698,712]
    expression: CallExpression[698,711]
      callee: Identifier[698,704] name="define"
      arguments: Identifier[705,710] name="alias"
  body[20]: ExpressionStatement[713,723]
    expression: MemberExpression[713,722]
      object: Identifier[713,720] name="aliased"
      property: Identifier[721,722] name="x"
  body[21]: VariableDeclaration[724,780] kind="const"
    declarations: VariableDeclarator[730,779]
      id: Identifier[730,736] name="method"
      init: ObjectExpression[739,779]
        properties: Property[742,777] kind="init"
          key: Identifier[742,743] name="m"
          value: FunctionExpression[745,777]
            body: BlockStatement[757,777]
              body: ExpressionStatement[761,774]
                expression: CallExpression[761,773]
                  callee: Identifier[761,767] name="define"
                  arguments: ThisExpression[768,772]
  body[22]: ExpressionStatement[781,792]
    expression: CallExpression[781,791]
      callee: MemberExpression[781,789]
        object: Identifier[781,787] name="method"
        property: Identifier[788,789] name="m"
  body[23]: ExpressionStatement[793,802]
    expression: MemberExpression[793,801]
      object: Identifier[793,799] name="method"
      property: Identifier[800,801] name="x"
  body[24]: FunctionDeclaration[803,819]
    id: Identifier[812,814] name="fn"
    body: BlockStatement[817,819]
  body[25]: ExpressionStatement[820,831]
    expression: CallExpression[820,830]
      callee: Identifier[820,826] name="define"
      arguments: Identifier[827,829] name="fn"
  body[26]: ExpressionStatement[832,837]
    expression: MemberExpression[832,836]
      object: Identifier[832,834] name="fn"
      property: Identifier[835,836] name="x"
  body[27]: VariableDeclaration[838,861] kind="const"
    declarations: VariableDeclarator[844,860]
      id: Identifier[844,849] name="quiet"
      init: ObjectExpression[852,860]
        properties: Property[854,858] kind="init"
          key: Identifier[854,855] name="a"
          value: Literal[857,858] value=1 raw="1"
  body[28]: VariableDeclaration[862,883] kind="var"
    declarations: VariableDeclarator[866,882]
      id: Identifier[866,872] name="unread"
      init: MemberExpression[875,882]
        object: Identifier[875,880] name="quiet"
        property: Identifier[881,882] name="a"
  body[29]: ExpressionStatement[884,903]
    expression: CallExpression[884,902]
      callee: MemberExpression[884,895]
        object: Identifier[884,891] name="console"
        property: Identifier[892,895] name="log"
      arguments: Literal[896,901] value="end" raw="\"end\""
```

## prints {"mode":"beautify"}: code

```
function log(name) {
  console.log("got", name);
}
const defined = {};
Object.defineProperty(
  defined,
  "x",
  {
    get: function () {
      log("defined");
    },
  }
);
defined.x;
const listed = {};
Object.defineProperties(listed, {
  x: {
    get: function () {
      log("listed");
    },
  },
});
listed.x;
const reflected = {};
Reflect.defineProperty(
  reflected,
  "x",
  {
    get: function () {
      log("reflected");
    },
  }
);
reflected.x;
const legacy = {};
legacy.__defineGetter__("x", function () {
  log("legacy");
});
legacy.x;
function define(target) {
  Object.defineProperty(
    target,
    "x",
    {
      get: function () {
        log("handed");
      },
    }
  );
}
const handed = {};
define(handed);
handed.x;
const aliased = {};
var alias = aliased;
define(alias);
aliased.x;
const method = {
  m: function () {
    define(this);
  },
};
method.m();
method.x;
function fn() {}
define(fn);
fn.x;
const quiet = { a: 1 };
var unread = quiet.a;
console.log("end");
```

## prints {"mode":"minify"}: code

```
function log(name){console.log("got",name)}const defined={};Object.defineProperty(defined,"x",{get:function(){log("defined")}});defined.x;const listed={};Object.defineProperties(listed,{x:{get:function(){log("listed")}}});listed.x;const reflected={};Reflect.defineProperty(reflected,"x",{get:function(){log("reflected")}});reflected.x;const legacy={};legacy.__defineGetter__("x",function(){log("legacy")});legacy.x;function define(target){Object.defineProperty(target,"x",{get:function(){log("handed")}})}const handed={};define(handed);handed.x;const aliased={};var alias=aliased;define(alias);aliased.x;const method={m:function(){define(this)}};method.m();method.x;function fn(){}define(fn);fn.x;const quiet={a:1};var unread=quiet.a;console.log("end");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function log(name){console.log("got",name)}let defined={};Object.defineProperty(defined,"x",{get:function(){log("defined")}}),defined.x;let listed={};Object.defineProperties(listed,{x:{get:function(){log("listed")}}}),listed.x;let reflected={};Reflect.defineProperty(reflected,"x",{get:function(){log("reflected")}}),reflected.x;let legacy={};legacy.__defineGetter__("x",function(){log("legacy")}),legacy.x;function define(target){Object.defineProperty(target,"x",{get:function(){log("handed")}})}let handed={};define(handed),handed.x;let aliased={};define(aliased),aliased.x;let method={m:function(){define(this)}};method.m(),method.x;function fn(){}define(fn),fn.x,console.log("end");
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_getters":"strict"},"mangle":{"toplevel":true}}: code

```
function e(e){console.log("got",e)}let n={};Object.defineProperty(n,"x",{get:function(){e("defined")}}),n.x;let t={};Object.defineProperties(t,{x:{get:function(){e("listed")}}}),t.x;let d={};Reflect.defineProperty(d,"x",{get:function(){e("reflected")}}),d.x;let o={};o.__defineGetter__("x",function(){e("legacy")}),o.x;function i(n){Object.defineProperty(n,"x",{get:function(){e("handed")}})}let c={};i(c),c.x;let f={};i(f),f.x;let l={m:function(){i(this)}};l.m(),l.x;function a(){}i(a),a.x,console.log("end");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function log(name){console.log("got",name)}const defined={};Object.defineProperty(defined,"x",{get:function(){log("defined")}}),defined.x;const listed={};Object.defineProperties(listed,{x:{get:function(){log("listed")}}}),listed.x;const reflected={};Reflect.defineProperty(reflected,"x",{get:function(){log("reflected")}}),reflected.x;const legacy={};legacy.__defineGetter__("x",function(){log("legacy")}),legacy.x;function define(target){Object.defineProperty(target,"x",{get:function(){log("handed")}})}const handed={};define(handed),handed.x;const aliased={};var alias=aliased;define(alias),aliased.x;const method={m:function(){define(this)}};method.m(),method.x;function fn(){}define(fn),fn.x;const quiet={a:1};var unread=quiet.a;console.log("end");
```

## prints {"mode":"copy"}: code

```
function log(name) {
	console.log("got", name);
}
const defined = {};
Object.defineProperty(defined, "x", {
	get: function () {
		log("defined");
	}
});
defined.x;
const listed = {};
Object.defineProperties(listed, {
	x: {
		get: function () {
			log("listed");
		}
	}
});
listed.x;
const reflected = {};
Reflect.defineProperty(reflected, "x", {
	get: function () {
		log("reflected");
	}
});
reflected.x;
const legacy = {};
legacy.__defineGetter__("x", function () {
	log("legacy");
});
legacy.x;
function define(target) {
	Object.defineProperty(target, "x", {
		get: function () {
			log("handed");
		}
	});
}
const handed = {};
define(handed);
handed.x;
const aliased = {};
var alias = aliased;
define(alias);
aliased.x;
const method = {
	m: function () {
		define(this);
	}
};
method.m();
method.x;
function fn() {}
define(fn);
fn.x;
const quiet = { a: 1 };
var unread = quiet.a;
console.log("end");

```

## prints {"mode":"minify","sourceType":"script","module":false,"mangle":false,"compress":{"pureConversions":false,"pure_getters":false,"keepFnames":true,"keepClassnames":true}}: code

```
function log(name){console.log("got",name)}const defined={};Object.defineProperty(defined,"x",{get:function(){log("defined")}}),defined.x;const listed={};Object.defineProperties(listed,{x:{get:function(){log("listed")}}}),listed.x;const reflected={};Reflect.defineProperty(reflected,"x",{get:function(){log("reflected")}}),reflected.x;const legacy={};legacy.__defineGetter__("x",function(){log("legacy")}),legacy.x;function define(target){Object.defineProperty(target,"x",{get:function(){log("handed")}})}const handed={};define(handed),handed.x;const aliased={};var alias=aliased;define(alias),aliased.x;const method={m:function(){define(this)}};method.m(),method.x;function fn(){}define(fn),fn.x;const quiet={a:1};var unread=quiet.a;console.log("end");
```

## prints {"mode":"minify","sourceType":"module","module":false,"mangle":false,"compress":{"pureConversions":false,"pure_getters":false,"keepFnames":true,"keepClassnames":true}}: code

```
function log(name){console.log("got",name)}let defined={};Object.defineProperty(defined,"x",{get:function(){log("defined")}}),defined.x;let listed={};Object.defineProperties(listed,{x:{get:function(){log("listed")}}}),listed.x;let reflected={};Reflect.defineProperty(reflected,"x",{get:function(){log("reflected")}}),reflected.x;let legacy={};legacy.__defineGetter__("x",function(){log("legacy")}),legacy.x;function define(target){Object.defineProperty(target,"x",{get:function(){log("handed")}})}let handed={};define(handed),handed.x;let aliased={};define(aliased),aliased.x;let method={m:function(){define(this)}};method.m(),method.x;function fn(){}define(fn),fn.x,console.log("end");
```
