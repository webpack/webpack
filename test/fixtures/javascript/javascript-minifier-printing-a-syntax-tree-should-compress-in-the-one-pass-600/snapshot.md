## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] }[12,13] )[13,14] ([14,15] name[15,16] ([16,17] )[17,18] ,[18,19] name[19,20] ([20,21] )[21,22] )[22,23] ;[23,24] ([24,25] ([25,26] )[26,27] =>[27,29] {[29,30] }[30,31] )[31,32] ([32,33] name[33,34] ([34,35] )[35,36] )[36,37] ;[37,38] name[38,39] =[39,40] ([40,41] function[41,49] ([49,50] )[50,51] {[51,52] }[52,53] )[53,54] ([54,55] name[55,56] ([56,57] )[57,58] )[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body[0]: ExpressionStatement[0,24]
    expression: CallExpression[0,23]
      callee: FunctionExpression[1,13]
        body: BlockStatement[11,13]
      arguments[0]: CallExpression[15,18]
        callee: Identifier[15,16] name="a"
      arguments[1]: CallExpression[19,22]
        callee: Identifier[19,20] name="b"
  body[1]: ExpressionStatement[24,38]
    expression: CallExpression[24,37]
      callee: ArrowFunctionExpression[25,31]
        body: BlockStatement[29,31]
      arguments: CallExpression[33,36]
        callee: Identifier[33,34] name="c"
  body[2]: ExpressionStatement[38,59]
    expression: AssignmentExpression[38,59] operator="="
      left: Identifier[38,39] name="x"
      right: CallExpression[40,59]
        callee: FunctionExpression[41,53]
          body: BlockStatement[51,53]
        arguments: CallExpression[55,58]
          callee: Identifier[55,56] name="a"
```

## prints {"mode":"beautify"}: code

```
(function () {})(a(), b());
(() => {})(c());
x = function () {}(a());
```

## prints {"mode":"minify"}: code

```
(function(){})(a(),b());(()=>{})(c());x=function(){}(a());
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a(),b(),c(),x=void a();
```

## prints {"mode":"copy"}: code

```
(function(){})(a(),b());(()=>{})(c());x=(function(){})(a())
```
