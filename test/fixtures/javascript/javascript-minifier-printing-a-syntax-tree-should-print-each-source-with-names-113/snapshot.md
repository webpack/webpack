## tokenizes: tokens

```
with[0,4] ([5,6] name[6,7] )[7,8] {[9,10] name[11,12] }[13,14] with[15,19] ([20,21] name[21,22] )[22,23] name[24,25] ;[25,26] with[27,31] ([32,33] name[33,34] )[34,35] if[36,38] ([39,40] name[40,41] )[41,42] name[43,44] ;[44,45] else[46,50] name[51,52] ;[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="script"
  body[0]: WithStatement[0,14]
    object: Identifier[6,7] name="o"
    body: BlockStatement[9,14]
      body: ExpressionStatement[11,12]
        expression: Identifier[11,12] name="a"
  body[1]: WithStatement[15,26]
    object: Identifier[21,22] name="o"
    body: ExpressionStatement[24,26]
      expression: Identifier[24,25] name="b"
  body[2]: WithStatement[27,53]
    object: Identifier[33,34] name="o"
    body: IfStatement[36,53]
      test: Identifier[40,41] name="a"
      consequent: ExpressionStatement[43,45]
        expression: Identifier[43,44] name="b"
      alternate: ExpressionStatement[51,53]
        expression: Identifier[51,52] name="c"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
with(o)a;with(o)b;with(o)a?b:c;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
with(o)a;with(o)b;with(o)a?b:c;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
with(o)a;with(o)b;with(o)a?b:c;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
with(o)a
with(o)b
with(o)a?b:c

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
with(o)a;with(o)b;with(o)a?b:c;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
with(o)a;with(o)b;with(o)a?b:c;
```
