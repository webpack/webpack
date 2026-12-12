## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,21] )[21,22] {[23,24] return[26,32] name[33,40] .[40,41] name[41,45] ?[46,47] name[48,55] .[55,56] name[56,60] :[61,62] string[63,74|64,73]="anonymous" ;[74,75] }[76,77] function[78,86] name[87,93] ([93,94] name[94,101] )[101,102] {[103,104] return[106,112] name[113,120] .[120,121] name[121,122] .[122,123] name[123,124] ?[125,126] name[127,134] .[134,135] name[135,136] .[136,137] name[137,138] :[139,140] num[141,142] ;[142,143] }[144,145] function[146,154] name[155,162] ([162,163] name[163,167] )[167,168] {[169,170] return[172,178] name[179,183] [[183,184] num[184,185] ][185,186] ?[187,188] name[189,193] [[193,194] num[194,195] ][195,196] :[197,198] string[199,205|200,204]="none" ;[205,206] }[207,208] function[209,217] name[218,225] ([225,226] name[226,233] )[233,234] {[235,236] try[238,241] {[242,243] return[246,252] name[253,260] .[260,261] name[261,265] ?[266,267] name[268,275] .[275,276] name[276,280] :[281,282] string[283,294|284,293]="anonymous" ;[294,295] }[297,298] catch[299,304] ([305,306] name[306,311] )[311,312] {[313,314] return[317,323] name[324,329] .[329,330] name[330,334] ;[334,335] }[337,338] }[339,340] var[341,344] name[345,352] =[353,354] {[355,356] name[358,363] :[363,364] num[365,366] ,[366,367] name[369,372] name[373,377] ([377,378] )[378,379] {[380,381] return[384,390] ++/--[391,393] this[393,397] .[397,398] name[398,403] ;[403,404] }[406,407] }[408,409] ;[409,410] function[411,419] name[420,426] ([426,427] )[427,428] {[429,430] return[432,438] name[439,446] .[446,447] name[447,451] ?[452,453] name[454,461] .[461,462] name[462,466] :[467,468] num[469,470] ;[470,471] }[472,473] name[474,481] .[481,482] name[482,485] ([485,486] name[488,492] ([492,493] {[493,494] name[495,499] :[499,500] string[501,504|502,503]="x" }[505,506] )[506,507] ,[507,508] name[510,514] ([514,515] {[515,516] }[516,517] )[517,518] ,[518,519] name[521,527] ([527,528] {[528,529] name[530,531] :[531,532] {[533,534] name[535,536] :[536,537] num[538,539] }[540,541] }[542,543] )[543,544] ,[544,545] name[547,554] ([554,555] [[555,556] ][556,557] )[557,558] ,[558,559] name[561,568] ([568,569] null[569,573] )[573,574] ,[574,575] name[577,583] ([583,584] )[584,585] )[586,587] ;[587,588] end=589
```

## parses: tree

```
Program[0,589] sourceType="module"
  body[0]: FunctionDeclaration[0,77]
    id: Identifier[9,13] name="name"
    params: Identifier[14,21] name="options"
    body: BlockStatement[23,77]
      body: ReturnStatement[26,75]
        argument: ConditionalExpression[33,74]
          test: MemberExpression[33,45]
            object: Identifier[33,40] name="options"
            property: Identifier[41,45] name="name"
          consequent: MemberExpression[48,60]
            object: Identifier[48,55] name="options"
            property: Identifier[56,60] name="name"
          alternate: Literal[63,74] value="anonymous" raw="\"anonymous\""
  body[1]: FunctionDeclaration[78,145]
    id: Identifier[87,93] name="nested"
    params: Identifier[94,101] name="options"
    body: BlockStatement[103,145]
      body: ReturnStatement[106,143]
        argument: ConditionalExpression[113,142]
          test: MemberExpression[113,124]
            object: MemberExpression[113,122]
              object: Identifier[113,120] name="options"
              property: Identifier[121,122] name="a"
            property: Identifier[123,124] name="b"
          consequent: MemberExpression[127,138]
            object: MemberExpression[127,136]
              object: Identifier[127,134] name="options"
              property: Identifier[135,136] name="a"
            property: Identifier[137,138] name="b"
          alternate: Literal[141,142] value=0 raw="0"
  body[2]: FunctionDeclaration[146,208]
    id: Identifier[155,162] name="indexed"
    params: Identifier[163,167] name="list"
    body: BlockStatement[169,208]
      body: ReturnStatement[172,206]
        argument: ConditionalExpression[179,205]
          test: MemberExpression[179,186] computed
            object: Identifier[179,183] name="list"
            property: Literal[184,185] value=0 raw="0"
          consequent: MemberExpression[189,196] computed
            object: Identifier[189,193] name="list"
            property: Literal[194,195] value=0 raw="0"
          alternate: Literal[199,205] value="none" raw="\"none\""
  body[3]: FunctionDeclaration[209,340]
    id: Identifier[218,225] name="missing"
    params: Identifier[226,233] name="options"
    body: BlockStatement[235,340]
      body: TryStatement[238,338]
        block: BlockStatement[242,298]
          body: ReturnStatement[246,295]
            argument: ConditionalExpression[253,294]
              test: MemberExpression[253,265]
                object: Identifier[253,260] name="options"
                property: Identifier[261,265] name="name"
              consequent: MemberExpression[268,280]
                object: Identifier[268,275] name="options"
                property: Identifier[276,280] name="name"
              alternate: Literal[283,294] value="anonymous" raw="\"anonymous\""
        handler: CatchClause[299,338]
          param: Identifier[306,311] name="error"
          body: BlockStatement[313,338]
            body: ReturnStatement[317,335]
              argument: MemberExpression[324,334]
                object: Identifier[324,329] name="error"
                property: Identifier[330,334] name="name"
  body[4]: VariableDeclaration[341,410] kind="var"
    declarations: VariableDeclarator[345,409]
      id: Identifier[345,352] name="counter"
      init: ObjectExpression[355,409]
        properties[0]: Property[358,366] kind="init"
          key: Identifier[358,363] name="count"
          value: Literal[365,366] value=0 raw="0"
        properties[1]: Property[369,407] kind="get"
          key: Identifier[373,377] name="next"
          value: FunctionExpression[377,407]
            body: BlockStatement[380,407]
              body: ReturnStatement[384,404]
                argument: UpdateExpression[391,403] prefix operator="++"
                  argument: MemberExpression[393,403]
                    object: ThisExpression[393,397]
                    property: Identifier[398,403] name="count"
  body[5]: FunctionDeclaration[411,473]
    id: Identifier[420,426] name="getter"
    body: BlockStatement[429,473]
      body: ReturnStatement[432,471]
        argument: ConditionalExpression[439,470]
          test: MemberExpression[439,451]
            object: Identifier[439,446] name="counter"
            property: Identifier[447,451] name="next"
          consequent: MemberExpression[454,466]
            object: Identifier[454,461] name="counter"
            property: Identifier[462,466] name="next"
          alternate: Literal[469,470] value=0 raw="0"
  body[6]: ExpressionStatement[474,588]
    expression: CallExpression[474,587]
      callee: MemberExpression[474,485]
        object: Identifier[474,481] name="console"
        property: Identifier[482,485] name="log"
      arguments[0]: CallExpression[488,507]
        callee: Identifier[488,492] name="name"
        arguments: ObjectExpression[493,506]
          properties: Property[495,504] kind="init"
            key: Identifier[495,499] name="name"
            value: Literal[501,504] value="x" raw="\"x\""
      arguments[1]: CallExpression[510,518]
        callee: Identifier[510,514] name="name"
        arguments: ObjectExpression[515,517]
      arguments[2]: CallExpression[521,544]
        callee: Identifier[521,527] name="nested"
        arguments: ObjectExpression[528,543]
          properties: Property[530,541] kind="init"
            key: Identifier[530,531] name="a"
            value: ObjectExpression[533,541]
              properties: Property[535,539] kind="init"
                key: Identifier[535,536] name="b"
                value: Literal[538,539] value=2 raw="2"
      arguments[3]: CallExpression[547,558]
        callee: Identifier[547,554] name="indexed"
        arguments: ArrayExpression[555,557]
      arguments[4]: CallExpression[561,574]
        callee: Identifier[561,568] name="missing"
        arguments: Literal[569,573] raw="null"
      arguments[5]: CallExpression[577,585]
        callee: Identifier[577,583] name="getter"
