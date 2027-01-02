## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] return[19,25] ;[25,26] }[27,28] function[29,37] name[38,42] ([42,43] name[43,47] )[47,48] {[49,50] name[52,55] name[56,61] =[62,63] name[64,68] ([68,69] )[69,70] ;[70,71] if[73,75] ([76,77] name[77,82] ==/!=/===/!==[83,86] name[87,96] )[96,97] {[98,99] name[102,105] name[106,112] =[113,114] name[115,119] ([119,120] name[120,125] .[125,126] name[126,129] )[129,130] ;[130,131] }[133,134] }[135,136] name[137,141] ([141,142] ([142,143] )[143,144] =>[145,147] ([148,149] {[149,150] name[151,154] :[154,155] num[156,157] }[158,159] )[159,160] )[160,161] ;[161,162] name[163,167] ([167,168] ([168,169] )[169,170] =>[171,173] name[174,183] )[183,184] ;[184,185] end=186
```

## parses: tree

```
Program[0,186] sourceType="module"
  body[0]: FunctionDeclaration[0,28]
    id: Identifier[9,13] name="noop"
    body: BlockStatement[16,28]
      body: ReturnStatement[19,26]
  body[1]: FunctionDeclaration[29,136]
    id: Identifier[38,42] name="read"
    params: Identifier[43,47] name="load"
    body: BlockStatement[49,136]
      body[0]: VariableDeclaration[52,71] kind="let"
        declarations: VariableDeclarator[56,70]
          id: Identifier[56,61] name="value"
          init: CallExpression[64,70]
            callee: Identifier[64,68] name="load"
      body[1]: IfStatement[73,134]
        test: BinaryExpression[77,96] operator="!=="
          left: Identifier[77,82] name="value"
          right: Identifier[87,96] name="undefined"
        consequent: BlockStatement[98,134]
          body: VariableDeclaration[102,131] kind="let"
            declarations: VariableDeclarator[106,130]
              id: Identifier[106,112] name="unused"
              init: CallExpression[115,130]
                callee: Identifier[115,119] name="noop"
                arguments: MemberExpression[120,129]
                  object: Identifier[120,125] name="value"
                  property: Identifier[126,129] name="key"
  body[2]: ExpressionStatement[137,162]
    expression: CallExpression[137,161]
      callee: Identifier[137,141] name="read"
      arguments: ArrowFunctionExpression[142,160] expression
        body: ObjectExpression[149,159]
          properties: Property[151,157] kind="init"
            key: Identifier[151,154] name="key"
            value: Literal[156,157] value=1 raw="1"
  body[3]: ExpressionStatement[163,185]
    expression: CallExpression[163,184]
      callee: Identifier[163,167] name="read"
      arguments: ArrowFunctionExpression[168,183] expression
        body: Identifier[174,183] name="undefined"
```

## prints {"mode":"beautify"}: code

```
function noop() {
  return;
}
function read(load) {
  let value = load();
  if (value !== undefined) {
    let unused = noop(value.key);
  }
}
read(() => ({ key: 1 }));
read(() => undefined);
```

## prints {"mode":"minify"}: code

```
function noop(){return}function read(load){let value=load();if(value!==undefined){let unused=noop(value.key)}}read(()=>({key:1}));read(()=>undefined);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function noop(){}function read(e){let n=e();n!==void 0&&noop(n.key)}read(()=>({key:1})),read(()=>{});
```

## prints {"mode":"copy"}: code

```
function noop() {
	return;
}
function read(load) {
	let value = load();
	if (value !== undefined) {
		let unused = noop(value.key);
	}
}
read(() => ({ key: 1 }));
read(() => undefined);

```
