## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,21] ([21,22] )[22,23] {[24,25] return[27,33] name[34,35] ++/--[35,37] </>/<=/>=[38,39] num[40,41] ;[41,42] }[43,44] function[45,53] name[54,55] ([55,56] )[56,57] {[58,59] return[61,67] true[68,72] ;[72,73] }[74,75] function[76,84] name[85,86] ([86,87] name[87,88] )[88,89] {[90,91] var[93,96] name[97,98] =[99,100] name[101,102] ([102,103] )[103,104] ;[104,105] for[107,110] ([111,112] ;[112,113] name[114,115] ([115,116] )[116,117] ;[117,118] )[119,120] if[123,125] ([126,127] name[127,128] ([128,129] )[129,130] )[130,131] var[132,135] name[136,137] =[138,139] name[140,141] ;[141,142] else[145,149] break[150,155] ;[155,156] }[157,158] name[159,160] ([160,161] function[161,169] ([170,171] )[171,172] {[173,174] return[176,182] num[183,184] ;[184,185] }[186,187] )[187,188] ;[188,189] name[190,197] .[197,198] name[198,201] ([201,202] name[202,203] )[203,204] ;[204,205] end=206
```

## parses: tree

```
Program[0,206] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="n"
      init: Literal[8,9] value=0 raw="0"
  body[1]: FunctionDeclaration[11,44]
    id: Identifier[20,21] name="c"
    body: BlockStatement[24,44]
      body: ReturnStatement[27,42]
        argument: BinaryExpression[34,41] operator="<"
          left: UpdateExpression[34,37] operator="++"
            argument: Identifier[34,35] name="n"
          right: Literal[40,41] value=3 raw="3"
  body[2]: FunctionDeclaration[45,75]
    id: Identifier[54,55] name="b"
    body: BlockStatement[58,75]
      body: ReturnStatement[61,73]
        argument: Literal[68,72] value=true raw="true"
  body[3]: FunctionDeclaration[76,158]
    id: Identifier[85,86] name="f"
    params: Identifier[87,88] name="g"
    body: BlockStatement[90,158]
      body[0]: VariableDeclaration[93,105] kind="var"
        declarations: VariableDeclarator[97,104]
          id: Identifier[97,98] name="y"
          init: CallExpression[101,104]
            callee: Identifier[101,102] name="g"
      body[1]: ForStatement[107,156]
        test: CallExpression[114,117]
          callee: Identifier[114,115] name="c"
        body: IfStatement[123,156]
          test: CallExpression[127,130]
            callee: Identifier[127,128] name="b"
          consequent: VariableDeclaration[132,142] kind="var"
            declarations: VariableDeclarator[136,141]
              id: Identifier[136,137] name="q"
              init: Identifier[140,141] name="y"
          alternate: BreakStatement[150,156]
  body[4]: ExpressionStatement[159,189]
    expression: CallExpression[159,188]
      callee: Identifier[159,160] name="f"
      arguments: FunctionExpression[161,187]
        body: BlockStatement[173,187]
          body: ReturnStatement[176,185]
            argument: Literal[183,184] value=1 raw="1"
  body[5]: ExpressionStatement[190,205]
    expression: CallExpression[190,204]
      callee: MemberExpression[190,201]
        object: Identifier[190,197] name="console"
        property: Identifier[198,201] name="log"
      arguments: Identifier[202,203] name="n"
```

## prints {"mode":"beautify"}: code

```
var n = 0;
function c() {
  return n++ < 3;
}
function b() {
  return true;
}
function f(g) {
  var y = g();
  for (;c();) if (b()) var q = y; else break;
}
f(
  function() {
    return 1;
  }
);
console.log(n);
```

## prints {"mode":"minify"}: code

```
var n=0;function c(){return n++<3}function b(){return true}function f(g){var y=g();for(;c();)if(b())var q=y;else break}f(function(){return 1});console.log(n);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var n=0;function c(){return n++<3}function b(){return!0}function f(g){for(g();c()&&b(););}f(function(){return 1}),console.log(n);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var n=0;function c(){return n++<3}function b(){return!0}function f(n){for(n();c()&&b(););}f(function(){return 1}),console.log(n);
```

## prints {"mode":"copy"}: code

```
var n = 0;
function c() {
	return n++ < 3;
}
function b() {
	return true;
}
function f(g) {
	var y = g();
	for (; c(); )
		if (b()) var q = y;
		else break;
}
f(function () {
	return 1;
});
console.log(n);

```
