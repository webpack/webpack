## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] [[20,21] ][21,22] ;[22,23] ([23,24] function[24,32] ([32,33] )[33,34] {[34,35] var[35,38] name[39,40] =[40,41] name[41,42] .[42,43] name[43,49] ;[49,50] name[50,51] .[51,52] name[52,59] ([59,60] function[60,68] ([68,69] name[69,70] )[70,71] {[71,72] name[72,73] .[73,74] name[74,78] ([78,79] name[79,80] +/-[80,81] name[81,82] )[82,83] }[83,84] )[84,85] }[85,86] )[86,87] ([87,88] )[88,89] ;[89,90] return[90,96] name[97,98] }[98,99] end=99
```

## parses: tree

```
Program[0,99] sourceType="module"
  body: FunctionDeclaration[0,99]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="l"
    body: BlockStatement[13,99]
      body[0]: VariableDeclaration[14,23] kind="var"
        declarations: VariableDeclarator[18,22]
          id: Identifier[18,19] name="o"
          init: ArrayExpression[20,22]
      body[1]: ExpressionStatement[23,90]
        expression: CallExpression[23,89]
          callee: FunctionExpression[24,86]
            body: BlockStatement[34,86]
              body[0]: VariableDeclaration[35,50] kind="var"
                declarations: VariableDeclarator[39,49]
                  id: Identifier[39,40] name="n"
                  init: MemberExpression[41,49]
                    object: Identifier[41,42] name="l"
                    property: Identifier[43,49] name="length"
              body[1]: ExpressionStatement[50,85]
                expression: CallExpression[50,85]
                  callee: MemberExpression[50,59]
                    object: Identifier[50,51] name="l"
                    property: Identifier[52,59] name="forEach"
                  arguments: FunctionExpression[60,84]
                    params: Identifier[69,70] name="i"
                    body: BlockStatement[71,84]
                      body: ExpressionStatement[72,83]
                        expression: CallExpression[72,83]
                          callee: MemberExpression[72,78]
                            object: Identifier[72,73] name="o"
                            property: Identifier[74,78] name="push"
                          arguments: BinaryExpression[79,82] operator="+"
                            left: Identifier[79,80] name="i"
                            right: Identifier[81,82] name="n"
      body[2]: ReturnStatement[90,98]
        argument: Identifier[97,98] name="o"
```

## prints {"mode":"beautify"}: code

```
function f(l) {
  var o = [];
  (
    function () {
      var n = l.length;
      l.forEach(function (i) {
        o.push(i + n);
      });
    }
  )();
  return o;
}
```

## prints {"mode":"minify"}: code

```
function f(l){var o=[];(function(){var n=l.length;l.forEach(function(i){o.push(i+n)})})();return o}
```

## prints {"mode":"copy"}: code

```
function f(l){var o=[];(function(){var n=l.length;l.forEach(function(i){o.push(i+n)})})();return o}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(l){var o=[],n=l.length;return l.forEach(function(i){o.push(i+n)}),o}
```
