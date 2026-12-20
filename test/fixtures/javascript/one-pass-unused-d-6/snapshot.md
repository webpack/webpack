## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] ([8,9] ([9,10] )[10,11] =>[12,14] {[15,16] }[16,17] )[17,18] ([18,19] name[19,20] )[20,21] ,[21,22] name[23,24] =[25,26] ([27,28] function[28,36] ([37,38] )[38,39] {[40,41] }[41,42] )[42,43] ([43,44] name[44,45] ([45,46] )[46,47] ,[47,48] num[49,50] )[50,51] ;[51,52] name[53,54] ([54,55] ([55,56] ([56,57] )[57,58] =>[59,61] {[62,63] }[63,64] )[64,65] ([65,66] name[66,67] )[67,68] )[68,69] ;[69,70] name[71,72] =[73,74] ([75,76] ([76,77] )[77,78] =>[79,81] {[82,83] }[83,84] )[84,85] ([85,86] ...[86,89] name[89,90] )[90,91] ;[91,92] name[93,94] =[95,96] ([97,98] function[98,106] ([107,108] name[108,109] =[110,111] {[112,113] }[113,114] )[114,115] {[116,117] }[117,118] )[118,119] ([119,120] name[120,121] )[121,122] ;[122,123] end=124
```

## parses: tree

```
Program[0,124] sourceType="module"
  body[0]: VariableDeclaration[0,52] kind="var"
    declarations[0]: VariableDeclarator[4,21]
      id: Identifier[4,5] name="u"
      init: CallExpression[8,21]
        callee: ArrowFunctionExpression[9,17]
          body: BlockStatement[15,17]
        arguments: Identifier[19,20] name="a"
    declarations[1]: VariableDeclarator[23,51]
      id: Identifier[23,24] name="v"
      init: CallExpression[27,51]
        callee: FunctionExpression[28,42]
          body: BlockStatement[40,42]
        arguments[0]: CallExpression[44,47]
          callee: Identifier[44,45] name="b"
        arguments[1]: Literal[49,50] value=1 raw="1"
  body[1]: ExpressionStatement[53,70]
    expression: CallExpression[53,69]
      callee: Identifier[53,54] name="f"
      arguments: CallExpression[55,68]
        callee: ArrowFunctionExpression[56,64]
          body: BlockStatement[62,64]
        arguments: Identifier[66,67] name="c"
  body[2]: ExpressionStatement[71,92]
    expression: AssignmentExpression[71,91] operator="="
      left: Identifier[71,72] name="w"
      right: CallExpression[75,91]
        callee: ArrowFunctionExpression[76,84]
          body: BlockStatement[82,84]
        arguments: SpreadElement[86,90]
          argument: Identifier[89,90] name="d"
  body[3]: ExpressionStatement[93,123]
    expression: AssignmentExpression[93,122] operator="="
      left: Identifier[93,94] name="x"
      right: CallExpression[97,122]
        callee: FunctionExpression[98,118]
          params: AssignmentPattern[108,114]
            left: Identifier[108,109] name="a"
            right: ObjectExpression[112,114]
          body: BlockStatement[116,118]
        arguments: Identifier[120,121] name="e"
```

## prints {"mode":"beautify"}: code

```
var u = (() => {})(a), v = function () {}(b(), 1);
f((() => {})(c));
w = (() => {})(...d);
x = function (a = {}) {}(e);
```

## prints {"mode":"minify"}: code

```
var u=(()=>{})(a),v=function(){}(b(),1);f((()=>{})(c));w=(()=>{})(...d);x=function(a={}){}(e);
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
var u=void a,v=void b();f(void c),w=(()=>{})(...d),x=function(a={}){}(e);
```

## prints {"mode":"copy"}: code

```
var u = (() => {})(a), v = (function () {})(b(), 1);
f((() => {})(c));
w = (() => {})(...d);
x = (function (a = {}) {})(e);

```
