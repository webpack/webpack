## tokenizes: tokens

```
[[0,1] ][1,2] ([2,3] function[3,11] ([12,13] )[13,14] {[15,16] var[21,24] name[25,26] =[27,28] name[29,30] ;[30,31] var[36,39] name[40,41] =[42,43] name[44,45] .[45,46] name[46,47] ([47,48] name[48,49] )[49,50] ;[50,51] var[56,59] name[60,61] =[62,63] name[64,65] ;[65,66] var[71,74] name[75,76] =[77,78] name[79,80] .[80,81] name[81,82] ([82,83] name[83,84] )[84,85] ;[85,86] var[91,94] name[95,96] =[97,98] name[99,100] ([100,101] name[101,102] )[102,103] ;[103,104] }[105,106] )[106,107] ;[107,108] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body: ExpressionStatement[0,108]
    expression: CallExpression[0,107]
      callee: ArrayExpression[0,2]
      arguments: FunctionExpression[3,106]
        body: BlockStatement[15,106]
          body[0]: VariableDeclaration[21,31] kind="var"
            declarations: VariableDeclarator[25,30]
              id: Identifier[25,26] name="a"
              init: Identifier[29,30] name="b"
          body[1]: VariableDeclaration[36,51] kind="var"
            declarations: VariableDeclarator[40,50]
              id: Identifier[40,41] name="c"
              init: CallExpression[44,50]
                callee: MemberExpression[44,47]
                  object: Identifier[44,45] name="d"
                  property: Identifier[46,47] name="e"
                arguments: Identifier[48,49] name="a"
          body[2]: VariableDeclaration[56,66] kind="var"
            declarations: VariableDeclarator[60,65]
              id: Identifier[60,61] name="f"
              init: Identifier[64,65] name="b"
          body[3]: VariableDeclaration[71,86] kind="var"
            declarations: VariableDeclarator[75,85]
              id: Identifier[75,76] name="h"
              init: CallExpression[79,85]
                callee: MemberExpression[79,82]
                  object: Identifier[79,80] name="d"
                  property: Identifier[81,82] name="e"
                arguments: Identifier[83,84] name="f"
          body[4]: VariableDeclaration[91,104] kind="var"
            declarations: VariableDeclarator[95,103]
              id: Identifier[95,96] name="g"
              init: CallExpression[99,103]
                callee: Identifier[99,100] name="e"
                arguments: Identifier[101,102] name="g"
```

## prints {"mode":"beautify"}: code

```
[](function () {
  var a = b;
  var c = d.e(a);
  var f = b;
  var h = d.e(f);
  var g = e(g);
});
```

## prints {"mode":"minify"}: code

```
[](function(){var a=b;var c=d.e(a);var f=b;var h=d.e(f);var g=e(g)});
```

## prints {"mode":"minify","compress":{"defaults":true,"passes":10},"mangle":{"toplevel":true}}: code

```
[](function(){var a=b;d.e(a);var r=b;d.e(r);var v=e(v)});
```

## prints {"mode":"copy"}: code

```
[](function () {
    var a = b;
    var c = d.e(a);
    var f = b;
    var h = d.e(f);
    var g = e(g);
});

```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
[](function(){var a=b;d.e(a);var r=b;d.e(r);var v=e(v)});
```
