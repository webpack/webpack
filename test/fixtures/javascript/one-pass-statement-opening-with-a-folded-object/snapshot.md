## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] string[11,42|12,41]="1/;console.log('text ran');//" ;[42,43] ([44,45] function[45,53] ([54,55] name[55,57] ,[57,58] name[59,61] )[61,62] {[63,64] [[66,67] name[67,69] ([69,70] )[70,71] ,[71,72] name[73,75] ][75,76] [[76,77] num[77,78] ][78,79] /[80,81] name[82,86] ;[86,87] name[89,96] .[96,97] name[97,100] ([100,101] string[101,113|102,112]="array read" )[113,114] ;[114,115] }[116,117] )[117,118] ([118,119] num[119,120] ,[120,121] function[122,130] ([131,132] )[132,133] {[134,135] return[137,143] {[144,145] name[146,147] :[147,148] num[149,150] }[151,152] ;[152,153] }[154,155] )[155,156] ;[156,157] ([158,159] function[159,167] ([168,169] )[169,170] {[171,172] ([174,175] {[175,176] name[177,178] :[178,179] num[180,181] }[182,183] /[184,185] name[186,190] </>/<=/>=[191,192] num[193,195] ||[196,198] false[199,204] )[204,205] &&[206,208] name[209,216] .[216,217] name[217,220] ([220,221] string[221,231|222,230]="compared" )[231,232] ;[232,233] name[235,242] .[242,243] name[243,246] ([246,247] string[247,256|248,255]="or fold" )[256,257] ;[257,258] }[259,260] )[260,261] ([261,262] )[262,263] ;[263,264] ([265,266] function[266,274] ([275,276] name[276,277] ,[277,278] name[279,280] )[280,281] {[282,283] ([285,286] name[286,287] .[287,288] name[288,289] ==/!=/===/!==[290,293] num[294,295] ||[296,298] name[299,300] ==/!=/===/!==[301,304] num[305,306] )[306,307] &&[308,310] name[311,318] .[318,319] name[319,322] ([322,323] string[323,332|324,331]="swapped" )[332,333] ;[333,334] name[336,343] .[343,344] name[344,347] ([347,348] string[348,355|349,354]="after" )[355,356] ;[356,357] }[358,359] )[359,360] ([360,361] {[361,362] name[363,364] :[364,365] num[366,367] }[368,369] ,[369,370] name[371,375] .[375,376] name[376,382] ([382,383] )[383,384] </>/<=/>=[385,386] num[387,388] )[388,389] ;[389,390] ([391,392] function[392,400] ([401,402] name[402,403] )[403,404] {[405,406] ([408,409] name[409,410] .[410,411] name[411,412] ||[413,415] false[416,421] )[421,422] &&[423,425] name[426,433] .[433,434] name[434,437] ([437,438] string[438,446|439,445]="member" )[446,447] ;[447,448] }[449,450] )[450,451] ([451,452] {[452,453] name[454,455] :[455,456] num[457,458] }[459,460] )[460,461] ;[461,462] end=463
```

## parses: tree

```
Program[0,463] sourceType="module"
  body[0]: VariableDeclaration[0,43] kind="var"
    declarations: VariableDeclarator[4,42]
      id: Identifier[4,8] name="text"
      init: Literal[11,42] value="1/;console.log('text ran');//" raw="\"1/;console.log('text ran');//\""
  body[1]: ExpressionStatement[44,157]
    expression: CallExpression[44,156]
      callee: FunctionExpression[45,117]
        params[0]: Identifier[55,57] name="px"
        params[1]: Identifier[59,61] name="mk"
        body: BlockStatement[63,117]
          body[0]: ExpressionStatement[66,87]
            expression: BinaryExpression[66,86] operator="/"
              left: MemberExpression[66,79] computed
                object: ArrayExpression[66,76]
                  elements[0]: CallExpression[67,71]
                    callee: Identifier[67,69] name="mk"
                  elements[1]: Identifier[73,75] name="px"
                property: Literal[77,78] value=0 raw="0"
              right: Identifier[82,86] name="text"
          body[1]: ExpressionStatement[89,115]
            expression: CallExpression[89,114]
              callee: MemberExpression[89,100]
                object: Identifier[89,96] name="console"
                property: Identifier[97,100] name="log"
              arguments: Literal[101,113] value="array read" raw="\"array read\""
      arguments[0]: Literal[119,120] value=1 raw="1"
      arguments[1]: FunctionExpression[122,155]
        body: BlockStatement[134,155]
          body: ReturnStatement[137,153]
            argument: ObjectExpression[144,152]
              properties: Property[146,150] kind="init"
                key: Identifier[146,147] name="v"
                value: Literal[149,150] value=1 raw="1"
  body[2]: ExpressionStatement[158,264]
    expression: CallExpression[158,263]
      callee: FunctionExpression[159,260]
        body: BlockStatement[171,260]
          body[0]: ExpressionStatement[174,233]
            expression: LogicalExpression[174,232] operator="&&"
              left: LogicalExpression[175,204] operator="||"
                left: BinaryExpression[175,195] operator=">"
                  left: BinaryExpression[175,190] operator="/"
                    left: ObjectExpression[175,183]
                      properties: Property[177,181] kind="init"
                        key: Identifier[177,178] name="v"
                        value: Literal[180,181] value=1 raw="1"
                    right: Identifier[186,190] name="text"
                  right: Literal[193,195] value=60 raw="60"
                right: Literal[199,204] value=false raw="false"
              right: CallExpression[209,232]
                callee: MemberExpression[209,220]
                  object: Identifier[209,216] name="console"
                  property: Identifier[217,220] name="log"
                arguments: Literal[221,231] value="compared" raw="\"compared\""
          body[1]: ExpressionStatement[235,258]
            expression: CallExpression[235,257]
              callee: MemberExpression[235,246]
                object: Identifier[235,242] name="console"
                property: Identifier[243,246] name="log"
              arguments: Literal[247,256] value="or fold" raw="\"or fold\""
  body[3]: ExpressionStatement[265,390]
    expression: CallExpression[265,389]
      callee: FunctionExpression[266,359]
        params[0]: Identifier[276,277] name="e"
        params[1]: Identifier[279,280] name="d"
        body: BlockStatement[282,359]
          body[0]: ExpressionStatement[285,334]
            expression: LogicalExpression[285,333] operator="&&"
              left: LogicalExpression[286,306] operator="||"
                left: BinaryExpression[286,295] operator="!=="
                  left: MemberExpression[286,289]
                    object: Identifier[286,287] name="e"
                    property: Identifier[288,289] name="x"
                  right: Literal[294,295] value=1 raw="1"
                right: BinaryExpression[299,306] operator="!=="
                  left: Identifier[299,300] name="d"
                  right: Literal[305,306] value=1 raw="1"
              right: CallExpression[311,333]
                callee: MemberExpression[311,322]
                  object: Identifier[311,318] name="console"
                  property: Identifier[319,322] name="log"
                arguments: Literal[323,332] value="swapped" raw="\"swapped\""
          body[1]: ExpressionStatement[336,357]
            expression: CallExpression[336,356]
              callee: MemberExpression[336,347]
                object: Identifier[336,343] name="console"
                property: Identifier[344,347] name="log"
              arguments: Literal[348,355] value="after" raw="\"after\""
      arguments[0]: ObjectExpression[361,369]
        properties: Property[363,367] kind="init"
          key: Identifier[363,364] name="x"
          value: Literal[366,367] value=1 raw="1"
      arguments[1]: BinaryExpression[371,388] operator=">"
        left: CallExpression[371,384]
          callee: MemberExpression[371,382]
            object: Identifier[371,375] name="Math"
            property: Identifier[376,382] name="random"
        right: Literal[387,388] value=2 raw="2"
  body[4]: ExpressionStatement[391,462]
    expression: CallExpression[391,461]
      callee: FunctionExpression[392,450]
        params: Identifier[402,403] name="y"
        body: BlockStatement[405,450]
          body: ExpressionStatement[408,448]
            expression: LogicalExpression[408,447] operator="&&"
              left: LogicalExpression[409,421] operator="||"
                left: MemberExpression[409,412]
                  object: Identifier[409,410] name="y"
                  property: Identifier[411,412] name="a"
                right: Literal[416,421] value=false raw="false"
              right: CallExpression[426,447]
                callee: MemberExpression[426,437]
                  object: Identifier[426,433] name="console"
                  property: Identifier[434,437] name="log"
                arguments: Literal[438,446] value="member" raw="\"member\""
      arguments: ObjectExpression[452,460]
        properties: Property[454,458] kind="init"
          key: Identifier[454,455] name="a"
          value: Literal[457,458] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var text = "1/;console.log('text ran');//";
