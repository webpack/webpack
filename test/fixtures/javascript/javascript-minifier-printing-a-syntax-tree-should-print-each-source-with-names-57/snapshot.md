## tokenizes: tokens

```
([0,1] name[1,2] =[3,4] name[5,6] )[6,7] .[7,8] name[8,9] ;[9,10] +/-[11,12] ([12,13] name[13,14] =[15,16] name[17,18] )[18,19] ;[19,20] ([21,22] name[22,23] =[24,25] name[26,27] )[27,28] ?[29,30] name[31,32] :[33,34] name[35,36] ;[36,37] ([38,39] {[39,40] name[41,42] }[43,44] =[45,46] name[47,48] )[48,49] ;[49,50] name[51,52] ([52,53] name[53,54] ,[54,55] [[56,57] name[57,58] ][58,59] =[60,61] name[62,63] )[63,64] ;[64,65] name[66,67] ([67,68] [[68,69] name[69,70] ][70,71] =[72,73] name[74,75] )[75,76] ;[76,77] name[78,79] +/-[80,81] ([82,83] name[83,84] =[85,86] name[87,88] )[88,89] ;[89,90] ([91,92] name[92,93] ?[94,95] name[96,97] :[98,99] name[100,101] )[101,102] .[102,103] name[103,104] ;[104,105] ([106,107] name[107,108] ?[109,110] name[111,112] :[113,114] name[115,116] )[116,117] ?[118,119] name[120,121] :[122,123] name[124,125] ;[125,126] name[127,128] =[129,130] name[131,132] ?[133,134] name[135,136] :[137,138] name[139,140] ;[140,141] end=141
```

## parses: tree

```
Program[0,141] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: MemberExpression[0,9]
      object: AssignmentExpression[1,6] operator="="
        left: Identifier[1,2] name="a"
        right: Identifier[5,6] name="b"
      property: Identifier[8,9] name="c"
  body[1]: ExpressionStatement[11,20]
    expression: UnaryExpression[11,19] prefix operator="-"
      argument: AssignmentExpression[13,18] operator="="
        left: Identifier[13,14] name="a"
        right: Identifier[17,18] name="b"
  body[2]: ExpressionStatement[21,37]
    expression: ConditionalExpression[21,36]
      test: AssignmentExpression[22,27] operator="="
        left: Identifier[22,23] name="a"
        right: Identifier[26,27] name="b"
      consequent: Identifier[31,32] name="c"
      alternate: Identifier[35,36] name="d"
  body[3]: ExpressionStatement[38,50]
    expression: AssignmentExpression[39,48] operator="="
      left: ObjectPattern[39,44]
        properties: Property[41,42] shorthand kind="init"
          key: Identifier[41,42] name="a"
          value: Identifier[41,42] name="a"
      right: Identifier[47,48] name="b"
  body[4]: ExpressionStatement[51,65]
    expression: CallExpression[51,64]
      callee: Identifier[51,52] name="f"
      arguments[0]: Identifier[53,54] name="a"
      arguments[1]: AssignmentExpression[56,63] operator="="
        left: ArrayPattern[56,59]
          elements: Identifier[57,58] name="b"
        right: Identifier[62,63] name="c"
  body[5]: ExpressionStatement[66,77]
    expression: CallExpression[66,76]
      callee: Identifier[66,67] name="f"
      arguments: AssignmentExpression[68,75] operator="="
        left: ArrayPattern[68,71]
          elements: Identifier[69,70] name="b"
        right: Identifier[74,75] name="c"
  body[6]: ExpressionStatement[78,90]
    expression: BinaryExpression[78,89] operator="+"
      left: Identifier[78,79] name="a"
      right: AssignmentExpression[83,88] operator="="
        left: Identifier[83,84] name="b"
        right: Identifier[87,88] name="c"
  body[7]: ExpressionStatement[91,105]
    expression: MemberExpression[91,104]
      object: ConditionalExpression[92,101]
        test: Identifier[92,93] name="a"
        consequent: Identifier[96,97] name="b"
        alternate: Identifier[100,101] name="c"
      property: Identifier[103,104] name="d"
  body[8]: ExpressionStatement[106,126]
    expression: ConditionalExpression[106,125]
      test: ConditionalExpression[107,116]
        test: Identifier[107,108] name="a"
        consequent: Identifier[111,112] name="b"
        alternate: Identifier[115,116] name="c"
      consequent: Identifier[120,121] name="d"
      alternate: Identifier[124,125] name="e"
  body[9]: ExpressionStatement[127,141]
    expression: AssignmentExpression[127,140] operator="="
      left: Identifier[127,128] name="a"
      right: ConditionalExpression[131,140]
        test: Identifier[131,132] name="b"
        consequent: Identifier[135,136] name="c"
        alternate: Identifier[139,140] name="d"
```

## prints {"mode":"beautify"}: code

```
(a = b).c;
-(a = b);
(a = b) ? c : d;
({ a } = b);
f(a, ([b] = c));
f([b] = c);
a + (b = c);
(a ? b : c).d;
(a ? b : c) ? d : e;
a = b ? c : d;
```

## prints {"mode":"minify"}: code

```
(a=b).c;-(a=b);(a=b)?c:d;({a}=b);f(a,([b]=c));f([b]=c);a+(b=c);(a?b:c).d;(a?b:c)?d:e;a=b?c:d;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
(a=b).c,-(a=b),(a=b)?c:d,({a}=b),f(a,([b]=c)),f([b]=c),a+(b=c),(a?b:c).d,(a?b:c)?d:e,a=b?c:d;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
(a=b).c,-(a=b),(a=b)?c:d,({a}=b),f(a,([b]=c)),f([b]=c),a+(b=c),(a?b:c).d,(a?b:c)?d:e,a=b?c:d;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
(a=b).c,-(a=b),(a=b)?c:d,({a}=b),f(a,([b]=c)),f([b]=c),a+(b=c),(a?b:c).d,(a?b:c)?d:e,a=b?c:d;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
(a=b).c,-(a=b),(a=b)?c:d,({a}=b),f(a,([b]=c)),f([b]=c),a+(b=c),(a?b:c).d,(a?b:c)?d:e,a=b?c:d

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
(a=b).c,-(a=b),(a=b)?c:d,({a}=b),f(a,([b]=c)),f([b]=c),a+(b=c),(a?b:c).d,(a?b:c)?d:e,a=b?c:d;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
(a=b).c,-(a=b),(a=b)?c:d,({a}=b),f(a,([b]=c)),f([b]=c),a+(b=c),(a?b:c).d,(a?b:c)?d:e,a=b?c:d;
```

## prints {"mode":"copy"}: code

```
(a = b).c; -(a = b); (a = b) ? c : d; ({ a } = b); f(a, [b] = c); f([b] = c); a + (b = c); (a ? b : c).d; (a ? b : c) ? d : e; a = b ? c : d;
```
