## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] name[6,13] ([13,14] {[14,15] }[15,16] )[16,17] ,[17,18] name[18,19] =[19,20] name[20,27] ([27,28] [[28,29] ][29,30] )[30,31] ,[31,32] name[32,33] =[33,34] name[34,41] ([41,42] function[42,50] ([50,51] )[51,52] {[52,53] }[53,54] )[54,55] ,[55,56] name[56,57] =[57,58] name[58,65] ([65,66] typeof[66,72] name[73,74] )[74,75] ,[75,76] name[76,77] =[77,78] name[78,85] ([85,86] {[86,87] name[87,88] :[88,89] name[89,90] ([90,91] )[91,92] }[92,93] )[93,94] ;[94,95] name[95,96] ([96,97] name[97,104] ([104,105] regexp[105,108|106,107]=/a/ )[108,109] )[109,110] end=110
```

## parses: tree

```
Program[0,110] sourceType="module"
  body[0]: VariableDeclaration[0,95] kind="var"
    declarations[0]: VariableDeclarator[4,17]
      id: Identifier[4,5] name="a"
      init: CallExpression[6,17]
        callee: Identifier[6,13] name="Boolean"
        arguments: ObjectExpression[14,16]
    declarations[1]: VariableDeclarator[18,31]
      id: Identifier[18,19] name="b"
      init: CallExpression[20,31]
        callee: Identifier[20,27] name="Boolean"
        arguments: ArrayExpression[28,30]
    declarations[2]: VariableDeclarator[32,55]
      id: Identifier[32,33] name="c"
      init: CallExpression[34,55]
        callee: Identifier[34,41] name="Boolean"
        arguments: FunctionExpression[42,54]
          body: BlockStatement[52,54]
    declarations[3]: VariableDeclarator[56,75]
      id: Identifier[56,57] name="d"
      init: CallExpression[58,75]
        callee: Identifier[58,65] name="Boolean"
        arguments: UnaryExpression[66,74] prefix operator="typeof"
          argument: Identifier[73,74] name="x"
    declarations[4]: VariableDeclarator[76,94]
      id: Identifier[76,77] name="e"
      init: CallExpression[78,94]
        callee: Identifier[78,85] name="Boolean"
        arguments: ObjectExpression[86,93]
          properties: Property[87,92] kind="init"
            key: Identifier[87,88] name="a"
            value: CallExpression[89,92]
              callee: Identifier[89,90] name="f"
  body[1]: ExpressionStatement[95,110]
    expression: CallExpression[95,110]
      callee: Identifier[95,96] name="g"
      arguments: CallExpression[97,109]
        callee: Identifier[97,104] name="Boolean"
        arguments: Literal[105,108] raw="/a/"
```

## prints {"mode":"beautify"}: code

```
var a = Boolean({}),
b = Boolean([]),
c = Boolean(function () {}),
d = Boolean(typeof x),
e = Boolean({ a: f() });
g(Boolean(/a/));
```

## prints {"mode":"minify"}: code

```
var a=Boolean({}),b=Boolean([]),c=Boolean(function(){}),d=Boolean(typeof x),e=Boolean({a:f()});g(Boolean(/a/));
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
var a=!0,b=!0,c=!0,d=!0,e=!!{a:f()};g(!0);
```

## prints {"mode":"copy"}: code

```
var a=Boolean({}),b=Boolean([]),c=Boolean(function(){}),d=Boolean(typeof x),e=Boolean({a:f()});g(Boolean(/a/))
```
