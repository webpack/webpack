## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,23] )[23,24] {[25,26] return[28,34] name[35,42] .[42,43] name[43,48] ==/!=/===/!==[49,51] null[52,56] ?[57,58] name[59,66] .[66,67] name[67,72] .[72,73] name[73,79] :[80,81] void[82,86] num[87,88] ;[88,89] }[90,91] function[92,100] name[101,107] ([107,108] name[108,115] )[115,116] {[117,118] return[120,126] name[127,134] .[134,135] name[135,142] ==/!=/===/!==[143,145] null[146,150] ?[151,152] name[153,162] :[163,164] name[165,172] .[172,173] name[173,180] ([180,181] num[181,182] )[182,183] ;[183,184] }[185,186] function[187,195] name[196,202] ([202,203] name[203,210] )[210,211] {[212,213] return[215,221] name[222,229] .[229,230] name[230,236] ==/!=/===/!==[237,239] null[240,244] ?[245,246] name[247,254] .[254,255] name[255,261] .[261,262] name[262,266] ([266,267] )[267,268] :[269,270] void[271,275] num[276,277] ;[277,278] }[279,280] var[281,284] name[285,292] =[293,294] {[295,296] name[298,303] :[303,304] num[305,306] ,[306,307] name[309,312] name[313,317] ([317,318] )[318,319] {[320,321] return[324,330] {[331,332] name[333,338] :[338,339] ++/--[340,342] this[342,346] .[346,347] name[347,352] }[353,354] ;[354,355] }[357,358] }[359,360] ;[360,361] function[362,370] name[371,377] ([377,378] )[378,379] {[380,381] return[383,389] name[390,397] .[397,398] name[398,402] ==/!=/===/!==[403,405] null[406,410] ?[411,412] name[413,420] .[420,421] name[421,425] .[425,426] name[426,431] :[432,433] void[434,438] num[439,440] ;[440,441] }[442,443] name[444,451] .[451,452] name[452,455] ([455,456] name[458,464] ([464,465] {[465,466] name[467,472] :[472,473] [[474,475] num[475,476] ,[476,477] num[478,479] ][479,480] }[481,482] )[482,483] ,[483,484] name[486,492] ([492,493] {[493,494] name[495,500] :[500,501] null[502,506] }[507,508] )[508,509] ,[509,510] name[512,518] ([518,519] {[519,520] name[521,528] :[528,529] ([530,531] name[531,532] )[532,533] =>[534,536] name[537,538] *[539,540] num[541,542] }[543,544] )[544,545] ,[545,546] name[548,554] ([554,555] {[555,556] }[556,557] )[557,558] ,[558,559] name[561,567] ([567,568] {[568,569] name[572,578] :[578,579] {[580,581] name[585,590] :[590,591] string[592,595|593,594]="t" ,[595,596] name[600,604] ([604,605] )[605,606] {[607,608] return[613,619] this[620,624] .[624,625] name[625,630] ;[630,631] }[635,636] }[639,640] }[642,643] )[643,644] ,[644,645] name[647,653] ([653,654] )[654,655] )[656,657] ;[657,658] end=659
```

## parses: tree

```
Program[0,659] sourceType="module"
  body[0]: FunctionDeclaration[0,91]
    id: Identifier[9,15] name="length"
    params: Identifier[16,23] name="options"
    body: BlockStatement[25,91]
      body: ReturnStatement[28,89]
        argument: ConditionalExpression[35,88]
          test: BinaryExpression[35,56] operator="!="
            left: MemberExpression[35,48]
              object: Identifier[35,42] name="options"
              property: Identifier[43,48] name="items"
            right: Literal[52,56] raw="null"
          consequent: MemberExpression[59,79]
            object: MemberExpression[59,72]
              object: Identifier[59,66] name="options"
              property: Identifier[67,72] name="items"
            property: Identifier[73,79] name="length"
          alternate: UnaryExpression[82,88] prefix operator="void"
            argument: Literal[87,88] value=0 raw="0"
  body[1]: FunctionDeclaration[92,186]
    id: Identifier[101,107] name="called"
    params: Identifier[108,115] name="options"
    body: BlockStatement[117,186]
      body: ReturnStatement[120,184]
        argument: ConditionalExpression[127,183]
          test: BinaryExpression[127,150] operator="=="
            left: MemberExpression[127,142]
              object: Identifier[127,134] name="options"
              property: Identifier[135,142] name="handler"
            right: Literal[146,150] raw="null"
          consequent: Identifier[153,162] name="undefined"
          alternate: CallExpression[165,183]
            callee: MemberExpression[165,180]
              object: Identifier[165,172] name="options"
              property: Identifier[173,180] name="handler"
            arguments: Literal[181,182] value=2 raw="2"
  body[2]: FunctionDeclaration[187,280]
    id: Identifier[196,202] name="method"
    params: Identifier[203,210] name="options"
    body: BlockStatement[212,280]
      body: ReturnStatement[215,278]
        argument: ConditionalExpression[222,277]
          test: BinaryExpression[222,244] operator="!="
            left: MemberExpression[222,236]
              object: Identifier[222,229] name="options"
              property: Identifier[230,236] name="target"
            right: Literal[240,244] raw="null"
          consequent: CallExpression[247,268]
            callee: MemberExpression[247,266]
              object: MemberExpression[247,261]
                object: Identifier[247,254] name="options"
                property: Identifier[255,261] name="target"
              property: Identifier[262,266] name="name"
          alternate: UnaryExpression[271,277] prefix operator="void"
            argument: Literal[276,277] value=0 raw="0"
  body[3]: VariableDeclaration[281,361] kind="var"
    declarations: VariableDeclarator[285,360]
      id: Identifier[285,292] name="counter"
      init: ObjectExpression[295,360]
        properties[0]: Property[298,306] kind="init"
          key: Identifier[298,303] name="count"
          value: Literal[305,306] value=0 raw="0"
        properties[1]: Property[309,358] kind="get"
          key: Identifier[313,317] name="next"
          value: FunctionExpression[317,358]
            body: BlockStatement[320,358]
              body: ReturnStatement[324,355]
                argument: ObjectExpression[331,354]
                  properties: Property[333,352] kind="init"
                    key: Identifier[333,338] name="value"
                    value: UpdateExpression[340,352] prefix operator="++"
                      argument: MemberExpression[342,352]
                        object: ThisExpression[342,346]
                        property: Identifier[347,352] name="count"
  body[4]: FunctionDeclaration[362,443]
    id: Identifier[371,377] name="getter"
    body: BlockStatement[380,443]
      body: ReturnStatement[383,441]
        argument: ConditionalExpression[390,440]
          test: BinaryExpression[390,410] operator="!="
            left: MemberExpression[390,402]
              object: Identifier[390,397] name="counter"
              property: Identifier[398,402] name="next"
            right: Literal[406,410] raw="null"
          consequent: MemberExpression[413,431]
            object: MemberExpression[413,425]
              object: Identifier[413,420] name="counter"
              property: Identifier[421,425] name="next"
            property: Identifier[426,431] name="value"
          alternate: UnaryExpression[434,440] prefix operator="void"
            argument: Literal[439,440] value=0 raw="0"
  body[5]: ExpressionStatement[444,658]
    expression: CallExpression[444,657]
      callee: MemberExpression[444,455]
        object: Identifier[444,451] name="console"
        property: Identifier[452,455] name="log"
      arguments[0]: CallExpression[458,483]
        callee: Identifier[458,464] name="length"
        arguments: ObjectExpression[465,482]
          properties: Property[467,480] kind="init"
            key: Identifier[467,472] name="items"
            value: ArrayExpression[474,480]
              elements[0]: Literal[475,476] value=1 raw="1"
              elements[1]: Literal[478,479] value=2 raw="2"
      arguments[1]: CallExpression[486,509]
        callee: Identifier[486,492] name="length"
        arguments: ObjectExpression[493,508]
          properties: Property[495,506] kind="init"
            key: Identifier[495,500] name="items"
            value: Literal[502,506] raw="null"
      arguments[2]: CallExpression[512,545]
        callee: Identifier[512,518] name="called"
        arguments: ObjectExpression[519,544]
          properties: Property[521,542] kind="init"
            key: Identifier[521,528] name="handler"
            value: ArrowFunctionExpression[530,542] expression
              params: Identifier[531,532] name="n"
              body: BinaryExpression[537,542] operator="*"
                left: Identifier[537,538] name="n"
                right: Literal[541,542] value=2 raw="2"
      arguments[3]: CallExpression[548,558]
        callee: Identifier[548,554] name="called"
        arguments: ObjectExpression[555,557]
      arguments[4]: CallExpression[561,644]
        callee: Identifier[561,567] name="method"
        arguments: ObjectExpression[568,643]
          properties: Property[572,640] kind="init"
            key: Identifier[572,578] name="target"
            value: ObjectExpression[580,640]
              properties[0]: Property[585,595] kind="init"
                key: Identifier[585,590] name="label"
                value: Literal[592,595] value="t" raw="\"t\""
              properties[1]: Property[600,636] method kind="init"
                key: Identifier[600,604] name="name"
                value: FunctionExpression[604,636]
                  body: BlockStatement[607,636]
                    body: ReturnStatement[613,631]
                      argument: MemberExpression[620,630]
                        object: ThisExpression[620,624]
                        property: Identifier[625,630] name="label"
      arguments[5]: CallExpression[647,655]
        callee: Identifier[647,653] name="getter"
