## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] }[9,10] ;[10,11] name[12,18] .[18,19] name[19,33] ([33,34] name[34,35] ,[35,36] string[37,43|38,42]="zDef" ,[43,44] {[45,46] name[47,52] :[52,53] num[54,55] }[56,57] )[57,58] ;[58,59] name[60,66] [[66,67] string[67,83|68,82]="defineProperty" ][83,84] ([84,85] name[85,86] ,[86,87] string[88,94|89,93]="zIdx" ,[94,95] {[96,97] name[98,103] :[103,104] num[105,106] }[107,108] )[108,109] ;[109,110] name[111,118] .[118,119] name[119,133] =[134,135] function[136,144] ([145,146] )[146,147] {[148,149] }[149,150] ;[150,151] name[152,159] .[159,160] name[160,174] ([174,175] name[175,176] ,[176,177] string[178,184|179,183]="zNot" )[184,185] ;[185,186] name[187,193] ?.[193,195] name[195,209] ([209,210] name[210,211] ,[211,212] string[213,219|214,218]="zOpt" ,[219,220] {[221,222] name[223,228] :[228,229] num[230,231] }[232,233] )[233,234] ;[234,235] ([236,237] name[237,242] function[243,251] ([252,253] )[253,254] {[255,256] return[257,263] ([264,265] name[265,270] name[271,272] )[272,273] .[273,274] name[274,278] ;[278,279] }[280,281] )[281,282] ([282,283] )[283,284] ;[284,285] name[286,293] .[293,294] name[294,297] ([297,298] name[298,299] .[299,300] name[300,304] ,[304,305] name[306,307] .[307,308] name[308,312] ,[312,313] name[314,315] .[315,316] name[316,320] ,[320,321] name[322,323] [[323,324] string[324,330|325,329]="zIdx" ][330,331] ,[331,332] name[333,334] ?.[334,336] name[336,340] ,[340,341] name[342,343] [[343,344] num[344,345] ?[346,347] string[348,354|349,353]="zDef" :[355,356] string[357,363|358,362]="zIdx" ][363,364] )[364,365] ;[365,366] end=366
```

## parses: tree

```
Program[0,366] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,10]
  body[1]: ExpressionStatement[12,59]
    expression: CallExpression[12,58]
      callee: MemberExpression[12,33]
        object: Identifier[12,18] name="Object"
        property: Identifier[19,33] name="defineProperty"
      arguments[0]: Identifier[34,35] name="o"
      arguments[1]: Literal[37,43] value="zDef" raw="\"zDef\""
      arguments[2]: ObjectExpression[45,57]
        properties: Property[47,55] kind="init"
          key: Identifier[47,52] name="value"
          value: Literal[54,55] value=1 raw="1"
  body[2]: ExpressionStatement[60,110]
    expression: CallExpression[60,109]
      callee: MemberExpression[60,84] computed
        object: Identifier[60,66] name="Object"
        property: Literal[67,83] value="defineProperty" raw="\"defineProperty\""
      arguments[0]: Identifier[85,86] name="o"
      arguments[1]: Literal[88,94] value="zIdx" raw="\"zIdx\""
      arguments[2]: ObjectExpression[96,108]
        properties: Property[98,106] kind="init"
          key: Identifier[98,103] name="value"
          value: Literal[105,106] value=2 raw="2"
  body[3]: ExpressionStatement[111,151]
    expression: AssignmentExpression[111,150] operator="="
      left: MemberExpression[111,133]
        object: Identifier[111,118] name="console"
        property: Identifier[119,133] name="defineProperty"
      right: FunctionExpression[136,150]
        body: BlockStatement[148,150]
  body[4]: ExpressionStatement[152,186]
    expression: CallExpression[152,185]
      callee: MemberExpression[152,174]
        object: Identifier[152,159] name="console"
        property: Identifier[160,174] name="defineProperty"
      arguments[0]: Identifier[175,176] name="o"
      arguments[1]: Literal[178,184] value="zNot" raw="\"zNot\""
  body[5]: ExpressionStatement[187,235]
    expression: ChainExpression[187,234]
      expression: CallExpression[187,234]
        callee: MemberExpression[187,209] optional
          object: Identifier[187,193] name="Object"
          property: Identifier[195,209] name="defineProperty"
        arguments[0]: Identifier[210,211] name="o"
        arguments[1]: Literal[213,219] value="zOpt" raw="\"zOpt\""
        arguments[2]: ObjectExpression[221,233]
          properties: Property[223,231] kind="init"
            key: Identifier[223,228] name="value"
            value: Literal[230,231] value=3 raw="3"
  body[6]: ExpressionStatement[236,285]
    expression: CallExpression[236,284]
      callee: FunctionExpression[237,281] async
        body: BlockStatement[255,281]
          body: ReturnStatement[257,279]
            argument: MemberExpression[264,278]
              object: AwaitExpression[265,272]
                argument: Identifier[271,272] name="o"
              property: Identifier[274,278] name="zDef"
  body[7]: ExpressionStatement[286,366]
    expression: CallExpression[286,365]
      callee: MemberExpression[286,297]
        object: Identifier[286,293] name="console"
        property: Identifier[294,297] name="log"
      arguments[0]: MemberExpression[298,304]
        object: Identifier[298,299] name="o"
        property: Identifier[300,304] name="zDef"
      arguments[1]: MemberExpression[306,312]
        object: Identifier[306,307] name="o"
        property: Identifier[308,312] name="zIdx"
      arguments[2]: MemberExpression[314,320]
        object: Identifier[314,315] name="o"
        property: Identifier[316,320] name="zOpt"
      arguments[3]: MemberExpression[322,331] computed
        object: Identifier[322,323] name="o"
        property: Literal[324,330] value="zIdx" raw="\"zIdx\""
      arguments[4]: ChainExpression[333,340]
        expression: MemberExpression[333,340] optional
          object: Identifier[333,334] name="o"
          property: Identifier[336,340] name="zIdx"
      arguments[5]: MemberExpression[342,364] computed
        object: Identifier[342,343] name="o"
        property: ConditionalExpression[344,363]
          test: Literal[344,345] value=0 raw="0"
          consequent: Literal[348,354] value="zDef" raw="\"zDef\""
          alternate: Literal[357,363] value="zIdx" raw="\"zIdx\""
