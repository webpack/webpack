## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,17] ,[17,18] name[19,24] )[24,25] {[26,27] name[29,33] ([33,34] )[34,35] ;[35,36] return[38,44] name[45,50] ;[50,51] }[52,53] function[54,62] name[63,69] ([69,70] name[70,75] )[75,76] {[77,78] return[80,86] name[87,90] ([90,91] ([94,95] )[95,96] =>[97,99] class[103,108] {[109,110] [[115,116] name[116,123] .[123,124] name[124,127] ([127,128] string[128,133|129,132]="key" ,[133,134] this[135,139] &&[140,142] this[143,147] .[147,148] name[148,151] )[151,152] ][152,153] ([153,154] )[154,155] {[156,157] }[157,158] }[162,163] ,[163,164] name[167,172] )[174,175] ;[175,176] }[177,178] export[179,185] name[186,191] function[192,200] name[201,210] ([210,211] name[211,216] )[216,217] {[218,219] return[221,227] name[228,234] ([234,235] name[235,240] )[240,241] ;[241,242] }[243,244] name[245,254] .[254,255] name[255,259] ([259,260] {[260,261] name[262,265] :[265,266] string[267,270|268,269]="x" }[271,272] ,[272,273] num[274,275] )[275,276] .[276,277] name[277,281] ([281,282] ([282,283] name[283,288] )[288,289] =>[290,292] name[293,300] .[300,301] name[301,304] ([304,305] string[305,311|306,310]="made" ,[311,312] name[313,318] )[318,319] )[319,320] ;[320,321] end=322
```

## parses: tree

```
Program[0,322] sourceType="module"
  body[0]: FunctionDeclaration[0,53]
    id: Identifier[9,12] name="use"
    params[0]: Identifier[13,17] name="make"
    params[1]: Identifier[19,24] name="input"
    body: BlockStatement[26,53]
      body[0]: ExpressionStatement[29,36]
        expression: CallExpression[29,35]
          callee: Identifier[29,33] name="make"
      body[1]: ReturnStatement[38,51]
        argument: Identifier[45,50] name="input"
  body[1]: FunctionDeclaration[54,178]
    id: Identifier[63,69] name="render"
    params: Identifier[70,75] name="input"
    body: BlockStatement[77,178]
      body: ReturnStatement[80,176]
        argument: CallExpression[87,175]
          callee: Identifier[87,90] name="use"
          arguments[0]: ArrowFunctionExpression[94,163] expression
            body: ClassExpression[103,163]
              body: ClassBody[109,163]
                body: MethodDefinition[115,158] computed kind="method"
                  key: CallExpression[116,152]
                    callee: MemberExpression[116,127]
                      object: Identifier[116,123] name="console"
                      property: Identifier[124,127] name="log"
                    arguments[0]: Literal[128,133] value="key" raw="\"key\""
                    arguments[1]: LogicalExpression[135,151] operator="&&"
                      left: ThisExpression[135,139]
                      right: MemberExpression[143,151]
                        object: ThisExpression[143,147]
                        property: Identifier[148,151] name="key"
                  value: FunctionExpression[153,158]
                    body: BlockStatement[156,158]
          arguments[1]: Identifier[167,172] name="input"
  body[2]: ExportNamedDeclaration[179,244]
    declaration: FunctionDeclaration[186,244] async
      id: Identifier[201,210] name="prerender"
      params: Identifier[211,216] name="input"
      body: BlockStatement[218,244]
        body: ReturnStatement[221,242]
          argument: CallExpression[228,241]
            callee: Identifier[228,234] name="render"
            arguments: Identifier[235,240] name="input"
  body[3]: ExpressionStatement[245,321]
    expression: CallExpression[245,320]
      callee: MemberExpression[245,281]
        object: CallExpression[245,276]
          callee: MemberExpression[245,259]
            object: Identifier[245,254] name="prerender"
            property: Identifier[255,259] name="call"
          arguments[0]: ObjectExpression[260,272]
            properties: Property[262,270] kind="init"
              key: Identifier[262,265] name="key"
              value: Literal[267,270] value="x" raw="\"x\""
          arguments[1]: Literal[274,275] value=1 raw="1"
        property: Identifier[277,281] name="then"
      arguments: ArrowFunctionExpression[282,319] expression
        params: Identifier[283,288] name="value"
        body: CallExpression[293,319]
          callee: MemberExpression[293,304]
            object: Identifier[293,300] name="console"
            property: Identifier[301,304] name="log"
          arguments[0]: Literal[305,311] value="made" raw="\"made\""
          arguments[1]: Identifier[313,318] name="value"
```

## prints {"mode":"beautify"}: code

```
function use(make, input) {
  make();
  return input;
}
function render(input) {
  return use(
    () => class {
      [console.log("key", this && this.key)]() {}
    },
    input
  );
}
export async function prerender(input) {
  return render(input);
}
prerender.call({ key: "x" }, 1).then((value) => console.log("made", value));
```

## prints {"mode":"minify"}: code

```
function use(make,input){make();return input}function render(input){return use(()=>class{[console.log("key",this&&this.key)](){}},input)}export async function prerender(input){return render(input)}prerender.call({key:"x"},1).then(value=>console.log("made",value));
```

## prints {"mode":"minify","module":true}: code

```
function use(make,input){make();return input}function render(input){return use(()=>class{[console.log("key",this&&this.key)](){}},input)}export async function prerender(input){return render(input)}prerender.call({key:"x"},1).then(value=>console.log("made",value));
```

## prints {"mode":"copy"}: code

```
function use(make, input) {
	make();
	return input;
}
function render(input) {
	return use(
		() =>
			class {
				[console.log("key", this && this.key)]() {}
			},
		input
	);
}
export async function prerender(input) {
	return render(input);
}
prerender.call({ key: "x" }, 1).then((value) => console.log("made", value));

```