(
  function(px, mk) {
    [mk(), px][0] / text;
    console.log("array read");
  }
)(
  1,
  function() {
    return { v: 1 };
  }
);
(
  function() {
    ({ v: 1 } / text > 60 || false) && console.log("compared");
    console.log("or fold");
  }
)();
(
  function(e, d) {
    (e.x !== 1 || d !== 1) && console.log("swapped");
    console.log("after");
  }
)({ x: 1 }, Math.random() > 2);
(
  function(y) {
    (y.a || false) && console.log("member");
  }
)({ a: 1 });
```

## prints {"mode":"minify"}: code

```
var text="1/;console.log('text ran');//";(function(px,mk){[mk(),px][0]/text;console.log("array read")})(1,function(){return{v:1}});(function(){({v:1}/text>60||false)&&console.log("compared");console.log("or fold")})();(function(e,d){(e.x!==1||d!==1)&&console.log("swapped");console.log("after")})({x:1},Math.random()>2);(function(y){(y.a||false)&&console.log("member")})({a:1});
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var text="1/;console.log('text ran');//";({v:1}/text,console.log("array read"));({v:1}/text>60&&console.log("compared"));console.log("or fold"),function(e){(e!==1)&&console.log("swapped"),console.log("after")}(Math.random()>2),console.log("member");
```

## prints {"mode":"copy"}: code

```
var text = "1/;console.log('text ran');//";
(function (px, mk) {
	[mk(), px][0] / text;
	console.log("array read");
})(1, function () {
	return { v: 1 };
});
(function () {
	({ v: 1 } / text > 60 || false) && console.log("compared");
	console.log("or fold");
})();
(function (e, d) {
	(e.x !== 1 || d !== 1) && console.log("swapped");
	console.log("after");
})({ x: 1 }, Math.random() > 2);
(function (y) {
	(y.a || false) && console.log("member");
})({ a: 1 });

```
