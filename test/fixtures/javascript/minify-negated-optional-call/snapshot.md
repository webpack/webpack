## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,23] )[23,24] {[25,26] var[28,31] name[32,40] ,[40,41] name[42,50] ;[50,51] return[53,59] ([60,61] !/~[64,65] ([65,66] ([70,71] name[71,79] =[80,81] ([82,83] name[83,91] =[92,93] name[94,99] .[99,100] name[100,106] )[106,107] .[107,108] name[108,115] )[115,116] ==/!=/===/!==[117,120] null[121,125] &&[126,128] name[132,140] ==/!=/===/!==[141,144] void[145,149] num[150,151] &&[152,154] name[158,166] .[166,167] name[167,171] ([171,172] name[172,180] )[180,181] )[184,185] ||[186,188] name[189,194] .[194,195] name[195,203] )[205,206] ;[206,207] }[208,209] name[211,218] .[218,219] name[219,222] ([222,223] name[223,231] ([231,232] {[232,233] name[234,240] :[240,241] {[242,243] }[243,244] ,[244,245] name[246,254] :[254,255] false[256,261] }[262,263] )[263,264] ,[264,265] name[266,274] ([274,275] {[275,276] name[277,283] :[283,284] {[285,286] name[287,292] :[292,293] true[293,297] ,[297,298] name[299,306] ([306,307] )[307,308] {[309,310] return[311,317] this[318,322] .[322,323] name[323,328] ;[328,329] }[330,331] }[332,333] ,[333,334] name[335,343] :[343,344] false[345,350] }[351,352] )[352,353] )[353,354] ;[354,355] end=356
```

## parses: tree

```
Program[0,356] sourceType="module"
  body[0]: FunctionDeclaration[0,209]
    id: Identifier[9,17] name="evaluate"
    params: Identifier[18,23] name="input"
    body: BlockStatement[25,209]
      body[0]: VariableDeclaration[28,51] kind="var"
        declarations[0]: VariableDeclarator[32,40]
          id: Identifier[32,40] name="callback"
        declarations[1]: VariableDeclarator[42,50]
          id: Identifier[42,50] name="receiver"
      body[1]: ReturnStatement[53,207]
        argument: LogicalExpression[64,203] operator="||"
          left: UnaryExpression[64,185] prefix operator="!"
            argument: LogicalExpression[70,181] operator="&&"
              left: LogicalExpression[70,151] operator="&&"
                left: BinaryExpression[70,125] operator="!=="
                  left: AssignmentExpression[71,115] operator="="
                    left: Identifier[71,79] name="callback"
                    right: MemberExpression[82,115]
                      object: AssignmentExpression[83,106] operator="="
                        left: Identifier[83,91] name="receiver"
                        right: MemberExpression[94,106]
                          object: Identifier[94,99] name="input"
                          property: Identifier[100,106] name="target"
                      property: Identifier[108,115] name="handler"
                  right: Literal[121,125] raw="null"
                right: BinaryExpression[132,151] operator="!=="
                  left: Identifier[132,140] name="callback"
                  right: UnaryExpression[145,151] prefix operator="void"
                    argument: Literal[150,151] value=0 raw="0"
              right: CallExpression[158,181]
                callee: MemberExpression[158,171]
                  object: Identifier[158,166] name="callback"
                  property: Identifier[167,171] name="call"
                arguments: Identifier[172,180] name="receiver"
          right: MemberExpression[189,203]
            object: Identifier[189,194] name="input"
            property: Identifier[195,203] name="fallback"
  body[1]: ExpressionStatement[211,355]
    expression: CallExpression[211,354]
      callee: MemberExpression[211,222]
        object: Identifier[211,218] name="console"
        property: Identifier[219,222] name="log"
      arguments[0]: CallExpression[223,264]
        callee: Identifier[223,231] name="evaluate"
        arguments: ObjectExpression[232,263]
          properties[0]: Property[234,244] kind="init"
            key: Identifier[234,240] name="target"
            value: ObjectExpression[242,244]
          properties[1]: Property[246,261] kind="init"
            key: Identifier[246,254] name="fallback"
            value: Literal[256,261] value=false raw="false"
      arguments[1]: CallExpression[266,353]
        callee: Identifier[266,274] name="evaluate"
        arguments: ObjectExpression[275,352]
          properties[0]: Property[277,333] kind="init"
            key: Identifier[277,283] name="target"
            value: ObjectExpression[285,333]
              properties[0]: Property[287,297] kind="init"
                key: Identifier[287,292] name="value"
                value: Literal[293,297] value=true raw="true"
              properties[1]: Property[299,331] method kind="init"
                key: Identifier[299,306] name="handler"
                value: FunctionExpression[306,331]
                  body: BlockStatement[309,331]
                    body: ReturnStatement[311,329]
                      argument: MemberExpression[318,328]
                        object: ThisExpression[318,322]
                        property: Identifier[323,328] name="value"
          properties[1]: Property[335,350] kind="init"
            key: Identifier[335,343] name="fallback"
            value: Literal[345,350] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function evaluate(input) {
  var callback, receiver;
  return !(
        (callback = (receiver = input.target).handler) !== null &&
        callback !== void 0 && callback.call(receiver)
      ) ||
    input.fallback;
}

console.log(
  evaluate({ target: {}, fallback: false }),
  evaluate({
    target: {
      value: true,
      handler() {
        return this.value;
      },
    },
    fallback: false,
  })
);
```

## prints {"mode":"minify"}: code

```
function evaluate(input){var callback,receiver;return!((callback=(receiver=input.target).handler)!==null&&callback!==void 0&&callback.call(receiver))||input.fallback}console.log(evaluate({target:{},fallback:false}),evaluate({target:{value:true,handler(){return this.value}},fallback:false}));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":{}}: code

```
function evaluate(a){var l,e;return(l=(e=a.target).handler)===null||l===void 0||!l.call(e)||a.fallback}console.log(evaluate({target:{},fallback:!1}),evaluate({target:{value:!0,handler(){return this.value}},fallback:!1}));
```

## prints {"mode":"copy"}: code

```
function evaluate(input) {
	var callback, receiver;
	return (
		!(
			(callback = (receiver = input.target).handler) !== null &&
			callback !== void 0 &&
			callback.call(receiver)
		) || input.fallback
	);
}

console.log(evaluate({ target: {}, fallback: false }), evaluate({ target: { value:true, handler() { return this.value; } }, fallback: false }));

```
