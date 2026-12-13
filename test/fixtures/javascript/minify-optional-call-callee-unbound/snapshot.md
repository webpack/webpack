## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] name[18,21] =[22,23] [[24,25] ][25,26] ;[26,27] var[28,31] name[32,38] =[39,40] {[41,42] name[44,48] :[48,49] function[50,58] ([59,60] )[60,61] {[62,63] return[66,72] function[73,81] ([82,83] name[83,88] )[88,89] {[90,91] name[95,98] .[98,99] name[99,103] ([103,104] this[104,108] ==/!=/===/!==[109,112] name[113,122] ,[122,123] name[124,129] )[129,130] ;[130,131] }[134,135] ;[135,136] }[138,139] ,[139,140] name[142,148] :[148,149] function[150,158] ([159,160] name[160,165] )[165,166] {[167,168] name[171,174] .[174,175] name[175,179] ([179,180] this[180,184] ==/!=/===/!==[185,188] name[189,195] ,[195,196] name[197,202] )[202,203] ;[203,204] }[206,207] }[208,209] ;[209,210] function[211,219] name[220,233] ([233,234] name[234,235] )[235,236] {[237,238] var[240,243] name[244,245] =[246,247] name[248,249] ?.[249,251] name[251,255] ([255,256] )[256,257] ;[257,258] return[260,266] name[267,268] ([268,269] num[269,270] )[270,271] ;[271,272] }[273,274] function[275,283] name[284,299] ([299,300] name[300,301] )[301,302] {[303,304] var[306,309] name[310,311] =[312,313] name[314,315] ?.[315,317] name[317,323] ;[323,324] return[326,332] name[333,334] ([334,335] num[335,336] )[336,337] ;[337,338] }[339,340] name[341,354] ([354,355] name[355,361] )[361,362] ;[362,363] name[364,379] ([379,380] {[380,381] name[383,389] :[389,390] function[391,399] ([400,401] name[401,406] )[406,407] {[408,409] name[412,415] .[415,416] name[416,420] ([420,421] this[421,425] ==/!=/===/!==[426,429] name[430,439] ,[439,440] name[441,446] )[446,447] ;[447,448] }[450,451] }[452,453] )[453,454] ;[454,455] ([456,457] num[457,458] ,[458,459] name[460,466] ?.[466,468] name[468,472] ([472,473] )[473,474] )[474,475] ([475,476] num[476,477] )[477,478] ;[478,479] ([480,481] num[481,482] ,[482,483] name[484,490] ?.[490,492] name[492,498] )[498,499] ([499,500] num[500,501] )[501,502] ;[502,503] name[504,511] .[511,512] name[512,515] ([515,516] name[516,519] .[519,520] name[520,524] ([524,525] )[525,526] )[526,527] ;[527,528] end=529
```

## parses: tree

```
Program[0,529] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,27] kind="var"
    declarations: VariableDeclarator[18,26]
      id: Identifier[18,21] name="log"
      init: ArrayExpression[24,26]
  body[2]: VariableDeclaration[28,210] kind="var"
    declarations: VariableDeclarator[32,209]
      id: Identifier[32,38] name="target"
      init: ObjectExpression[41,209]
        properties[0]: Property[44,139] kind="init"
          key: Identifier[44,48] name="make"
          value: FunctionExpression[50,139]
            body: BlockStatement[62,139]
              body: ReturnStatement[66,136]
                argument: FunctionExpression[73,135]
                  params: Identifier[83,88] name="value"
                  body: BlockStatement[90,135]
                    body: ExpressionStatement[95,131]
                      expression: CallExpression[95,130]
                        callee: MemberExpression[95,103]
                          object: Identifier[95,98] name="log"
                          property: Identifier[99,103] name="push"
                        arguments[0]: BinaryExpression[104,122] operator="==="
                          left: ThisExpression[104,108]
                          right: Identifier[113,122] name="undefined"
                        arguments[1]: Identifier[124,129] name="value"
        properties[1]: Property[142,207] kind="init"
          key: Identifier[142,148] name="method"
          value: FunctionExpression[150,207]
            params: Identifier[160,165] name="value"
            body: BlockStatement[167,207]
              body: ExpressionStatement[171,204]
                expression: CallExpression[171,203]
                  callee: MemberExpression[171,179]
                    object: Identifier[171,174] name="log"
                    property: Identifier[175,179] name="push"
                  arguments[0]: BinaryExpression[180,195] operator="==="
                    left: ThisExpression[180,184]
                    right: Identifier[189,195] name="target"
                  arguments[1]: Identifier[197,202] name="value"
  body[3]: FunctionDeclaration[211,274]
    id: Identifier[220,233] name="collapsedCall"
    params: Identifier[234,235] name="o"
    body: BlockStatement[237,274]
      body[0]: VariableDeclaration[240,258] kind="var"
        declarations: VariableDeclarator[244,257]
          id: Identifier[244,245] name="c"
          init: ChainExpression[248,257]
            expression: CallExpression[248,257]
              callee: MemberExpression[248,255] optional
                object: Identifier[248,249] name="o"
                property: Identifier[251,255] name="make"
      body[1]: ReturnStatement[260,272]
        argument: CallExpression[267,271]
          callee: Identifier[267,268] name="c"
          arguments: Literal[269,270] value=1 raw="1"
  body[4]: FunctionDeclaration[275,340]
    id: Identifier[284,299] name="collapsedMember"
    params: Identifier[300,301] name="o"
    body: BlockStatement[303,340]
      body[0]: VariableDeclaration[306,324] kind="var"
        declarations: VariableDeclarator[310,323]
          id: Identifier[310,311] name="c"
          init: ChainExpression[314,323]
            expression: MemberExpression[314,323] optional
              object: Identifier[314,315] name="o"
              property: Identifier[317,323] name="method"
      body[1]: ReturnStatement[326,338]
        argument: CallExpression[333,337]
          callee: Identifier[333,334] name="c"
          arguments: Literal[335,336] value=2 raw="2"
  body[5]: ExpressionStatement[341,363]
    expression: CallExpression[341,362]
      callee: Identifier[341,354] name="collapsedCall"
      arguments: Identifier[355,361] name="target"
  body[6]: ExpressionStatement[364,455]
    expression: CallExpression[364,454]
      callee: Identifier[364,379] name="collapsedMember"
      arguments: ObjectExpression[380,453]
        properties: Property[383,451] kind="init"
          key: Identifier[383,389] name="method"
          value: FunctionExpression[391,451]
            params: Identifier[401,406] name="value"
            body: BlockStatement[408,451]
              body: ExpressionStatement[412,448]
                expression: CallExpression[412,447]
                  callee: MemberExpression[412,420]
                    object: Identifier[412,415] name="log"
                    property: Identifier[416,420] name="push"
                  arguments[0]: BinaryExpression[421,439] operator="==="
                    left: ThisExpression[421,425]
                    right: Identifier[430,439] name="undefined"
                  arguments[1]: Identifier[441,446] name="value"
  body[7]: ExpressionStatement[456,479]
    expression: CallExpression[456,478]
      callee: SequenceExpression[457,474]
        expressions[0]: Literal[457,458] value=1 raw="1"
        expressions[1]: ChainExpression[460,474]
          expression: CallExpression[460,474]
            callee: MemberExpression[460,472] optional
              object: Identifier[460,466] name="target"
              property: Identifier[468,472] name="make"
      arguments: Literal[476,477] value=3 raw="3"
  body[8]: ExpressionStatement[480,503]
    expression: CallExpression[480,502]
      callee: SequenceExpression[481,498]
        expressions[0]: Literal[481,482] value=1 raw="1"
        expressions[1]: ChainExpression[484,498]
          expression: MemberExpression[484,498] optional
            object: Identifier[484,490] name="target"
            property: Identifier[492,498] name="method"
      arguments: Literal[500,501] value=4 raw="4"
  body[9]: ExpressionStatement[504,528]
    expression: CallExpression[504,527]
      callee: MemberExpression[504,515]
        object: Identifier[504,511] name="console"
        property: Identifier[512,515] name="log"
      arguments: CallExpression[516,526]
        callee: MemberExpression[516,524]
          object: Identifier[516,519] name="log"
          property: Identifier[520,524] name="join"
