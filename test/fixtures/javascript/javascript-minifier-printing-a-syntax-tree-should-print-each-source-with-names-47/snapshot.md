## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] comment[4,8|6,8|4,6]// comment[9,16|11,14|9,11]/* name[17,18] ([18,19] )[19,20] ;[20,21] name[22,25] .[25,26] name[26,27] ;[27,28] name[29,31] .[31,32] name[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: ExpressionStatement[0,3]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="a"
  body[1]: ExpressionStatement[17,21]
    expression: CallExpression[17,20]
      callee: Identifier[17,18] name="b"
  body[2]: ExpressionStatement[22,28]
    expression: MemberExpression[22,27]
      object: Identifier[22,25] name="𐐀x"
      property: Identifier[26,27] name="y"
  body[3]: ExpressionStatement[29,33]
    expression: MemberExpression[29,33]
      object: Identifier[29,31] name="𐐀"
      property: Identifier[32,33] name="z"
```

## prints {"mode":"beautify"}: code

```
a();
b();
𐐀x.y;
𐐀.z;
```

## prints {"mode":"minify"}: code

```
a();b();𐐀x.y;𐐀.z;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
a(),b(),𐐀x.y,𐐀.z;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
a();// x
/* y */b();𐐀x.y,𐐀.z;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
a();// x
/* y */b();\u{10400}x.y,\u{10400}.z;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
a();// x
/* y */b()
𐐀x.y,𐐀.z

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
a(),b(),𐐀x.y,𐐀.z;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
a(),b(),𐐀x.y,𐐀.z;
```

## prints {"mode":"copy"}: code

```
a() // x
/* y */ b(); 𐐀x.y; 𐐀.z
```
