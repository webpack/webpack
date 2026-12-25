## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] var[16,19] name[20,21] =[22,23] name[24,30] ([30,31] name[31,35] .[35,36] name[36,42] ([42,43] )[43,44] </>/<=/>=[45,46] num[47,48] )[48,49] ;[49,50] name[52,59] .[59,60] name[60,63] ([63,64] name[64,65] ,[65,66] name[67,68] )[68,69] ;[69,70] }[71,72] function[73,81] name[82,83] ([83,84] )[84,85] {[86,87] var[89,92] name[93,94] =[95,96] name[97,103] ([103,104] name[104,108] .[108,109] name[109,115] ([115,116] )[116,117] </>/<=/>=[118,119] num[120,121] )[121,122] ;[122,123] name[125,132] .[132,133] name[133,136] ([136,137] name[137,138] ,[138,139] name[140,141] )[141,142] ;[142,143] }[144,145] function[146,154] name[155,156] ([156,157] name[157,158] )[158,159] {[160,161] name[163,164] ([164,165] )[165,166] ;[166,167] name[169,170] ([170,171] )[171,172] ;[172,173] name[175,182] .[182,183] name[183,186] ([186,187] name[187,188] ,[188,189] name[190,191] )[191,192] ;[192,193] return[195,201] name[202,203] ;[203,204] }[205,206] name[207,214] .[214,215] name[215,218] ([218,219] name[219,220] ([220,221] string[221,224|222,223]="A" )[224,225] )[225,226] ;[226,227] name[228,235] .[235,236] name[236,239] ([239,240] name[240,241] ([241,242] string[242,245|243,244]="B" )[245,246] )[246,247] ;[247,248] end=249
```

## parses: tree

```
Program[0,249] sourceType="module"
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
  body[1]: FunctionDeclaration[73,145]
    id: Identifier[82,83] name="h"
    body: BlockStatement[86,145]
      body[0]: VariableDeclaration[89,123] kind="var"
        declarations: VariableDeclarator[93,122]
          id: Identifier[93,94] name="r"
          init: CallExpression[97,122]
            callee: Identifier[97,103] name="String"
            arguments: BinaryExpression[104,121] operator=">"
              left: CallExpression[104,117]
                callee: MemberExpression[104,115]
                  object: Identifier[104,108] name="Math"
                  property: Identifier[109,115] name="random"
              right: Literal[120,121] value=2 raw="2"
      body[1]: ExpressionStatement[125,143]
        expression: CallExpression[125,142]
          callee: MemberExpression[125,136]
            object: Identifier[125,132] name="console"
            property: Identifier[133,136] name="log"
          arguments[0]: Identifier[137,138] name="r"
          arguments[1]: Identifier[140,141] name="r"
  body[2]: FunctionDeclaration[146,206]
    id: Identifier[155,156] name="g"
    params: Identifier[157,158] name="a"
    body: BlockStatement[160,206]
      body[0]: ExpressionStatement[163,167]
        expression: CallExpression[163,166]
          callee: Identifier[163,164] name="f"
      body[1]: ExpressionStatement[169,173]
        expression: CallExpression[169,172]
          callee: Identifier[169,170] name="h"
      body[2]: ExpressionStatement[175,193]
        expression: CallExpression[175,192]
          callee: MemberExpression[175,186]
            object: Identifier[175,182] name="console"
            property: Identifier[183,186] name="log"
          arguments[0]: Identifier[187,188] name="a"
          arguments[1]: Identifier[190,191] name="a"
      body[3]: ReturnStatement[195,204]
        argument: Identifier[202,203] name="a"
  body[3]: ExpressionStatement[207,227]
    expression: CallExpression[207,226]
      callee: MemberExpression[207,218]
        object: Identifier[207,214] name="console"
        property: Identifier[215,218] name="log"
      arguments: CallExpression[219,225]
        callee: Identifier[219,220] name="g"
        arguments: Literal[221,224] value="A" raw="\"A\""
  body[4]: ExpressionStatement[228,248]
    expression: CallExpression[228,247]
      callee: MemberExpression[228,239]
        object: Identifier[228,235] name="console"
        property: Identifier[236,239] name="log"
      arguments: CallExpression[240,246]
        callee: Identifier[240,241] name="g"
        arguments: Literal[242,245] value="B" raw="\"B\""
```

## prints {"mode":"beautify"}: code

```
function f() {
  var q = String(Math.random() < 2);
  console.log(q, q);
}
function h() {
  var r = String(Math.random() > 2);
  console.log(r, r);
}
function g(a) {
  f();
  h();
  console.log(a, a);
  return a;
}
console.log(g("A"));
console.log(g("B"));
```

## prints {"mode":"minify"}: code

```
function f(){var q=String(Math.random()<2);console.log(q,q)}function h(){var r=String(Math.random()>2);console.log(r,r)}function g(a){f();h();console.log(a,a);return a}console.log(g("A"));console.log(g("B"));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
function o(o){var n=String(Math.random()<2);console.log(n,n);var r=String(Math.random()>2);return console.log(r,r),console.log(o,o),o}console.log(o("A")),console.log(o("B"));
```

## prints {"mode":"copy"}: code

```
function f() {
	var q = String(Math.random() < 2);
	console.log(q, q);
}
function h() {
	var r = String(Math.random() > 2);
	console.log(r, r);
}
function g(a) {
	f();
	h();
	console.log(a, a);
	return a;
}
console.log(g("A"));
console.log(g("B"));

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
function o(o){var n=String(Math.random()<2);console.log(n,n);var r=String(Math.random()>2);return console.log(r,r),console.log(o,o),o}console.log(o("A")),console.log(o("B"));
```