```

## prints {"mode":"beautify"}: code

```
"use strict";
var log = [];
var target =
  {
    make: function() {
      return function(value) {
        log.push(this === undefined, value);
      };
    },
    method: function(value) {
      log.push(this === target, value);
    }
  };
function collapsedCall(o) {
  var c = o?.make();
  return c(1);
}
function collapsedMember(o) {
  var c = o?.method;
  return c(2);
}
collapsedCall(target);
collapsedMember(
  {
    method: function(value) {
      log.push(this === undefined, value);
    }
  }
);
(1, target?.make())(3);
(1, target?.method)(4);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
"use strict";var log=[];var target={make:function(){return function(value){log.push(this===undefined,value)}},method:function(value){log.push(this===target,value)}};function collapsedCall(o){var c=o?.make();return c(1)}function collapsedMember(o){var c=o?.method;return c(2)}collapsedCall(target);collapsedMember({method:function(value){log.push(this===undefined,value)}});(1,target?.make())(3);(1,target?.method)(4);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
"use strict";var log=[],target={make:function(){return function(value){log.push(this===void 0,value)}},method:function(value){log.push(this===target,value)}};function collapsedCall(o){return(o?.make())(1)}function collapsedMember(o){return(0,o?.method)(2)}collapsedCall(target),collapsedMember({method:function(value){log.push(this===void 0,value)}}),(target?.make())(3),(0,target?.method)(4),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
"use strict";var log=[],target={make:function(){return function(value){log.push(this===void 0,value)}},method:function(value){log.push(this===target,value)}};function collapsedCall(o){return(o?.make())(1)}function collapsedMember(o){return(0,o?.method)(2)}collapsedCall(target),collapsedMember({method:function(value){log.push(this===void 0,value)}}),(target?.make())(3),(0,target?.method)(4),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
"use strict";
var log = [];
var target = {
	make: function () {
		return function (value) {
			log.push(this === undefined, value);
		};
	},
	method: function (value) {
		log.push(this === target, value);
	}
};
function collapsedCall(o) {
	var c = o?.make();
	return c(1);
}
function collapsedMember(o) {
	var c = o?.method;
	return c(2);
}
collapsedCall(target);
collapsedMember({
	method: function (value) {
		log.push(this === undefined, value);
	}
});
(1, target?.make())(3);
(1, target?.method)(4);
console.log(log.join());

```