```

## prints {"mode":"beautify"}: code

```
var o = {};
Object.defineProperty(o, "zDef", { value: 1 });
Object["defineProperty"](o, "zIdx", { value: 2 });
console.defineProperty = function () {};
console.defineProperty(o, "zNot");
Object?.defineProperty(o, "zOpt", { value: 3 });
(
  async function () {
    return (await o).zDef;
  }
)();
console.log(o.zDef, o.zIdx, o.zOpt, o["zIdx"], o?.zIdx, o[0 ? "zDef" : "zIdx"]);
```

## prints {"mode":"minify"}: code

```
var o={};Object.defineProperty(o,"zDef",{value:1});Object["defineProperty"](o,"zIdx",{value:2});console.defineProperty=function(){};console.defineProperty(o,"zNot");Object?.defineProperty(o,"zOpt",{value:3});(async function(){return(await o).zDef})();console.log(o.zDef,o.zIdx,o.zOpt,o["zIdx"],o?.zIdx,o[0?"zDef":"zIdx"]);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"cache":{"props":{}}}}}: code

```
var o={};Object.defineProperty(o,"o",{value:1}),Object.defineProperty(o,"i",{value:2}),console.defineProperty=function(){},console.defineProperty(o,"zNot"),Object?.defineProperty(o,"u",{value:3}),async function(){return(await o).o}(),console.log(o.o,o.i,o.u,o.i,o?.i,o.i);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":true,"cache":{"props":{}}}}}: code

```
var o={};Object.defineProperty(o,"zDef",{value:1}),Object.defineProperty(o,"zIdx",{value:2}),console.defineProperty=function(){},console.defineProperty(o,"zNot"),Object?.defineProperty(o,"o",{value:3}),async function(){return(await o).zDef}(),console.log(o.zDef,o.zIdx,o.o,o.zIdx,o?.zIdx,o.zIdx);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"reserved":["zAlpha","zValue"],"cache":{"props":{}}}}}: code

```
var o={};Object.defineProperty(o,"o",{value:1}),Object.defineProperty(o,"i",{value:2}),console.defineProperty=function(){},console.defineProperty(o,"zNot"),Object?.defineProperty(o,"u",{value:3}),async function(){return(await o).o}(),console.log(o.o,o.i,o.u,o.i,o?.i,o.i);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":"^(zAlpha|zLit|zValue)$","cache":{"props":{}}}}}: code

```
var o={};Object.defineProperty(o,"zDef",{value:1}),Object.defineProperty(o,"zIdx",{value:2}),console.defineProperty=function(){},console.defineProperty(o,"zNot"),Object?.defineProperty(o,"zOpt",{value:3}),async function(){return(await o).zDef}(),console.log(o.zDef,o.zIdx,o.zOpt,o.zIdx,o?.zIdx,o.zIdx);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":true,"cache":{"props":{}}}}}: code

```
var o={};Object.defineProperty(o,"_$zDef$_",{value:1}),Object.defineProperty(o,"_$zIdx$_",{value:2}),console.defineProperty=function(){},console.defineProperty(o,"zNot"),Object?.defineProperty(o,"_$zOpt$_",{value:3}),async function(){return(await o)._$zDef$_}(),console.log(o._$zDef$_,o._$zIdx$_,o._$zOpt$_,o._$zIdx$_,o?._$zIdx$_,o._$zIdx$_);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":"S","cache":{"props":{}}}}}: code

```
var o={};Object.defineProperty(o,"_$zDef$S_",{value:1}),Object.defineProperty(o,"_$zIdx$S_",{value:2}),console.defineProperty=function(){},console.defineProperty(o,"zNot"),Object?.defineProperty(o,"_$zOpt$S_",{value:3}),async function(){return(await o)._$zDef$S_}(),console.log(o._$zDef$S_,o._$zIdx$S_,o._$zOpt$S_,o._$zIdx$S_,o?._$zIdx$S_,o._$zIdx$S_);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"undeclared":true,"cache":{"props":{}}}}}: code

