## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] name[15,22] .[22,23] name[23,26] ([26,27] name[27,28] ,[28,29] name[30,31] )[31,32] ;[32,33] var[42,45] name[46,47] =[48,49] num[50,51] ,[51,52] name[53,54] =[55,56] num[57,58] ;[58,59] name[68,75] .[75,76] name[76,79] ([79,80] name[80,81] ,[81,82] name[83,84] )[84,85] ;[85,86] var[95,98] name[99,100] =[101,102] num[103,104] ;[104,105] name[114,121] .[121,122] name[122,125] ([125,126] name[126,127] ,[127,128] name[129,130] )[130,131] ;[131,132] end=133
```

## parses: tree

```
Program[0,133] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ExpressionStatement[15,33]
    expression: CallExpression[15,32]
      callee: MemberExpression[15,26]
        object: Identifier[15,22] name="console"
        property: Identifier[23,26] name="log"
      arguments[0]: Identifier[27,28] name="a"
      arguments[1]: Identifier[30,31] name="b"
  body[2]: VariableDeclaration[42,59] kind="var"
    declarations[0]: VariableDeclarator[46,51]
      id: Identifier[46,47] name="a"
      init: Literal[50,51] value=1 raw="1"
    declarations[1]: VariableDeclarator[53,58]
      id: Identifier[53,54] name="b"
      init: Literal[57,58] value=2 raw="2"
  body[3]: ExpressionStatement[68,86]
    expression: CallExpression[68,85]
      callee: MemberExpression[68,79]
        object: Identifier[68,75] name="console"
        property: Identifier[76,79] name="log"
      arguments[0]: Identifier[80,81] name="a"
      arguments[1]: Identifier[83,84] name="b"
  body[4]: VariableDeclaration[95,105] kind="var"
    declarations: VariableDeclarator[99,104]
      id: Identifier[99,100] name="a"
      init: Literal[103,104] value=3 raw="3"
  body[5]: ExpressionStatement[114,132]
    expression: CallExpression[114,131]
      callee: MemberExpression[114,125]
        object: Identifier[114,121] name="console"
        property: Identifier[122,125] name="log"
      arguments[0]: Identifier[126,127] name="a"
      arguments[1]: Identifier[129,130] name="b"
```

## prints {"mode":"beautify"}: code

```
var a;
console.log(a, b);
var a = 1, b = 2;
console.log(a, b);
var a = 3;
console.log(a, b);
```

## prints {"mode":"minify"}: code

```
var a;console.log(a,b);var a=1,b=2;console.log(a,b);var a=3;console.log(a,b);
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"ecma":2020},"mangle":false}: code

```
console.log(a,b);var a=1,b=2;console.log(a,b);var a=3;console.log(a,b);
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"ecma":2020,"join_vars":false},"mangle":false}: code

```
console.log(a,b);var a=1,b=2;console.log(a,b);var a=3;console.log(a,b);
```

## prints {"mode":"copy"}: code

```
var a;
        console.log(a, b);
        var a = 1, b = 2;
        console.log(a, b);
        var a = 3;
        console.log(a, b);

```