```

## prints {"mode":"beautify"}: code

```
function length(options) {
  return options.items != null ? options.items.length : void 0;
}
function called(options) {
  return options.handler == null ? undefined : options.handler(2);
}
function method(options) {
  return options.target != null ? options.target.name() : void 0;
}
var counter =
  {
    count: 0,
    get next() {
      return { value: ++this.count };
    }
  };
function getter() {
  return counter.next != null ? counter.next.value : void 0;
}
console.log(
  length({ items: [1, 2] }),
  length({ items: null }),
  called({ handler: n => n * 2 }),
  called({}),
  method(
    {
      target: {
        label: "t",
        name() {
          return this.label;
        }
      }
    }
  ),
  getter()
);
```

## prints {"mode":"minify"}: code

```
function length(options){return options.items!=null?options.items.length:void 0}function called(options){return options.handler==null?undefined:options.handler(2)}function method(options){return options.target!=null?options.target.name():void 0}var counter={count:0,get next(){return{value:++this.count}}};function getter(){return counter.next!=null?counter.next.value:void 0}console.log(length({items:[1,2]}),length({items:null}),called({handler:n=>n*2}),called({}),method({target:{label:"t",name(){return this.label}}}),getter());
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function length(options){return options.items?.length}function called(options){return options.handler?.(2)}function method(options){return options.target?.name()}var counter={count:0,get next(){return{value:++this.count}}};function getter(){return counter.next!=null?counter.next.value:void 0}console.log(length({items:[1,2]}),length({items:null}),called({handler:n=>n*2}),called({}),method({target:{label:`t`,name(){return this.label}}}),getter());
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020}: code

