## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] {[19,20] name[20,21] ([21,22] )[22,23] ;[23,24] name[24,25] ([25,26] )[26,27] }[27,28] else[28,32] name[33,34] ([34,35] )[35,36] ;[36,37] while[37,42] ([42,43] name[43,44] )[44,45] {[45,46] name[46,47] ([47,48] )[48,49] ;[49,50] var[50,53] name[54,55] ;[55,56] name[56,57] ([57,58] )[58,59] }[59,60] if[60,62] ([62,63] name[63,64] )[64,65] {[65,66] name[66,67] ([67,68] )[68,69] ;[69,70] ([70,71] function[71,79] ([79,80] )[80,81] {[81,82] if[82,84] ([84,85] name[85,86] )[86,87] name[87,88] ([88,89] )[89,90] ;[90,91] name[91,92] ([92,93] )[93,94] }[94,95] )[95,96] ([96,97] )[97,98] }[98,99] }[99,100] end=100
```

## parses: tree

```
Program[0,100] sourceType="module"
  body: FunctionDeclaration[0,100]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,100]
      body[0]: IfStatement[14,37]
        test: Identifier[17,18] name="x"
        consequent: BlockStatement[19,28]
          body[0]: ExpressionStatement[20,24]
            expression: CallExpression[20,23]
              callee: Identifier[20,21] name="a"
          body[1]: ExpressionStatement[24,27]
            expression: CallExpression[24,27]
              callee: Identifier[24,25] name="b"
        alternate: ExpressionStatement[33,37]
          expression: CallExpression[33,36]
            callee: Identifier[33,34] name="c"
      body[1]: WhileStatement[37,60]
        test: Identifier[43,44] name="x"
        body: BlockStatement[45,60]
          body[0]: ExpressionStatement[46,50]
            expression: CallExpression[46,49]
              callee: Identifier[46,47] name="a"
          body[1]: VariableDeclaration[50,56] kind="var"
            declarations: VariableDeclarator[54,55]
              id: Identifier[54,55] name="y"
          body[2]: ExpressionStatement[56,59]
            expression: CallExpression[56,59]
              callee: Identifier[56,57] name="b"
      body[2]: IfStatement[60,99]
        test: Identifier[63,64] name="x"
        consequent: BlockStatement[65,99]
          body[0]: ExpressionStatement[66,70]
            expression: CallExpression[66,69]
              callee: Identifier[66,67] name="a"
          body[1]: ExpressionStatement[70,98]
            expression: CallExpression[70,98]
              callee: FunctionExpression[71,95]
                body: BlockStatement[81,95]
                  body[0]: IfStatement[82,91]
                    test: Identifier[85,86] name="x"
                    consequent: ExpressionStatement[87,91]
                      expression: CallExpression[87,90]
                        callee: Identifier[87,88] name="b"
                  body[1]: ExpressionStatement[91,94]
                    expression: CallExpression[91,94]
                      callee: Identifier[91,92] name="c"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  if (x) {
    a();
    b();
  } else c();
  while (x) {
    a();
    var y;
    b();
  }
  if (x) {
    a();
    (
      function () {
        if (x) b();
        c();
      }
    )();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(x){if(x){a();b()}else c();while(x){a();var y;b()}if(x){a();(function(){if(x)b();c()})()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(f){for(f?(a(),b()):c();f;)a(),b();if(f)a(),f&&b(),c()}
```

## prints {"mode":"copy"}: code

```
function f(x){if(x){a();b()}else c();while(x){a();var y;b()}if(x){a();(function(){if(x)b();c()})()}}
```
