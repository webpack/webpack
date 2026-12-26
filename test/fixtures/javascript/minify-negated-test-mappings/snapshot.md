## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,19] ,[19,20] name[21,28] ,[28,29] name[30,44] ,[44,45] name[46,52] )[52,53] {[54,55] if[57,59] ([60,61] !/~[61,62] ([62,63] name[63,66] ==/!=/===/!==[67,69] string[70,83|71,82]="constructor" &&[84,86] ([87,88] name[88,95] ||[96,98] !/~[99,100] name[100,114] .[114,115] name[115,119] ([119,120] name[120,126] ,[126,127] name[128,131] )[131,132] )[132,133] )[133,134] )[134,135] {[136,137] for[140,143] ([144,145] var[145,148] name[149,154] =[155,156] num[157,158] ;[158,159] name[160,165] </>/<=/>=[166,167] num[168,169] ;[169,170] name[171,176] ++/--[176,178] )[178,179] name[180,187] .[187,188] name[188,191] ([191,192] name[192,195] ,[195,196] name[197,202] )[202,203] ;[203,204] }[206,207] }[208,209] function[210,218] name[219,225] ([225,226] name[226,235] ,[235,236] name[237,242] )[242,243] {[244,245] if[247,249] ([250,251] !/~[251,252] ([252,253] !/~[253,254] name[254,263] ||[264,266] name[267,276] ([276,277] name[277,282] )[282,283] )[283,284] )[284,285] {[286,287] for[290,293] ([294,295] var[295,298] name[299,304] =[305,306] num[307,308] ;[308,309] name[310,315] </>/<=/>=[316,317] num[318,319] ;[319,320] name[321,326] ++/--[326,328] )[328,329] name[330,337] .[337,338] name[338,341] ([341,342] name[342,347] ,[347,348] name[349,354] )[354,355] ;[355,356] }[358,359] }[360,361] name[362,368] ([368,369] string[369,375|370,374]="name" ,[375,376] false[377,382] ,[382,383] name[384,390] .[390,391] name[391,400] .[400,401] name[401,415] ,[415,416] {[417,418] }[418,419] )[419,420] ;[420,421] name[422,428] ([428,429] string[429,442|430,441]="constructor" ,[442,443] false[444,449] ,[449,450] name[451,457] .[457,458] name[458,467] .[467,468] name[468,482] ,[482,483] {[484,485] }[485,486] )[486,487] ;[487,488] name[489,495] ([495,496] function[496,504] ([505,506] name[506,511] )[511,512] {[513,514] return[515,521] name[522,527] </>/<=/>=[528,529] num[530,531] ;[531,532] }[533,534] ,[534,535] num[536,537] )[537,538] ;[538,539] name[540,546] ([546,547] null[547,551] ,[551,552] num[553,554] )[554,555] ;[555,556] end=557
```

## parses: tree

```
Program[0,557] sourceType="module"
  body[0]: FunctionDeclaration[0,209]
    id: Identifier[9,15] name="select"
    params[0]: Identifier[16,19] name="key"
    params[1]: Identifier[21,28] name="isProto"
    params[2]: Identifier[30,44] name="hasOwnProperty"
    params[3]: Identifier[46,52] name="object"
    body: BlockStatement[54,209]
      body: IfStatement[57,207]
        test: UnaryExpression[61,134] prefix operator="!"
          argument: LogicalExpression[63,133] operator="&&"
            left: BinaryExpression[63,83] operator="=="
              left: Identifier[63,66] name="key"
              right: Literal[70,83] value="constructor" raw="\"constructor\""
            right: LogicalExpression[88,132] operator="||"
              left: Identifier[88,95] name="isProto"
              right: UnaryExpression[99,132] prefix operator="!"
                argument: CallExpression[100,132]
                  callee: MemberExpression[100,119]
                    object: Identifier[100,114] name="hasOwnProperty"
                    property: Identifier[115,119] name="call"
                  arguments[0]: Identifier[120,126] name="object"
                  arguments[1]: Identifier[128,131] name="key"
        consequent: BlockStatement[136,207]
          body: ForStatement[140,204]
            init: VariableDeclaration[145,158] kind="var"
              declarations: VariableDeclarator[149,158]
                id: Identifier[149,154] name="index"
                init: Literal[157,158] value=0 raw="0"
            test: BinaryExpression[160,169] operator="<"
              left: Identifier[160,165] name="index"
              right: Literal[168,169] value=2 raw="2"
            update: UpdateExpression[171,178] operator="++"
              argument: Identifier[171,176] name="index"
            body: ExpressionStatement[180,204]
              expression: CallExpression[180,203]
                callee: MemberExpression[180,191]
                  object: Identifier[180,187] name="console"
                  property: Identifier[188,191] name="log"
                arguments[0]: Identifier[192,195] name="key"
                arguments[1]: Identifier[197,202] name="index"
  body[1]: FunctionDeclaration[210,361]
    id: Identifier[219,225] name="repeat"
    params[0]: Identifier[226,235] name="condition"
    params[1]: Identifier[237,242] name="state"
    body: BlockStatement[244,361]
      body: IfStatement[247,359]
        test: UnaryExpression[251,284] prefix operator="!"
          argument: LogicalExpression[253,283] operator="||"
            left: UnaryExpression[253,263] prefix operator="!"
              argument: Identifier[254,263] name="condition"
            right: CallExpression[267,283]
              callee: Identifier[267,276] name="condition"
              arguments: Identifier[277,282] name="state"
        consequent: BlockStatement[286,359]
          body: ForStatement[290,356]
            init: VariableDeclaration[295,308] kind="var"
              declarations: VariableDeclarator[299,308]
                id: Identifier[299,304] name="index"
                init: Literal[307,308] value=0 raw="0"
            test: BinaryExpression[310,319] operator="<"
              left: Identifier[310,315] name="index"
              right: Literal[318,319] value=2 raw="2"
            update: UpdateExpression[321,328] operator="++"
              argument: Identifier[321,326] name="index"
            body: ExpressionStatement[330,356]
              expression: CallExpression[330,355]
                callee: MemberExpression[330,341]
                  object: Identifier[330,337] name="console"
                  property: Identifier[338,341] name="log"
                arguments[0]: Identifier[342,347] name="state"
                arguments[1]: Identifier[349,354] name="index"
  body[2]: ExpressionStatement[362,421]
    expression: CallExpression[362,420]
      callee: Identifier[362,368] name="select"
      arguments[0]: Literal[369,375] value="name" raw="\"name\""
      arguments[1]: Literal[377,382] value=false raw="false"
      arguments[2]: MemberExpression[384,415]
        object: MemberExpression[384,400]
          object: Identifier[384,390] name="Object"
          property: Identifier[391,400] name="prototype"
        property: Identifier[401,415] name="hasOwnProperty"
      arguments[3]: ObjectExpression[417,419]
  body[3]: ExpressionStatement[422,488]
    expression: CallExpression[422,487]
      callee: Identifier[422,428] name="select"
      arguments[0]: Literal[429,442] value="constructor" raw="\"constructor\""
      arguments[1]: Literal[444,449] value=false raw="false"
      arguments[2]: MemberExpression[451,482]
        object: MemberExpression[451,467]
          object: Identifier[451,457] name="Object"
          property: Identifier[458,467] name="prototype"
        property: Identifier[468,482] name="hasOwnProperty"
      arguments[3]: ObjectExpression[484,486]
  body[4]: ExpressionStatement[489,539]
    expression: CallExpression[489,538]
      callee: Identifier[489,495] name="repeat"
      arguments[0]: FunctionExpression[496,534]
        params: Identifier[506,511] name="state"
        body: BlockStatement[513,534]
          body: ReturnStatement[515,532]
            argument: BinaryExpression[522,531] operator="<"
              left: Identifier[522,527] name="state"
              right: Literal[530,531] value=2 raw="2"
      arguments[1]: Literal[536,537] value=0 raw="0"
  body[5]: ExpressionStatement[540,556]
    expression: CallExpression[540,555]
      callee: Identifier[540,546] name="repeat"
      arguments[0]: Literal[547,551] raw="null"
      arguments[1]: Literal[553,554] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function select(key, isProto, hasOwnProperty, object) {
  if (
    !(key == "constructor" && (isProto || !hasOwnProperty.call(object, key)))
  ) {
    for (var index = 0; index < 2; index++) console.log(key, index);
  }
}
function repeat(condition, state) {
  if (!(!condition || condition(state))) {
    for (var index = 0; index < 2; index++) console.log(state, index);
  }
}
select("name", false, Object.prototype.hasOwnProperty, {});
select("constructor", false, Object.prototype.hasOwnProperty, {});
repeat(
  function (state) {
    return state < 2;
  },
  0
);
repeat(null, 0);
```

## prints {"mode":"minify"}: code

```
function select(key,isProto,hasOwnProperty,object){if(!(key=="constructor"&&(isProto||!hasOwnProperty.call(object,key)))){for(var index=0;index<2;index++)console.log(key,index)}}function repeat(condition,state){if(!(!condition||condition(state))){for(var index=0;index<2;index++)console.log(state,index)}}select("name",false,Object.prototype.hasOwnProperty,{});select("constructor",false,Object.prototype.hasOwnProperty,{});repeat(function(state){return state<2},0);repeat(null,0);
```

## prints {"mode":"minify","mangle":false}: code

```
function select(key,isProto,hasOwnProperty,object){if(key!="constructor"||!isProto&&hasOwnProperty.call(object,key))for(var index=0;index<2;index++)console.log(key,index)}function repeat(condition,state){if(condition&&!condition(state))for(var index=0;index<2;index++)console.log(state,index)}select("name",!1,Object.prototype.hasOwnProperty,{}),select("constructor",!1,Object.prototype.hasOwnProperty,{}),repeat(function(state){return state<2},0),repeat(null,0);
```

## prints {"mode":"minify","mangle":true}: code

```
function select(e,t,o,n){if(e!="constructor"||!t&&o.call(n,e))for(var r=0;r<2;r++)console.log(e,r)}function repeat(e,t){if(e&&!e(t))for(var o=0;o<2;o++)console.log(t,o)}select("name",!1,Object.prototype.hasOwnProperty,{}),select("constructor",!1,Object.prototype.hasOwnProperty,{}),repeat(function(e){return e<2},0),repeat(null,0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function select(key,isProto,hasOwnProperty,object){if(key!="constructor"||!isProto&&hasOwnProperty.call(object,key))for(var index=0;index<2;index++)console.log(key,index)}function repeat(condition,state){if(condition&&!condition(state))for(var index=0;index<2;index++)console.log(state,index)}select("name",!1,Object.prototype.hasOwnProperty,{}),select("constructor",!1,Object.prototype.hasOwnProperty,{}),repeat(function(state){return state<2},0),repeat(null,0);
```

## prints {"mode":"minify","compress":{},"mangle":false,"map":true}: code

```
function select(key,isProto,hasOwnProperty,object){if(key!="constructor"||!isProto&&hasOwnProperty.call(object,key))for(var index=0;index<2;index++)console.log(key,index)}function repeat(condition,state){if(condition&&!condition(state))for(var index=0;index<2;index++)console.log(state,index)}select("name",!1,Object.prototype.hasOwnProperty,{}),select("constructor",!1,Object.prototype.hasOwnProperty,{}),repeat(function(state){return state<2},0),repeat(null,0);
```

## prints {"mode":"minify","compress":{},"mangle":false,"map":true}: map

```
1:0 function  <- 1:0
1:9 select( <- 1:9 select
1:16 key, <- 1:16 key
1:20 isProto, <- 1:21 isProto
1:28 hasOwnProperty, <- 1:30 hasOwnProperty
1:43 object){ <- 1:46 object
1:51 if( <- 2:1
1:54 key!= <- 2:7 key
1:59 "constructor"|| <- 2:14
1:74 ! <- 2:32
1:75 isProto&& <- 2:32 isProto
1:84 hasOwnProperty.call( <- 2:44 hasOwnProperty
1:104 object, <- 2:64 object
1:111 key)) <- 2:72 key
1:116 for( <- 3:2
1:120 var  <- 3:7
1:124 index= <- 3:11 index
1:130 0; <- 3:19
1:132 index< <- 3:22 index
1:138 2; <- 3:30
1:140 index++) <- 3:33 index
1:148 console.log( <- 3:42 console
1:160 key, <- 3:54 key
1:164 index)} <- 3:59 index
1:171 function  <- 6:0
1:180 repeat( <- 6:9 repeat
1:187 condition, <- 6:16 condition
1:197 state){ <- 6:27 state
1:204 if( <- 7:1
1:207 condition&& <- 7:8 condition
1:218 ! <- 7:21
1:219 condition( <- 7:21 condition
1:229 state)) <- 7:31 state
1:236 for( <- 8:2
1:240 var  <- 8:7
1:244 index= <- 8:11 index
1:250 0; <- 8:19
1:252 index< <- 8:22 index
1:258 2; <- 8:30
1:260 index++) <- 8:33 index
1:268 console.log( <- 8:42 console
1:280 state, <- 8:54 state
1:286 index)} <- 8:61 index
1:293 select( <- 11:0 select
1:300 "name", <- 11:7
1:307 !1, <- 11:15
1:310 Object.prototype.hasOwnProperty, <- 11:22 Object
1:342 {}), <- 11:55
1:346 select( <- 12:0 select
1:353 "constructor", <- 12:7
1:367 !1, <- 12:22
1:370 Object.prototype.hasOwnProperty, <- 12:29 Object
1:402 {}), <- 12:62
1:406 repeat( <- 13:0 repeat
1:413 function( <- 13:7
1:422 state){ <- 13:17 state
1:429 return  <- 13:26
1:436 state< <- 13:33 state
1:442 2}, <- 13:41
1:445 0), <- 13:47
1:448 repeat( <- 14:0 repeat
1:455 null, <- 14:7
1:460 0); <- 14:13
```

## prints {"mode":"copy"}: code

```
function select(key, isProto, hasOwnProperty, object) {
	if (!(key == "constructor" && (isProto || !hasOwnProperty.call(object, key)))) {
		for (var index = 0; index < 2; index++) console.log(key, index);
	}
}
function repeat(condition, state) {
	if (!(!condition || condition(state))) {
		for (var index = 0; index < 2; index++) console.log(state, index);
	}
}
select("name", false, Object.prototype.hasOwnProperty, {});
select("constructor", false, Object.prototype.hasOwnProperty, {});
repeat(function (state) { return state < 2; }, 0);
repeat(null, 0);

```
