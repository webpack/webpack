## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] ][12,13] ;[13,14] function[15,23] name[24,25] ([25,26] )[26,27] {[28,29] var[31,34] name[35,36] =[37,38] function[39,47] ([48,49] )[49,50] {[51,52] }[52,53] ([53,54] void[54,58] void[59,63] function[64,72] ([73,74] )[74,75] {[76,77] name[78,82] .[82,83] name[83,87] ([87,88] num[88,89] )[89,90] ;[90,91] }[92,93] ([93,94] )[94,95] )[95,96] ;[96,97] }[98,99] name[100,101] ([101,102] )[102,103] ;[103,104] name[105,112] .[112,113] name[113,116] ([116,117] name[117,121] )[121,122] ;[122,123] end=124
```

## parses: tree

```
Program[0,124] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[11,13]
  body[1]: FunctionDeclaration[15,99]
    id: Identifier[24,25] name="f"
    body: BlockStatement[28,99]
      body: VariableDeclaration[31,97] kind="var"
        declarations: VariableDeclarator[35,96]
          id: Identifier[35,36] name="u"
          init: CallExpression[39,96]
            callee: FunctionExpression[39,53]
              body: BlockStatement[51,53]
            arguments: UnaryExpression[54,95] prefix operator="void"
              argument: UnaryExpression[59,95] prefix operator="void"
                argument: CallExpression[64,95]
                  callee: FunctionExpression[64,93]
                    body: BlockStatement[76,93]
                      body: ExpressionStatement[78,91]
                        expression: CallExpression[78,90]
                          callee: MemberExpression[78,87]
                            object: Identifier[78,82] name="seen"
                            property: Identifier[83,87] name="push"
                          arguments: Literal[88,89] value=1 raw="1"
  body[2]: ExpressionStatement[100,104]
    expression: CallExpression[100,103]
      callee: Identifier[100,101] name="f"
  body[3]: ExpressionStatement[105,123]
    expression: CallExpression[105,122]
      callee: MemberExpression[105,116]
        object: Identifier[105,112] name="console"
        property: Identifier[113,116] name="log"
      arguments: Identifier[117,121] name="seen"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
function f() {
  var u =
    function () {}(
      void void function () {
        seen.push(1);
      }()
    );
}
f();
console.log(seen);
```

## prints {"mode":"minify"}: code

```
var seen=[];function f(){var u=function(){}(void void function(){seen.push(1)}())}f();console.log(seen);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[];function f(){(function(){seen.push(1)}())}f(),console.log(seen);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var seen=[];function f(){(function(){seen.push(1)}())}f(),console.log(seen);
```

## prints {"mode":"copy"}: code

```
var seen = [];
function f() {
	var u = function () {}(void void function () { seen.push(1); }());
}
f();
console.log(seen);

```
