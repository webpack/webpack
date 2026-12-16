## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[4,6] name[7,8] )[8,9] .[9,10] name[10,11] ;[11,12] ([13,14] ([14,15] )[15,16] =>[17,19] name[20,21] )[21,22] ([22,23] )[23,24] ;[24,25] ([26,27] ([27,28] )[28,29] =>[30,32] name[33,34] )[34,35] ||[36,38] name[39,40] ;[40,41] name[42,43] ||[44,46] ([47,48] ([48,49] )[49,50] =>[51,53] name[54,55] )[55,56] ;[56,57] +/-[58,59] ([59,60] ([60,61] )[61,62] =>[63,65] name[66,67] )[67,68] ;[68,69] !/~[70,71] ([71,72] ([72,73] )[73,74] =>[75,77] name[78,79] )[79,80] ;[80,81] ([82,83] ([83,84] )[84,85] =>[86,88] name[89,90] )[90,91] ?[92,93] name[94,95] :[96,97] name[98,99] ;[99,100] name[101,102] +/-[103,104] ([105,106] ([106,107] )[107,108] =>[109,111] name[112,113] )[113,114] ;[114,115] name[116,117] ([117,118] ([118,119] )[119,120] =>[121,123] name[124,125] )[125,126] ;[126,127] name[128,129] =[130,131] ([132,133] )[133,134] =>[135,137] name[138,139] ;[139,140] name[141,142] ?[143,144] ([145,146] )[146,147] =>[148,150] name[151,152] :[153,154] ([155,156] )[156,157] =>[158,160] name[161,162] ;[162,163] end=163
```

## parses: tree

```
Program[0,163] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: MemberExpression[0,11]
      object: ArrowFunctionExpression[1,8] expression
        body: Identifier[7,8] name="a"
      property: Identifier[10,11] name="b"
  body[1]: ExpressionStatement[13,25]
    expression: CallExpression[13,24]
      callee: ArrowFunctionExpression[14,21] expression
        body: Identifier[20,21] name="a"
  body[2]: ExpressionStatement[26,41]
    expression: LogicalExpression[26,40] operator="||"
      left: ArrowFunctionExpression[27,34] expression
        body: Identifier[33,34] name="a"
      right: Identifier[39,40] name="b"
  body[3]: ExpressionStatement[42,57]
    expression: LogicalExpression[42,56] operator="||"
      left: Identifier[42,43] name="a"
      right: ArrowFunctionExpression[48,55] expression
        body: Identifier[54,55] name="b"
  body[4]: ExpressionStatement[58,69]
    expression: UnaryExpression[58,68] prefix operator="-"
      argument: ArrowFunctionExpression[60,67] expression
        body: Identifier[66,67] name="a"
  body[5]: ExpressionStatement[70,81]
    expression: UnaryExpression[70,80] prefix operator="!"
      argument: ArrowFunctionExpression[72,79] expression
        body: Identifier[78,79] name="a"
  body[6]: ExpressionStatement[82,100]
    expression: ConditionalExpression[82,99]
      test: ArrowFunctionExpression[83,90] expression
        body: Identifier[89,90] name="a"
      consequent: Identifier[94,95] name="b"
      alternate: Identifier[98,99] name="c"
  body[7]: ExpressionStatement[101,115]
    expression: BinaryExpression[101,114] operator="+"
      left: Identifier[101,102] name="a"
      right: ArrowFunctionExpression[106,113] expression
        body: Identifier[112,113] name="b"
  body[8]: ExpressionStatement[116,127]
    expression: CallExpression[116,126]
      callee: Identifier[116,117] name="f"
      arguments: ArrowFunctionExpression[118,125] expression
        body: Identifier[124,125] name="a"
  body[9]: ExpressionStatement[128,140]
    expression: AssignmentExpression[128,139] operator="="
      left: Identifier[128,129] name="a"
      right: ArrowFunctionExpression[132,139] expression
        body: Identifier[138,139] name="b"
  body[10]: ExpressionStatement[141,163]
    expression: ConditionalExpression[141,162]
      test: Identifier[141,142] name="a"
      consequent: ArrowFunctionExpression[145,152] expression
        body: Identifier[151,152] name="b"
      alternate: ArrowFunctionExpression[155,162] expression
        body: Identifier[161,162] name="c"
```

## prints {"mode":"beautify"}: code

```
(() => a).b;
(() => a)();
(() => a) || b;
a || (() => b);
-(() => a);
!(() => a);
(() => a) ? b : c;
a + (() => b);
f(() => a);
a = () => b;
a ? () => b : () => c;
```

## prints {"mode":"minify"}: code

```
(()=>a).b;(()=>a)();(()=>a)||b;a||(()=>b);-(()=>a);!(()=>a);(()=>a)?b:c;a+(()=>b);f(()=>a);a=()=>b;a?()=>b:()=>c;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
a,a,-(()=>a),b,a+(()=>b),f(()=>a),a=()=>b,a;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
a,a,-(()=>a),b,a+(()=>b),f(()=>a),a=()=>b,a;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
a,a,-(()=>a),b,a+(()=>b),f(()=>a),a=()=>b,a;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
a,a,-(()=>a),b,a+(()=>b),f((()=>a)),a=()=>b,a

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
a,a,-(()=>a),b,a+(()=>b),f(()=>a),a=()=>b,a;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
a,a,-(()=>a),b,a+(()=>b),f(()=>a),a=()=>b,a;
```

## prints {"mode":"copy"}: code

```
(() => a).b; (() => a)(); (() => a) || b; a || (() => b); -(() => a); !(() => a); (() => a) ? b : c; a + (() => b); f(() => a); a = () => b; a ? () => b : () => c;
```
