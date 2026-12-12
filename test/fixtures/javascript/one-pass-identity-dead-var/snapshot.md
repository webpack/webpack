## tokenizes: tokens

```
var[0,3] name[4,6] =[7,8] function[9,17] ([18,19] name[19,20] )[20,21] {[22,23] return[25,31] name[32,33] ;[33,34] var[36,39] name[40,41] ;[41,42] }[43,44] ;[44,45] function[46,54] name[55,59] ([59,60] name[60,61] )[61,62] {[63,64] return[66,72] name[73,74] ;[74,75] var[77,80] name[81,82] ,[82,83] name[84,85] ;[85,86] }[87,88] function[89,97] name[98,103] ([103,104] name[104,105] )[105,106] {[107,108] return[110,116] name[117,118] ;[118,119] var[121,124] name[125,126] ;[126,127] var[129,132] name[133,134] ;[134,135] }[136,137] name[138,145] .[145,146] name[146,149] ([149,150] name[150,152] ([152,153] num[153,154] )[154,155] ,[155,156] name[157,159] ([159,160] string[160,165|161,164]="two" )[165,166] ,[166,167] name[168,172] ([172,173] num[173,174] )[174,175] ,[175,176] name[177,181] ([181,182] true[182,186] )[186,187] ,[187,188] name[189,194] ([194,195] num[195,196] )[196,197] ,[197,198] name[199,204] ([204,205] num[205,206] )[206,207] )[207,208] ;[208,209] end=210
```

## parses: tree

```
Program[0,210] sourceType="module"
  body[0]: VariableDeclaration[0,45] kind="var"
    declarations: VariableDeclarator[4,44]
      id: Identifier[4,6] name="id"
      init: FunctionExpression[9,44]
        params: Identifier[19,20] name="x"
        body: BlockStatement[22,44]
          body[0]: ReturnStatement[25,34]
            argument: Identifier[32,33] name="x"
          body[1]: VariableDeclaration[36,42] kind="var"
            declarations: VariableDeclarator[40,41]
              id: Identifier[40,41] name="x"
  body[1]: FunctionDeclaration[46,88]
    id: Identifier[55,59] name="same"
    params: Identifier[60,61] name="y"
    body: BlockStatement[63,88]
      body[0]: ReturnStatement[66,75]
        argument: Identifier[73,74] name="y"
      body[1]: VariableDeclaration[77,86] kind="var"
        declarations[0]: VariableDeclarator[81,82]
          id: Identifier[81,82] name="y"
        declarations[1]: VariableDeclarator[84,85]
          id: Identifier[84,85] name="z"
  body[2]: FunctionDeclaration[89,137]
    id: Identifier[98,103] name="first"
    params: Identifier[104,105] name="a"
    body: BlockStatement[107,137]
      body[0]: ReturnStatement[110,119]
        argument: Identifier[117,118] name="a"
      body[1]: VariableDeclaration[121,127] kind="var"
        declarations: VariableDeclarator[125,126]
          id: Identifier[125,126] name="a"
      body[2]: VariableDeclaration[129,135] kind="var"
        declarations: VariableDeclarator[133,134]
          id: Identifier[133,134] name="a"
  body[3]: ExpressionStatement[138,209]
    expression: CallExpression[138,208]
      callee: MemberExpression[138,149]
        object: Identifier[138,145] name="console"
        property: Identifier[146,149] name="log"
      arguments[0]: CallExpression[150,155]
        callee: Identifier[150,152] name="id"
        arguments: Literal[153,154] value=1 raw="1"
      arguments[1]: CallExpression[157,166]
        callee: Identifier[157,159] name="id"
        arguments: Literal[160,165] value="two" raw="\"two\""
      arguments[2]: CallExpression[168,175]
        callee: Identifier[168,172] name="same"
        arguments: Literal[173,174] value=3 raw="3"
      arguments[3]: CallExpression[177,187]
        callee: Identifier[177,181] name="same"
        arguments: Literal[182,186] value=true raw="true"
      arguments[4]: CallExpression[189,197]
        callee: Identifier[189,194] name="first"
        arguments: Literal[195,196] value=5 raw="5"
      arguments[5]: CallExpression[199,207]
        callee: Identifier[199,204] name="first"
        arguments: Literal[205,206] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
var id =
  function(x) {
    return x;
    var x;
  };
function same(y) {
  return y;
  var y, z;
}
function first(a) {
  return a;
  var a;
  var a;
}
console.log(id(1), id("two"), same(3), same(true), first(5), first(6));
```

## prints {"mode":"minify"}: code

```
var id=function(x){return x;var x};function same(y){return y;var y,z}function first(a){return a;var a;var a}console.log(id(1),id("two"),same(3),same(true),first(5),first(6));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(1,"two",3,!0,5,6);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var id=function(x){return x};function same(y){return y}function first(a){return a}console.log(id(1),id("two"),same(3),same(!0),first(5),first(6));
```

## prints {"mode":"copy"}: code

```
var id = function (x) {
	return x;
	var x;
};
function same(y) {
	return y;
	var y, z;
}
function first(a) {
	return a;
	var a;
	var a;
}
console.log(id(1), id("two"), same(3), same(true), first(5), first(6));

```
