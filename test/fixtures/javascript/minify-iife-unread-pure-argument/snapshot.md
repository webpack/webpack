## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,20] ,[20,21] name[22,29] )[29,30] {[31,32] ([34,35] function[35,43] ([44,45] name[45,51] ,[51,52] name[53,60] )[60,61] {[62,63] name[66,72] .[72,73] name[73,80] =[81,82] name[83,90] ([90,91] )[91,92] ;[92,93] }[95,96] )[96,97] ([97,98] this[98,102] ,[102,103] function[104,112] ([113,114] )[114,115] {[116,117] var[120,123] name[124,128] =[129,130] name[131,138] .[138,139] name[139,143] ;[143,144] for[147,150] ([151,152] var[152,155] name[156,157] =[158,159] num[160,161] ;[161,162] name[163,164] </>/<=/>=[165,166] num[167,168] ;[168,169] name[170,171] ++/--[171,173] )[173,174] name[175,182] .[182,183] name[183,186] ([186,187] name[187,191] +/-[192,193] name[194,195] )[195,196] ;[196,197] return[200,206] name[207,211] ;[211,212] }[214,215] )[215,216] ;[216,217] }[218,219] var[220,223] name[224,229] =[230,231] {[232,233] }[233,234] ;[234,235] name[236,240] ([240,241] name[241,246] ,[246,247] {[248,249] name[250,254] :[254,255] num[256,257] }[258,259] )[259,260] ;[260,261] name[262,269] .[269,270] name[270,273] ([273,274] name[274,279] .[279,280] name[280,287] )[287,288] ;[288,289] function[290,298] name[299,305] ([305,306] name[306,312] ,[312,313] name[314,318] )[318,319] {[320,321] ([323,324] function[324,332] ([333,334] name[334,340] ,[340,341] name[342,349] )[349,350] {[351,352] name[355,361] .[361,362] name[362,369] =[370,371] name[372,379] ([379,380] )[380,381] ;[381,382] }[384,385] )[385,386] ([386,387] name[387,391] ([391,392] )[392,393] ,[393,394] function[395,403] ([404,405] )[405,406] {[407,408] var[411,414] name[415,419] =[420,421] num[422,423] ;[423,424] for[427,430] ([431,432] var[432,435] name[436,437] =[438,439] num[440,441] ;[441,442] name[443,444] </>/<=/>=[445,446] num[447,448] ;[448,449] name[450,451] ++/--[451,453] )[453,454] name[455,462] .[462,463] name[463,466] ([466,467] name[467,471] +/-[472,473] name[474,475] )[475,476] ;[476,477] return[480,486] name[487,491] ;[491,492] }[494,495] )[495,496] ;[496,497] }[498,499] var[500,503] name[504,510] =[511,512] {[513,514] }[514,515] ;[515,516] name[517,523] ([523,524] name[524,530] ,[530,531] function[532,540] ([541,542] )[542,543] {[544,545] name[547,554] .[554,555] name[555,558] ([558,559] string[559,565|560,564]="read" )[565,566] ;[566,567] }[568,569] )[569,570] ;[570,571] name[572,579] .[579,580] name[580,583] ([583,584] name[584,590] .[590,591] name[591,598] )[598,599] ;[599,600] end=601
```

## parses: tree

```
Program[0,601] sourceType="module"
  body[0]: FunctionDeclaration[0,219]
    id: Identifier[9,13] name="load"
    params[0]: Identifier[14,20] name="module"
    params[1]: Identifier[22,29] name="require"
    body: BlockStatement[31,219]
      body: ExpressionStatement[34,217]
        expression: CallExpression[34,216]
          callee: FunctionExpression[35,96]
            params[0]: Identifier[45,51] name="global"
            params[1]: Identifier[53,60] name="factory"
            body: BlockStatement[62,96]
              body: ExpressionStatement[66,93]
                expression: AssignmentExpression[66,92] operator="="
                  left: MemberExpression[66,80]
                    object: Identifier[66,72] name="module"
                    property: Identifier[73,80] name="exports"
                  right: CallExpression[83,92]
                    callee: Identifier[83,90] name="factory"
          arguments[0]: ThisExpression[98,102]
          arguments[1]: FunctionExpression[104,215]
            body: BlockStatement[116,215]
              body[0]: VariableDeclaration[120,144] kind="var"
                declarations: VariableDeclarator[124,143]
                  id: Identifier[124,128] name="base"
                  init: MemberExpression[131,143]
                    object: Identifier[131,138] name="require"
                    property: Identifier[139,143] name="base"
              body[1]: ForStatement[147,197]
                init: VariableDeclaration[152,161] kind="var"
                  declarations: VariableDeclarator[156,161]
                    id: Identifier[156,157] name="i"
                    init: Literal[160,161] value=0 raw="0"
                test: BinaryExpression[163,168] operator="<"
                  left: Identifier[163,164] name="i"
                  right: Literal[167,168] value=2 raw="2"
                update: UpdateExpression[170,173] operator="++"
                  argument: Identifier[170,171] name="i"
                body: ExpressionStatement[175,197]
                  expression: CallExpression[175,196]
                    callee: MemberExpression[175,186]
                      object: Identifier[175,182] name="console"
                      property: Identifier[183,186] name="log"
                    arguments: BinaryExpression[187,195] operator="+"
                      left: Identifier[187,191] name="base"
                      right: Identifier[194,195] name="i"
              body[2]: ReturnStatement[200,212]
                argument: Identifier[207,211] name="base"
  body[1]: VariableDeclaration[220,235] kind="var"
    declarations: VariableDeclarator[224,234]
      id: Identifier[224,229] name="first"
      init: ObjectExpression[232,234]
  body[2]: ExpressionStatement[236,261]
    expression: CallExpression[236,260]
      callee: Identifier[236,240] name="load"
      arguments[0]: Identifier[241,246] name="first"
      arguments[1]: ObjectExpression[248,259]
        properties: Property[250,257] kind="init"
          key: Identifier[250,254] name="base"
          value: Literal[256,257] value=1 raw="1"
  body[3]: ExpressionStatement[262,289]
    expression: CallExpression[262,288]
      callee: MemberExpression[262,273]
        object: Identifier[262,269] name="console"
        property: Identifier[270,273] name="log"
      arguments: MemberExpression[274,287]
        object: Identifier[274,279] name="first"
        property: Identifier[280,287] name="exports"
  body[4]: FunctionDeclaration[290,499]
    id: Identifier[299,305] name="effect"
    params[0]: Identifier[306,312] name="module"
    params[1]: Identifier[314,318] name="read"
    body: BlockStatement[320,499]
      body: ExpressionStatement[323,497]
        expression: CallExpression[323,496]
          callee: FunctionExpression[324,385]
            params[0]: Identifier[334,340] name="global"
            params[1]: Identifier[342,349] name="factory"
            body: BlockStatement[351,385]
              body: ExpressionStatement[355,382]
                expression: AssignmentExpression[355,381] operator="="
                  left: MemberExpression[355,369]
                    object: Identifier[355,361] name="module"
                    property: Identifier[362,369] name="exports"
                  right: CallExpression[372,381]
                    callee: Identifier[372,379] name="factory"
          arguments[0]: CallExpression[387,393]
            callee: Identifier[387,391] name="read"
          arguments[1]: FunctionExpression[395,495]
            body: BlockStatement[407,495]
              body[0]: VariableDeclaration[411,424] kind="var"
                declarations: VariableDeclarator[415,423]
                  id: Identifier[415,419] name="base"
                  init: Literal[422,423] value=2 raw="2"
              body[1]: ForStatement[427,477]
                init: VariableDeclaration[432,441] kind="var"
                  declarations: VariableDeclarator[436,441]
                    id: Identifier[436,437] name="i"
                    init: Literal[440,441] value=0 raw="0"
                test: BinaryExpression[443,448] operator="<"
                  left: Identifier[443,444] name="i"
                  right: Literal[447,448] value=2 raw="2"
                update: UpdateExpression[450,453] operator="++"
                  argument: Identifier[450,451] name="i"
                body: ExpressionStatement[455,477]
                  expression: CallExpression[455,476]
                    callee: MemberExpression[455,466]
                      object: Identifier[455,462] name="console"
                      property: Identifier[463,466] name="log"
                    arguments: BinaryExpression[467,475] operator="+"
                      left: Identifier[467,471] name="base"
                      right: Identifier[474,475] name="i"
              body[2]: ReturnStatement[480,492]
                argument: Identifier[487,491] name="base"
  body[5]: VariableDeclaration[500,516] kind="var"
    declarations: VariableDeclarator[504,515]
      id: Identifier[504,510] name="second"
      init: ObjectExpression[513,515]
  body[6]: ExpressionStatement[517,571]
    expression: CallExpression[517,570]
      callee: Identifier[517,523] name="effect"
      arguments[0]: Identifier[524,530] name="second"
      arguments[1]: FunctionExpression[532,569]
        body: BlockStatement[544,569]
          body: ExpressionStatement[547,567]
            expression: CallExpression[547,566]
              callee: MemberExpression[547,558]
                object: Identifier[547,554] name="console"
                property: Identifier[555,558] name="log"
              arguments: Literal[559,565] value="read" raw="\"read\""
  body[7]: ExpressionStatement[572,600]
    expression: CallExpression[572,599]
      callee: MemberExpression[572,583]
        object: Identifier[572,579] name="console"
        property: Identifier[580,583] name="log"
      arguments: MemberExpression[584,598]
        object: Identifier[584,590] name="second"
        property: Identifier[591,598] name="exports"
