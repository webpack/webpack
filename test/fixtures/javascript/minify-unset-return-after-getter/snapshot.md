## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] var[24,27] name[28,34] =[35,36] num[37,38] ;[38,39] while[41,46] ([47,48] name[48,53] .[53,54] name[54,59] &&[60,62] false[63,68] )[68,69] {[70,71] var[74,77] name[78,85] ;[85,86] }[88,89] var[91,94] name[95,100] =[101,102] num[103,104] ;[104,105] return[107,113] [[114,115] name[115,121] ,[121,122] name[123,130] ,[130,131] name[132,137] ][137,138] ;[138,139] }[140,141] name[142,149] .[149,150] name[150,153] ([153,154] name[154,158] ([158,159] {[159,160] name[162,165] name[166,171] ([171,172] )[172,173] {[174,175] name[178,185] .[185,186] name[186,189] ([189,190] string[190,196|191,195]="read" )[196,197] ;[197,198] return[201,207] true[208,212] ;[212,213] }[215,216] }[217,218] )[218,219] )[219,220] ;[220,221] end=222
```

## parses: tree

```
Program[0,222] sourceType="module"
  body[0]: FunctionDeclaration[0,141]
    id: Identifier[9,13] name="read"
    params: Identifier[14,19] name="probe"
    body: BlockStatement[21,141]
      body[0]: VariableDeclaration[24,39] kind="var"
        declarations: VariableDeclarator[28,38]
          id: Identifier[28,34] name="before"
          init: Literal[37,38] value=1 raw="1"
      body[1]: WhileStatement[41,89]
        test: LogicalExpression[48,68] operator="&&"
          left: MemberExpression[48,59]
            object: Identifier[48,53] name="probe"
            property: Identifier[54,59] name="value"
          right: Literal[63,68] value=false raw="false"
        body: BlockStatement[70,89]
          body: VariableDeclaration[74,86] kind="var"
            declarations: VariableDeclarator[78,85]
              id: Identifier[78,85] name="missing"
      body[2]: VariableDeclaration[91,105] kind="var"
        declarations: VariableDeclarator[95,104]
          id: Identifier[95,100] name="after"
          init: Literal[103,104] value=2 raw="2"
      body[3]: ReturnStatement[107,139]
        argument: ArrayExpression[114,138]
          elements[0]: Identifier[115,121] name="before"
          elements[1]: Identifier[123,130] name="missing"
          elements[2]: Identifier[132,137] name="after"
  body[1]: ExpressionStatement[142,221]
    expression: CallExpression[142,220]
      callee: MemberExpression[142,153]
        object: Identifier[142,149] name="console"
        property: Identifier[150,153] name="log"
      arguments: CallExpression[154,219]
        callee: Identifier[154,158] name="read"
        arguments: ObjectExpression[159,218]
          properties: Property[162,216] kind="get"
            key: Identifier[166,171] name="value"
            value: FunctionExpression[171,216]
              body: BlockStatement[174,216]
                body[0]: ExpressionStatement[178,198]
                  expression: CallExpression[178,197]
                    callee: MemberExpression[178,189]
                      object: Identifier[178,185] name="console"
                      property: Identifier[186,189] name="log"
                    arguments: Literal[190,196] value="read" raw="\"read\""
                body[1]: ReturnStatement[201,213]
                  argument: Literal[208,212] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
function read(probe) {
  var before = 1;
  while (probe.value && false) {
    var missing;
  }
  var after = 2;
  return [before, missing, after];
}
console.log(
  read({
    get value() {
      console.log("read");
      return true;
    },
  })
);
```

## prints {"mode":"minify"}: code

```
function read(probe){var before=1;while(probe.value&&false){var missing}var after=2;return[before,missing,after]}console.log(read({get value(){console.log("read");return true}}));
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
console.log(({get value(){return console.log("read"),!0}}.value,[1,void 0,2]));
```

## prints {"mode":"copy"}: code

```
function read(probe) {
	var before = 1;
	while (probe.value && false) {
		var missing;
	}
	var after = 2;
	return [before, missing, after];
}
console.log(read({
	get value() {
		console.log("read");
		return true;
	}
}));

```
