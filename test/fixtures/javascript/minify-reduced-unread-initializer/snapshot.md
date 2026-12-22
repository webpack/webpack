## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] const[16,21] name[22,27] =[28,29] ([30,31] ([31,32] )[32,33] =>[34,36] {[37,38] name[41,45] ([45,46] )[46,47] ;[47,48] return[51,57] num[58,59] ;[59,60] }[62,63] )[63,64] ([64,65] )[65,66] ;[66,67] function[69,77] name[78,82] ([82,83] )[83,84] {[85,86] name[87,94] .[94,95] name[95,98] ([98,99] name[99,104] )[104,105] ;[105,106] }[107,108] return[110,116] name[117,122] ;[122,123] }[124,125] try[126,129] {[130,131] name[133,134] ([134,135] )[135,136] ;[136,137] }[138,139] catch[140,145] ([146,147] name[147,152] )[152,153] {[154,155] name[157,164] .[164,165] name[165,168] ([168,169] name[169,174] .[174,175] name[175,179] )[179,180] ;[180,181] }[182,183] end=184
```

## parses: tree

```
Program[0,184] sourceType="module"
  body[0]: FunctionDeclaration[0,125]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,125]
      body[0]: VariableDeclaration[16,67] kind="const"
        declarations: VariableDeclarator[22,66]
          id: Identifier[22,27] name="value"
          init: CallExpression[30,66]
            callee: ArrowFunctionExpression[31,63]
              body: BlockStatement[37,63]
                body[0]: ExpressionStatement[41,48]
                  expression: CallExpression[41,47]
                    callee: Identifier[41,45] name="read"
                body[1]: ReturnStatement[51,60]
                  argument: Literal[58,59] value=1 raw="1"
      body[1]: FunctionDeclaration[69,108]
        id: Identifier[78,82] name="read"
        body: BlockStatement[85,108]
          body: ExpressionStatement[87,106]
            expression: CallExpression[87,105]
              callee: MemberExpression[87,98]
                object: Identifier[87,94] name="console"
                property: Identifier[95,98] name="log"
              arguments: Identifier[99,104] name="value"
      body[2]: ReturnStatement[110,123]
        argument: Identifier[117,122] name="value"
  body[1]: TryStatement[126,183]
    block: BlockStatement[130,139]
      body: ExpressionStatement[133,137]
        expression: CallExpression[133,136]
          callee: Identifier[133,134] name="f"
    handler: CatchClause[140,183]
      param: Identifier[147,152] name="error"
      body: BlockStatement[154,183]
        body: ExpressionStatement[157,181]
          expression: CallExpression[157,180]
            callee: MemberExpression[157,168]
              object: Identifier[157,164] name="console"
              property: Identifier[165,168] name="log"
            arguments: MemberExpression[169,179]
              object: Identifier[169,174] name="error"
              property: Identifier[175,179] name="name"
```

## prints {"mode":"beautify"}: code

```
function f() {
  const value =
    (
      () => {
        read();
        return 1;
      }
    )();
  function read() {
    console.log(value);
  }
  return value;
}
try {
  f();
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
function f(){const value=(()=>{read();return 1})();function read(){console.log(value)}return value}try{f()}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function f(){let value=(console.log(value),1);return value}try{f()}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
function f(){let n=(console.log(n),1);return n}try{f()}catch(n){console.log(n.name)}
```

## prints {"mode":"copy"}: code

```
function f() {
	const value = (() => {
		read();
		return 1;
	})();
	function read() { console.log(value); }
	return value;
}
try {
	f();
} catch (error) {
	console.log(error.name);
}

```
