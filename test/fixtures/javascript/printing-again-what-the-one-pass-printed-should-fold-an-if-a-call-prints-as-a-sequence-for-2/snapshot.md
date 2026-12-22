## tokenizes: tokens

```
if[0,2] ([3,4] ([4,5] name[5,6] ([6,7] )[7,8] ,[8,9] num[10,11] )[11,12] )[12,13] name[14,15] ([15,16] )[16,17] ,[17,18] name[19,20] ([20,21] )[21,22] ;[22,23] if[24,26] ([27,28] name[28,29] )[29,30] name[31,32] ([32,33] )[33,34] ;[34,35] else[36,40] if[41,43] ([44,45] ([45,46] name[46,47] ([47,48] )[48,49] ,[49,50] num[51,52] )[52,53] )[53,54] name[55,56] ([56,57] )[57,58] ,[58,59] name[60,61] ([61,62] )[62,63] ;[63,64] else[65,69] name[70,71] ([71,72] )[72,73] ;[73,74] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body[0]: IfStatement[0,23]
    test: SequenceExpression[5,11]
      expressions[0]: CallExpression[5,8]
        callee: Identifier[5,6] name="g"
      expressions[1]: Literal[10,11] value=1 raw="1"
    consequent: ExpressionStatement[14,23]
      expression: SequenceExpression[14,22]
        expressions[0]: CallExpression[14,17]
          callee: Identifier[14,15] name="x"
        expressions[1]: CallExpression[19,22]
          callee: Identifier[19,20] name="y"
  body[1]: IfStatement[24,74]
    test: Identifier[28,29] name="a"
    consequent: ExpressionStatement[31,35]
      expression: CallExpression[31,34]
        callee: Identifier[31,32] name="k"
    alternate: IfStatement[41,74]
      test: SequenceExpression[46,52]
        expressions[0]: CallExpression[46,49]
          callee: Identifier[46,47] name="h"
        expressions[1]: Literal[51,52] value=1 raw="1"
      consequent: ExpressionStatement[55,64]
        expression: SequenceExpression[55,63]
          expressions[0]: CallExpression[55,58]
            callee: Identifier[55,56] name="x"
          expressions[1]: CallExpression[60,63]
            callee: Identifier[60,61] name="y"
      alternate: ExpressionStatement[70,74]
        expression: CallExpression[70,73]
          callee: Identifier[70,71] name="z"
```

## prints {"mode":"beautify"}: code

```
if (g(), 1) x(), y();
if (a) k(); else if (h(), 1) x(), y(); else z();
```

## prints {"mode":"minify"}: code

```
if(g(),1)x(),y();if(a)k();else if(h(),1)x(),y();else z();
```

## prints {"mode":"copy"}: code

```
if ((g(), 1)) x(), y();
if (a) k();
else if ((h(), 1)) x(), y();
else z();

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
g(),x(),y(),a?k():(h(),x(),y());
```
