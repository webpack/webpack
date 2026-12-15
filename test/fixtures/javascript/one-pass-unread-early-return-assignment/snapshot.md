## tokenizes: tokens

```
var[0,3] name[4,10] ,[10,11] name[13,14] =[15,16] num[17,18] ;[18,19] function[20,28] name[29,34] ([34,35] )[35,36] {[37,38] return[40,46] name[47,48] ++/--[48,50] </>/<=/>=[51,52] num[53,54] ;[54,55] }[56,57] function[58,66] name[67,70] ([70,71] )[71,72] {[73,74] return[76,82] num[83,84] ;[84,85] }[86,87] ([88,89] function[89,97] ([98,99] name[99,105] )[105,106] {[107,108] if[110,112] ([113,114] name[114,119] ([119,120] )[120,121] )[121,122] return[123,129] ;[129,130] var[132,135] name[136,140] =[141,142] ([143,144] name[144,150] =[151,152] num[153,154] )[154,155] ;[155,156] name[158,164] ;[164,165] }[166,167] )[167,168] ([168,169] name[169,172] ([172,173] )[173,174] )[174,175] ;[175,176] name[177,184] .[184,185] name[185,188] ([188,189] name[189,195] )[195,196] ;[196,197] end=198
```

## parses: tree

```
Program[0,198] sourceType="module"
  body[0]: VariableDeclaration[0,19] kind="var"
    declarations[0]: VariableDeclarator[4,10]
      id: Identifier[4,10] name="target"
    declarations[1]: VariableDeclarator[13,18]
      id: Identifier[13,14] name="n"
      init: Literal[17,18] value=0 raw="0"
  body[1]: FunctionDeclaration[20,57]
    id: Identifier[29,34] name="check"
    body: BlockStatement[37,57]
      body: ReturnStatement[40,55]
        argument: BinaryExpression[47,54] operator=">"
          left: UpdateExpression[47,50] operator="++"
            argument: Identifier[47,48] name="n"
          right: Literal[53,54] value=0 raw="0"
  body[2]: FunctionDeclaration[58,87]
    id: Identifier[67,70] name="arg"
    body: BlockStatement[73,87]
      body: ReturnStatement[76,85]
        argument: Literal[83,84] value=0 raw="0"
  body[3]: ExpressionStatement[88,176]
    expression: CallExpression[88,175]
      callee: FunctionExpression[89,167]
        params: Identifier[99,105] name="unused"
        body: BlockStatement[107,167]
          body[0]: IfStatement[110,130]
            test: CallExpression[114,121]
              callee: Identifier[114,119] name="check"
            consequent: ReturnStatement[123,130]
          body[1]: VariableDeclaration[132,156] kind="var"
            declarations: VariableDeclarator[136,155]
              id: Identifier[136,140] name="dead"
              init: AssignmentExpression[144,154] operator="="
                left: Identifier[144,150] name="target"
                right: Literal[153,154] value=1 raw="1"
          body[2]: ExpressionStatement[158,165]
            expression: Identifier[158,164] name="unused"
      arguments: CallExpression[169,174]
        callee: Identifier[169,172] name="arg"
  body[4]: ExpressionStatement[177,197]
    expression: CallExpression[177,196]
      callee: MemberExpression[177,188]
        object: Identifier[177,184] name="console"
        property: Identifier[185,188] name="log"
      arguments: Identifier[189,195] name="target"
```

## prints {"mode":"beautify"}: code

```
var target, n = 0;
function check() {
  return n++ > 0;
}
function arg() {
  return 0;
}
(
  function(unused) {
    if (check()) return;
    var dead = target = 1;
    unused;
  }
)(arg());
console.log(target);
```

## prints {"mode":"minify"}: code

```
var target,n=0;function check(){return n++>0}function arg(){return 0}(function(unused){if(check())return;var dead=target=1;unused})(arg());console.log(target);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var target,n=0;function check(){return n++>0}function arg(){return 0}arg(),check()||(target=1),console.log(target);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var target,n=0;(function(){if(!(n++>0))target=1})();console.log(target);
```

## prints {"mode":"copy"}: code

```
var target,
	n = 0;
function check() {
	return n++ > 0;
}
function arg() {
	return 0;
}
(function (unused) {
	if (check()) return;
	var dead = (target = 1);
	unused;
})(arg());
console.log(target);

```
