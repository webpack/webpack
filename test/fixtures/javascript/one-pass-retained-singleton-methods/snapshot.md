## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,23] )[23,24] {[25,26] return[28,34] name[35,41] .[41,42] name[42,46] ([46,47] {[47,48] num[49,50] :[50,51] string[52,55|53,54]="x" }[56,57] )[57,58] ;[58,59] }[60,61] name[62,69] .[69,70] name[70,73] ([73,74] name[74,81] ([81,82] {[82,83] name[84,88] ([88,89] )[89,90] {[91,92] return[93,99] [[100,101] string[101,109|102,108]="custom" ][109,110] ;[110,111] }[112,113] }[114,115] )[115,116] .[116,117] name[117,121] ([121,122] string[122,125|123,124]="," )[125,126] )[126,127] ;[127,128] const[129,134] name[135,143] =[144,145] {[146,147] [[149,150] name[150,156] .[156,157] name[157,165] ][165,166] ([166,167] )[167,168] {[169,170] return[173,179] {[180,181] name[185,189] ([189,190] )[190,191] {[192,193] return[198,204] {[205,206] name[207,211] :[211,212] true[213,217] }[218,219] ;[219,220] }[224,225] }[228,229] ;[229,230] }[232,233] }[234,235] ;[235,236] name[237,244] .[244,245] name[245,248] ([248,249] [[249,250] ...[250,253] name[253,261] ][261,262] .[262,263] name[263,269] )[269,270] ;[270,271] name[272,279] .[279,280] name[280,283] ([283,284] {[284,285] name[286,291] name[292,296] ([296,297] )[297,298] {[299,300] return[301,307] name[308,313] num[314,315] ;[315,316] }[317,318] }[319,320] .[320,321] name[321,325] .[325,326] name[326,330] )[330,331] ;[331,332] end=333
```

## parses: tree

```
Program[0,333] sourceType="module"
  body[0]: FunctionDeclaration[0,61]
    id: Identifier[9,16] name="getKeys"
    params: Identifier[17,23] name="object"
    body: BlockStatement[25,61]
      body: ReturnStatement[28,59]
        argument: CallExpression[35,58]
          callee: MemberExpression[35,46]
            object: Identifier[35,41] name="object"
            property: Identifier[42,46] name="keys"
          arguments: ObjectExpression[47,57]
            properties: Property[49,55] kind="init"
              key: Literal[49,50] value=1 raw="1"
              value: Literal[52,55] value="x" raw="\"x\""
  body[1]: ExpressionStatement[62,128]
    expression: CallExpression[62,127]
      callee: MemberExpression[62,73]
        object: Identifier[62,69] name="console"
        property: Identifier[70,73] name="log"
      arguments: CallExpression[74,126]
        callee: MemberExpression[74,121]
          object: CallExpression[74,116]
            callee: Identifier[74,81] name="getKeys"
            arguments: ObjectExpression[82,115]
              properties: Property[84,113] method kind="init"
                key: Identifier[84,88] name="keys"
                value: FunctionExpression[88,113]
                  body: BlockStatement[91,113]
                    body: ReturnStatement[93,111]
                      argument: ArrayExpression[100,110]
                        elements: Literal[101,109] value="custom" raw="\"custom\""
          property: Identifier[117,121] name="join"
        arguments: Literal[122,125] value="," raw="\",\""
  body[2]: VariableDeclaration[129,236] kind="const"
    declarations: VariableDeclarator[135,235]
      id: Identifier[135,143] name="iterable"
      init: ObjectExpression[146,235]
        properties: Property[149,233] computed method kind="init"
          key: MemberExpression[150,165]
            object: Identifier[150,156] name="Symbol"
            property: Identifier[157,165] name="iterator"
          value: FunctionExpression[166,233]
            body: BlockStatement[169,233]
              body: ReturnStatement[173,230]
                argument: ObjectExpression[180,229]
                  properties: Property[185,225] method kind="init"
                    key: Identifier[185,189] name="next"
                    value: FunctionExpression[189,225]
                      body: BlockStatement[192,225]
                        body: ReturnStatement[198,220]
                          argument: ObjectExpression[205,219]
                            properties: Property[207,217] kind="init"
                              key: Identifier[207,211] name="done"
                              value: Literal[213,217] value=true raw="true"
  body[3]: ExpressionStatement[237,271]
    expression: CallExpression[237,270]
      callee: MemberExpression[237,248]
        object: Identifier[237,244] name="console"
        property: Identifier[245,248] name="log"
      arguments: MemberExpression[249,269]
        object: ArrayExpression[249,262]
          elements: SpreadElement[250,261]
            argument: Identifier[253,261] name="iterable"
        property: Identifier[263,269] name="length"
  body[4]: ExpressionStatement[272,332]
    expression: CallExpression[272,331]
      callee: MemberExpression[272,283]
        object: Identifier[272,279] name="console"
        property: Identifier[280,283] name="log"
      arguments: MemberExpression[284,330]
        object: MemberExpression[284,325]
          object: ObjectExpression[284,320]
            properties: Property[286,318] method kind="init"
              key: Identifier[292,296] name="task"
              value: FunctionExpression[296,318] async
                body: BlockStatement[299,318]
                  body: ReturnStatement[301,316]
                    argument: AwaitExpression[308,315]
                      argument: Literal[314,315] value=1 raw="1"
          property: Identifier[321,325] name="task"
        property: Identifier[326,330] name="name"
```

## prints {"mode":"beautify"}: code

```
function getKeys(object) {
  return object.keys({ 1: "x" });
}
console.log(
  getKeys(
    {
      keys() {
        return ["custom"];
      }
    }
  )
    .join(",")
);
const iterable =
  {
    [Symbol.iterator]() {
      return {
        next() {
          return { done: true };
        }
      };
    }
  };
console.log([...iterable].length);
console.log(
  {
    async task() {
      return await 1;
    }
  }.task
    .name
);
```

## prints {"mode":"minify"}: code

```
function getKeys(object){return object.keys({1:"x"})}console.log(getKeys({keys(){return["custom"]}}).join(","));const iterable={[Symbol.iterator](){return{next(){return{done:true}}}}};console.log([...iterable].length);console.log({async task(){return await 1}}.task.name);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function getKeys(object){return object.keys({1:`x`})}console.log(getKeys({keys:()=>[`custom`]}).join(`,`));const iterable={[Symbol.iterator]:()=>({next:()=>({done:!0})})};console.log([...iterable].length),console.log({task:async()=>await 1}.task.name);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
function getKeys(e){return e.keys({1:`x`})}console.log(getKeys({keys:()=>[`custom`]}).join(`,`));const iterable={[Symbol.iterator]:()=>({next:()=>({done:!0})})};console.log([...iterable].length),console.log({task:async()=>await 1}.task.name);
```

## prints {"mode":"copy"}: code

```
function getKeys(object) {
	return object.keys({ 1: "x" });
}
console.log(getKeys({ keys() { return ["custom"]; } }).join(","));
const iterable = {
	[Symbol.iterator]() {
		return {
			next() {
				return { done: true };
			}
		};
	}
};
console.log([...iterable].length);
console.log({ async task() { return await 1; } }.task.name);

```
