## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ;[15,16] name[17,25] .[25,26] name[26,35] .[35,36] name[36,44] =[45,46] function[47,55] ([56,57] )[57,58] {[59,60] name[62,68] .[68,69] name[69,73] ([73,74] typeof[74,80] this[81,85] )[85,86] ;[86,87] return[89,95] string[96,106|97,105]="function" ;[106,107] }[108,109] ;[109,110] var[111,114] name[115,116] =[117,118] num[119,120] ;[120,121] name[122,123] ++/--[123,125] ;[125,126] ([127,128] function[128,136] ([137,138] )[138,139] {[140,141] }[141,142] ||[143,145] name[146,147] ||[148,150] num[151,152] )[152,153] .[153,154] name[154,162] ([162,163] )[163,164] ;[164,165] name[166,173] .[173,174] name[174,177] ([177,178] name[178,179] )[179,180] ;[180,181] var[182,185] name[186,187] =[188,189] num[190,191] ;[191,192] name[193,194] _=[195,197] num[198,199] ;[199,200] ([201,202] function[202,210] ([211,212] )[212,213] {[214,215] name[217,218] =[219,220] num[221,222] +/-[223,224] name[225,226] ;[226,227] }[228,229] ||[230,232] num[233,234] )[234,235] .[235,236] name[236,244] ([244,245] )[245,246] ;[246,247] name[248,255] .[255,256] name[256,259] ([259,260] name[260,261] ,[261,262] name[263,269] .[269,270] name[270,274] ([274,275] string[275,278|276,277]="|" )[278,279] )[279,280] ;[280,281] function[283,291] name[292,299] ([299,300] name[300,304] )[304,305] {[306,307] ([309,310] name[310,314] ||[315,317] function[318,326] ([327,328] )[328,329] {[330,331] }[331,332] )[332,333] .[333,334] name[334,342] ([342,343] )[343,344] ;[344,345] }[346,347] name[348,355] ([355,356] num[356,357] )[357,358] ;[358,359] name[361,362] ++/--[362,364] ;[364,365] ([366,367] comment[367,378|369,376|367,369]/* function[379,387] ([388,389] )[389,390] {[391,392] comment[393,404|395,402|393,395]/* }[405,406] ||[407,409] name[410,411] )[411,412] .[412,413] name[413,421] ([421,422] )[422,423] ;[423,424] comment[425,436|427,434|425,427]/* name[437,444] .[444,445] name[445,448] ([448,449] name[449,450] )[450,451] ;[451,452] end=453
```

## parses: tree

```
Program[0,453] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[13,15]
  body[1]: ExpressionStatement[17,110]
    expression: AssignmentExpression[17,109] operator="="
      left: MemberExpression[17,44]
        object: MemberExpression[17,35]
          object: Identifier[17,25] name="Function"
          property: Identifier[26,35] name="prototype"
        property: Identifier[36,44] name="toString"
      right: FunctionExpression[47,109]
        body: BlockStatement[59,109]
          body[0]: ExpressionStatement[62,87]
            expression: CallExpression[62,86]
              callee: MemberExpression[62,73]
                object: Identifier[62,68] name="events"
                property: Identifier[69,73] name="push"
              arguments: UnaryExpression[74,85] prefix operator="typeof"
                argument: ThisExpression[81,85]
          body[1]: ReturnStatement[89,107]
            argument: Literal[96,106] value="function" raw="\"function\""
  body[2]: VariableDeclaration[111,121] kind="var"
    declarations: VariableDeclarator[115,120]
      id: Identifier[115,116] name="a"
      init: Literal[119,120] value=1 raw="1"
  body[3]: ExpressionStatement[122,126]
    expression: UpdateExpression[122,125] operator="++"
      argument: Identifier[122,123] name="a"
  body[4]: ExpressionStatement[127,165]
    expression: CallExpression[127,164]
      callee: MemberExpression[127,162]
        object: LogicalExpression[128,152] operator="||"
          left: LogicalExpression[128,147] operator="||"
            left: FunctionExpression[128,142]
              body: BlockStatement[140,142]
            right: Identifier[146,147] name="a"
          right: Literal[151,152] value=3 raw="3"
        property: Identifier[154,162] name="toString"
  body[5]: ExpressionStatement[166,181]
    expression: CallExpression[166,180]
      callee: MemberExpression[166,177]
        object: Identifier[166,173] name="console"
        property: Identifier[174,177] name="log"
      arguments: Identifier[178,179] name="a"
  body[6]: VariableDeclaration[182,192] kind="var"
    declarations: VariableDeclarator[186,191]
      id: Identifier[186,187] name="c"
      init: Literal[190,191] value=0 raw="0"
  body[7]: ExpressionStatement[193,200]
    expression: AssignmentExpression[193,199] operator="+="
      left: Identifier[193,194] name="c"
      right: Literal[198,199] value=1 raw="1"
  body[8]: ExpressionStatement[201,247]
    expression: CallExpression[201,246]
      callee: MemberExpression[201,244]
        object: LogicalExpression[202,234] operator="||"
          left: FunctionExpression[202,229]
            body: BlockStatement[214,229]
              body: ExpressionStatement[217,227]
                expression: AssignmentExpression[217,226] operator="="
                  left: Identifier[217,218] name="c"
                  right: BinaryExpression[221,226] operator="+"
                    left: Literal[221,222] value=1 raw="1"
                    right: Identifier[225,226] name="c"
          right: Literal[233,234] value=9 raw="9"
        property: Identifier[236,244] name="toString"
  body[9]: ExpressionStatement[248,281]
    expression: CallExpression[248,280]
      callee: MemberExpression[248,259]
        object: Identifier[248,255] name="console"
        property: Identifier[256,259] name="log"
      arguments[0]: Identifier[260,261] name="c"
      arguments[1]: CallExpression[263,279]
        callee: MemberExpression[263,274]
          object: Identifier[263,269] name="events"
          property: Identifier[270,274] name="join"
        arguments: Literal[275,278] value="|" raw="\"|\""
  body[10]: FunctionDeclaration[283,347]
    id: Identifier[292,299] name="unknown"
    params: Identifier[300,304] name="flag"
    body: BlockStatement[306,347]
      body: ExpressionStatement[309,345]
        expression: CallExpression[309,344]
          callee: MemberExpression[309,342]
            object: LogicalExpression[310,332] operator="||"
              left: Identifier[310,314] name="flag"
              right: FunctionExpression[318,332]
                body: BlockStatement[330,332]
            property: Identifier[334,342] name="toString"
  body[11]: ExpressionStatement[348,359]
    expression: CallExpression[348,358]
      callee: Identifier[348,355] name="unknown"
      arguments: Literal[356,357] value=0 raw="0"
  body[12]: ExpressionStatement[361,365]
    expression: UpdateExpression[361,364] operator="++"
      argument: Identifier[361,362] name="a"
  body[13]: ExpressionStatement[366,424]
    expression: CallExpression[366,423]
      callee: MemberExpression[366,421]
        object: LogicalExpression[379,411] operator="||"
          left: FunctionExpression[379,406]
            body: BlockStatement[391,406]
          right: Identifier[410,411] name="a"
        property: Identifier[413,421] name="toString"
  body[14]: ExpressionStatement[437,452]
    expression: CallExpression[437,451]
      callee: MemberExpression[437,448]
        object: Identifier[437,444] name="console"
        property: Identifier[445,448] name="log"
      arguments: Identifier[449,450] name="a"
