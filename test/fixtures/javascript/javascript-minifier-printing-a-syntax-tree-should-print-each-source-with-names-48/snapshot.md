## tokenizes: tokens

```
([0,1] name[1,2] comment[3,11|5,9|3,5]/* )[11,12] .[12,13] name[13,14] ;[14,15] ([16,17] num[17,18] comment[19,27|21,25|19,21]/* )[27,28] .[28,29] name[29,36] ([36,37] )[37,38] ;[38,39] ([40,41] name[41,44] comment[45,53|47,51|45,47]/* )[53,54] [[54,55] num[55,56] ][56,57] =[58,59] num[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="script"
  body[0]: ExpressionStatement[0,15]
    expression: MemberExpression[0,14]
      object: Identifier[1,2] name="a"
      property: Identifier[13,14] name="b"
  body[1]: ExpressionStatement[16,39]
    expression: CallExpression[16,38]
      callee: MemberExpression[16,36]
        object: Literal[17,18] value=1 raw="1"
        property: Identifier[29,36] name="toFixed"
  body[2]: ExpressionStatement[40,61]
    expression: AssignmentExpression[40,61] operator="="
      left: MemberExpression[40,57] computed
        object: Identifier[41,44] name="let"
        property: Literal[55,56] value=0 raw="0"
      right: Literal[60,61] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:41)
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
a/*! a */.b;1/*! b */.toFixed();(let/*! c */)[0]=1;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
a/*! a */.b;1/*! b */.toFixed();(let/*! c */)[0]=1;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
a/*! a */.b;1/*! b */.toFixed();(let/*! c */)[0]=1;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
a/*! a */.b
1/*! b */.toFixed();(let/*! c */)[0]=1

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
a/*! a */.b;1/*! b */.toFixed();(let/*! c */)[0]=1;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
a/*! a */.b;1/*! b */.toFixed();(let/*! c */)[0]=1;
```
