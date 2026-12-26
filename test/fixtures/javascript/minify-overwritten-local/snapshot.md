## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] var[20,23] name[24,29] =[30,31] false[32,37] ;[37,38] function[40,48] name[49,53] ([53,54] )[54,55] {[56,57] return[60,66] name[67,72] ?[73,74] string[75,79|76,78]="ok" :[80,81] string[82,88|83,87]="fail" ;[88,89] }[91,92] var[94,97] name[98,103] =[104,105] true[106,110] ;[110,111] return[113,119] name[120,124] ([124,125] )[125,126] ;[126,127] }[128,129] name[130,137] .[137,138] name[138,141] ([141,142] name[142,147] ([147,148] )[148,149] )[149,150] ;[150,151] end=152
```

## parses: tree

```
Program[0,152] sourceType="module"
  body[0]: FunctionDeclaration[0,129]
    id: Identifier[9,14] name="outer"
    body: BlockStatement[17,129]
      body[0]: VariableDeclaration[20,38] kind="var"
        declarations: VariableDeclarator[24,37]
          id: Identifier[24,29] name="value"
          init: Literal[32,37] value=false raw="false"
      body[1]: FunctionDeclaration[40,92]
        id: Identifier[49,53] name="read"
        body: BlockStatement[56,92]
          body: ReturnStatement[60,89]
            argument: ConditionalExpression[67,88]
              test: Identifier[67,72] name="value"
              consequent: Literal[75,79] value="ok" raw="\"ok\""
              alternate: Literal[82,88] value="fail" raw="\"fail\""
      body[2]: VariableDeclaration[94,111] kind="var"
        declarations: VariableDeclarator[98,110]
          id: Identifier[98,103] name="value"
          init: Literal[106,110] value=true raw="true"
      body[3]: ReturnStatement[113,127]
        argument: CallExpression[120,126]
          callee: Identifier[120,124] name="read"
  body[1]: ExpressionStatement[130,151]
    expression: CallExpression[130,150]
      callee: MemberExpression[130,141]
        object: Identifier[130,137] name="console"
        property: Identifier[138,141] name="log"
      arguments: CallExpression[142,149]
        callee: Identifier[142,147] name="outer"
```

## prints {"mode":"beautify"}: code

```
function outer() {
  var value = false;
  function read() {
    return value ? "ok" : "fail";
  }
  var value = true;
  return read();
}
console.log(outer());
```

## prints {"mode":"minify"}: code

```
function outer(){var value=false;function read(){return value?"ok":"fail"}var value=true;return read()}console.log(outer());
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
function outer(){return"ok"}console.log(outer());
```

## prints {"mode":"copy"}: code

```
function outer() {
	var value = false;
	function read() {
		return value ? "ok" : "fail";
	}
	var value = true;
	return read();
}
console.log(outer());

```
