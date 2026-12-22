## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] ;[19,20] if[20,22] ([22,23] name[23,24] )[24,25] name[25,26] =[26,27] function[27,35] ([35,36] )[36,37] {[37,38] }[38,39] ;[39,40] else[40,44] name[45,46] =[46,47] num[47,48] ;[48,49] return[49,55] name[56,57] }[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: FunctionDeclaration[0,58]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="y"
    body: BlockStatement[13,58]
      body[0]: VariableDeclaration[14,20] kind="var"
        declarations: VariableDeclarator[18,19]
          id: Identifier[18,19] name="x"
      body[1]: IfStatement[20,49]
        test: Identifier[23,24] name="y"
        consequent: ExpressionStatement[25,40]
          expression: AssignmentExpression[25,39] operator="="
            left: Identifier[25,26] name="x"
            right: FunctionExpression[27,39]
              body: BlockStatement[37,39]
        alternate: ExpressionStatement[45,49]
          expression: AssignmentExpression[45,48] operator="="
            left: Identifier[45,46] name="x"
            right: Literal[47,48] value=2 raw="2"
      body[2]: ReturnStatement[49,57]
        argument: Identifier[56,57] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(y) {
  var x;
  if (y) x = function () {}; else x = 2;
  return x;
}
```

## prints {"mode":"minify"}: code

```
function f(y){var x;if(y)x=function(){};else x=2;return x}
```

## prints {"mode":"copy"}: code

```
function f(y){var x;if(y)x=function(){};else x=2;return x}
```

## prints {"mode":"minify","compress":{"keepFnames":true,"keepClassnames":true},"mangle":false}: code

```
function f(y){var x;return y?x=function(){}:x=2,x}
```
