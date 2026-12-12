## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,21] ([21,22] )[22,23] {[24,25] return[27,33] num[34,35] ;[35,36] }[37,38] function[39,47] name[48,49] ([49,50] )[50,51] {[52,53] return[55,61] num[62,63] ;[63,64] }[65,66] if[67,69] ([70,71] name[71,72] ([72,73] )[73,74] )[74,75] while[77,82] ([83,84] num[84,85] )[85,86] {[87,88] var[91,94] name[95,96] ;[96,97] num[100,101] ;[101,102] var[105,108] name[109,110] =[111,112] name[113,114] ([114,115] )[115,116] ,[116,117] name[121,122] =[123,124] name[125,126] ++/--[126,128] ;[128,129] }[131,132] name[133,140] .[140,141] name[141,144] ([144,145] name[145,146] ,[146,147] name[148,149] ,[149,150] name[151,152] )[152,153] ;[153,154] end=155
```

## parses: tree

```
Program[0,155] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
  body[1]: FunctionDeclaration[11,38]
    id: Identifier[20,21] name="h"
    body: BlockStatement[24,38]
      body: ReturnStatement[27,36]
        argument: Literal[34,35] value=1 raw="1"
  body[2]: FunctionDeclaration[39,66]
    id: Identifier[48,49] name="g"
    body: BlockStatement[52,66]
      body: ReturnStatement[55,64]
        argument: Literal[62,63] value=2 raw="2"
  body[3]: IfStatement[67,132]
    test: CallExpression[71,74]
      callee: Identifier[71,72] name="h"
    consequent: WhileStatement[77,132]
      test: Literal[84,85] value=0 raw="0"
      body: BlockStatement[87,132]
        body[0]: VariableDeclaration[91,97] kind="var"
          declarations: VariableDeclarator[95,96]
            id: Identifier[95,96] name="x"
        body[1]: ExpressionStatement[100,102]
          expression: Literal[100,101] value=0 raw="0"
        body[2]: VariableDeclaration[105,129] kind="var"
          declarations[0]: VariableDeclarator[109,116]
            id: Identifier[109,110] name="y"
            init: CallExpression[113,116]
              callee: Identifier[113,114] name="g"
          declarations[1]: VariableDeclarator[121,128]
            id: Identifier[121,122] name="z"
            init: UpdateExpression[125,128] operator="++"
              argument: Identifier[125,126] name="a"
  body[4]: ExpressionStatement[133,154]
    expression: CallExpression[133,153]
      callee: MemberExpression[133,144]
        object: Identifier[133,140] name="console"
        property: Identifier[141,144] name="log"
      arguments[0]: Identifier[145,146] name="a"
      arguments[1]: Identifier[148,149] name="x"
      arguments[2]: Identifier[151,152] name="y"
```

## prints {"mode":"beautify"}: code

```
var a = 1;
function h() {
  return 1;
}
function g() {
  return 2;
}
if (h()) while (0) {
  var x;
  0;
  var y = g(), z = a++;
}
console.log(a, x, y);
```

## prints {"mode":"minify"}: code

```
var a=1;function h(){return 1}function g(){return 2}if(h())while(0){var x;0;var y=g(),z=a++}console.log(a,x,y);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
for(var a=1;0;){var x,y=2;a++}console.log(a,x,y);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
for(var n=1;0;){var r,a=2;n++}console.log(n,r,a);
```

## prints {"mode":"copy"}: code

```
var a = 1;
function h() {
	return 1;
}
function g() {
	return 2;
}
if (h())
	while (0) {
		var x;
		0;
		var y = g(),
			z = a++;
	}
console.log(a, x, y);

```