```

## prints {"mode":"beautify"}: code

```
var events = [];
Function.prototype.toString = function () {
  events.push(typeof this);
  return "function";
};
var a = 1;
a++;
(function () {} || a || 3).toString();
console.log(a);
var c = 0;
c += 1;
(
    function () {
      c = 1 + c;
    } || 9
  ).toString();
console.log(c, events.join("|"));

function unknown(flag) {
  (flag || function () {}).toString();
}
unknown(0);

a++;
(function () {} || a).toString();
console.log(a);
```

## prints {"mode":"minify"}: code

```
var events=[];Function.prototype.toString=function(){events.push(typeof this);return"function"};var a=1;a++;(function(){}||a||3).toString();console.log(a);var c=0;c+=1;(function(){c=1+c}||9).toString();console.log(c,events.join("|"));function unknown(flag){(flag||function(){}).toString()}unknown(0);a++;(function(){}||a).toString();console.log(a);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var events=[];Function.prototype.toString=function(){return events.push(typeof this),`function`};var a=1;a++,function(){}.toString(),console.log(a);var c=0;c+=1,function(){c=1+c}.toString(),console.log(c,events.join(`|`));function unknown(flag){(flag||function(){}).toString()}unknown(0),a++;
/*! lead */(function(){/*! body */}||a).toString();
/*! edge */console.log(a);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
var events=[];Function.prototype.toString=function(){return events.push(typeof this),`function`};var a=1;a++,function(){}.toString(),console.log(a);var c=0;c+=1,function(){c=1+c}.toString(),console.log(c,events.join(`|`));function unknown(n){(n||function(){}).toString()}unknown(0),a++;
/*! lead */(function(){/*! body */}||a).toString();
/*! edge */console.log(a);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"format":{"comments":"all"}}: code

```
var events=[];Function.prototype.toString=function(){return events.push(typeof this),`function`};var a=1;a++,function(){}.toString(),console.log(a);var c=0;c+=1,function(){c=1+c}.toString(),console.log(c,events.join(`|`));function unknown(flag){(flag||function(){}).toString()}unknown(0),a++;
/*! lead */(function(){/*! body */}||a).toString();
/*! edge */console.log(a);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"format":{"webkit":true,"wrapIife":true,"wrapFuncArgs":true}}: code

```
var events=[];Function.prototype.toString=function(){return events.push(typeof this),`function`};var a=1;a++,(function(){}).toString(),console.log(a);var c=0;c+=1,(function(){c=1+c}).toString(),console.log(c,events.join(`|`));function unknown(flag){(flag||function(){}).toString()}unknown(0),a++;
/*! lead */(function(){/*! body */}||a).toString();
/*! edge */console.log(a);
```

## prints {"mode":"copy"}: code

```
var events = [];
Function.prototype.toString = function () {
	events.push(typeof this);
	return "function";
};
var a = 1;
a++;
(function () {} || a || 3).toString();
console.log(a);
var c = 0;
c += 1;
(function () {
	c = 1 + c;
} || 9).toString();
console.log(c, events.join("|"));

function unknown(flag) {
	(flag || function () {}).toString();
}
unknown(0);

a++;
(/*! lead */ function () { /*! body */ } || a).toString();
/*! edge */ console.log(a);

```
