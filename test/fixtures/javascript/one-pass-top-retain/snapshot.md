## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] return[20,26] name[27,28] ;[28,29] }[30,31] function[32,40] name[41,45] ([45,46] )[46,47] {[48,49] return[51,57] name[58,59] ;[59,60] }[61,62] function[63,71] name[72,76] ([76,77] )[77,78] {[79,80] return[82,88] name[89,90] ;[90,91] }[92,93] var[94,97] name[98,99] =[100,101] num[102,103] ,[103,104] name[106,107] =[108,109] num[110,111] ;[111,112] name[113,120] .[120,121] name[121,124] ([124,125] name[125,130] ([130,131] )[131,132] ,[132,133] name[134,138] ([138,139] )[139,140] ,[140,141] name[142,146] ([146,147] )[147,148] )[148,149] ;[149,150] function[151,159] name[160,165] ([165,166] )[166,167] {[168,169] return[171,177] name[178,179] *[180,181] num[182,183] ;[183,184] }[185,186] name[187,194] .[194,195] name[195,198] ([198,199] name[199,204] ([204,205] )[205,206] ,[206,207] name[208,213] ([213,214] )[214,215] )[215,216] ;[216,217] function[218,226] name[227,234] ([234,235] )[235,236] {[237,238] return[240,246] num[247,248] ;[248,249] }[250,251] name[252,259] =[260,261] function[262,270] ([271,272] )[272,273] {[274,275] return[277,283] num[284,285] ;[285,286] }[287,288] ;[288,289] name[290,297] .[297,298] name[298,301] ([301,302] name[302,309] ([309,310] )[310,311] )[311,312] ;[312,313] end=314
```

## parses: tree

```
Program[0,314] sourceType="module"
  body[0]: FunctionDeclaration[0,31]
    id: Identifier[9,14] name="moved"
    body: BlockStatement[17,31]
      body: ReturnStatement[20,29]
        argument: Identifier[27,28] name="x"
  body[1]: FunctionDeclaration[32,62]
    id: Identifier[41,45] name="keep"
    body: BlockStatement[48,62]
      body: ReturnStatement[51,60]
        argument: Identifier[58,59] name="x"
  body[2]: FunctionDeclaration[63,93]
    id: Identifier[72,76] name="read"
    body: BlockStatement[79,93]
      body: ReturnStatement[82,91]
        argument: Identifier[89,90] name="y"
  body[3]: VariableDeclaration[94,112] kind="var"
    declarations[0]: VariableDeclarator[98,103]
      id: Identifier[98,99] name="x"
      init: Literal[102,103] value=2 raw="2"
    declarations[1]: VariableDeclarator[106,111]
      id: Identifier[106,107] name="y"
      init: Literal[110,111] value=3 raw="3"
  body[4]: ExpressionStatement[113,150]
    expression: CallExpression[113,149]
      callee: MemberExpression[113,124]
        object: Identifier[113,120] name="console"
        property: Identifier[121,124] name="log"
      arguments[0]: CallExpression[125,132]
        callee: Identifier[125,130] name="moved"
      arguments[1]: CallExpression[134,140]
        callee: Identifier[134,138] name="keep"
      arguments[2]: CallExpression[142,148]
        callee: Identifier[142,146] name="read"
  body[5]: FunctionDeclaration[151,186]
    id: Identifier[160,165] name="twice"
    body: BlockStatement[168,186]
      body: ReturnStatement[171,184]
        argument: BinaryExpression[178,183] operator="*"
          left: Identifier[178,179] name="x"
          right: Literal[182,183] value=2 raw="2"
  body[6]: ExpressionStatement[187,217]
    expression: CallExpression[187,216]
      callee: MemberExpression[187,198]
        object: Identifier[187,194] name="console"
        property: Identifier[195,198] name="log"
      arguments[0]: CallExpression[199,206]
        callee: Identifier[199,204] name="twice"
      arguments[1]: CallExpression[208,215]
        callee: Identifier[208,213] name="twice"
  body[7]: FunctionDeclaration[218,251]
    id: Identifier[227,234] name="written"
    body: BlockStatement[237,251]
      body: ReturnStatement[240,249]
        argument: Literal[247,248] value=1 raw="1"
  body[8]: ExpressionStatement[252,289]
    expression: AssignmentExpression[252,288] operator="="
      left: Identifier[252,259] name="written"
      right: FunctionExpression[262,288]
        body: BlockStatement[274,288]
          body: ReturnStatement[277,286]
            argument: Literal[284,285] value=5 raw="5"
  body[9]: ExpressionStatement[290,313]
    expression: CallExpression[290,312]
      callee: MemberExpression[290,301]
        object: Identifier[290,297] name="console"
        property: Identifier[298,301] name="log"
      arguments: CallExpression[302,311]
        callee: Identifier[302,309] name="written"
```

## prints {"mode":"beautify"}: code

```
function moved() {
  return x;
}
function keep() {
  return x;
}
function read() {
  return y;
}
var x = 2, y = 3;
console.log(moved(), keep(), read());
function twice() {
  return x * 2;
}
console.log(twice(), twice());
function written() {
  return 1;
}
written =
  function() {
    return 5;
  };
console.log(written());
```

## prints {"mode":"minify"}: code

```
function moved(){return x}function keep(){return x}function read(){return y}var x=2,y=3;console.log(moved(),keep(),read());function twice(){return x*2}console.log(twice(),twice());function written(){return 1}written=function(){return 5};console.log(written());
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
console.log(2,2,3);function n(){return 4}console.log(n(),n());function e(){return 1}e=function(){return 5},console.log(e());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function moved(){return x}function keep(){return x}function read(){return y}var x=2,y=3;console.log(moved(),keep(),read());function twice(){return x*2}console.log(twice(),twice());function written(){return 1}written=function(){return 5},console.log(written());
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
function moved(){return 2}function keep(){return 2}function read(){return 3}console.log(moved(),keep(),read());function twice(){return 4}console.log(twice(),twice());function written(){return 1}written=function(){return 5},console.log(written());
```

## prints {"mode":"minify","compress":{"top_retain":"y,keep","passes":2},"mangle":false}: code

```
function keep(){return 2}var y=3;console.log(2,keep(),y);function twice(){return 4}console.log(twice(),twice());function written(){return 1}written=function(){return 5},console.log(written());
```

## prints {"mode":"copy"}: code

```
function moved() {
	return x;
}
function keep() {
	return x;
}
function read() {
	return y;
}
var x = 2,
	y = 3;
console.log(moved(), keep(), read());
function twice() {
	return x * 2;
}
console.log(twice(), twice());
function written() {
	return 1;
}
written = function () {
	return 5;
};
console.log(written());

```