```
function length(t){return t.items?.length}function called(t){return t.handler?.(2)}function method(t){return t.target?.name()}var counter={count:0,get next(){return{value:++this.count}}};function getter(){return counter.next!=null?counter.next.value:void 0}console.log(length({items:[1,2]}),length({items:null}),called({handler:t=>t*2}),called({}),method({target:{label:`t`,name(){return this.label}}}),getter());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function length(options){return options.items!=null?options.items.length:void 0}function called(options){return options.handler==null?void 0:options.handler(2)}function method(options){return options.target!=null?options.target.name():void 0}var counter={count:0,get next(){return{value:++this.count}}};function getter(){return counter.next!=null?counter.next.value:void 0}console.log(length({items:[1,2]}),length({items:null}),called({handler:n=>n*2}),called({}),method({target:{label:"t",name(){return this.label}}}),getter());
```

## prints {"mode":"copy"}: code

```
function length(options) {
	return options.items != null ? options.items.length : void 0;
}
function called(options) {
	return options.handler == null ? undefined : options.handler(2);
}
function method(options) {
	return options.target != null ? options.target.name() : void 0;
}
var counter = {
	count: 0,
	get next() {
		return { value: ++this.count };
	}
};
function getter() {
	return counter.next != null ? counter.next.value : void 0;
}
console.log(
	length({ items: [1, 2] }),
	length({ items: null }),
	called({ handler: (n) => n * 2 }),
	called({}),
	method({
		target: {
			label: "t",
			name() {
				return this.label;
			}
		}
	}),
	getter()
);

```