```

## prints {"mode":"beautify"}: code

```
function load(module, require) {
  (
    function (global, factory) {
      module.exports = factory();
    }
  )(this, function () {
    var base = require.base;
    for (var i = 0; i < 2; i++) console.log(base + i);
    return base;
  });
}
var first = {};
load(first, { base: 1 });
console.log(first.exports);
function effect(module, read) {
  (
    function (global, factory) {
      module.exports = factory();
    }
  )(read(), function () {
    var base = 2;
    for (var i = 0; i < 2; i++) console.log(base + i);
    return base;
  });
}
var second = {};
effect(second, function () {
  console.log("read");
});
console.log(second.exports);
```

## prints {"mode":"minify"}: code

```
function load(module,require){(function(global,factory){module.exports=factory()})(this,function(){var base=require.base;for(var i=0;i<2;i++)console.log(base+i);return base})}var first={};load(first,{base:1});console.log(first.exports);function effect(module,read){(function(global,factory){module.exports=factory()})(read(),function(){var base=2;for(var i=0;i<2;i++)console.log(base+i);return base})}var second={};effect(second,function(){console.log("read")});console.log(second.exports);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function load(module,require){module.exports=function(){for(var base=require.base,i=0;i<2;i++)console.log(base+i);return base}()}var first={};load(first,{base:1}),console.log(first.exports);function effect(module,read){read(),module.exports=function(){for(var i=0;i<2;i++)console.log(2+i);return 2}()}var second={};effect(second,function(){console.log("read")}),console.log(second.exports);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function load(o,e){o.exports=function(){for(var o=e.base,r=0;r<2;r++)console.log(o+r);return o}()}var first={};load(first,{base:1}),console.log(first.exports);function effect(o,e){e(),o.exports=function(){for(var o=0;o<2;o++)console.log(2+o);return 2}()}var second={};effect(second,function(){console.log("read")}),console.log(second.exports);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var first={};!function(module,require){module.exports=function(){for(var base=require.base,i=0;i<2;i++)console.log(base+i);return base}()}(first,{base:1}),console.log(first.exports);var second={};!function(module){!function(){module.exports=function(){for(var i=0;i<2;i++)console.log(2+i);return 2}()}(function(){console.log("read")}())}(second),console.log(second.exports);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
var o={};!function(o,e){o.exports=function(){for(var o=e.base,r=0;r<2;r++)console.log(o+r);return o}()}(o,{base:1}),console.log(o.exports);var e={};!function(o){!function(){o.exports=function(){for(var o=0;o<2;o++)console.log(2+o);return 2}()}(function(){console.log("read")}())}(e),console.log(e.exports);
```

## prints {"mode":"copy"}: code

```
function load(module, require) {
	(function (global, factory) {
		module.exports = factory();
	})(this, function () {
		var base = require.base;
		for (var i = 0; i < 2; i++) console.log(base + i);
		return base;
	});
}
var first = {};
load(first, { base: 1 });
console.log(first.exports);
function effect(module, read) {
	(function (global, factory) {
		module.exports = factory();
	})(read(), function () {
		var base = 2;
		for (var i = 0; i < 2; i++) console.log(base + i);
		return base;
	});
}
var second = {};
effect(second, function () {
	console.log("read");
});
console.log(second.exports);

```
