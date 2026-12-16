## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] var[19,22] name[23,24] =[25,26] string[27,40|28,39]="side effect" ;[40,41] name[43,50] .[50,51] name[51,54] ([54,55] name[55,56] )[56,57] ;[57,58] return[60,66] name[67,68] ;[68,69] }[70,71] name[72,79] .[79,80] name[80,83] ([83,84] name[84,88] ([88,89] )[89,90] )[90,91] ;[91,92] const[93,98] name[99,102] =[103,104] string[105,113|106,112]="string" ;[113,114] name[115,122] .[122,123] name[123,126] ([126,127] name[127,130] )[130,131] ;[131,132] name[133,140] .[140,141] name[141,144] ([144,145] name[145,148] )[148,149] ;[149,150] end=151
```

## parses: tree

```
Program[0,151] sourceType="module"
  body[0]: FunctionDeclaration[0,71]
    id: Identifier[9,13] name="read"
    body: BlockStatement[16,71]
      body[0]: VariableDeclaration[19,41] kind="var"
        declarations: VariableDeclarator[23,40]
          id: Identifier[23,24] name="s"
          init: Literal[27,40] value="side effect" raw="\"side effect\""
      body[1]: ExpressionStatement[43,58]
        expression: CallExpression[43,57]
          callee: MemberExpression[43,54]
            object: Identifier[43,50] name="console"
            property: Identifier[51,54] name="log"
          arguments: Identifier[55,56] name="s"
      body[2]: ReturnStatement[60,69]
        argument: Identifier[67,68] name="s"
  body[1]: ExpressionStatement[72,92]
    expression: CallExpression[72,91]
      callee: MemberExpression[72,83]
        object: Identifier[72,79] name="console"
        property: Identifier[80,83] name="log"
      arguments: CallExpression[84,90]
        callee: Identifier[84,88] name="read"
  body[2]: VariableDeclaration[93,114] kind="const"
    declarations: VariableDeclarator[99,113]
      id: Identifier[99,102] name="msg"
      init: Literal[105,113] value="string" raw="\"string\""
  body[3]: ExpressionStatement[115,132]
    expression: CallExpression[115,131]
      callee: MemberExpression[115,126]
        object: Identifier[115,122] name="console"
        property: Identifier[123,126] name="log"
      arguments: Identifier[127,130] name="msg"
  body[4]: ExpressionStatement[133,150]
    expression: CallExpression[133,149]
      callee: MemberExpression[133,144]
        object: Identifier[133,140] name="console"
        property: Identifier[141,144] name="log"
      arguments: Identifier[145,148] name="msg"
```

## prints {"mode":"beautify"}: code

```
function read() {
  var s = "side effect";
  console.log(s);
  return s;
}
console.log(read());
const msg = "string";
console.log(msg);
console.log(msg);
```

## prints {"mode":"minify"}: code

```
function read(){var s="side effect";console.log(s);return s}console.log(read());const msg="string";console.log(msg);console.log(msg);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function read(){var s="side effect";return console.log(s),s}console.log(read());const msg="string";console.log("string"),console.log("string");
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function read(){var o="side effect";return console.log(o),o}console.log(read());const msg="string";console.log("string"),console.log("string");
```

## prints {"mode":"copy"}: code

```
function read() {
	var s = "side effect";
	console.log(s);
	return s;
}
console.log(read());
const msg = "string";
console.log(msg);
console.log(msg);

```
