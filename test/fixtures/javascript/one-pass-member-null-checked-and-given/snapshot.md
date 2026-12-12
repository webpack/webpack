## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,21] )[21,22] {[23,24] return[26,32] name[33,40] .[40,41] name[41,45] ==/!=/===/!==[46,48] null[49,53] ?[54,55] name[56,63] .[63,64] name[64,68] :[69,70] num[71,73] ;[73,74] }[75,76] function[77,85] name[86,93] ([93,94] name[94,101] )[101,102] {[103,104] return[106,112] name[113,120] .[120,121] name[121,125] ==/!=/===/!==[126,128] null[129,133] ?[134,135] num[136,138] :[139,140] name[141,148] .[148,149] name[149,153] ;[153,154] }[155,156] function[157,165] name[166,172] ([172,173] name[173,180] )[180,181] {[182,183] return[185,191] name[192,199] .[199,200] name[200,201] .[201,202] name[202,203] ==/!=/===/!==[204,206] null[207,211] ?[212,213] name[214,221] .[221,222] name[222,223] .[223,224] name[224,225] :[226,227] string[228,234|229,233]="none" ;[234,235] }[236,237] var[238,241] name[242,249] =[250,251] {[252,253] name[255,260] :[260,261] num[262,263] ,[263,264] name[266,269] name[270,274] ([274,275] )[275,276] {[277,278] return[281,287] ++/--[288,290] this[290,294] .[294,295] name[295,300] ;[300,301] }[303,304] }[305,306] ;[306,307] function[308,316] name[317,323] ([323,324] )[324,325] {[326,327] return[329,335] name[336,343] .[343,344] name[344,348] ==/!=/===/!==[349,351] null[352,356] ?[357,358] name[359,366] .[366,367] name[367,371] :[372,373] num[374,375] ;[375,376] }[377,378] name[379,386] .[386,387] name[387,390] ([390,391] name[393,397] ([397,398] {[398,399] name[400,404] :[404,405] num[406,407] }[408,409] )[409,410] ,[410,411] name[413,417] ([417,418] {[418,419] }[419,420] )[420,421] ,[421,422] name[424,431] ([431,432] {[432,433] name[434,438] :[438,439] null[440,444] }[445,446] )[446,447] ,[447,448] name[450,456] ([456,457] {[457,458] name[459,460] :[460,461] {[462,463] name[464,465] :[465,466] false[467,472] }[473,474] }[475,476] )[476,477] ,[477,478] name[480,486] ([486,487] )[487,488] )[489,490] ;[490,491] end=492
```

## parses: tree

```
Program[0,492] sourceType="module"
  body[0]: FunctionDeclaration[0,76]
    id: Identifier[9,13] name="size"
    params: Identifier[14,21] name="options"
    body: BlockStatement[23,76]
      body: ReturnStatement[26,74]
        argument: ConditionalExpression[33,73]
          test: BinaryExpression[33,53] operator="!="
            left: MemberExpression[33,45]
              object: Identifier[33,40] name="options"
              property: Identifier[41,45] name="size"
            right: Literal[49,53] raw="null"
          consequent: MemberExpression[56,68]
            object: Identifier[56,63] name="options"
            property: Identifier[64,68] name="size"
          alternate: Literal[71,73] value=10 raw="10"
  body[1]: FunctionDeclaration[77,156]
    id: Identifier[86,93] name="swapped"
    params: Identifier[94,101] name="options"
    body: BlockStatement[103,156]
      body: ReturnStatement[106,154]
        argument: ConditionalExpression[113,153]
          test: BinaryExpression[113,133] operator="=="
            left: MemberExpression[113,125]
              object: Identifier[113,120] name="options"
              property: Identifier[121,125] name="size"
            right: Literal[129,133] raw="null"
          consequent: Literal[136,138] value=10 raw="10"
          alternate: MemberExpression[141,153]
            object: Identifier[141,148] name="options"
            property: Identifier[149,153] name="size"
  body[2]: FunctionDeclaration[157,237]
    id: Identifier[166,172] name="nested"
    params: Identifier[173,180] name="options"
    body: BlockStatement[182,237]
      body: ReturnStatement[185,235]
        argument: ConditionalExpression[192,234]
          test: BinaryExpression[192,211] operator="!="
            left: MemberExpression[192,203]
              object: MemberExpression[192,201]
                object: Identifier[192,199] name="options"
                property: Identifier[200,201] name="a"
              property: Identifier[202,203] name="b"
            right: Literal[207,211] raw="null"
          consequent: MemberExpression[214,225]
            object: MemberExpression[214,223]
              object: Identifier[214,221] name="options"
              property: Identifier[222,223] name="a"
            property: Identifier[224,225] name="b"
          alternate: Literal[228,234] value="none" raw="\"none\""
  body[3]: VariableDeclaration[238,307] kind="var"
    declarations: VariableDeclarator[242,306]
      id: Identifier[242,249] name="counter"
      init: ObjectExpression[252,306]
        properties[0]: Property[255,263] kind="init"
          key: Identifier[255,260] name="count"
          value: Literal[262,263] value=0 raw="0"
        properties[1]: Property[266,304] kind="get"
          key: Identifier[270,274] name="next"
          value: FunctionExpression[274,304]
            body: BlockStatement[277,304]
              body: ReturnStatement[281,301]
                argument: UpdateExpression[288,300] prefix operator="++"
                  argument: MemberExpression[290,300]
                    object: ThisExpression[290,294]
                    property: Identifier[295,300] name="count"
  body[4]: FunctionDeclaration[308,378]
    id: Identifier[317,323] name="getter"
    body: BlockStatement[326,378]
      body: ReturnStatement[329,376]
        argument: ConditionalExpression[336,375]
          test: BinaryExpression[336,356] operator="!="
            left: MemberExpression[336,348]
              object: Identifier[336,343] name="counter"
              property: Identifier[344,348] name="next"
            right: Literal[352,356] raw="null"
          consequent: MemberExpression[359,371]
            object: Identifier[359,366] name="counter"
            property: Identifier[367,371] name="next"
          alternate: Literal[374,375] value=0 raw="0"
  body[5]: ExpressionStatement[379,491]
    expression: CallExpression[379,490]
      callee: MemberExpression[379,390]
        object: Identifier[379,386] name="console"
        property: Identifier[387,390] name="log"
      arguments[0]: CallExpression[393,410]
        callee: Identifier[393,397] name="size"
        arguments: ObjectExpression[398,409]
          properties: Property[400,407] kind="init"
            key: Identifier[400,404] name="size"
            value: Literal[406,407] value=0 raw="0"
      arguments[1]: CallExpression[413,421]
        callee: Identifier[413,417] name="size"
        arguments: ObjectExpression[418,420]
      arguments[2]: CallExpression[424,447]
        callee: Identifier[424,431] name="swapped"
        arguments: ObjectExpression[432,446]
          properties: Property[434,444] kind="init"
            key: Identifier[434,438] name="size"
            value: Literal[440,444] raw="null"
      arguments[3]: CallExpression[450,477]
        callee: Identifier[450,456] name="nested"
        arguments: ObjectExpression[457,476]
          properties: Property[459,474] kind="init"
            key: Identifier[459,460] name="a"
            value: ObjectExpression[462,474]
              properties: Property[464,472] kind="init"
                key: Identifier[464,465] name="b"
                value: Literal[467,472] value=false raw="false"
      arguments[4]: CallExpression[480,488]
        callee: Identifier[480,486] name="getter"
