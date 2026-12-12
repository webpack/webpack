## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[16,22] name[23,24] ;[24,25] var[27,30] name[31,32] =[33,34] num[35,36] ;[36,37] }[38,39] function[40,48] name[49,50] ([50,51] )[51,52] {[53,54] name[56,63] .[63,64] name[64,67] ([67,68] name[68,69] )[69,70] ;[70,71] return[73,79] ;[79,80] var[82,85] name[86,87] =[88,89] name[90,97] .[97,98] name[98,101] ([101,102] string[102,109|103,108]="never" )[109,110] ;[110,111] }[112,113] function[114,122] name[123,124] ([124,125] name[125,126] )[126,127] {[128,129] if[131,133] ([134,135] name[135,136] )[136,137] return[138,144] name[145,146] ;[146,147] var[149,152] name[153,154] =[155,156] num[157,158] ;[158,159] return[161,167] name[168,169] ;[169,170] }[171,172] name[173,180] .[180,181] name[181,184] ([184,185] name[185,186] ([186,187] )[187,188] ,[188,189] name[190,191] ([191,192] )[192,193] )[193,194] ;[194,195] name[196,197] ([197,198] )[198,199] ;[199,200] name[201,202] ([202,203] )[203,204] ;[204,205] name[206,213] .[213,214] name[214,217] ([217,218] name[218,219] ([219,220] num[220,221] )[221,222] ,[222,223] name[224,225] ([225,226] num[226,227] )[227,228] )[228,229] ;[229,230] end=231
```

## parses: tree

```
Program[0,231] sourceType="module"
  body[0]: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,39]
      body[0]: ReturnStatement[16,25]
        argument: Identifier[23,24] name="a"
      body[1]: VariableDeclaration[27,37] kind="var"
        declarations: VariableDeclarator[31,36]
          id: Identifier[31,32] name="a"
          init: Literal[35,36] value=1 raw="1"
  body[1]: FunctionDeclaration[40,113]
    id: Identifier[49,50] name="g"
    body: BlockStatement[53,113]
      body[0]: ExpressionStatement[56,71]
        expression: CallExpression[56,70]
          callee: MemberExpression[56,67]
            object: Identifier[56,63] name="console"
            property: Identifier[64,67] name="log"
          arguments: Identifier[68,69] name="b"
      body[1]: ReturnStatement[73,80]
      body[2]: VariableDeclaration[82,111] kind="var"
        declarations: VariableDeclarator[86,110]
          id: Identifier[86,87] name="b"
          init: CallExpression[90,110]
            callee: MemberExpression[90,101]
              object: Identifier[90,97] name="console"
              property: Identifier[98,101] name="log"
            arguments: Literal[102,109] value="never" raw="\"never\""
  body[2]: FunctionDeclaration[114,172]
    id: Identifier[123,124] name="h"
    params: Identifier[125,126] name="c"
    body: BlockStatement[128,172]
      body[0]: IfStatement[131,147]
        test: Identifier[135,136] name="c"
        consequent: ReturnStatement[138,147]
          argument: Identifier[145,146] name="d"
      body[1]: VariableDeclaration[149,159] kind="var"
        declarations: VariableDeclarator[153,158]
          id: Identifier[153,154] name="d"
          init: Literal[157,158] value=2 raw="2"
      body[2]: ReturnStatement[161,170]
        argument: Identifier[168,169] name="d"
  body[3]: ExpressionStatement[173,195]
    expression: CallExpression[173,194]
      callee: MemberExpression[173,184]
        object: Identifier[173,180] name="console"
        property: Identifier[181,184] name="log"
      arguments[0]: CallExpression[185,188]
        callee: Identifier[185,186] name="f"
      arguments[1]: CallExpression[190,193]
        callee: Identifier[190,191] name="f"
  body[4]: ExpressionStatement[196,200]
    expression: CallExpression[196,199]
      callee: Identifier[196,197] name="g"
  body[5]: ExpressionStatement[201,205]
    expression: CallExpression[201,204]
      callee: Identifier[201,202] name="g"
  body[6]: ExpressionStatement[206,230]
    expression: CallExpression[206,229]
      callee: MemberExpression[206,217]
        object: Identifier[206,213] name="console"
        property: Identifier[214,217] name="log"
      arguments[0]: CallExpression[218,222]
        callee: Identifier[218,219] name="h"
        arguments: Literal[220,221] value=0 raw="0"
      arguments[1]: CallExpression[224,228]
        callee: Identifier[224,225] name="h"
        arguments: Literal[226,227] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return a;
  var a = 1;
}
function g() {
  console.log(b);
  return;
  var b = console.log("never");
}
function h(c) {
  if (c) return d;
  var d = 2;
  return d;
}
console.log(f(), f());
g();
g();
console.log(h(0), h(1));
```

## prints {"mode":"minify"}: code

```
function f(){return a;var a=1}function g(){console.log(b);return;var b=console.log("never")}function h(c){if(c)return d;var d=2;return d}console.log(f(),f());g();g();console.log(h(0),h(1));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function f(){}function g(){console.log(void 0)}function h(c){if(c)return d;var d=2;return d}console.log(f(),f()),g(),g(),console.log(h(0),h(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){}function g(){console.log(void 0)}function h(c){if(c)return d;var d=2;return d}console.log(f(),f()),g(),g(),console.log(h(0),h(1));
```

## prints {"mode":"copy"}: code

```
function f() {
	return a;
	var a = 1;
}
function g() {
	console.log(b);
	return;
	var b = console.log("never");
}
function h(c) {
	if (c) return d;
	var d = 2;
	return d;
}
console.log(f(), f());
g();
g();
console.log(h(0), h(1));

```
