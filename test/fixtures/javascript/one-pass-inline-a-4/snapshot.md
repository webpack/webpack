## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] name[8,12] .[12,13] name[13,18] ([18,19] name[19,20] ([20,21] )[21,22] )[22,23] ;[23,24] name[25,32] .[32,33] name[33,36] ([36,37] name[37,38] )[38,39] ;[39,40] function[41,49] name[50,51] ([51,52] )[52,53] {[54,55] name[57,64] .[64,65] name[65,68] =[69,70] function[71,79] ([80,81] )[81,82] {[83,84] }[84,85] ;[85,86] return[88,94] num[95,96] ;[96,97] }[98,99] end=100
```

## parses: tree

```
Program[0,100] sourceType="module"
  body[0]: VariableDeclaration[0,24] kind="var"
    declarations: VariableDeclarator[4,23]
      id: Identifier[4,5] name="e"
      init: CallExpression[8,23]
        callee: MemberExpression[8,18]
          object: Identifier[8,12] name="Math"
          property: Identifier[13,18] name="round"
        arguments: CallExpression[19,22]
          callee: Identifier[19,20] name="f"
  body[1]: ExpressionStatement[25,40]
    expression: CallExpression[25,39]
      callee: MemberExpression[25,36]
        object: Identifier[25,32] name="console"
        property: Identifier[33,36] name="log"
      arguments: Identifier[37,38] name="e"
  body[2]: FunctionDeclaration[41,99]
    id: Identifier[50,51] name="f"
    body: BlockStatement[54,99]
      body[0]: ExpressionStatement[57,86]
        expression: AssignmentExpression[57,85] operator="="
          left: MemberExpression[57,68]
            object: Identifier[57,64] name="console"
            property: Identifier[65,68] name="log"
          right: FunctionExpression[71,85]
            body: BlockStatement[83,85]
      body[1]: ReturnStatement[88,97]
        argument: Literal[95,96] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var e = Math.round(f());
console.log(e);
function f() {
  console.log = function () {};
  return 1;
}
```

## prints {"mode":"minify"}: code

```
var e=Math.round(f());console.log(e);function f(){console.log=function(){};return 1}
```

## prints {"mode":"minify","compress":{"toplevel":true},"ecma":2020,"mangle":false}: code

```
var e=Math.round((console.log=function(){},1));console.log(e);
```

## prints {"mode":"copy"}: code

```
var e = Math.round(f());
console.log(e);
function f() {
	console.log = function () {};
	return 1;
}

```
