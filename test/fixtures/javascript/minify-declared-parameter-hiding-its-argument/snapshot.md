## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] var[20,23] name[24,29] =[30,31] num[32,33] ;[33,34] name[36,43] .[43,44] name[44,47] ([47,48] num[48,49] )[49,50] ;[50,51] }[52,53] function[54,62] name[63,67] ([67,68] name[68,69] )[69,70] {[71,72] name[74,75] ([75,76] num[76,77] )[77,78] ;[78,79] }[80,81] function[82,90] name[91,95] ([95,96] name[96,97] )[97,98] {[99,100] return[102,108] {[109,110] name[111,112] :[112,113] name[114,115] }[116,117] ;[117,118] }[119,120] function[121,129] name[130,135] ([135,136] name[136,137] )[137,138] {[139,140] return[142,148] name[149,155] ([155,156] name[156,157] ,[157,158] {[159,160] name[161,162] :[162,163] name[164,165] }[166,167] )[167,168] ;[168,169] }[170,171] function[172,180] name[181,187] ([187,188] name[188,192] ,[192,193] name[194,195] )[195,196] {[197,198] name[200,203] name[204,209] =[210,211] name[212,216] ([216,217] name[217,218] )[218,219] ;[219,220] name[222,226] ([226,227] ([227,228] )[228,229] =>[230,232] name[233,238] )[238,239] ;[239,240] }[241,242] name[243,248] ([248,249] name[249,254] ([254,255] )[255,256] )[256,257] ;[257,258] end=259
```

## parses: tree

```
Program[0,259] sourceType="module"
  body[0]: FunctionDeclaration[0,53]
    id: Identifier[9,14] name="print"
    body: BlockStatement[17,53]
      body[0]: VariableDeclaration[20,34] kind="var"
        declarations: VariableDeclarator[24,33]
          id: Identifier[24,29] name="parts"
          init: Literal[32,33] value=0 raw="0"
      body[1]: ExpressionStatement[36,51]
        expression: CallExpression[36,50]
          callee: MemberExpression[36,47]
            object: Identifier[36,43] name="console"
            property: Identifier[44,47] name="log"
          arguments: Literal[48,49] value=0 raw="0"
  body[1]: FunctionDeclaration[54,81]
    id: Identifier[63,67] name="call"
    params: Identifier[68,69] name="f"
    body: BlockStatement[71,81]
      body: ExpressionStatement[74,79]
        expression: CallExpression[74,78]
          callee: Identifier[74,75] name="f"
          arguments: Literal[76,77] value=1 raw="1"
  body[2]: FunctionDeclaration[82,120]
    id: Identifier[91,95] name="wrap"
    params: Identifier[96,97] name="x"
    body: BlockStatement[99,120]
      body: ReturnStatement[102,118]
        argument: ObjectExpression[109,117]
          properties: Property[111,115] kind="init"
            key: Identifier[111,112] name="b"
            value: Identifier[114,115] name="x"
  body[3]: FunctionDeclaration[121,171]
    id: Identifier[130,135] name="first"
    params: Identifier[136,137] name="x"
    body: BlockStatement[139,171]
      body: ReturnStatement[142,169]
        argument: CallExpression[149,168]
          callee: Identifier[149,155] name="second"
          arguments[0]: Identifier[156,157] name="x"
          arguments[1]: ObjectExpression[159,167]
            properties: Property[161,165] kind="init"
              key: Identifier[161,162] name="b"
              value: Identifier[164,165] name="x"
  body[4]: FunctionDeclaration[172,242]
    id: Identifier[181,187] name="second"
    params[0]: Identifier[188,192] name="item"
    params[1]: Identifier[194,195] name="e"
    body: BlockStatement[197,242]
      body[0]: VariableDeclaration[200,220] kind="let"
        declarations: VariableDeclarator[204,219]
          id: Identifier[204,209] name="value"
          init: CallExpression[212,219]
            callee: Identifier[212,216] name="wrap"
            arguments: Identifier[217,218] name="e"
      body[1]: ExpressionStatement[222,240]
        expression: CallExpression[222,239]
          callee: Identifier[222,226] name="call"
          arguments: ArrowFunctionExpression[227,238] expression
            body: Identifier[233,238] name="value"
  body[5]: ExpressionStatement[243,258]
    expression: CallExpression[243,257]
      callee: Identifier[243,248] name="print"
      arguments: CallExpression[249,256]
        callee: Identifier[249,254] name="first"
```

## prints {"mode":"beautify"}: code

```
function print() {
  var parts = 0;
  console.log(0);
}
function call(f) {
  f(1);
}
function wrap(x) {
  return { b: x };
}
function first(x) {
  return second(x, { b: x });
}
function second(item, e) {
  let value = wrap(e);
  call(() => value);
}
print(first());
```

## prints {"mode":"minify"}: code

```
function print(){var parts=0;console.log(0)}function call(f){f(1)}function wrap(x){return{b:x}}function first(x){return second(x,{b:x})}function second(item,e){let value=wrap(e);call(()=>value)}print(first());
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
!function(x){{let value=function(x){return{b:x}}({b:x});value}}(),console.log(0);
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
!function(n){!function(n,t){let r={b:t};r}(n,{b:n})}(),console.log(0);
```

## prints {"mode":"copy"}: code

```
function print() {
	var parts = 0;
	console.log(0);
}
function call(f) {
	f(1);
}
function wrap(x) {
	return { b: x };
}
function first(x) {
	return second(x, { b: x });
}
function second(item, e) {
	let value = wrap(e);
	call(() => value);
}
print(first());

```