```

## prints {"mode":"beautify"}: code

```
function name(options) {
  return options.name ? options.name : "anonymous";
}
function nested(options) {
  return options.a.b ? options.a.b : 0;
}
function indexed(list) {
  return list[0] ? list[0] : "none";
}
function missing(options) {
  try {
    return options.name ? options.name : "anonymous";
  } catch (error) {
    return error.name;
  }
}
var counter =
  {
    count: 0,
    get next() {
      return ++this.count;
    }
  };
function getter() {
  return counter.next ? counter.next : 0;
}
console.log(
  name({ name: "x" }),
  name({}),
  nested({ a: { b: 2 } }),
  indexed([]),
  missing(null),
  getter()
);
```

## prints {"mode":"minify"}: code

```
function name(options){return options.name?options.name:"anonymous"}function nested(options){return options.a.b?options.a.b:0}function indexed(list){return list[0]?list[0]:"none"}function missing(options){try{return options.name?options.name:"anonymous"}catch(error){return error.name}}var counter={count:0,get next(){return++this.count}};function getter(){return counter.next?counter.next:0}console.log(name({name:"x"}),name({}),nested({a:{b:2}}),indexed([]),missing(null),getter());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function name(options){return options.name||"anonymous"}function nested(options){return options.a.b||0}function indexed(list){return list[0]||"none"}function missing(options){try{return options.name||"anonymous"}catch(error){return error.name}}var counter={count:0,get next(){return++this.count}};function getter(){return counter.next?counter.next:0}console.log(name({name:"x"}),name({}),nested({a:{b:2}}),indexed([]),missing(null),getter());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function name(n){return n.name||"anonymous"}function nested(n){return n.a.b||0}function indexed(n){return n[0]||"none"}function missing(n){try{return n.name||"anonymous"}catch(n){return n.name}}var counter={count:0,get next(){return++this.count}};function getter(){return counter.next?counter.next:0}console.log(name({name:"x"}),name({}),nested({a:{b:2}}),indexed([]),missing(null),getter());
```

## prints {"mode":"copy"}: code

```
function name(options) {
	return options.name ? options.name : "anonymous";
}
function nested(options) {
	return options.a.b ? options.a.b : 0;
}
function indexed(list) {
	return list[0] ? list[0] : "none";
}
function missing(options) {
	try {
		return options.name ? options.name : "anonymous";
	} catch (error) {
		return error.name;
	}
}
var counter = {
	count: 0,
	get next() {
		return ++this.count;
	}
};
function getter() {
	return counter.next ? counter.next : 0;
}
console.log(
	name({ name: "x" }),
	name({}),
	nested({ a: { b: 2 } }),
	indexed([]),
	missing(null),
	getter()
);

```
