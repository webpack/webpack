## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] if[17,19] ([20,21] name[21,22] )[22,23] {[24,25] var[28,31] name[32,38] =[39,40] num[41,42] ;[42,43] name[46,47] ([47,48] name[48,49] )[49,50] ;[50,51] }[53,54] return[56,62] name[63,64] ;[64,65] }[66,67] function[68,76] name[77,78] ([78,79] name[79,80] )[80,81] {[82,83] name[85,92] .[92,93] name[93,96] ([96,97] string[97,100|98,99]="g" ,[100,101] name[102,103] )[103,104] ;[104,105] }[106,107] name[108,109] ([109,110] num[110,111] )[111,112] ;[112,113] name[114,115] ([115,116] num[116,117] )[117,118] ;[118,119] end=120
```

## parses: tree

```
Program[0,120] sourceType="module"
  body[0]: FunctionDeclaration[0,67]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="o"
    body: BlockStatement[14,67]
      body[0]: IfStatement[17,54]
        test: Identifier[21,22] name="o"
        consequent: BlockStatement[24,54]
          body[0]: VariableDeclaration[28,43] kind="var"
            declarations: VariableDeclarator[32,42]
              id: Identifier[32,38] name="unused"
              init: Literal[41,42] value=1 raw="1"
          body[1]: ExpressionStatement[46,51]
            expression: CallExpression[46,50]
              callee: Identifier[46,47] name="g"
              arguments: Identifier[48,49] name="o"
      body[1]: ReturnStatement[56,65]
        argument: Identifier[63,64] name="o"
  body[1]: FunctionDeclaration[68,107]
    id: Identifier[77,78] name="g"
    params: Identifier[79,80] name="o"
    body: BlockStatement[82,107]
      body: ExpressionStatement[85,105]
        expression: CallExpression[85,104]
          callee: MemberExpression[85,96]
            object: Identifier[85,92] name="console"
            property: Identifier[93,96] name="log"
          arguments[0]: Literal[97,100] value="g" raw="\"g\""
          arguments[1]: Identifier[102,103] name="o"
  body[2]: ExpressionStatement[108,113]
    expression: CallExpression[108,112]
      callee: Identifier[108,109] name="f"
      arguments: Literal[110,111] value=1 raw="1"
  body[3]: ExpressionStatement[114,119]
    expression: CallExpression[114,118]
      callee: Identifier[114,115] name="f"
      arguments: Literal[116,117] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function f(o) {
  if (o) {
    var unused = 1;
    g(o);
  }
  return o;
}
function g(o) {
  console.log("g", o);
}
f(1);
f(0);
```

## prints {"mode":"minify"}: code

```
function f(o){if(o){var unused=1;g(o)}return o}function g(o){console.log("g",o)}f(1);f(0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(o){return o&&g(o),o}function g(o){console.log("g",o)}f(1),f(0);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function f(o){return o&&g(o),o}function g(o){console.log("g",o)}f(1),f(0);
```

## prints {"mode":"copy"}: code

```
function f(o) {
	if (o) {
		var unused = 1;
		g(o);
	}
	return o;
}
function g(o) {
	console.log("g", o);
}
f(1);
f(0);

```
