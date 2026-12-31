## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] name[19,26] .[26,27] name[27,30] ([30,31] string[31,37|32,36]="made" )[37,38] ;[38,39] return[41,47] {[48,49] name[50,56] :[56,57] {[58,59] name[60,64] ([64,65] )[65,66] {[67,68] }[68,69] }[70,71] }[72,73] ;[73,74] }[75,76] function[77,85] name[86,92] ([92,93] )[93,94] {[95,96] var[98,101] name[102,105] =[106,107] name[108,112] ([112,113] )[113,114] ;[114,115] name[117,120] .[120,121] name[121,127] .[127,128] name[128,132] ([132,133] )[133,134] ;[134,135] }[136,137] function[138,146] name[147,155] ([155,156] )[156,157] {[158,159] var[161,164] name[165,168] =[169,170] name[171,177] ([177,178] name[178,185] .[185,186] name[186,189] ([189,190] string[190,195|191,194]="key" )[195,196] ||[197,199] string[200,206|201,205]="call" )[206,207] ;[207,208] name[210,214] ([214,215] )[215,216] .[216,217] name[217,223] [[223,224] name[224,227] ][227,228] ([228,229] )[229,230] ;[230,231] }[232,233] for[234,237] ([238,239] const[239,244] name[245,251] name[252,254] [[255,256] name[256,262] ,[262,263] name[264,272] ][272,273] )[273,274] name[275,281] ([281,282] )[282,283] ;[283,284] end=285
```

## parses: tree

```
Program[0,285] sourceType="module"
  body[0]: FunctionDeclaration[0,76]
    id: Identifier[9,13] name="make"
    body: BlockStatement[16,76]
      body[0]: ExpressionStatement[19,39]
        expression: CallExpression[19,38]
          callee: MemberExpression[19,30]
            object: Identifier[19,26] name="console"
            property: Identifier[27,30] name="log"
          arguments: Literal[31,37] value="made" raw="\"made\""
      body[1]: ReturnStatement[41,74]
        argument: ObjectExpression[48,73]
          properties: Property[50,71] kind="init"
            key: Identifier[50,56] name="nested"
            value: ObjectExpression[58,71]
              properties: Property[60,69] method kind="init"
                key: Identifier[60,64] name="call"
                value: FunctionExpression[64,69]
                  body: BlockStatement[67,69]
  body[1]: FunctionDeclaration[77,137]
    id: Identifier[86,92] name="dotted"
    body: BlockStatement[95,137]
      body[0]: VariableDeclaration[98,115] kind="var"
        declarations: VariableDeclarator[102,114]
          id: Identifier[102,105] name="box"
          init: CallExpression[108,114]
            callee: Identifier[108,112] name="make"
      body[1]: ExpressionStatement[117,135]
        expression: CallExpression[117,134]
          callee: MemberExpression[117,132]
            object: MemberExpression[117,127]
              object: Identifier[117,120] name="box"
              property: Identifier[121,127] name="nested"
            property: Identifier[128,132] name="call"
  body[2]: FunctionDeclaration[138,233]
    id: Identifier[147,155] name="computed"
    body: BlockStatement[158,233]
      body[0]: VariableDeclaration[161,208] kind="var"
        declarations: VariableDeclarator[165,207]
          id: Identifier[165,168] name="key"
          init: CallExpression[171,207]
            callee: Identifier[171,177] name="String"
            arguments: LogicalExpression[178,206] operator="||"
              left: CallExpression[178,196]
                callee: MemberExpression[178,189]
                  object: Identifier[178,185] name="console"
                  property: Identifier[186,189] name="log"
                arguments: Literal[190,195] value="key" raw="\"key\""
              right: Literal[200,206] value="call" raw="\"call\""
      body[1]: ExpressionStatement[210,231]
        expression: CallExpression[210,230]
          callee: MemberExpression[210,228] computed
            object: MemberExpression[210,223]
              object: CallExpression[210,216]
                callee: Identifier[210,214] name="make"
              property: Identifier[217,223] name="nested"
            property: Identifier[224,227] name="key"
  body[3]: ForOfStatement[234,284]
    left: VariableDeclaration[239,251] kind="const"
      declarations: VariableDeclarator[245,251]
        id: Identifier[245,251] name="invoke"
    right: ArrayExpression[255,273]
      elements[0]: Identifier[256,262] name="dotted"
      elements[1]: Identifier[264,272] name="computed"
    body: ExpressionStatement[275,284]
      expression: CallExpression[275,283]
        callee: Identifier[275,281] name="invoke"
```

## prints {"mode":"beautify"}: code

```
function make() {
  console.log("made");
  return { nested: { call() {} } };
}
function dotted() {
  var box = make();
  box.nested.call();
}
function computed() {
  var key = String(console.log("key") || "call");
  make().nested[key]();
}
for (const invoke of [dotted, computed]) invoke();
```

## prints {"mode":"minify"}: code

```
function make(){console.log("made");return{nested:{call(){}}}}function dotted(){var box=make();box.nested.call()}function computed(){var key=String(console.log("key")||"call");make().nested[key]()}for(const invoke of[dotted,computed])invoke();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function make(){return console.log("made"),{nested:{call(){}}}}function dotted(){make().nested.call()}function computed(){var key=String(console.log("key")||"call");make().nested[key]()}for(let invoke of[dotted,computed])invoke();
```

## prints {"mode":"copy"}: code

```
function make() {
	console.log("made");
	return { nested: { call() {} } };
}
function dotted() {
	var box = make();
	box.nested.call();
}
function computed() {
	var key = String(console.log("key") || "call");
	make().nested[key]();
}
for (const invoke of [dotted, computed]) invoke();

```
