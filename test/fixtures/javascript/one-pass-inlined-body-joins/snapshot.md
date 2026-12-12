## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] name[29,30] )[30,31] {[32,33] if[35,37] ([38,39] name[39,40] )[40,41] {[42,43] }[45,46] name[48,51] .[51,52] name[52,56] ([56,57] string[57,64|58,63]="first" ,[64,65] name[66,67] )[67,68] ;[68,69] }[70,71] function[72,80] name[81,87] ([87,88] name[88,89] )[89,90] {[91,92] var[94,97] name[98,99] =[100,101] name[102,103] ;[103,104] name[106,109] .[109,110] name[110,114] ([114,115] string[115,123|116,122]="second" ,[123,124] name[125,126] )[126,127] ;[127,128] }[129,130] name[131,136] ([136,137] num[137,138] )[138,139] ;[139,140] name[141,147] ([147,148] num[148,149] )[149,150] ;[150,151] name[152,159] .[159,160] name[160,163] ([163,164] name[164,167] .[167,168] name[168,172] ([172,173] )[173,174] )[174,175] ;[175,176] end=177
```

## parses: tree

```
Program[0,177] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,71]
    id: Identifier[23,28] name="first"
    params: Identifier[29,30] name="x"
    body: BlockStatement[32,71]
      body[0]: IfStatement[35,46]
        test: Identifier[39,40] name="x"
        consequent: BlockStatement[42,46]
      body[1]: ExpressionStatement[48,69]
        expression: CallExpression[48,68]
          callee: MemberExpression[48,56]
            object: Identifier[48,51] name="log"
            property: Identifier[52,56] name="push"
          arguments[0]: Literal[57,64] value="first" raw="\"first\""
          arguments[1]: Identifier[66,67] name="x"
  body[2]: FunctionDeclaration[72,130]
    id: Identifier[81,87] name="second"
    params: Identifier[88,89] name="x"
    body: BlockStatement[91,130]
      body[0]: VariableDeclaration[94,104] kind="var"
        declarations: VariableDeclarator[98,103]
          id: Identifier[98,99] name="y"
          init: Identifier[102,103] name="x"
      body[1]: ExpressionStatement[106,128]
        expression: CallExpression[106,127]
          callee: MemberExpression[106,114]
            object: Identifier[106,109] name="log"
            property: Identifier[110,114] name="push"
          arguments[0]: Literal[115,123] value="second" raw="\"second\""
          arguments[1]: Identifier[125,126] name="y"
  body[3]: ExpressionStatement[131,140]
    expression: CallExpression[131,139]
      callee: Identifier[131,136] name="first"
      arguments: Literal[137,138] value=1 raw="1"
  body[4]: ExpressionStatement[141,151]
    expression: CallExpression[141,150]
      callee: Identifier[141,147] name="second"
      arguments: Literal[148,149] value=2 raw="2"
  body[5]: ExpressionStatement[152,176]
    expression: CallExpression[152,175]
      callee: MemberExpression[152,163]
        object: Identifier[152,159] name="console"
        property: Identifier[160,163] name="log"
      arguments: CallExpression[164,174]
        callee: MemberExpression[164,172]
          object: Identifier[164,167] name="log"
          property: Identifier[168,172] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function first(x) {
  if (x) {}
  log.push("first", x);
}
function second(x) {
  var y = x;
  log.push("second", y);
}
first(1);
second(2);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function first(x){if(x){}log.push("first",x)}function second(x){var y=x;log.push("second",y)}first(1);second(2);console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
var o=[];o.push("first",1),o.push("second",2),console.log(o.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function first(x){log.push("first",x)}function second(x){log.push("second",x)}first(1),second(2),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function first(x) {
	if (x) {
	}
	log.push("first", x);
}
function second(x) {
	var y = x;
	log.push("second", y);
}
first(1);
second(2);
console.log(log.join());

```