```
var o={};Object.defineProperty(o,"o",{value:1}),Object.defineProperty(o,"i",{value:2}),console.defineProperty=function(){},console.defineProperty(o,"zNot"),Object?.defineProperty(o,"u",{value:3}),async function(){return(await o).o}(),console.log(o.o,o.i,o.u,o.i,o?.i,o.i);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"only_annotated":true,"cache":{"props":{}}}}}: code

```
var o={};Object.defineProperty(o,"zDef",{value:1}),Object.defineProperty(o,"zIdx",{value:2}),console.defineProperty=function(){},console.defineProperty(o,"zNot"),Object?.defineProperty(o,"zOpt",{value:3}),async function(){return(await o).zDef}(),console.log(o.zDef,o.zIdx,o.zOpt,o.zIdx,o?.zIdx,o.zIdx);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":"strict","cache":{"props":{}}}}}: code

```
var o={};Object.defineProperty(o,"o",{value:1}),Object.defineProperty(o,"i",{value:2}),console.defineProperty=function(){},console.defineProperty(o,"zNot"),Object?.defineProperty(o,"u",{value:3}),async function(){return(await o).o}(),console.log(o.o,o.i,o.u,o.zIdx,o?.i,o.i);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"cache":{}}}}: code

```
var o={};Object.defineProperty(o,"o",{value:1}),Object.defineProperty(o,"i",{value:2}),console.defineProperty=function(){},console.defineProperty(o,"zNot"),Object?.defineProperty(o,"u",{value:3}),async function(){return(await o).o}(),console.log(o.o,o.i,o.u,o.i,o?.i,o.i);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":true,"cache":{}}}}: code

```
var o={};Object.defineProperty(o,"zDef",{value:1}),Object.defineProperty(o,"zIdx",{value:2}),console.defineProperty=function(){},console.defineProperty(o,"zNot"),Object?.defineProperty(o,"o",{value:3}),async function(){return(await o).zDef}(),console.log(o.zDef,o.zIdx,o.o,o.zIdx,o?.zIdx,o.zIdx);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":"strict","cache":{}}}}: code

```
var o={};Object.defineProperty(o,"o",{value:1}),Object.defineProperty(o,"i",{value:2}),console.defineProperty=function(){},console.defineProperty(o,"zNot"),Object?.defineProperty(o,"u",{value:3}),async function(){return(await o).o}(),console.log(o.o,o.i,o.u,o.zIdx,o?.i,o.i);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":{"regexp":"^_"},"cache":{}}}}: code

```
var o={};Object.defineProperty(o,"zDef",{value:1}),Object.defineProperty(o,"zIdx",{value:2}),console.defineProperty=function(){},console.defineProperty(o,"zNot"),Object?.defineProperty(o,"zOpt",{value:3}),async function(){return(await o).zDef}(),console.log(o.zDef,o.zIdx,o.zOpt,o.zIdx,o?.zIdx,o.zIdx);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":true,"cache":{}}}}: code

```
var o={};Object.defineProperty(o,"_$zDef$_",{value:1}),Object.defineProperty(o,"_$zIdx$_",{value:2}),console.defineProperty=function(){},console.defineProperty(o,"zNot"),Object?.defineProperty(o,"_$zOpt$_",{value:3}),async function(){return(await o)._$zDef$_}(),console.log(o._$zDef$_,o._$zIdx$_,o._$zOpt$_,o._$zIdx$_,o?._$zIdx$_,o._$zIdx$_);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":"S","cache":{}}}}: code

```
var o={};Object.defineProperty(o,"_$zDef$S_",{value:1}),Object.defineProperty(o,"_$zIdx$S_",{value:2}),console.defineProperty=function(){},console.defineProperty(o,"zNot"),Object?.defineProperty(o,"_$zOpt$S_",{value:3}),async function(){return(await o)._$zDef$S_}(),console.log(o._$zDef$S_,o._$zIdx$S_,o._$zOpt$S_,o._$zIdx$S_,o?._$zIdx$S_,o._$zIdx$S_);
```

## prints {"mode":"copy"}: code

```
var o = {}; Object.defineProperty(o, "zDef", { value: 1 }); Object["defineProperty"](o, "zIdx", { value: 2 }); console.defineProperty = function () {}; console.defineProperty(o, "zNot"); Object?.defineProperty(o, "zOpt", { value: 3 }); (async function () { return (await o).zDef; })(); console.log(o.zDef, o.zIdx, o.zOpt, o["zIdx"], o?.zIdx, o[0 ? "zDef" : "zIdx"]);
```
