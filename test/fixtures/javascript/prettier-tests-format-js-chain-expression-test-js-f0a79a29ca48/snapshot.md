## tokenizes: tokens

```
([0,1] name[1,2] ?.[2,4] name[4,5] )[5,6] .[6,7] name[7,8] ;[8,9] ([10,11] name[11,12] ?.[12,14] ([14,15] )[15,16] )[16,17] .[17,18] name[18,19] ;[19,20] ([22,23] name[23,24] ?.[24,26] name[26,27] )[27,28] ([28,29] )[29,30] ;[30,31] ([32,33] name[33,34] ?.[34,36] ([36,37] )[37,38] )[38,39] ([39,40] )[40,41] ;[41,42] new[44,47] ([48,49] name[49,50] ?.[50,52] name[52,53] )[53,54] ([54,55] )[55,56] ;[56,57] new[58,61] ([62,63] name[63,64] ?.[64,66] ([66,67] )[67,68] )[68,69] ([69,70] )[70,71] ;[71,72] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body[0]: ExpressionStatement[0,9]
    expression: MemberExpression[0,8]
      object: ChainExpression[1,5]
        expression: MemberExpression[1,5] optional
          object: Identifier[1,2] name="a"
          property: Identifier[4,5] name="b"
      property: Identifier[7,8] name="c"
  body[1]: ExpressionStatement[10,20]
    expression: MemberExpression[10,19]
      object: ChainExpression[11,16]
        expression: CallExpression[11,16] optional
          callee: Identifier[11,12] name="a"
      property: Identifier[18,19] name="b"
  body[2]: ExpressionStatement[22,31]
    expression: CallExpression[22,30]
      callee: ChainExpression[23,27]
        expression: MemberExpression[23,27] optional
          object: Identifier[23,24] name="a"
          property: Identifier[26,27] name="b"
  body[3]: ExpressionStatement[32,42]
    expression: CallExpression[32,41]
      callee: ChainExpression[33,38]
        expression: CallExpression[33,38] optional
          callee: Identifier[33,34] name="a"
  body[4]: ExpressionStatement[44,57]
    expression: NewExpression[44,56]
      callee: ChainExpression[49,53]
        expression: MemberExpression[49,53] optional
          object: Identifier[49,50] name="a"
          property: Identifier[52,53] name="b"
  body[5]: ExpressionStatement[58,72]
    expression: NewExpression[58,71]
      callee: ChainExpression[63,68]
        expression: CallExpression[63,68] optional
          callee: Identifier[63,64] name="a"
```

## prints {"mode":"beautify"}: code

```
(a?.b).c;
(a?.()).b;

(a?.b)();
(a?.())();

new (a?.b)();
new (a?.())();
```

## prints {"mode":"minify"}: code

```
(a?.b).c;(a?.()).b;(a?.b)();(a?.())();new(a?.b);new(a?.());
```

## prints {"mode":"copy"}: code

```
(a?.b).c;
(a?.()).b;

(a?.b)();
(a?.())();

new (a?.b)();
new (a?.())();

```
