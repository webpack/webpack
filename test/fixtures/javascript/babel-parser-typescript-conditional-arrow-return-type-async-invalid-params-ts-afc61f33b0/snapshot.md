## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,9] ([9,10] ([10,11] name[11,12] )[12,13] =[14,15] num[16,17] )[17,18] :[19,20] name[21,22] =>[23,25] name[26,27] ;[27,28] name[29,30] ?[31,32] name[33,38] ([38,39] [[39,40] ([40,41] name[41,42] )[42,43] =[44,45] num[46,47] ][47,48] )[48,49] :[50,51] name[52,53] =>[54,56] name[57,58] ;[58,59] name[60,61] ?[62,63] name[64,65] ?[66,67] name[68,73] ([73,74] {[74,75] name[76,77] :[77,78] ([79,80] name[80,81] )[81,82] =[83,84] num[85,86] }[87,88] )[88,89] :[90,91] name[92,93] =>[94,96] name[97,98] :[99,100] name[101,102] ;[102,103] end=104
```

## parses: tree

```
Program[0,104] sourceType="module"
  body[0]: ExpressionStatement[0,28]
    expression: ConditionalExpression[0,27]
      test: Identifier[0,1] name="a"
      consequent: CallExpression[4,18]
        callee: Identifier[4,9] name="async"
        arguments: AssignmentExpression[10,17] operator="="
          left: Identifier[11,12] name="b"
          right: Literal[16,17] value=1 raw="1"
      alternate: ArrowFunctionExpression[21,27] expression
        params: Identifier[21,22] name="c"
        body: Identifier[26,27] name="d"
  body[1]: ExpressionStatement[29,59]
    expression: ConditionalExpression[29,58]
      test: Identifier[29,30] name="a"
      consequent: CallExpression[33,49]
        callee: Identifier[33,38] name="async"
        arguments: ArrayExpression[39,48]
          elements: AssignmentExpression[40,47] operator="="
            left: Identifier[41,42] name="b"
            right: Literal[46,47] value=1 raw="1"
      alternate: ArrowFunctionExpression[52,58] expression
        params: Identifier[52,53] name="c"
        body: Identifier[57,58] name="d"
  body[2]: ExpressionStatement[60,103]
    expression: ConditionalExpression[60,102]
      test: Identifier[60,61] name="a"
      consequent: ConditionalExpression[64,98]
        test: Identifier[64,65] name="b"
        consequent: CallExpression[68,89]
          callee: Identifier[68,73] name="async"
          arguments: ObjectExpression[74,88]
            properties: Property[76,86] kind="init"
              key: Identifier[76,77] name="c"
              value: AssignmentExpression[79,86] operator="="
                left: Identifier[80,81] name="d"
                right: Literal[85,86] value=1 raw="1"
        alternate: ArrowFunctionExpression[92,98] expression
          params: Identifier[92,93] name="e"
          body: Identifier[97,98] name="f"
      alternate: Identifier[101,102] name="g"
```

## prints {"mode":"beautify"}: code

```
a ? async(b = 1) : (c) => d;
a ? async([b = 1]) : (c) => d;
a ? b ? async({ c: d = 1 }) : (e) => f : g;
```

## prints {"mode":"minify"}: code

```
a?async(b=1):c=>d;a?async([b=1]):c=>d;a?b?async({c:d=1}):e=>f:g;
```

## prints {"mode":"copy"}: code

```
a ? async((b) = 1) : c => d;
a ? async([(b) = 1]) : c => d;
a ? b ? async({ c: (d) = 1 }) : e => f : g;

```
