## tokenizes: tokens

```
name[0,1] ([1,2] [[2,3] name[3,4] ([4,5] )[5,6] ?[7,8] num[9,10] :[11,12] num[13,14] ][14,15] ?[16,17] name[18,19] :[20,21] name[22,23] )[23,24] ;[24,25] [[26,27] name[27,28] ([28,29] )[29,30] ?[31,32] num[33,34] :[35,36] num[37,38] ][38,39] ;[39,40] name[41,42] ([42,43] [[43,44] ([44,45] name[45,46] ([46,47] )[47,48] ,[48,49] num[50,51] )[51,52] ?[53,54] num[55,56] :[57,58] num[59,60] ][60,61] ?[62,63] name[64,65] :[66,67] name[68,69] )[69,70] ;[70,71] end=72
```

## parses: tree

```
Program[0,72] sourceType="module"
  body[0]: ExpressionStatement[0,25]
    expression: CallExpression[0,24]
      callee: Identifier[0,1] name="f"
      arguments: ConditionalExpression[2,23]
        test: ArrayExpression[2,15]
          elements: ConditionalExpression[3,14]
            test: CallExpression[3,6]
              callee: Identifier[3,4] name="g"
            consequent: Literal[9,10] value=1 raw="1"
            alternate: Literal[13,14] value=2 raw="2"
        consequent: Identifier[18,19] name="a"
        alternate: Identifier[22,23] name="b"
  body[1]: ExpressionStatement[26,40]
    expression: ArrayExpression[26,39]
      elements: ConditionalExpression[27,38]
        test: CallExpression[27,30]
          callee: Identifier[27,28] name="h"
        consequent: Literal[33,34] value=1 raw="1"
        alternate: Literal[37,38] value=2 raw="2"
  body[2]: ExpressionStatement[41,71]
    expression: CallExpression[41,70]
      callee: Identifier[41,42] name="f"
      arguments: ConditionalExpression[43,69]
        test: ArrayExpression[43,61]
          elements: ConditionalExpression[44,60]
            test: SequenceExpression[45,51]
              expressions[0]: CallExpression[45,48]
                callee: Identifier[45,46] name="k"
              expressions[1]: Literal[50,51] value=1 raw="1"
            consequent: Literal[55,56] value=1 raw="1"
            alternate: Literal[59,60] value=2 raw="2"
        consequent: Identifier[64,65] name="a"
        alternate: Identifier[68,69] name="b"
```

## prints {"mode":"beautify"}: code

```
f([g() ? 1 : 2] ? a : b);
[h() ? 1 : 2];
f([(k(), 1) ? 1 : 2] ? a : b);
```

## prints {"mode":"minify"}: code

```
f([g()?1:2]?a:b);[h()?1:2];f([(k(),1)?1:2]?a:b);
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
f((g(),a)),h()?1:2,f((k(),a));
```

## prints {"mode":"copy"}: code

```
f([g() ? 1 : 2] ? a : b);
[h() ? 1 : 2];
f([(k(), 1) ? 1 : 2] ? a : b);

```
