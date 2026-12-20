## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] name[18,19] =[20,21] {[22,23] }[23,24] .[24,25] name[25,26] ?[27,28] name[29,30] ([30,31] )[31,32] :[33,34] name[35,36] ([36,37] )[37,38] ;[38,39] name[40,41] ,[41,42] num[43,44] ;[44,45] var[46,49] name[50,51] =[52,53] function[54,62] ([62,63] )[63,64] {[64,65] }[65,66] .[66,67] name[67,71] ([71,72] )[72,73] ?[74,75] name[76,77] ([77,78] )[78,79] :[80,81] name[82,83] ([83,84] )[84,85] ;[85,86] name[87,88] ;[88,89] ([90,91] ([91,92] )[92,93] =>[94,96] ([97,98] {[98,99] }[99,100] .[100,101] name[101,102] ?[103,104] name[105,106] ([106,107] )[107,108] :[109,110] num[111,112] )[112,113] )[113,114] ([114,115] )[115,116] ,[116,117] name[118,119] ([119,120] )[120,121] }[122,123] end=123
```

## parses: tree

```
Program[0,123] sourceType="module"
  body: FunctionDeclaration[0,123]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,123]
      body[0]: VariableDeclaration[14,39] kind="var"
        declarations: VariableDeclarator[18,38]
          id: Identifier[18,19] name="c"
          init: ConditionalExpression[22,38]
            test: MemberExpression[22,26]
              object: ObjectExpression[22,24]
              property: Identifier[25,26] name="a"
            consequent: CallExpression[29,32]
              callee: Identifier[29,30] name="g"
            alternate: CallExpression[35,38]
              callee: Identifier[35,36] name="h"
      body[1]: ExpressionStatement[40,45]
        expression: SequenceExpression[40,44]
          expressions[0]: Identifier[40,41] name="c"
          expressions[1]: Literal[43,44] value=1 raw="1"
      body[2]: VariableDeclaration[46,86] kind="var"
        declarations: VariableDeclarator[50,85]
          id: Identifier[50,51] name="d"
          init: ConditionalExpression[54,85]
            test: CallExpression[54,73]
              callee: MemberExpression[54,71]
                object: FunctionExpression[54,66]
                  body: BlockStatement[64,66]
                property: Identifier[67,71] name="call"
            consequent: CallExpression[76,79]
              callee: Identifier[76,77] name="g"
            alternate: CallExpression[82,85]
              callee: Identifier[82,83] name="h"
      body[3]: ExpressionStatement[87,89]
        expression: Identifier[87,88] name="d"
      body[4]: ExpressionStatement[90,121]
        expression: SequenceExpression[90,121]
          expressions[0]: CallExpression[90,116]
            callee: ArrowFunctionExpression[91,113] expression
              body: ConditionalExpression[98,112]
                test: MemberExpression[98,102]
                  object: ObjectExpression[98,100]
                  property: Identifier[101,102] name="a"
                consequent: CallExpression[105,108]
                  callee: Identifier[105,106] name="g"
                alternate: Literal[111,112] value=2 raw="2"
          expressions[1]: CallExpression[118,121]
            callee: Identifier[118,119] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var c = {}.a ? g() : h();
  c, 1;
  var d = function () {}.call() ? g() : h();
  d;
  (() => ({}.a ? g() : 2))(), g();
}
```

## prints {"mode":"minify"}: code

```
function f(){var c={}.a?g():h();c,1;var d=function(){}.call()?g():h();d;(()=>({}.a?g():2))(),g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){h();(function(){}.call()?g():h());2,g()}
```

## prints {"mode":"copy"}: code

```
function f(){ var c = {}.a ? g() : h(); c, 1; var d = function(){}.call() ? g() : h(); d; (() => ({}.a ? g() : 2))(), g() }
```
