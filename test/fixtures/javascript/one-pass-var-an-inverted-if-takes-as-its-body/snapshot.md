## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] ][12,13] ;[13,14] function[15,23] name[24,25] ([25,26] name[26,27] )[27,28] {[29,30] name[32,33] ([33,34] )[34,35] ;[35,36] return[38,44] num[45,46] ;[46,47] }[48,49] function[50,58] name[59,60] ([60,61] )[61,62] {[63,64] var[66,69] name[70,71] =[72,73] name[74,78] .[78,79] name[79,83] .[83,84] name[84,88] ([88,89] name[89,93] )[93,94] ;[94,95] if[97,99] ([100,101] name[101,102] ([102,103] function[103,111] ([112,113] )[113,114] {[115,116] name[117,118] ([118,119] name[119,120] ++/--[120,122] )[122,123] ;[123,124] }[125,126] )[126,127] )[127,128] return[129,135] ;[135,136] var[138,141] name[142,143] ;[143,144] }[145,146] name[147,148] ([148,149] )[149,150] ;[150,151] name[152,159] .[159,160] name[160,163] ([163,164] name[164,168] )[168,169] ;[169,170] end=171
```

## parses: tree

```
Program[0,171] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[11,13]
  body[1]: FunctionDeclaration[15,49]
    id: Identifier[24,25] name="y"
    params: Identifier[26,27] name="f"
    body: BlockStatement[29,49]
      body[0]: ExpressionStatement[32,36]
        expression: CallExpression[32,35]
          callee: Identifier[32,33] name="f"
      body[1]: ReturnStatement[38,47]
        argument: Literal[45,46] value=0 raw="0"
  body[2]: FunctionDeclaration[50,146]
    id: Identifier[59,60] name="g"
    body: BlockStatement[63,146]
      body[0]: VariableDeclaration[66,95] kind="var"
        declarations: VariableDeclarator[70,94]
          id: Identifier[70,71] name="p"
          init: CallExpression[74,94]
            callee: MemberExpression[74,88]
              object: MemberExpression[74,83]
                object: Identifier[74,78] name="seen"
                property: Identifier[79,83] name="push"
              property: Identifier[84,88] name="bind"
            arguments: Identifier[89,93] name="seen"
      body[1]: IfStatement[97,136]
        test: CallExpression[101,127]
          callee: Identifier[101,102] name="y"
          arguments: FunctionExpression[103,126]
            body: BlockStatement[115,126]
              body: ExpressionStatement[117,124]
                expression: CallExpression[117,123]
                  callee: Identifier[117,118] name="p"
                  arguments: UpdateExpression[119,122] operator="++"
                    argument: Identifier[119,120] name="a"
        consequent: ReturnStatement[129,136]
      body[2]: VariableDeclaration[138,144] kind="var"
        declarations: VariableDeclarator[142,143]
          id: Identifier[142,143] name="a"
  body[3]: ExpressionStatement[147,151]
    expression: CallExpression[147,150]
      callee: Identifier[147,148] name="g"
  body[4]: ExpressionStatement[152,170]
    expression: CallExpression[152,169]
      callee: MemberExpression[152,163]
        object: Identifier[152,159] name="console"
        property: Identifier[160,163] name="log"
      arguments: Identifier[164,168] name="seen"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
function y(f) {
  f();
  return 0;
}
function g() {
  var p = seen.push.bind(seen);
  if (
    y(
      function() {
        p(a++);
      }
    )
  ) return;
  var a;
}
g();
console.log(seen);
```

## prints {"mode":"minify"}: code

```
var seen=[];function y(f){f();return 0}function g(){var p=seen.push.bind(seen);if(y(function(){p(a++)}))return;var a}g();console.log(seen);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[];function y(f){return f(),0}function g(){var p=seen.push.bind(seen);if(!y(function(){p(a++)}))var a}g(),console.log(seen);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var seen=[];function y(n){return n(),0}function g(){var n=seen.push.bind(seen);if(!y(function(){n(e++)}))var e}g(),console.log(seen);
```

## prints {"mode":"copy"}: code

```
var seen = [];
function y(f) {
	f();
	return 0;
}
function g() {
	var p = seen.push.bind(seen);
	if (y(function () { p(a++); })) return;
	var a;
}
g();
console.log(seen);

```
