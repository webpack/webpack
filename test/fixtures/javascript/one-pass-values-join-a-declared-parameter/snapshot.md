## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] return[20,26] num[27,28] ;[28,29] }[30,31] function[32,40] name[41,47] ([47,48] )[48,49] {[50,51] throw[53,58] new[59,62] name[63,68] ([68,69] string[69,77|70,76]="effect" )[77,78] ;[78,79] }[80,81] function[82,90] name[91,94] ([94,95] )[95,96] {[97,98] name[100,107] .[107,108] name[108,111] ([111,112] string[112,117|113,116]="get" )[117,118] ;[118,119] return[121,127] {[128,129] name[130,131] :[131,132] num[133,134] ,[134,135] name[136,137] :[137,138] num[139,140] }[141,142] ;[142,143] }[144,145] function[146,154] name[155,158] ([158,159] )[159,160] {[161,162] var[164,167] name[168,169] =[170,171] name[172,177] ([177,178] )[178,179] ,[179,180] name[183,189] =[190,191] name[192,198] ([198,199] )[199,200] ,[200,201] name[204,208] =[209,210] ([211,212] function[212,220] ([221,222] name[222,223] )[223,224] {[225,226] return[230,236] name[237,238] .[238,239] name[239,240] +/-[241,242] name[243,244] .[244,245] name[245,246] ;[246,247] }[250,251] )[251,252] ([252,253] name[253,256] ([256,257] )[257,258] )[258,259] ;[259,260] return[262,268] [[269,270] name[270,271] ,[271,272] name[273,274] ,[274,275] name[276,280] ,[280,281] name[282,286] ][286,287] ;[287,288] }[289,290] try[291,294] {[295,296] name[298,305] .[305,306] name[306,309] ([309,310] name[310,313] ([313,314] )[314,315] )[315,316] ;[316,317] }[318,319] catch[320,325] ([326,327] name[327,328] )[328,329] {[330,331] name[333,340] .[340,341] name[341,344] ([344,345] name[345,346] .[346,347] name[347,354] )[354,355] ;[355,356] }[357,358] end=359
```

## parses: tree

```
Program[0,359] sourceType="module"
  body[0]: FunctionDeclaration[0,31]
    id: Identifier[9,14] name="first"
    body: BlockStatement[17,31]
      body: ReturnStatement[20,29]
        argument: Literal[27,28] value=1 raw="1"
  body[1]: FunctionDeclaration[32,81]
    id: Identifier[41,47] name="effect"
    body: BlockStatement[50,81]
      body: ThrowStatement[53,79]
        argument: NewExpression[59,78]
          callee: Identifier[63,68] name="Error"
          arguments: Literal[69,77] value="effect" raw="\"effect\""
  body[2]: FunctionDeclaration[82,145]
    id: Identifier[91,94] name="get"
    body: BlockStatement[97,145]
      body[0]: ExpressionStatement[100,119]
        expression: CallExpression[100,118]
          callee: MemberExpression[100,111]
            object: Identifier[100,107] name="console"
            property: Identifier[108,111] name="log"
          arguments: Literal[112,117] value="get" raw="\"get\""
      body[1]: ReturnStatement[121,143]
        argument: ObjectExpression[128,142]
          properties[0]: Property[130,134] kind="init"
            key: Identifier[130,131] name="x"
            value: Literal[133,134] value=1 raw="1"
          properties[1]: Property[136,140] kind="init"
            key: Identifier[136,137] name="y"
            value: Literal[139,140] value=2 raw="2"
  body[3]: FunctionDeclaration[146,290]
    id: Identifier[155,158] name="run"
    body: BlockStatement[161,290]
      body[0]: VariableDeclaration[164,260] kind="var"
        declarations[0]: VariableDeclarator[168,179]
          id: Identifier[168,169] name="a"
          init: CallExpression[172,179]
            callee: Identifier[172,177] name="first"
        declarations[1]: VariableDeclarator[183,200]
          id: Identifier[183,189] name="unused"
          init: CallExpression[192,200]
            callee: Identifier[192,198] name="effect"
        declarations[2]: VariableDeclarator[204,259]
          id: Identifier[204,208] name="live"
          init: CallExpression[211,259]
            callee: FunctionExpression[212,251]
              params: Identifier[222,223] name="p"
              body: BlockStatement[225,251]
                body: ReturnStatement[230,247]
                  argument: BinaryExpression[237,246] operator="+"
                    left: MemberExpression[237,240]
                      object: Identifier[237,238] name="p"
                      property: Identifier[239,240] name="x"
                    right: MemberExpression[243,246]
                      object: Identifier[243,244] name="p"
                      property: Identifier[245,246] name="y"
            arguments: CallExpression[253,258]
              callee: Identifier[253,256] name="get"
      body[1]: ReturnStatement[262,288]
        argument: ArrayExpression[269,287]
          elements[0]: Identifier[270,271] name="a"
          elements[1]: Identifier[273,274] name="a"
          elements[2]: Identifier[276,280] name="live"
          elements[3]: Identifier[282,286] name="live"
  body[4]: TryStatement[291,358]
    block: BlockStatement[295,319]
      body: ExpressionStatement[298,317]
        expression: CallExpression[298,316]
          callee: MemberExpression[298,309]
            object: Identifier[298,305] name="console"
            property: Identifier[306,309] name="log"
          arguments: CallExpression[310,315]
            callee: Identifier[310,313] name="run"
    handler: CatchClause[320,358]
      param: Identifier[327,328] name="e"
      body: BlockStatement[330,358]
        body: ExpressionStatement[333,356]
          expression: CallExpression[333,355]
            callee: MemberExpression[333,344]
              object: Identifier[333,340] name="console"
              property: Identifier[341,344] name="log"
            arguments: MemberExpression[345,354]
              object: Identifier[345,346] name="e"
              property: Identifier[347,354] name="message"
```

## prints {"mode":"beautify"}: code

```
function first() {
  return 1;
}
function effect() {
  throw new Error("effect");
}
function get() {
  console.log("get");
  return { x: 1, y: 2 };
}
function run() {
  var a = first(),
  unused = effect(),
  live =
    function (p) {
      return p.x + p.y;
    }(get());
  return [a, a, live, live];
}
try {
  console.log(run());
} catch (e) {
  console.log(e.message);
}
```

## prints {"mode":"minify"}: code

```
function first(){return 1}function effect(){throw new Error("effect")}function get(){console.log("get");return{x:1,y:2}}function run(){var a=first(),unused=effect(),live=function(p){return p.x+p.y}(get());return[a,a,live,live]}try{console.log(run())}catch(e){console.log(e.message)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function first(){return 1}function effect(){throw Error("effect")}function get(){console.log("get");return{x:1,y:2}}function run(){var a=first();effect();var p=get(),live=p.x+p.y;return[a,a,live,live]}try{console.log(run())}catch(e){console.log(e.message)}
```

## prints {"mode":"copy"}: code

```
function first() {
	return 1;
}
function effect() {
	throw new Error("effect");
}
function get() {
	console.log("get");
	return { x: 1, y: 2 };
}
function run() {
	var a = first(),
		unused = effect(),
		live = (function (p) {
			return p.x + p.y;
		})(get());
	return [a, a, live, live];
}
try {
	console.log(run());
} catch (e) {
	console.log(e.message);
}

```
