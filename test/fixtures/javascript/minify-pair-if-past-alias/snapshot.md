## tokenizes: tokens

```
function[0,8] name[9,21] ([21,22] name[22,25] ,[25,26] name[27,31] )[31,32] {[33,34] if[36,38] ([39,40] name[40,44] ==/!=/===/!==[45,48] string[49,61|50,60]="serverAuth" )[61,62] {[63,64] return[67,73] null[74,78] ;[78,79] }[81,82] var[84,87] name[88,98] =[99,100] name[101,105] ;[105,106] return[108,114] name[115,125] ;[125,126] }[127,128] function[129,137] name[138,143] ([143,144] name[144,149] )[149,150] {[151,152] if[154,156] ([157,158] name[158,163] ==/!=/===/!==[164,167] num[168,169] )[169,170] throw[171,176] new[177,180] name[181,186] ([186,187] string[187,192|188,191]="one" )[192,193] ;[193,194] name[196,199] name[200,205] =[206,207] name[208,213] ;[213,214] return[216,222] name[223,228] +/-[229,230] num[231,232] ;[232,233] }[234,235] name[236,243] .[243,244] name[244,247] ([247,248] name[248,260] ([260,261] num[261,262] ,[262,263] string[264,270|265,269]="auth" )[270,271] ,[271,272] name[273,285] ([285,286] num[286,287] ,[287,288] string[289,301|290,300]="serverAuth" )[301,302] ,[302,303] name[304,309] ([309,310] num[310,311] )[311,312] )[312,313] ;[313,314] end=315
```

## parses: tree

```
Program[0,315] sourceType="module"
  body[0]: FunctionDeclaration[0,128]
    id: Identifier[9,21] name="useAsService"
    params[0]: Identifier[22,25] name="app"
    params[1]: Identifier[27,31] name="name"
    body: BlockStatement[33,128]
      body[0]: IfStatement[36,82]
        test: BinaryExpression[40,61] operator="==="
          left: Identifier[40,44] name="name"
          right: Literal[49,61] value="serverAuth" raw="\"serverAuth\""
        consequent: BlockStatement[63,82]
          body: ReturnStatement[67,79]
            argument: Literal[74,78] raw="null"
      body[1]: VariableDeclaration[84,106] kind="var"
        declarations: VariableDeclarator[88,105]
          id: Identifier[88,98] name="useService"
          init: Identifier[101,105] name="name"
      body[2]: ReturnStatement[108,126]
        argument: Identifier[115,125] name="useService"
  body[1]: FunctionDeclaration[129,235]
    id: Identifier[138,143] name="check"
    params: Identifier[144,149] name="value"
    body: BlockStatement[151,235]
      body[0]: IfStatement[154,194]
        test: BinaryExpression[158,169] operator="==="
          left: Identifier[158,163] name="value"
          right: Literal[168,169] value=1 raw="1"
        consequent: ThrowStatement[171,194]
          argument: NewExpression[177,193]
            callee: Identifier[181,186] name="Error"
            arguments: Literal[187,192] value="one" raw="\"one\""
      body[1]: VariableDeclaration[196,214] kind="let"
        declarations: VariableDeclarator[200,213]
          id: Identifier[200,205] name="alias"
          init: Identifier[208,213] name="value"
      body[2]: ReturnStatement[216,233]
        argument: BinaryExpression[223,232] operator="+"
          left: Identifier[223,228] name="alias"
          right: Literal[231,232] value=1 raw="1"
  body[2]: ExpressionStatement[236,314]
    expression: CallExpression[236,313]
      callee: MemberExpression[236,247]
        object: Identifier[236,243] name="console"
        property: Identifier[244,247] name="log"
      arguments[0]: CallExpression[248,271]
        callee: Identifier[248,260] name="useAsService"
        arguments[0]: Literal[261,262] value=0 raw="0"
        arguments[1]: Literal[264,270] value="auth" raw="\"auth\""
      arguments[1]: CallExpression[273,302]
        callee: Identifier[273,285] name="useAsService"
        arguments[0]: Literal[286,287] value=0 raw="0"
        arguments[1]: Literal[289,301] value="serverAuth" raw="\"serverAuth\""
      arguments[2]: CallExpression[304,312]
        callee: Identifier[304,309] name="check"
        arguments: Literal[310,311] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function useAsService(app, name) {
  if (name === "serverAuth") {
    return null;
  }
  var useService = name;
  return useService;
}
function check(value) {
  if (value === 1) throw new Error("one");
  let alias = value;
  return alias + 1;
}
console.log(useAsService(0, "auth"), useAsService(0, "serverAuth"), check(2));
```

## prints {"mode":"minify"}: code

```
function useAsService(app,name){if(name==="serverAuth"){return null}var useService=name;return useService}function check(value){if(value===1)throw new Error("one");let alias=value;return alias+1}console.log(useAsService(0,"auth"),useAsService(0,"serverAuth"),check(2));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function useAsService(app,name){return name==="serverAuth"?null:name}function check(value){if(value===1)throw Error("one");return value+1}console.log(useAsService(0,"auth"),useAsService(0,"serverAuth"),check(2));
```

## prints {"mode":"copy"}: code

```
function useAsService(app, name) {
	if (name === "serverAuth") {
		return null;
	}
	var useService = name;
	return useService;
}
function check(value) {
	if (value === 1) throw new Error("one");
	let alias = value;
	return alias + 1;
}
console.log(useAsService(0, "auth"), useAsService(0, "serverAuth"), check(2));

```
