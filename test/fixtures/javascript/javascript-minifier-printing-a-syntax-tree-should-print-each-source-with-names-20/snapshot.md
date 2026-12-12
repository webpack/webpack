## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] {[7,8] if[9,11] ([12,13] name[13,14] )[14,15] name[16,17] ;[17,18] }[19,20] else[21,25] name[26,27] ;[27,28] if[29,31] ([32,33] name[33,34] )[34,35] for[36,39] ([40,41] ;[41,42] ;[42,43] )[43,44] if[45,47] ([48,49] name[49,50] )[50,51] name[52,53] ;[53,54] else[55,59] name[60,61] ;[61,62] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body[0]: IfStatement[0,28]
    test: Identifier[4,5] name="a"
    consequent: BlockStatement[7,20]
      body: IfStatement[9,18]
        test: Identifier[13,14] name="b"
        consequent: ExpressionStatement[16,18]
          expression: Identifier[16,17] name="c"
    alternate: ExpressionStatement[26,28]
      expression: Identifier[26,27] name="d"
  body[1]: IfStatement[29,62]
    test: Identifier[33,34] name="a"
    consequent: ForStatement[36,62]
      body: IfStatement[45,62]
        test: Identifier[49,50] name="b"
        consequent: ExpressionStatement[52,54]
          expression: Identifier[52,53] name="c"
        alternate: ExpressionStatement[60,62]
          expression: Identifier[60,61] name="d"
```

## prints {"mode":"beautify"}: code

```
if (a) {
  if (b) c;
} else d;
if (a) for (;;) if (b) c; else d;
```

## prints {"mode":"minify"}: code

```
if(a){if(b)c}else d;if(a)for(;;)if(b)c;else d;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
if(a){if(b)c}else d;if(a)for(;;)b?c:d;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
if(a){if(b)c}else d;if(a)for(;;)b?c:d;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
if(a){if(b)c}else d;if(a)for(;;)b?c:d;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
if(a){if(b)c}else d
if(a)for(;;)b?c:d

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
if(a){if(b)c}else d;if(a)for(;;)b?c:d;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
if(a){if(b)c}else d;if(a)for(;;)b?c:d;
```

## prints {"mode":"copy"}: code

```
if (a) { if (b) c; } else d; if (a) for (;;) if (b) c; else d;
```
