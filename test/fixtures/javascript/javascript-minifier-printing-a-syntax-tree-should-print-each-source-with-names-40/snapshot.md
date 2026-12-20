## tokenizes: tokens

```
;[0,1] comment[1,9|3,9|1,3]// name[10,11] ([11,12] )[12,13] ;[13,14] ;[15,16] comment[16,22|18,22|16,18]// ;[24,25] comment[25,36|27,34|25,27]/* name[37,38] ([38,39] )[39,40] ;[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body[0]: EmptyStatement[0,1]
  body[1]: ExpressionStatement[10,14]
    expression: CallExpression[10,13]
      callee: Identifier[10,11] name="f"
  body[2]: EmptyStatement[15,16]
  body[3]: EmptyStatement[24,25]
  body[4]: ExpressionStatement[37,41]
    expression: CallExpression[37,40]
      callee: Identifier[37,38] name="g"
```

## prints {"mode":"beautify"}: code

```
f();
g();
```

## prints {"mode":"minify"}: code

```
f();g();
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
f();/*! kept */g();
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
// START
f();// END
/*! kept */
g();
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
// START
f();// END
/*! kept */
g();
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
// START
f();// END
/*! kept */
g()

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
f();/*! kept */g();
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
f();/*! kept */g();
```

## prints {"mode":"copy"}: code

```
;// START
f();
;// END

;/*! kept */
g();
```
