## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] ;[19,20] switch[20,26] ([26,27] name[27,28] )[28,29] {[29,30] case[30,34] num[35,36] :[36,37] name[37,38] =[38,39] function[39,47] ([47,48] )[48,49] {[49,50] }[50,51] ;[51,52] break[52,57] ;[57,58] default[58,65] :[65,66] name[66,67] =[67,68] num[68,69] }[69,70] return[70,76] name[77,78] }[78,79] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body: FunctionDeclaration[0,79]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="y"
    body: BlockStatement[13,79]
      body[0]: VariableDeclaration[14,20] kind="var"
        declarations: VariableDeclarator[18,19]
          id: Identifier[18,19] name="x"
      body[1]: SwitchStatement[20,70]
        discriminant: Identifier[27,28] name="y"
        cases[0]: SwitchCase[30,58]
          test: Literal[35,36] value=1 raw="1"
          consequent[0]: ExpressionStatement[37,52]
            expression: AssignmentExpression[37,51] operator="="
              left: Identifier[37,38] name="x"
              right: FunctionExpression[39,51]
                body: BlockStatement[49,51]
          consequent[1]: BreakStatement[52,58]
        cases[1]: SwitchCase[58,69]
          consequent: ExpressionStatement[66,69]
            expression: AssignmentExpression[66,69] operator="="
              left: Identifier[66,67] name="x"
              right: Literal[68,69] value=2 raw="2"
      body[2]: ReturnStatement[70,78]
        argument: Identifier[77,78] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(y) {
  var x;
  switch (y) {
    case 1:
      x = function () {};
      break;
    default:
      x = 2;
  }
  return x;
}
```

## prints {"mode":"minify"}: code

```
function f(y){var x;switch(y){case 1:x=function(){};break;default:x=2}return x}
```

## prints {"mode":"copy"}: code

```
function f(y){var x;switch(y){case 1:x=function(){};break;default:x=2}return x}
```

## prints {"mode":"minify","compress":{"keepFnames":true,"keepClassnames":true},"mangle":false}: code

```
function f(y){var x;return y===1?x=function(){}:x=2,x}
```
