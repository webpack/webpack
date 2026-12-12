## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,21] ([21,22] )[22,23] {[24,25] var[27,30] name[31,32] =[33,34] name[35,36] ([36,37] )[37,38] ;[38,39] name[41,42] ([42,43] name[43,44] ,[44,45] name[46,47] )[47,48] ;[48,49] }[50,51] this[52,56] .[56,57] name[57,58] =[59,60] function[61,69] ([70,71] )[71,72] {[73,74] this[76,80] .[80,81] name[81,82] =[83,84] num[85,86] ;[86,87] return[89,95] num[96,97] ;[97,98] }[99,100] ;[100,101] this[102,106] .[106,107] name[107,108] =[109,110] function[111,119] ([120,121] name[121,122] ,[122,123] name[124,125] )[125,126] {[127,128] name[130,137] .[137,138] name[138,141] ([141,142] name[142,143] ,[143,144] name[145,146] )[146,147] ;[147,148] }[149,150] ;[150,151] name[152,153] ([153,154] )[154,155] ;[155,156] end=157
```

## parses: tree

```
Program[0,157] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="x"
      init: Literal[8,9] value=1 raw="1"
  body[1]: FunctionDeclaration[11,51]
    id: Identifier[20,21] name="f"
    body: BlockStatement[24,51]
      body[0]: VariableDeclaration[27,39] kind="var"
        declarations: VariableDeclarator[31,38]
          id: Identifier[31,32] name="v"
          init: CallExpression[35,38]
            callee: Identifier[35,36] name="g"
      body[1]: ExpressionStatement[41,49]
        expression: CallExpression[41,48]
          callee: Identifier[41,42] name="h"
          arguments[0]: Identifier[43,44] name="x"
          arguments[1]: Identifier[46,47] name="v"
  body[2]: ExpressionStatement[52,101]
    expression: AssignmentExpression[52,100] operator="="
      left: MemberExpression[52,58]
        object: ThisExpression[52,56]
        property: Identifier[57,58] name="g"
      right: FunctionExpression[61,100]
        body: BlockStatement[73,100]
          body[0]: ExpressionStatement[76,87]
            expression: AssignmentExpression[76,86] operator="="
              left: MemberExpression[76,82]
                object: ThisExpression[76,80]
                property: Identifier[81,82] name="x"
              right: Literal[85,86] value=2 raw="2"
          body[1]: ReturnStatement[89,98]
            argument: Literal[96,97] value=3 raw="3"
  body[3]: ExpressionStatement[102,151]
    expression: AssignmentExpression[102,150] operator="="
      left: MemberExpression[102,108]
        object: ThisExpression[102,106]
        property: Identifier[107,108] name="h"
      right: FunctionExpression[111,150]
        params[0]: Identifier[121,122] name="a"
        params[1]: Identifier[124,125] name="b"
        body: BlockStatement[127,150]
          body: ExpressionStatement[130,148]
            expression: CallExpression[130,147]
              callee: MemberExpression[130,141]
                object: Identifier[130,137] name="console"
                property: Identifier[138,141] name="log"
              arguments[0]: Identifier[142,143] name="a"
              arguments[1]: Identifier[145,146] name="b"
  body[4]: ExpressionStatement[152,156]
    expression: CallExpression[152,155]
      callee: Identifier[152,153] name="f"
```

## prints {"mode":"beautify"}: code

```
var x = 1;
function f() {
  var v = g();
  h(x, v);
}
this.g =
  function() {
    this.x = 2;
    return 3;
  };
this.h =
  function(a, b) {
    console.log(a, b);
  };
f();
```

## prints {"mode":"minify"}: code

```
var x=1;function f(){var v=g();h(x,v)}this.g=function(){this.x=2;return 3};this.h=function(a,b){console.log(a,b)};f();
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
var x=1;function f(){var v=g();h(x,v)}this.g=function(){return this.x=2,3},this.h=function(a,b){console.log(a,b)},f();
```

## prints {"mode":"copy"}: code

```
var x = 1;
function f() {
	var v = g();
	h(x, v);
}
this.g = function () {
	this.x = 2;
	return 3;
};
this.h = function (a, b) {
	console.log(a, b);
};
f();

```
