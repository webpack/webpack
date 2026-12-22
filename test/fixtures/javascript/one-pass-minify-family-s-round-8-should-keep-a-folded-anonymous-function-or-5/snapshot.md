## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] ;[19,20] name[20,21] ?[21,22] name[22,23] =[23,24] function[24,32] ([32,33] )[33,34] {[34,35] }[35,36] :[36,37] name[37,38] =[38,39] num[39,40] ;[40,41] return[41,47] name[48,49] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: FunctionDeclaration[0,50]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="y"
    body: BlockStatement[13,50]
      body[0]: VariableDeclaration[14,20] kind="var"
        declarations: VariableDeclarator[18,19]
          id: Identifier[18,19] name="x"
      body[1]: ExpressionStatement[20,41]
        expression: ConditionalExpression[20,40]
          test: Identifier[20,21] name="y"
          consequent: AssignmentExpression[22,36] operator="="
            left: Identifier[22,23] name="x"
            right: FunctionExpression[24,36]
              body: BlockStatement[34,36]
          alternate: AssignmentExpression[37,40] operator="="
            left: Identifier[37,38] name="x"
            right: Literal[39,40] value=2 raw="2"
      body[2]: ReturnStatement[41,49]
        argument: Identifier[48,49] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(y) {
  var x;
  y ? x = function () {} : x = 2;
  return x;
}
```

## prints {"mode":"minify"}: code

```
function f(y){var x;y?x=function(){}:x=2;return x}
```

## prints {"mode":"copy"}: code

```
function f(y){var x;y?x=function(){}:x=2;return x}
```

## prints {"mode":"minify","compress":{"keepFnames":true,"keepClassnames":true},"mangle":false}: code

```
function f(y){var x;return y?x=function(){}:x=2,x}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(y){var x;return x=y?function(){}:2,x}
```
