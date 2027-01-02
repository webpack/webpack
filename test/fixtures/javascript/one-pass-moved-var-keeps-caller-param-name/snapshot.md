## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] var[16,19] name[20,21] =[22,23] name[24,30] ([30,31] name[31,35] .[35,36] name[36,42] ([42,43] )[43,44] </>/<=/>=[45,46] num[47,48] )[48,49] ;[49,50] name[52,59] .[59,60] name[60,63] ([63,64] name[64,65] ,[65,66] name[67,68] )[68,69] ;[69,70] }[71,72] function[73,81] name[82,83] ([83,84] name[84,85] )[85,86] {[87,88] name[90,91] ([91,92] )[92,93] ;[93,94] name[96,103] .[103,104] name[104,107] ([107,108] name[108,109] ,[109,110] name[111,112] )[112,113] ;[113,114] return[116,122] name[123,124] ;[124,125] }[126,127] name[128,135] .[135,136] name[136,139] ([139,140] name[140,141] ([141,142] string[142,145|143,144]="A" )[145,146] )[146,147] ;[147,148] name[149,156] .[156,157] name[157,160] ([160,161] name[161,162] ([162,163] string[163,166|164,165]="B" )[166,167] )[167,168] ;[168,169] end=170
```

## parses: tree

```
Program[0,170] sourceType="module"
  body[0]: FunctionDeclaration[0,72]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,72]
      body[0]: VariableDeclaration[16,50] kind="var"
        declarations: VariableDeclarator[20,49]
          id: Identifier[20,21] name="q"
          init: CallExpression[24,49]
            callee: Identifier[24,30] name="String"
            arguments: BinaryExpression[31,48] operator="<"
              left: CallExpression[31,44]
                callee: MemberExpression[31,42]
                  object: Identifier[31,35] name="Math"
                  property: Identifier[36,42] name="random"
              right: Literal[47,48] value=2 raw="2"
      body[1]: ExpressionStatement[52,70]
        expression: CallExpression[52,69]
          callee: MemberExpression[52,63]
            object: Identifier[52,59] name="console"
            property: Identifier[60,63] name="log"
          arguments[0]: Identifier[64,65] name="q"
          arguments[1]: Identifier[67,68] name="q"
  body[1]: FunctionDeclaration[73,127]
    id: Identifier[82,83] name="g"
    params: Identifier[84,85] name="a"
    body: BlockStatement[87,127]
      body[0]: ExpressionStatement[90,94]
        expression: CallExpression[90,93]
          callee: Identifier[90,91] name="f"
      body[1]: ExpressionStatement[96,114]
        expression: CallExpression[96,113]
          callee: MemberExpression[96,107]
            object: Identifier[96,103] name="console"
            property: Identifier[104,107] name="log"
          arguments[0]: Identifier[108,109] name="a"
          arguments[1]: Identifier[111,112] name="a"
      body[2]: ReturnStatement[116,125]
        argument: Identifier[123,124] name="a"
  body[2]: ExpressionStatement[128,148]
    expression: CallExpression[128,147]
      callee: MemberExpression[128,139]
        object: Identifier[128,135] name="console"
        property: Identifier[136,139] name="log"
      arguments: CallExpression[140,146]
        callee: Identifier[140,141] name="g"
        arguments: Literal[142,145] value="A" raw="\"A\""
  body[3]: ExpressionStatement[149,169]
    expression: CallExpression[149,168]
      callee: MemberExpression[149,160]
        object: Identifier[149,156] name="console"
        property: Identifier[157,160] name="log"
      arguments: CallExpression[161,167]
        callee: Identifier[161,162] name="g"
        arguments: Literal[163,166] value="B" raw="\"B\""
```

## prints {"mode":"beautify"}: code

```
function f() {
  var q = String(Math.random() < 2);
  console.log(q, q);
}
function g(a) {
  f();
  console.log(a, a);
  return a;
}
console.log(g("A"));
console.log(g("B"));
```

## prints {"mode":"minify"}: code

```
function f(){var q=String(Math.random()<2);console.log(q,q)}function g(a){f();console.log(a,a);return a}console.log(g("A"));console.log(g("B"));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
function o(o){var n=String(Math.random()<2);return console.log(n,n),console.log(o,o),o}console.log(o("A")),console.log(o("B"));
```

## prints {"mode":"copy"}: code

```
function f() {
	var q = String(Math.random() < 2);
	console.log(q, q);
}
function g(a) {
	f();
	console.log(a, a);
	return a;
}
console.log(g("A"));
console.log(g("B"));

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
function o(o){var n=String(Math.random()<2);return console.log(n,n),console.log(o,o),o}console.log(o("A")),console.log(o("B"));
```
