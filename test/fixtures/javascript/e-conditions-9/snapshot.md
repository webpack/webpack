## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,5] ?.[5,7] name[7,8] :[9,10] name[11,12] ?.[12,14] name[14,15] ;[15,16] name[17,18] ?[19,20] name[21,22] ?.[22,24] ([24,25] )[25,26] :[27,28] name[29,30] ?.[30,32] ([32,33] )[33,34] ;[34,35] name[36,37] =[38,39] name[40,41] ?[42,43] name[44,45] ?.[45,47] [[47,48] name[48,49] ][49,50] :[51,52] name[53,54] ?.[54,56] [[56,57] name[57,58] ][58,59] ;[59,60] name[61,62] =[63,64] ([65,66] name[66,67] ?[68,69] name[70,71] ?.[71,73] name[73,74] :[75,76] name[77,78] ?.[78,80] name[80,81] )[81,82] ([82,83] )[83,84] ;[84,85] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: ConditionalExpression[0,15]
      test: Identifier[0,1] name="a"
      consequent: ChainExpression[4,8]
        expression: MemberExpression[4,8] optional
          object: Identifier[4,5] name="b"
          property: Identifier[7,8] name="c"
      alternate: ChainExpression[11,15]
        expression: MemberExpression[11,15] optional
          object: Identifier[11,12] name="b"
          property: Identifier[14,15] name="c"
  body[1]: ExpressionStatement[17,35]
    expression: ConditionalExpression[17,34]
      test: Identifier[17,18] name="a"
      consequent: ChainExpression[21,26]
        expression: CallExpression[21,26] optional
          callee: Identifier[21,22] name="b"
      alternate: ChainExpression[29,34]
        expression: CallExpression[29,34] optional
          callee: Identifier[29,30] name="b"
  body[2]: ExpressionStatement[36,60]
    expression: AssignmentExpression[36,59] operator="="
      left: Identifier[36,37] name="x"
      right: ConditionalExpression[40,59]
        test: Identifier[40,41] name="a"
        consequent: ChainExpression[44,50]
          expression: MemberExpression[44,50] computed optional
            object: Identifier[44,45] name="b"
            property: Identifier[48,49] name="c"
        alternate: ChainExpression[53,59]
          expression: MemberExpression[53,59] computed optional
            object: Identifier[53,54] name="b"
            property: Identifier[57,58] name="c"
  body[3]: ExpressionStatement[61,85]
    expression: AssignmentExpression[61,84] operator="="
      left: Identifier[61,62] name="x"
      right: CallExpression[65,84]
        callee: ConditionalExpression[66,81]
          test: Identifier[66,67] name="a"
          consequent: ChainExpression[70,74]
            expression: MemberExpression[70,74] optional
              object: Identifier[70,71] name="b"
              property: Identifier[73,74] name="c"
          alternate: ChainExpression[77,81]
            expression: MemberExpression[77,81] optional
              object: Identifier[77,78] name="b"
              property: Identifier[80,81] name="c"
```

## prints {"mode":"beautify"}: code

```
a ? b?.c : b?.c;
a ? b?.() : b?.();
x = a ? b?.[c] : b?.[c];
x = (a ? b?.c : b?.c)();
```

## prints {"mode":"minify"}: code

```
a?b?.c:b?.c;a?b?.():b?.();x=a?b?.[c]:b?.[c];x=(a?b?.c:b?.c)();
```

## prints {"mode":"minify","compress":{"toplevel":false,"ecma":2020},"mangle":false,"ecma":2020}: code

```
a,b?.c,a,b?.(),x=(a,b?.[c]),x=(a?b?.c:b?.c)();
```

## prints {"mode":"copy"}: code

```
a ? b?.c : b?.c;
a ? b?.() : b?.();
x = a ? b?.[c] : b?.[c];
x = (a ? b?.c : b?.c)();

```