```

## prints {"mode":"beautify"}: code

```
function size(options) {
  return options.size != null ? options.size : 10;
}
function swapped(options) {
  return options.size == null ? 10 : options.size;
}
function nested(options) {
  return options.a.b != null ? options.a.b : "none";
}
var counter =
  {
    count: 0,
    get next() {
      return ++this.count;
    }
  };
function getter() {
  return counter.next != null ? counter.next : 0;
}
console.log(
  size({ size: 0 }),
  size({}),
  swapped({ size: null }),
  nested({ a: { b: false } }),
  getter()
);
```

## prints {"mode":"minify"}: code

```
function size(options){return options.size!=null?options.size:10}function swapped(options){return options.size==null?10:options.size}function nested(options){return options.a.b!=null?options.a.b:"none"}var counter={count:0,get next(){return++this.count}};function getter(){return counter.next!=null?counter.next:0}console.log(size({size:0}),size({}),swapped({size:null}),nested({a:{b:false}}),getter());
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function size(options){return options.size??10}function swapped(options){return options.size??10}function nested(options){return options.a.b??`none`}var counter={count:0,get next(){return++this.count}};function getter(){return counter.next!=null?counter.next:0}console.log(size({size:0}),size({}),swapped({size:null}),nested({a:{b:!1}}),getter());
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020}: code

```
function size(n){return n.size??10}function swapped(n){return n.size??10}function nested(n){return n.a.b??`none`}var counter={count:0,get next(){return++this.count}};function getter(){return counter.next!=null?counter.next:0}console.log(size({size:0}),size({}),swapped({size:null}),nested({a:{b:!1}}),getter());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function size(options){return options.size!=null?options.size:10}function swapped(options){return options.size==null?10:options.size}function nested(options){return options.a.b!=null?options.a.b:"none"}var counter={count:0,get next(){return++this.count}};function getter(){return counter.next!=null?counter.next:0}console.log(size({size:0}),size({}),swapped({size:null}),nested({a:{b:!1}}),getter());
```

## prints {"mode":"copy"}: code

```
function size(options) {
	return options.size != null ? options.size : 10;
}
function swapped(options) {
	return options.size == null ? 10 : options.size;
}
function nested(options) {
	return options.a.b != null ? options.a.b : "none";
}
var counter = {
	count: 0,
	get next() {
		return ++this.count;
	}
};
function getter() {
	return counter.next != null ? counter.next : 0;
}
console.log(
	size({ size: 0 }),
	size({}),
	swapped({ size: null }),
	nested({ a: { b: false } }),
	getter()
);

```
