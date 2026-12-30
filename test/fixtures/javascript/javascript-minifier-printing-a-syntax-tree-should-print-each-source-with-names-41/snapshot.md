## tokenizes: tokens

```
name[0,1] ([1,2] comment[3,14|5,12|3,5]/* comment[15,28|17,26|15,17]/* ([29,30] name[30,31] )[31,32] =>[33,35] num[36,37] )[37,38] ;[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[0,39]
    expression: CallExpression[0,38]
      callee: Identifier[0,1] name="f"
      arguments: ArrowFunctionExpression[29,37] expression
        params: Identifier[30,31] name="m"
        body: Literal[36,37] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
f((m) => 1);
```

## prints {"mode":"minify"}: code

```
f(m=>1);
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
f(
/*! a
 b */
f=>1);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
f(
/*! a
 b */
/* dropped */f=>1);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
f(
/*! a
 b */
/* dropped */m=>1);
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
f((
/*! a
 b */
/* dropped */f=>1))

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
f(
/*! a
 b */
f=>1);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
f(
/*! a
 b */
f=>1);
```

## prints {"mode":"copy"}: code

```
f(
/*! a
 b */
/* dropped */ (m) => 1);
```
