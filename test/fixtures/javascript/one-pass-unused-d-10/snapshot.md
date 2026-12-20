## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[4,6] name[7,11] )[11,12] ([12,13] )[13,14] ([14,15] name[15,16] )[16,17] ;[17,18] name[19,20] =[21,22] ([23,24] function[24,32] ([33,34] )[34,35] {[36,37] return[38,44] name[45,49] ;[49,50] }[51,52] )[52,53] ([53,54] )[54,55] ;[55,56] name[57,58] =[59,60] ([61,62] ([62,63] )[63,64] =>[65,67] name[68,72] ([72,73] name[73,74] )[74,75] )[75,76] ([76,77] )[77,78] ;[78,79] end=80
```

## parses: tree

```
Program[0,80] sourceType="module"
  body[0]: ExpressionStatement[0,18]
    expression: CallExpression[0,17]
      callee: CallExpression[0,14]
        callee: ArrowFunctionExpression[1,11] expression
          body: Identifier[7,11] name="eval"
      arguments: Identifier[15,16] name="x"
  body[1]: ExpressionStatement[19,56]
    expression: AssignmentExpression[19,55] operator="="
      left: Identifier[19,20] name="y"
      right: CallExpression[23,55]
        callee: FunctionExpression[24,52]
          body: BlockStatement[36,52]
            body: ReturnStatement[38,50]
              argument: Identifier[45,49] name="eval"
  body[2]: ExpressionStatement[57,79]
    expression: AssignmentExpression[57,78] operator="="
      left: Identifier[57,58] name="z"
      right: CallExpression[61,78]
        callee: ArrowFunctionExpression[62,75] expression
          body: CallExpression[68,75]
            callee: Identifier[68,72] name="eval"
            arguments: Identifier[73,74] name="x"
```

## prints {"mode":"beautify"}: code

```
(() => eval)()(x);
y =
  function () {
    return eval;
  }();
z = (() => eval(x))();
```

## prints {"mode":"minify"}: code

```
(()=>eval)()(x);y=function(){return eval}();z=(()=>eval(x))();
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
(0,eval)(x),y=eval,z=(()=>eval(x))();
```

## prints {"mode":"copy"}: code

```
(() => eval)()(x);
y = (function () { return eval; })();
z = (() => eval(x))();

```
